'use client';

import { formatCurrency, formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { useLanguageStore } from '@/stores/language-store';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface RecentSalesTableProps {
  sales: Array<{
    id: string;
    invoiceNumber: string;
    customerName?: string;
    totalAmount: number;
    status: string;
    createdAt: Date;
  }>;
}

export function RecentSalesTable({ sales }: RecentSalesTableProps) {
  const { t } = useLanguageStore();
  
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t('invoice')}</TableHead>
          <TableHead>{t('customer')}</TableHead>
          <TableHead>{t('amount')}</TableHead>
          <TableHead>{t('status')}</TableHead>
          <TableHead>{t('date')}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sales.map((sale) => (
          <TableRow key={sale.id}>
            <TableCell className="font-medium">{sale.invoiceNumber}</TableCell>
            <TableCell>{sale.customerName}</TableCell>
            <TableCell>{formatCurrency(sale.totalAmount)}</TableCell>
            <TableCell>
              <Badge variant="success" className="text-xs">
                {sale.status.toLowerCase()}
              </Badge>
            </TableCell>
            <TableCell className="text-muted-foreground">
              {formatDate(sale.createdAt, 'short')}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
