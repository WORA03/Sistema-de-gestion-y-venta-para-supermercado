'use server';

import { prisma } from '@/lib/prisma';
import { hash, compare } from 'bcryptjs';
import { registerSchema, updateProfileSchema, changePasswordSchema } from '@/lib/validators';
import type { z } from 'zod';
import { auth } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function registerUser(data: z.infer<typeof registerSchema>) {
  try {
    const validatedData = registerSchema.parse(data);

    const existingUser = await prisma.user.findUnique({
      where: { email: validatedData.email },
    });

    if (existingUser) {
      return { success: false, error: 'User with this email already exists' };
    }

    const hashedPassword = await hash(validatedData.password, 12);

    const user = await prisma.user.create({
      data: {
        email: validatedData.email,
        password: hashedPassword,
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        phone: validatedData.phone,
        role: validatedData.role,
      },
    });

    return { success: true, data: { id: user.id, email: user.email } };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'An unexpected error occurred' };
  }
}

export async function updateProfile(data: z.infer<typeof updateProfileSchema>) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { success: false, error: 'Not authenticated' };
    }

    const validatedData = updateProfileSchema.parse(data);

    await prisma.user.update({
      where: { id: session.user.id },
      data: validatedData,
    });

    revalidatePath('/settings');
    return { success: true, message: 'Profile updated successfully' };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'An unexpected error occurred' };
  }
}

export async function changePassword(data: z.infer<typeof changePasswordSchema>) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { success: false, error: 'Not authenticated' };
    }

    const validatedData = changePasswordSchema.parse(data);

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (!user?.password) {
      return { success: false, error: 'User password not found' };
    }

    const isPasswordValid = await compare(validatedData.currentPassword, user.password);
    if (!isPasswordValid) {
      return { success: false, error: 'Current password is incorrect' };
    }

    const hashedPassword = await hash(validatedData.newPassword, 12);

    await prisma.user.update({
      where: { id: session.user.id },
      data: { password: hashedPassword },
    });

    return { success: true, message: 'Password changed successfully' };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'An unexpected error occurred' };
  }
}

export async function getDashboardStats() {
  try {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());

    const [
      totalSales,
      dailySales,
      monthlySales,
      totalProducts,
      lowStockProducts,
      totalCustomers,
      recentSales,
      topProducts,
    ] = await Promise.all([
      prisma.sale.count({ where: { status: 'COMPLETED', deletedAt: null } }),
      prisma.sale.count({
        where: { status: 'COMPLETED', deletedAt: null, createdAt: { gte: startOfDay } },
      }),
      prisma.sale.count({
        where: { status: 'COMPLETED', deletedAt: null, createdAt: { gte: startOfMonth } },
      }),
      prisma.product.count({ where: { isActive: true, deletedAt: null } }),
      prisma.product.count({
        where: {
          isActive: true,
          deletedAt: null,
          stockQuantity: { lte: prisma.product.fields.minStockLevel },
        },
      }),
      prisma.customer.count({ where: { status: 'ACTIVE', deletedAt: null } }),
      prisma.sale.findMany({
        where: { status: 'COMPLETED', deletedAt: null },
        orderBy: { createdAt: 'desc' },
        take: 5,
        include: { customer: { select: { firstName: true, lastName: true } } },
      }),
      prisma.saleItem.groupBy({
        by: ['productId'],
        _sum: { quantity: true, totalPrice: true },
        orderBy: { _sum: { totalPrice: 'desc' } },
        take: 5,
      }),
    ]);

    // Get top product names
    const productIds = topProducts.map((p) => p.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true, name: true },
    });

    const topProductsWithNames = topProducts.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return {
        id: item.productId,
        name: product?.name || 'Unknown',
        quantity: item._sum.quantity || 0,
        revenue: item._sum.totalPrice || 0,
      };
    });

    return {
      success: true,
      data: {
        totalSales,
        dailySales,
        monthlySales,
        totalProducts,
        lowStockProducts,
        totalCustomers,
        recentSales: recentSales.map((sale) => ({
          id: sale.id,
          invoiceNumber: sale.invoiceNumber,
          customerName: sale.customer
            ? `${sale.customer.firstName} ${sale.customer.lastName}`
            : 'Walk-in Customer',
          totalAmount: Number(sale.totalAmount),
          status: sale.status,
          createdAt: sale.createdAt,
        })),
        topProducts: topProductsWithNames,
      },
    };
  } catch (error) {
    return { success: false, error: 'Failed to fetch dashboard stats' };
  }
}
