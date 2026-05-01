'use client';

import { formatCurrency } from '@/lib/utils';
import { useLanguageStore } from '@/stores/language-store';

interface TopProductsListProps {
  products: Array<{
    id: string;
    name: string;
    quantity: number;
    revenue: number;
  }>;
}

export function TopProductsList({ products }: TopProductsListProps) {
  const { t } = useLanguageStore();
  const maxRevenue = Math.max(...products.map((p) => p.revenue));

  return (
    <div className="space-y-4">
      {products.map((product, index) => (
        <div key={product.id} className="flex items-center gap-4">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted text-sm font-semibold">
            {index + 1}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{product.name}</p>
            <div className="mt-1 h-2 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-primary smooth-transition"
                style={{ width: `${(product.revenue / maxRevenue) * 100}%` }}
              />
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold">{formatCurrency(product.revenue)}</p>
            <p className="text-xs text-muted-foreground">{product.quantity} {t('sold')}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
