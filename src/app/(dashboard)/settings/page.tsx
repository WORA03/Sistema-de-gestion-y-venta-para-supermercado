'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { useTheme } from 'next-themes';
import { useToast } from '@/hooks/use-toast';
import { useLanguageStore } from '@/stores/language-store';
import {
  Store,
  Palette,
  Bell,
  Shield,
  Database,
  Sun,
  Moon,
  Monitor,
  Save,
} from 'lucide-react';

export default function SettingsPage() {
  const { toast } = useToast();
  const { t } = useLanguageStore();
  const { theme, setTheme } = useTheme();
  const [storeName, setStoreName] = useState('SuperMarket Pro');
  const [storeAddress, setStoreAddress] = useState('123 Main Street, City');
  const [storePhone, setStorePhone] = useState('+1 234 567 8900');
  const [currency, setCurrency] = useState('USD');
  const [taxRate, setTaxRate] = useState('10');
  const [lowStockThreshold, setLowStockThreshold] = useState('10');

  const handleSave = () => {
    toast({
      variant: 'success',
      title: t('settingsSaved'),
      description: t('settingsUpdatedSuccess'),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('settings')}</h1>
        <p className="text-muted-foreground mt-1">{t('manageSystemPreferences')}</p>
      </div>

      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general" className="flex items-center gap-2">
            <Store className="h-4 w-4" />
            {t('general')}
          </TabsTrigger>
          <TabsTrigger value="appearance" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            {t('appearance')}
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            {t('notifications')}
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            {t('security')}
          </TabsTrigger>
          <TabsTrigger value="backup" className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            {t('backup')}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('storeInformation')}</CardTitle>
              <CardDescription>{t('configureStoreDetails')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>{t('storeName')}</Label>
                  <Input value={storeName} onChange={(e) => setStoreName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>{t('phone')}</Label>
                  <Input value={storePhone} onChange={(e) => setStorePhone(e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>{t('address')}</Label>
                <Input value={storeAddress} onChange={(e) => setStoreAddress(e.target.value)} />
              </div>
              <Separator />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label>{t('currency')}</Label>
                  <Input value={currency} onChange={(e) => setCurrency(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>{t('taxRate')} (%)</Label>
                  <Input type="number" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>{t('lowStockThreshold')}</Label>
                  <Input type="number" value={lowStockThreshold} onChange={(e) => setLowStockThreshold(e.target.value)} />
                </div>
              </div>
              <Button onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                {t('saveChanges')}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('theme')}</CardTitle>
              <CardDescription>{t('customizeAppearance')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: 'light', label: t('light'), icon: Sun },
                  { value: 'dark', label: t('dark'), icon: Moon },
                  { value: 'system', label: t('system'), icon: Monitor },
                ].map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.value}
                      onClick={() => setTheme(t.value)}
                      className={`p-6 rounded-xl border-2 smooth-transition flex flex-col items-center gap-3 ${
                        theme === t.value
                          ? 'border-primary bg-primary/5'
                          : 'border-muted hover:border-primary/50'
                      }`}
                    >
                      <Icon className="h-8 w-8" />
                      <span className="font-medium">{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('notificationPreferences')}</CardTitle>
              <CardDescription>{t('configureNotifications')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { label: t('lowStockAlerts'), description: t('lowStockAlertsDesc'), defaultChecked: true },
                { label: t('expiredProductAlerts'), description: t('expiredProductAlertsDesc'), defaultChecked: true },
                { label: t('salesNotifications'), description: t('salesNotificationsDesc'), defaultChecked: false },
                { label: t('dailySummary'), description: t('dailySummaryDesc'), defaultChecked: true },
                { label: t('emailNotifications'), description: t('emailNotificationsDesc'), defaultChecked: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <Switch defaultChecked={item.defaultChecked} />
                </div>
              ))}
              <Button onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                {t('savePreferences')}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('securitySettings')}</CardTitle>
              <CardDescription>{t('manageSecurity')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>{t('currentPassword')}</Label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <Label>{t('newPassword')}</Label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <Label>{t('confirmNewPassword')}</Label>
                  <Input type="password" />
                </div>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{t('twoFactorAuth')}</p>
                  <p className="text-sm text-muted-foreground">{t('twoFactorAuthDesc')}</p>
                </div>
                <Switch />
              </div>
              <Button onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                {t('updateSecurity')}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="backup" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('databaseBackup')}</CardTitle>
              <CardDescription>{t('manageBackups')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 rounded-xl bg-muted">
                <p className="font-medium">{t('lastBackup')}</p>
                <p className="text-sm text-muted-foreground mt-1">{t('lastBackupTime')}</p>
              </div>
              <div className="flex gap-4">
                <Button>
                  <Database className="h-4 w-4 mr-2" />
                  {t('createBackupNow')}
                </Button>
                <Button variant="outline">{t('restoreFromBackup')}</Button>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{t('automaticBackups')}</p>
                  <p className="text-sm text-muted-foreground">{t('automaticBackupsDesc')}</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
