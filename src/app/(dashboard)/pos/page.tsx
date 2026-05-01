'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Search, Plus, Minus, Trash2, CreditCard, Banknote, QrCode, Calculator } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useLanguageStore } from '@/stores/language-store';
import { usePOSCart } from '@/store/pos-store';
import { ProductSearch } from '@/components/pos/product-search';
import { CartItems } from '@/components/pos/cart-items';
import { PaymentModal } from '@/components/pos/payment-modal';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Mock products for demonstration
const mockProducts = [
  { id: '1', name: 'Organic Milk 1L', sku: 'MLK-001', barcode: '2000000000001', salePrice: 15.00, taxRate: 0, stockQuantity: 150 },
  { id: '2', name: 'Whole Wheat Bread', sku: 'BRD-001', barcode: '2000000000002', salePrice: 14.00, taxRate: 0, stockQuantity: 80 },
  { id: '3', name: 'Fresh Eggs (12 pack)', sku: 'EGG-001', barcode: '2000000000003', salePrice: 16.00, taxRate: 0, stockQuantity: 200 },
  { id: '4', name: 'Chicken Breast 1kg', sku: 'CHK-001', barcode: '2000000000004', salePrice: 30.00, taxRate: 0, stockQuantity: 50 },
  { id: '5', name: 'Orange Juice 2L', sku: 'OJ-001', barcode: '2000000000005', salePrice: 15.00, taxRate: 0, stockQuantity: 100 },
  { id: '6', name: 'Basmati Rice 5kg', sku: 'RCE-001', barcode: '2000000000006', salePrice: 25.00, taxRate: 0, stockQuantity: 75 },
  { id: '7', name: 'Olive Oil 1L', sku: 'OIL-001', barcode: '2000000000007', salePrice: 18.50, taxRate: 0, stockQuantity: 60 },
  { id: '8', name: 'Tomato Sauce 500ml', sku: 'SCE-001', barcode: '2000000000008', salePrice: 8.00, taxRate: 0, stockQuantity: 120 },
];

export default function POSPage() {
  const { toast } = useToast();
  const { t } = useLanguageStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    subtotal,
    taxAmount,
    discount,
    totalAmount,
    setDiscount,
  } = usePOSCart();

  const filteredProducts = mockProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.barcode?.includes(searchQuery)
  );

  const handleAddToCart = (product: typeof mockProducts[0]) => {
    addItem({
      productId: product.id,
      name: product.name,
      sku: product.sku,
      barcode: product.barcode,
      salePrice: product.salePrice,
      taxRate: product.taxRate,
      discount: 0,
      quantity: 1,
      maxStock: product.stockQuantity,
    });
  };

  const handlePayment = (method: string) => {
    toast({
      variant: 'success',
      title: 'Payment Successful!',
      description: `Sale completed via ${method}. Receipt has been generated.`,
    });
    clearCart();
    setShowPaymentModal(false);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col lg:flex-row gap-6">
      {/* Left Side - Products */}
      <div className="flex-1 flex flex-col gap-4">
        {/* Search and filters */}
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t('search') + ' ' + t('products') + ' by name, SKU, or barcode...'}
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder={t('category')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="dairy">Dairy</SelectItem>
              <SelectItem value="bakery">Bakery</SelectItem>
              <SelectItem value="meat">Meat</SelectItem>
              <SelectItem value="beverages">Beverages</SelectItem>
              <SelectItem value="grocery">Grocery</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Products Grid */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <Card
                key={product.id}
                className="cursor-pointer hover:border-primary smooth-transition group"
                onClick={() => handleAddToCart(product)}
              >
                <CardContent className="p-4">
                  <div className="aspect-square rounded-xl bg-muted/50 mb-3 flex items-center justify-center">
                    <span className="text-2xl">📦</span>
                  </div>
                  <h3 className="font-medium text-sm truncate">{product.name}</h3>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-bold text-primary">{formatCurrency(product.salePrice)}</span>
                    <Badge variant={product.stockQuantity > 10 ? 'outline' : 'destructive'} className="text-[10px]">
                      {product.stockQuantity} {t('inStock')}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Cart */}
      <Card className="w-full lg:w-96 flex flex-col">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">{t('cart')}</CardTitle>
            {items.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearCart} className="text-destructive">
                <Trash2 className="h-4 w-4 mr-1" />
                {t('clear')}
              </Button>
            )}
          </div>
        </CardHeader>
        <Separator />

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingCartIcon className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">{t('cart')} {t('empty')}</p>
              <p className="text-sm text-muted-foreground">Scan or select {t('products')} to add</p>
            </div>
          ) : (
            <CartItems
              items={items}
              onUpdateQuantity={updateQuantity}
              onRemove={removeItem}
            />
          )}
        </div>

        <Separator />

        {/* Cart Summary */}
        <div className="p-4 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t('subtotal')}</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t('tax')}</span>
              <span>{formatCurrency(taxAmount)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>{t('discount')}</span>
                <span>-{formatCurrency(discount)}</span>
              </div>
            )}
            <Separator />
            <div className="flex justify-between text-lg font-bold">
              <span>{t('total')}</span>
              <span className="text-primary">{formatCurrency(totalAmount)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-12" onClick={() => setShowPaymentModal(true)}>
              <CreditCard className="h-4 w-4 mr-2" />
              Card
            </Button>
            <Button className="h-12" onClick={() => setShowPaymentModal(true)}>
              <Banknote className="h-4 w-4 mr-2" />
              Cash
            </Button>
          </div>
        </div>
      </Card>

      {/* Payment Modal */}
      <PaymentModal
        open={showPaymentModal}
        onOpenChange={setShowPaymentModal}
        totalAmount={totalAmount}
        onPayment={handlePayment}
      />
    </div>
  );
}

function ShoppingCartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}
