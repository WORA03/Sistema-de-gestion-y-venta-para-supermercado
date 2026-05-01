'use server';

import { prisma } from '@/lib/prisma';
import { productSchema, categorySchema, brandSchema } from '@/lib/validators';
import type { z } from 'zod';
import { generateSKU, generateBarcode } from '@/lib/utils';
import { revalidatePath } from 'next/cache';

export async function getProducts(filters?: {
  search?: string;
  categoryId?: string;
  page?: number;
  limit?: number;
}) {
  try {
    const page = filters?.page || 1;
    const limit = filters?.limit || 20;
    const skip = (page - 1) * limit;

    const where = {
      deletedAt: null,
      ...(filters?.search && {
        OR: [
          { name: { contains: filters.search, mode: 'insensitive' as const } },
          { sku: { contains: filters.search, mode: 'insensitive' as const } },
          { barcode: { contains: filters.search, mode: 'insensitive' as const } },
        ],
      }),
      ...(filters?.categoryId && { categoryId: filters.categoryId }),
    };

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: { category: true, brand: true },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.product.count({ where }),
    ]);

    return {
      success: true,
      data: products,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  } catch {
    return { success: false, error: 'Failed to fetch products' };
  }
}

export async function getProductById(id: string) {
  try {
    const product = await prisma.product.findUnique({
      where: { id, deletedAt: null },
      include: { category: true, brand: true },
    });

    if (!product) {
      return { success: false, error: 'Product not found' };
    }

    return { success: true, data: product };
  } catch {
    return { success: false, error: 'Failed to fetch product' };
  }
}

export async function createProduct(data: z.infer<typeof productSchema>) {
  try {
    const validatedData = productSchema.parse(data);

    const sku = validatedData.sku || generateSKU(validatedData.categoryId, Date.now());
    const barcode = validatedData.barcode || generateBarcode();

    const product = await prisma.product.create({
      data: {
        ...validatedData,
        sku,
        barcode,
        purchasePrice: validatedData.purchasePrice,
        salePrice: validatedData.salePrice,
        taxRate: validatedData.taxRate,
        discount: validatedData.discount,
        expirationDate: validatedData.expirationDate ? new Date(validatedData.expirationDate) : null,
      },
    });

    revalidatePath('/products');
    return { success: true, data: product };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Failed to create product' };
  }
}

export async function updateProduct(id: string, data: z.infer<typeof productSchema>) {
  try {
    const validatedData = productSchema.parse(data);

    const product = await prisma.product.update({
      where: { id },
      data: {
        ...validatedData,
        expirationDate: validatedData.expirationDate ? new Date(validatedData.expirationDate) : null,
      },
    });

    revalidatePath('/products');
    return { success: true, data: product };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Failed to update product' };
  }
}

export async function deleteProduct(id: string) {
  try {
    await prisma.product.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    revalidatePath('/products');
    return { success: true, message: 'Product deleted successfully' };
  } catch {
    return { success: false, error: 'Failed to delete product' };
  }
}

export async function getCategories() {
  try {
    const categories = await prisma.category.findMany({
      where: { deletedAt: null },
      orderBy: { name: 'asc' },
    });

    return { success: true, data: categories };
  } catch {
    return { success: false, error: 'Failed to fetch categories' };
  }
}

export async function createCategory(data: z.infer<typeof categorySchema>) {
  try {
    const validatedData = categorySchema.parse(data);

    const category = await prisma.category.create({
      data: validatedData,
    });

    revalidatePath('/products');
    return { success: true, data: category };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Failed to create category' };
  }
}

export async function getBrands() {
  try {
    const brands = await prisma.brand.findMany({
      where: { deletedAt: null },
      orderBy: { name: 'asc' },
    });

    return { success: true, data: brands };
  } catch {
    return { success: false, error: 'Failed to fetch brands' };
  }
}

export async function createBrand(data: z.infer<typeof brandSchema>) {
  try {
    const validatedData = brandSchema.parse(data);

    const brand = await prisma.brand.create({
      data: validatedData,
    });

    revalidatePath('/products');
    return { success: true, data: brand };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'Failed to create brand' };
  }
}
