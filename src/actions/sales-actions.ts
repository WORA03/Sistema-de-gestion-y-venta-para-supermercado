'use server';

import { prisma } from '@/lib/prisma';
import { saleSchema } from '@/lib/validators';
import type { z } from 'zod';
import { generateInvoiceNumber } from '@/lib/utils';
import { revalidatePath } from 'next/cache';

export async function createSale(data: z.infer<typeof saleSchema>) {
  try {
    const validatedData = saleSchema.parse(data);
    const invoiceNumber = generateInvoiceNumber('INV');

    // Start transaction
    const result = await prisma.$transaction(async (tx) => {
      // Calculate totals
      let subtotal = 0;
      let totalTax = 0;
      let totalDiscount = 0;

      for (const item of validatedData.items) {
        const product = await tx.product.findUnique({
          where: { id: item.productId },
        });

        if (!product) {
          throw new Error(`Product ${item.productId} not found`);
        }

        if (product.stockQuantity < item.quantity) {
          throw new Error(`Insufficient stock for ${product.name}`);
        }

        const itemTotal = item.unitPrice * item.quantity;
        const itemDiscount = itemTotal * (item.discount / 100);
        const itemAfterDiscount = itemTotal - itemDiscount;
        const itemTax = itemAfterDiscount * (Number(product.taxRate) / 100);

        subtotal += itemTotal;
        totalDiscount += itemDiscount;
        totalTax += itemTax;

        // Deduct stock
        await tx.product.update({
          where: { id: item.productId },
          data: {
            stockQuantity: { decrement: item.quantity },
          },
        });

        // Log inventory
        await tx.inventoryLog.create({
          data: {
            productId: item.productId,
            action: 'OUT',
            quantity: item.quantity,
            previousStock: product.stockQuantity,
            newStock: product.stockQuantity - item.quantity,
            reason: `Sale ${invoiceNumber}`,
          },
        });
      }

      const totalAmount = subtotal - totalDiscount + totalTax;

      // Create sale
      const sale = await tx.sale.create({
        data: {
          invoiceNumber,
          customerId: validatedData.customerId || null,
          cashierId: '', // Will be set from session
          subtotal,
          taxAmount: totalTax,
          discountAmount: totalDiscount,
          totalAmount,
          paidAmount: totalAmount,
          changeAmount: 0,
          status: 'COMPLETED',
          paymentMethod: validatedData.paymentMethod,
          notes: validatedData.notes,
          items: {
            create: validatedData.items.map((item) => {
              const itemTotal = item.unitPrice * item.quantity;
              const itemDiscount = itemTotal * (item.discount / 100);
              const itemAfterDiscount = itemTotal - itemDiscount;
              const itemTax = itemAfterDiscount * 0; // Simplified

              return {
                productId: item.productId,
                quantity: item.quantity,
                unitPrice: item.unitPrice,
                discount: itemDiscount,
                taxAmount: itemTax,
                totalPrice: itemAfterDiscount + itemTax,
              };
            }),
          },
        },
        include: {
          items: { include: { product: true } },
          customer: true,
        },
      });

      // Update customer purchase history
      if (validatedData.customerId) {
        await tx.customer.update({
          where: { id: validatedData.customerId },
          data: {
            totalPurchases: { increment: 1 },
            totalSpent: { increment: totalAmount },
            loyaltyPoints: { increment: Math.floor(Number(totalAmount)) },
          },
        });
      }

      return sale;
    });

    revalidatePath('/dashboard');
    revalidatePath('/pos');
    revalidatePath('/reports');

    return { success: true, data: result };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Failed to create sale' };
  }
}

export async function getRecentSales(limit = 10) {
  try {
    const sales = await prisma.sale.findMany({
      where: { status: 'COMPLETED', deletedAt: null },
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: { customer: true, cashier: true },
    });

    return { success: true, data: sales };
  } catch {
    return { success: false, error: 'Failed to fetch sales' };
  }
}
