'use client';

import { Input } from '@/components/ui/input';
import { Search, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { formatCurrency } from '@/lib/utils';
import { useLanguageStore } from '@/stores/language-store';

interface ProductSearchProps {
  onSelect: (product: { id: string; name: string; sku: string; salePrice: number; stockQuantity: number }) => void;
}

const mockProducts = [
  { id: '1', name: 'Organic Milk 1L', sku: 'MLK-001', barcode: '2000000000001', salePrice: 15.00, stockQuantity: 150 },
  { id: '2', name: 'Whole Wheat Bread', sku: 'BRD-001', barcode: '2000000000002', salePrice: 14.00, stockQuantity: 80 },
  { id: '3', name: 'Fresh Eggs (12 pack)', sku: 'EGG-001', barcode: '2000000000003', salePrice: 16.00, stockQuantity: 200 },
  { id: '4', name: 'Chicken Breast 1kg', sku: 'CHK-001', barcode: '2000000000004', salePrice: 30.00, stockQuantity: 50 },
  { id: '5', name: 'Orange Juice 2L', sku: 'OJ-001', barcode: '2000000000005', salePrice: 15.00, stockQuantity: 100 },
  { id: '6', name: 'Basmati Rice 5kg', sku: 'RCE-001', barcode: '2000000000006', salePrice: 25.00, stockQuantity: 75 },
  { id: '7', name: 'Olive Oil 1L', sku: 'OIL-001', barcode: '2000000000007', salePrice: 18.50, stockQuantity: 60 },
  { id: '8', name: 'Tomato Sauce 500ml', sku: 'SCE-001', barcode: '2000000000008', salePrice: 8.00, stockQuantity: 120 },
];

export function ProductSearch({ onSelect }: ProductSearchProps) {
  const { t } = useLanguageStore();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredProducts = mockProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.sku.toLowerCase().includes(query.toLowerCase()) ||
      p.barcode.includes(query)
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    const handleBarcodeScan = (e: KeyboardEvent) => {
      // Barcode scanners typically send keys rapidly and end with Enter
      if (e.key === 'Enter' && query.length >= 8) {
        e.preventDefault();
        const scannedProduct = mockProducts.find(p => p.barcode === query);
        if (scannedProduct) {
          handleSelect(scannedProduct);
        } else {
          // Barcode not found, clear the input
          setQuery('');
          setIsOpen(false);
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keydown', handleBarcodeScan);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keydown', handleBarcodeScan);
    };
  }, [query]);

  const handleSelect = (product: typeof mockProducts[0]) => {
    onSelect(product);
    setQuery('');
    setIsOpen(false);
    setSelectedIndex(0);
  };

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input
        ref={inputRef}
        placeholder={t('search') + ' ' + t('products') + '... (Press / or ' + t('scanBarcode') + ')'}
        className="pl-10 pr-10"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setIsOpen(true);
          setSelectedIndex(0);
        }}
        onFocus={() => setIsOpen(true)}
      />
      {query && (
        <button
          className="absolute right-3 top-1/2 -translate-y-1/2"
          onClick={() => {
            setQuery('');
            setIsOpen(false);
          }}
        >
          <X className="h-4 w-4 text-muted-foreground" />
        </button>
      )}

      {isOpen && query && filteredProducts.length > 0 && (
        <div className="absolute z-50 w-full mt-2 bg-card border rounded-xl shadow-lg max-h-80 overflow-y-auto">
          {filteredProducts.map((product, index) => (
            <button
              key={product.id}
              className={`w-full px-4 py-3 flex items-center justify-between text-left hover:bg-muted smooth-transition ${
                index === selectedIndex ? 'bg-muted' : ''
              }`}
              onClick={() => handleSelect(product)}
              onMouseEnter={() => setSelectedIndex(index)}
            >
              <div>
                <p className="font-medium text-sm">{product.name}</p>
                <p className="text-xs text-muted-foreground">SKU: {product.sku} | Barcode: {product.barcode}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-sm">{formatCurrency(product.salePrice)}</p>
                <p className="text-xs text-muted-foreground">{product.stockQuantity} {t('inStock')}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
