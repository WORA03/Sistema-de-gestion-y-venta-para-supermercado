import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clear existing data
  await prisma.$transaction([
    prisma.activityLog.deleteMany(),
    prisma.notification.deleteMany(),
    prisma.inventoryLog.deleteMany(),
    prisma.payment.deleteMany(),
    prisma.saleItem.deleteMany(),
    prisma.sale.deleteMany(),
    prisma.purchaseItem.deleteMany(),
    prisma.purchase.deleteMany(),
    prisma.product.deleteMany(),
    prisma.category.deleteMany(),
    prisma.brand.deleteMany(),
    prisma.customer.deleteMany(),
    prisma.supplier.deleteMany(),
    prisma.systemSetting.deleteMany(),
    prisma.user.deleteMany(),
  ]);

  console.log('🧹 Cleared existing data');

  // Create users
  const hashedPassword = await hash('admin123', 12);

  const users = await Promise.all([
    prisma.user.create({
      data: {
        email: 'admin@store.com',
        password: hashedPassword,
        firstName: 'Super',
        lastName: 'Admin',
        role: 'SUPER_ADMIN',
        isActive: true,
      },
    }),
    prisma.user.create({
      data: {
        email: 'manager@store.com',
        password: hashedPassword,
        firstName: 'Store',
        lastName: 'Manager',
        role: 'ADMIN',
        isActive: true,
      },
    }),
    prisma.user.create({
      data: {
        email: 'cashier@store.com',
        password: hashedPassword,
        firstName: 'John',
        lastName: 'Cashier',
        role: 'CASHIER',
        isActive: true,
      },
    }),
    prisma.user.create({
      data: {
        email: 'inventory@store.com',
        password: hashedPassword,
        firstName: 'Jane',
        lastName: 'Inventory',
        role: 'INVENTORY_MANAGER',
        isActive: true,
      },
    }),
  ]);

  console.log(`✅ Created ${users.length} users`);

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({ data: { name: 'Dairy', description: 'Milk, cheese, yogurt and more' } }),
    prisma.category.create({ data: { name: 'Bakery', description: 'Fresh bread and pastries' } }),
    prisma.category.create({ data: { name: 'Meat', description: 'Fresh meat and poultry' } }),
    prisma.category.create({ data: { name: 'Beverages', description: 'Drinks and juices' } }),
    prisma.category.create({ data: { name: 'Grocery', description: 'Pantry staples' } }),
    prisma.category.create({ data: { name: 'Fruits', description: 'Fresh fruits' } }),
    prisma.category.create({ data: { name: 'Vegetables', description: 'Fresh vegetables' } }),
    prisma.category.create({ data: { name: 'Snacks', description: 'Chips, cookies, and more' } }),
  ]);

  console.log(`✅ Created ${categories.length} categories`);

  // Create brands
  const brands = await Promise.all([
    prisma.brand.create({ data: { name: 'Farm Fresh', description: 'Organic dairy products' } }),
    prisma.brand.create({ data: { name: 'Golden Grain', description: 'Premium baked goods' } }),
    prisma.brand.create({ data: { name: 'Premium Poultry', description: 'Quality chicken products' } }),
    prisma.brand.create({ data: { name: 'Citrus Valley', description: 'Fresh juices' } }),
    prisma.brand.create({ data: { name: 'Royal Grains', description: 'Premium rice and grains' } }),
  ]);

  console.log(`✅ Created ${brands.length} brands`);

  // Create products
  const products = await Promise.all([
    prisma.product.create({
      data: {
        name: 'Organic Milk 1L',
        sku: 'MLK-00001',
        barcode: '2000000000001',
        categoryId: categories[0].id,
        brandId: brands[0].id,
        unit: 'LITER',
        purchasePrice: 10,
        salePrice: 15,
        taxRate: 0,
        stockQuantity: 150,
        minStockLevel: 20,
        isFeatured: true,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Whole Wheat Bread',
        sku: 'BRD-00001',
        barcode: '2000000000002',
        categoryId: categories[1].id,
        brandId: brands[1].id,
        unit: 'PIECE',
        purchasePrice: 9,
        salePrice: 14,
        taxRate: 0,
        stockQuantity: 80,
        minStockLevel: 15,
        isFeatured: true,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Fresh Eggs (12 pack)',
        sku: 'EGG-00001',
        barcode: '2000000000003',
        categoryId: categories[0].id,
        brandId: brands[0].id,
        unit: 'PACK',
        purchasePrice: 11,
        salePrice: 16,
        taxRate: 0,
        stockQuantity: 200,
        minStockLevel: 30,
        isFeatured: true,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Chicken Breast 1kg',
        sku: 'CHK-00001',
        barcode: '2000000000004',
        categoryId: categories[2].id,
        brandId: brands[2].id,
        unit: 'KILOGRAM',
        purchasePrice: 22,
        salePrice: 30,
        taxRate: 0,
        stockQuantity: 8,
        minStockLevel: 10,
        isFeatured: true,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Orange Juice 2L',
        sku: 'OJ-00001',
        barcode: '2000000000005',
        categoryId: categories[3].id,
        brandId: brands[3].id,
        unit: 'LITER',
        purchasePrice: 10,
        salePrice: 15,
        taxRate: 0,
        stockQuantity: 100,
        minStockLevel: 25,
        isFeatured: true,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Basmati Rice 5kg',
        sku: 'RCE-00001',
        barcode: '2000000000006',
        categoryId: categories[4].id,
        brandId: brands[4].id,
        unit: 'KILOGRAM',
        purchasePrice: 18,
        salePrice: 25,
        taxRate: 0,
        stockQuantity: 75,
        minStockLevel: 20,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Olive Oil 1L',
        sku: 'OIL-00001',
        barcode: '2000000000007',
        categoryId: categories[4].id,
        unit: 'LITER',
        purchasePrice: 12,
        salePrice: 18.50,
        taxRate: 0,
        stockQuantity: 60,
        minStockLevel: 15,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Tomato Sauce 500ml',
        sku: 'SCE-00001',
        barcode: '2000000000008',
        categoryId: categories[4].id,
        unit: 'BOTTLE',
        purchasePrice: 5,
        salePrice: 8,
        taxRate: 0,
        stockQuantity: 120,
        minStockLevel: 25,
      },
    }),
  ]);

  console.log(`✅ Created ${products.length} products`);

  // Create customers
  const customers = await Promise.all([
    prisma.customer.create({
      data: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@email.com',
        phone: '+1234567890',
        loyaltyPoints: 125,
        totalPurchases: 24,
        totalSpent: 1250.50,
      },
    }),
    prisma.customer.create({
      data: {
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane@email.com',
        phone: '+1234567891',
        loyaltyPoints: 89,
        totalPurchases: 15,
        totalSpent: 890.25,
      },
    }),
    prisma.customer.create({
      data: {
        firstName: 'Mike',
        lastName: 'Johnson',
        email: 'mike@email.com',
        phone: '+1234567892',
        loyaltyPoints: 210,
        totalPurchases: 38,
        totalSpent: 2100,
      },
    }),
  ]);

  console.log(`✅ Created ${customers.length} customers`);

  // Create suppliers
  const suppliers = await Promise.all([
    prisma.supplier.create({
      data: {
        name: 'Farm Fresh Dairy',
        contactName: 'Robert Green',
        email: 'contact@farmfresh.com',
        phone: '+1234567890',
      },
    }),
    prisma.supplier.create({
      data: {
        name: 'Golden Grain Bakery',
        contactName: 'Lisa White',
        email: 'orders@goldengrain.com',
        phone: '+1234567891',
      },
    }),
    prisma.supplier.create({
      data: {
        name: 'Premium Poultry Co.',
        contactName: 'David Brown',
        email: 'sales@premiumpoultry.com',
        phone: '+1234567892',
      },
    }),
  ]);

  console.log(`✅ Created ${suppliers.length} suppliers`);

  // Create system settings
  const settings = await Promise.all([
    prisma.systemSetting.create({ data: { key: 'storeName', value: 'SuperMarket Pro', description: 'Store display name', isPublic: true } }),
    prisma.systemSetting.create({ data: { key: 'currency', value: 'USD', description: 'Default currency', isPublic: true } }),
    prisma.systemSetting.create({ data: { key: 'currencySymbol', value: '$', description: 'Currency symbol', isPublic: true } }),
    prisma.systemSetting.create({ data: { key: 'taxRate', value: '10', description: 'Default tax rate (%)', isPublic: true } }),
    prisma.systemSetting.create({ data: { key: 'lowStockThreshold', value: '10', description: 'Low stock alert threshold', isPublic: false } }),
  ]);

  console.log(`✅ Created ${settings.length} system settings`);

  console.log('\n✨ Database seeded successfully!');
  console.log('\n📋 Demo Credentials:');
  console.log('   Super Admin: admin@store.com / admin123');
  console.log('   Admin: manager@store.com / admin123');
  console.log('   Cashier: cashier@store.com / admin123');
  console.log('   Inventory: inventory@store.com / admin123');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
