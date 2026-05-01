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
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Search, FileText } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const mockPurchases = [
  { id: '1', purchaseNumber: 'PO-240101-001', supplier: 'Farm Fresh Dairy', totalAmount: 2500, paymentStatus: 'COMPLETED' as const, createdAt: new Date(Date.now() - 86400000 * 2) },
  { id: '2', purchaseNumber: 'PO-240101-002', supplier: 'Golden Grain Bakery', totalAmount: 1200, paymentStatus: 'PENDING' as const, createdAt: new Date(Date.now() - 86400000 * 3) },
  { id: '3', purchaseNumber: 'PO-240101-003', supplier: 'Premium Poultry Co.', totalAmount: 3800, paymentStatus: 'COMPLETED' as const, createdAt: new Date(Date.now() - 86400000 * 5) },
  { id: '4', purchaseNumber: 'PO-240101-004', supplier: 'Citrus Valley Juices', totalAmount: 800, paymentStatus: 'COMPLETED' as const, createdAt: new Date(Date.now() - 86400000 * 7) },
  { id: '5', purchaseNumber: 'PO-240101-005', supplier: 'Royal Grains Ltd.', totalAmount: 4500, paymentStatus: 'PENDING' as const, createdAt: new Date(Date.now() - 86400000 * 10) },
];

export default function PurchasesPage() {
  const { toast } = useToast();
  const { t } = useLanguageStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredPurchases = mockPurchases.filter(
    (p) =>
      p.purchaseNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.supplier.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('purchases')}</h1>
          <p className="text-muted-foreground mt-1">Track and manage purchase orders</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              {t('newPurchase')}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{t('newPurchaseOrder')}</DialogTitle>
              <DialogDescription>{t('createNewPurchaseOrder')}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>{t('supplier')}</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder={t('selectSupplier')} /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Farm Fresh Dairy</SelectItem>
                    <SelectItem value="2">Golden Grain Bakery</SelectItem>
                    <SelectItem value="3">Premium Poultry Co.</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t('notes')}</Label>
                <Input placeholder={t('purchaseNotes')} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>{t('cancel')}</Button>
              <Button onClick={() => { setIsDialogOpen(false); toast({ variant: 'success', title: 'Purchase created' }); }}>{t('createPurchase')}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">{t('totalPurchases')}</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{mockPurchases.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">Total Amount</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatCurrency(mockPurchases.reduce((sum, p) => sum + p.totalAmount, 0))}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">{t('completed')}</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">{mockPurchases.filter((p) => p.paymentStatus === 'COMPLETED').length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">{t('pending')}</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-amber-600">{mockPurchases.filter((p) => p.paymentStatus === 'PENDING').length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Purchases Table */}
      <Card>
        <CardHeader className="pb-3">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder={t('search') + ' ' + t('purchases') + '...'} className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('poNumber')}</TableHead>
                <TableHead>{t('supplier')}</TableHead>
                <TableHead>{t('amount')}</TableHead>
                <TableHead>{t('paymentStatus')}</TableHead>
                <TableHead>{t('date')}</TableHead>
                <TableHead className="text-right">{t('actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPurchases.map((purchase) => (
                <TableRow key={purchase.id}>
                  <TableCell className="font-mono">{purchase.purchaseNumber}</TableCell>
                  <TableCell>{purchase.supplier}</TableCell>
                  <TableCell className="font-semibold">{formatCurrency(purchase.totalAmount)}</TableCell>
                  <TableCell>
                    <Badge variant={purchase.paymentStatus === 'COMPLETED' ? 'success' : 'warning'} className="text-xs">
                      {purchase.paymentStatus.toLowerCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(purchase.createdAt)}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <FileText className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
