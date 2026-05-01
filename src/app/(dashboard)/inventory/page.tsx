'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguageStore } from '@/stores/language-store';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Search, Package, AlertTriangle, Plus, ArrowDownUp } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const mockInventory = [
  { id: '1', name: 'Organic Milk 1L', sku: 'MLK-001', category: 'Dairy', stockQuantity: 150, minStockLevel: 20, purchasePrice: 10, lastRestocked: new Date(Date.now() - 86400000 * 2) },
  { id: '2', name: 'Whole Wheat Bread', sku: 'BRD-001', category: 'Bakery', stockQuantity: 80, minStockLevel: 15, purchasePrice: 9, lastRestocked: new Date(Date.now() - 86400000 * 5) },
  { id: '3', name: 'Fresh Eggs (12 pack)', sku: 'EGG-001', category: 'Dairy', stockQuantity: 200, minStockLevel: 30, purchasePrice: 11, lastRestocked: new Date(Date.now() - 86400000 * 1) },
  { id: '4', name: 'Chicken Breast 1kg', sku: 'CHK-001', category: 'Meat', stockQuantity: 8, minStockLevel: 10, purchasePrice: 22, lastRestocked: new Date(Date.now() - 86400000 * 7) },
  { id: '5', name: 'Orange Juice 2L', sku: 'OJ-001', category: 'Beverages', stockQuantity: 100, minStockLevel: 25, purchasePrice: 10, lastRestocked: new Date(Date.now() - 86400000 * 3) },
];

export default function InventoryPage() {
  const { toast } = useToast();
  const { t } = useLanguageStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdjustDialogOpen, setIsAdjustDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<typeof mockInventory[0] | null>(null);
  const [adjustmentQty, setAdjustmentQty] = useState('');
  const [adjustmentReason, setAdjustmentReason] = useState('');

  const filteredInventory = mockInventory.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const lowStockItems = filteredInventory.filter((item) => item.stockQuantity <= item.minStockLevel);
  const totalValue = mockInventory.reduce((sum, item) => sum + item.purchasePrice * item.stockQuantity, 0);

  const handleAdjustment = () => {
    if (!selectedProduct || !adjustmentQty) return;

    toast({
      variant: 'success',
      title: 'Inventory adjusted',
      description: `Stock for ${selectedProduct.name} has been updated.`,
    });
    setIsAdjustDialogOpen(false);
    setAdjustmentQty('');
    setAdjustmentReason('');
    setSelectedProduct(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('inventory')}</h1>
        <p className="text-muted-foreground mt-1">Track and manage your stock levels</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">{t('totalProducts')}</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{mockInventory.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">Total Stock Value</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatCurrency(totalValue)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">{t('lowStockAlert')}</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-amber-600">{lowStockItems.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">Out of Stock</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-destructive">0</p>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock Alerts */}
      {lowStockItems.length > 0 && (
        <Card className="border-amber-200 dark:border-amber-900">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-600">
              <AlertTriangle className="h-5 w-5" />
              {t('lowStockAlert')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {lowStockItems.map((item) => (
                <Badge key={item.id} variant="warning" className="px-3 py-1">
                  {item.name}: {item.stockQuantity} remaining
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Inventory Table */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder={t('search') + ' ' + t('inventory') + '...'} className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('product')}</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>{t('category')}</TableHead>
                <TableHead>{t('stock')}</TableHead>
                <TableHead>{t('minLevel')}</TableHead>
                <TableHead>{t('value')}</TableHead>
                <TableHead>{t('lastRestocked')}</TableHead>
                <TableHead className="text-right">{t('actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInventory.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        <Package className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <span className="font-medium">{item.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{item.sku}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold ${item.stockQuantity <= item.minStockLevel ? 'text-amber-600' : ''}`}>
                        {item.stockQuantity}
                      </span>
                      {item.stockQuantity <= item.minStockLevel && (
                        <Badge variant="destructive" className="text-[10px]">Low</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{item.minStockLevel}</TableCell>
                  <TableCell>{formatCurrency(item.purchasePrice * item.stockQuantity)}</TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(item.lastRestocked)}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => { setSelectedProduct(item); setIsAdjustDialogOpen(true); }}
                    >
                      <ArrowDownUp className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Adjustment Dialog */}
      <Dialog open={isAdjustDialogOpen} onOpenChange={setIsAdjustDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Adjust Stock</DialogTitle>
            <DialogDescription>
              Adjust stock quantity for {selectedProduct?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-muted">
              <p className="text-sm text-muted-foreground">Current Stock</p>
              <p className="text-2xl font-bold">{selectedProduct?.stockQuantity}</p>
            </div>
            <div className="space-y-2">
              <Label>Adjustment Quantity (+/-)</Label>
              <Input
                type="number"
                value={adjustmentQty}
                onChange={(e) => setAdjustmentQty(e.target.value)}
                placeholder="Enter quantity (use - for reduction)"
              />
            </div>
            <div className="space-y-2">
              <Label>Reason</Label>
              <Textarea
                value={adjustmentReason}
                onChange={(e) => setAdjustmentReason(e.target.value)}
                placeholder="Enter reason for adjustment..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAdjustDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleAdjustment}>Apply Adjustment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
