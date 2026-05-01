'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import type { CartItem } from '@/types';
import { useLanguageStore } from '@/stores/language-store';

interface CartItemsProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export function CartItems({ items, onUpdateQuantity, onRemove }: CartItemsProps) {
  const { t } = useLanguageStore();
  
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.productId} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">{item.name}</p>
            <p className="text-xs text-muted-foreground">{formatCurrency(item.salePrice)} {t('each')}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-7 w-7 rounded-lg"
              onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <Input
              type="number"
              value={item.quantity}
              onChange={(e) => onUpdateQuantity(item.productId, parseInt(e.target.value) || 1)}
              className="h-7 w-14 text-center text-sm"
              min={1}
              max={item.maxStock}
            />
            <Button
              variant="outline"
              size="icon"
              className="h-7 w-7 rounded-lg"
              onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
          <div className="text-right min-w-[80px]">
            <p className="font-semibold text-sm">{formatCurrency(item.salePrice * item.quantity)}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-destructive hover:text-destructive"
            onClick={() => onRemove(item.productId)}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      ))}
    </div>
  );
}
