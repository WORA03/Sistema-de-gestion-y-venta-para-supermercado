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
import { Plus, Search, Users, Mail, Phone, Edit } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const mockCustomers = [
  { id: '1', firstName: 'John', lastName: 'Doe', email: 'john@email.com', phone: '+1234567890', totalSpent: 1250.50, loyaltyPoints: 125, totalPurchases: 24, status: 'ACTIVE' as const },
  { id: '2', firstName: 'Jane', lastName: 'Smith', email: 'jane@email.com', phone: '+1234567891', totalSpent: 890.25, loyaltyPoints: 89, totalPurchases: 15, status: 'ACTIVE' as const },
  { id: '3', firstName: 'Mike', lastName: 'Johnson', email: 'mike@email.com', phone: '+1234567892', totalSpent: 2100.00, loyaltyPoints: 210, totalPurchases: 38, status: 'ACTIVE' as const },
  { id: '4', firstName: 'Sarah', lastName: 'Wilson', email: 'sarah@email.com', phone: '+1234567893', totalSpent: 450.75, loyaltyPoints: 45, totalPurchases: 8, status: 'ACTIVE' as const },
  { id: '5', firstName: 'Tom', lastName: 'Brown', email: 'tom@email.com', phone: '+1234567894', totalSpent: 3200.00, loyaltyPoints: 320, totalPurchases: 52, status: 'ACTIVE' as const },
];

export default function CustomersPage() {
  const { toast } = useToast();
  const { t } = useLanguageStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredCustomers = mockCustomers.filter(
    (c) =>
      `${c.firstName} ${c.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone?.includes(searchQuery)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('customers')}</h1>
          <p className="text-muted-foreground mt-1">Manage your customer database</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              {t('add')} {t('customer')}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Add New Customer</DialogTitle>
              <DialogDescription>Register a new customer to the system.</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label>{t('customerName')}</Label>
                <Input placeholder="John" />
              </div>
              <div className="space-y-2">
                <Label>Last Name</Label>
                <Input placeholder="Doe" />
              </div>
              <div className="space-y-2">
                <Label>{t('email')}</Label>
                <Input type="email" placeholder="john@email.com" />
              </div>
              <div className="space-y-2">
                <Label>{t('phone')}</Label>
                <Input placeholder="+1234567890" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>{t('cancel')}</Button>
              <Button onClick={() => { setIsDialogOpen(false); toast({ variant: 'success', title: 'Customer added' }); }}>{t('add')} {t('customer')}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">{t('totalCustomers')}</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{mockCustomers.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">Active Customers</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">{mockCustomers.filter((c) => c.status === 'ACTIVE').length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">{t('total')} {t('revenue')}</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatCurrency(mockCustomers.reduce((sum, c) => sum + c.totalSpent, 0))}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">Avg. Orders</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{Math.round(mockCustomers.reduce((sum, c) => sum + c.totalPurchases, 0) / mockCustomers.length)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Customers Table */}
      <Card>
        <CardHeader className="pb-3">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder={t('search') + ' ' + t('customers') + '...'} className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('customer')}</TableHead>
                <TableHead>{t('contact')}</TableHead>
                <TableHead>{t('totalSpent')}</TableHead>
                <TableHead>Loyalty Points</TableHead>
                <TableHead>{t('orders')}</TableHead>
                <TableHead>{t('status')}</TableHead>
                <TableHead className="text-right">{t('actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCustomers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Users className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{customer.firstName} {customer.lastName}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-sm">
                        <Mail className="h-3 w-3 text-muted-foreground" />
                        <span className="text-muted-foreground">{customer.email}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Phone className="h-3 w-3 text-muted-foreground" />
                        <span className="text-muted-foreground">{customer.phone}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-semibold">{formatCurrency(customer.totalSpent)}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-medium">{customer.loyaltyPoints} pts</Badge>
                  </TableCell>
                  <TableCell>{customer.totalPurchases}</TableCell>
                  <TableCell>
                    <Badge variant="success" className="text-xs">{customer.status.toLowerCase()}</Badge>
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
