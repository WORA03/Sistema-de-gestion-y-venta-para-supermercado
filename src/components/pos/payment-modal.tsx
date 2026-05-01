'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatCurrency } from '@/lib/utils';
import { CreditCard, Banknote, Wallet, Receipt, Check } from 'lucide-react';
import { useLanguageStore } from '@/stores/language-store';

interface PaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  totalAmount: number;
  onPayment: (method: string) => void;
}

export function PaymentModal({ open, onOpenChange, totalAmount, onPayment }: PaymentModalProps) {
  const { t } = useLanguageStore();
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [amountPaid, setAmountPaid] = useState(totalAmount.toString());
  const [showSuccess, setShowSuccess] = useState(false);

  const amountPaidNum = parseFloat(amountPaid) || 0;
  const change = amountPaidNum - totalAmount;

  const handlePayment = () => {
    if (paymentMethod === 'cash' && amountPaidNum < totalAmount) return;

    setShowSuccess(true);
    setTimeout(() => {
      onPayment(paymentMethod);
      setShowSuccess(false);
    }, 1500);
  };

  if (showSuccess) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md text-center">
          <div className="flex flex-col items-center py-8">
            <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">{t('paymentSuccessful')}</h2>
            <p className="text-muted-foreground">{t('transactionCompleted')}</p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t('processPayment')}</DialogTitle>
        </DialogHeader>

        <div className="text-center mb-6">
          <p className="text-sm text-muted-foreground">{t('total')} {t('amount')}</p>
          <p className="text-4xl font-bold text-primary mt-1">{formatCurrency(totalAmount)}</p>
        </div>

        <Tabs value={paymentMethod} onValueChange={setPaymentMethod}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="cash" className="flex items-center gap-2">
              <Banknote className="h-4 w-4" />
              {t('cash')}
            </TabsTrigger>
            <TabsTrigger value="card" className="flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              {t('card')}
            </TabsTrigger>
            <TabsTrigger value="mobile" className="flex items-center gap-2">
              <Wallet className="h-4 w-4" />
              {t('mobile')}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="cash" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label>{t('amountReceived')}</Label>
              <Input
                type="number"
                value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)}
                className="text-2xl font-bold"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[20, 50, 100, 200, 500].map((amount) => (
                <Button
                  key={amount}
                  variant="outline"
                  onClick={() => setAmountPaid(amount.toString())}
                >
                  ${amount}
                </Button>
              ))}
            </div>
            {change >= 0 && (
              <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20 text-center">
                <p className="text-sm text-green-600">{t('change')}</p>
                <p className="text-2xl font-bold text-green-600">{formatCurrency(change)}</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="card" className="space-y-4 mt-4">
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <CreditCard className="h-16 w-16 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">{t('insertOrSwipeCard')}</p>
            </div>
          </TabsContent>

          <TabsContent value="mobile" className="space-y-4 mt-4">
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Receipt className="h-16 w-16 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">{t('scanQRCodeToPay')}</p>
            </div>
          </TabsContent>
        </Tabs>

        <Button className="w-full mt-4" size="lg" onClick={handlePayment}>
          <Check className="h-4 w-4 mr-2" />
          {t('completePayment')}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
