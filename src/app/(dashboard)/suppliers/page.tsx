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
import { Plus, Search, Truck, Mail, Phone, Edit } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const mockSuppliers = [
  { id: '1', name: 'Farm Fresh Dairy', contactName: 'Robert Green', email: 'contact@farmfresh.com', phone: '+1234567890', totalPurchases: 15000, status: 'ACTIVE' as const },
  { id: '2', name: 'Golden Grain Bakery', contactName: 'Lisa White', email: 'orders@goldengrain.com', phone: '+1234567891', totalPurchases: 8500, status: 'ACTIVE' as const },
  { id: '3', name: 'Premium Poultry Co.', contactName: 'David Brown', email: 'sales@premiumpoultry.com', phone: '+1234567892', totalPurchases: 22000, status: 'ACTIVE' as const },
  { id: '4', name: 'Citrus Valley Juices', contactName: 'Maria Garcia', email: 'info@citrusvalley.com', phone: '+1234567893', totalPurchases: 6200, status: 'ACTIVE' as const },
  { id: '5', name: 'Royal Grains Ltd.', contactName: 'James Wilson', email: 'orders@royalgrains.com', phone: '+1234567894', totalPurchases: 18500, status: 'INACTIVE' as const },
];

export default function SuppliersPage() {
  const { toast } = useToast();
  const { t } = useLanguageStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredSuppliers = mockSuppliers.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.contactName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('suppliers')}</h1>
          <p className="text-muted-foreground mt-1">Manage your supplier relationships</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              {t('addSupplier')}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{t('addNewSupplier')}</DialogTitle>
              <DialogDescription>{t('registerNewSupplier')}</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label>{t('companyName')}</Label>
                <Input placeholder={t('companyName')} />
              </div>
              <div className="space-y-2">
                <Label>{t('contactPerson')}</Label>
                <Input placeholder={t('contactName')} />
              </div>
              <div className="space-y-2">
                <Label>{t('email')}</Label>
                <Input type="email" placeholder="email@company.com" />
              </div>
              <div className="space-y-2">
                <Label>{t('phone')}</Label>
                <Input placeholder="+1234567890" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>{t('cancel')}</Button>
              <Button onClick={() => { setIsDialogOpen(false); toast({ variant: 'success', title: 'Supplier added' }); }}>{t('addSupplier')}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">{t('totalSuppliers')}</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{mockSuppliers.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">{t('activeSuppliers')}</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">{mockSuppliers.filter((s) => s.status === 'ACTIVE').length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">Total Purchases</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">${(mockSuppliers.reduce((sum, s) => sum + s.totalPurchases, 0) / 1000).toFixed(1)}k</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">{t('avgPurchase')}</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">${(mockSuppliers.reduce((sum, s) => sum + s.totalPurchases, 0) / mockSuppliers.length / 1000).toFixed(1)}k</p>
          </CardContent>
        </Card>
      </div>

      {/* Suppliers Table */}
      <Card>
        <CardHeader className="pb-3">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder={t('search') + ' ' + t('suppliers') + '...'} className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('supplier')}</TableHead>
                <TableHead>{t('contact')}</TableHead>
                <TableHead>{t('totalPurchases')}</TableHead>
                <TableHead>{t('status')}</TableHead>
                <TableHead className="text-right">{t('actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSuppliers.map((supplier) => (
                <TableRow key={supplier.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                        <Truck className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">{supplier.name}</p>
                        <p className="text-xs text-muted-foreground">{supplier.contactName}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-sm">
                        <Mail className="h-3 w-3 text-muted-foreground" />
                        <span className="text-muted-foreground">{supplier.email}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Phone className="h-3 w-3 text-muted-foreground" />
                        <span className="text-muted-foreground">{supplier.phone}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-semibold">${supplier.totalPurchases.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={supplier.status === 'ACTIVE' ? 'success' : 'secondary'} className="text-xs">
                      {supplier.status.toLowerCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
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
