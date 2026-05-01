'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { formatCurrency, formatDate } from '@/lib/utils';
import { useLanguageStore } from '@/stores/language-store';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import { Download, FileSpreadsheet, FileText, Printer, Calendar } from 'lucide-react';

const revenueData = [
  { month: 'Jan', revenue: 45000, profit: 12000, expenses: 33000 },
  { month: 'Feb', revenue: 52000, profit: 15000, expenses: 37000 },
  { month: 'Mar', revenue: 48000, profit: 13500, expenses: 34500 },
  { month: 'Apr', revenue: 61000, profit: 18000, expenses: 43000 },
  { month: 'May', revenue: 55000, profit: 16000, expenses: 39000 },
  { month: 'Jun', revenue: 68000, profit: 21000, expenses: 47000 },
];

const categoryData = [
  { name: 'Dairy', value: 35 },
  { name: 'Bakery', value: 25 },
  { name: 'Meat', value: 20 },
  { name: 'Beverages', value: 12 },
  { name: 'Grocery', value: 8 },
];

const COLORS = ['#16a34a', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function ReportsPage() {
  const { t } = useLanguageStore();
  const [dateRange, setDateRange] = useState('month');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('reportsAnalytics')}</h1>
          <p className="text-muted-foreground mt-1">{t('businessInsightsDesc')}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Last 30 days
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            {t('export')}
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">{t('totalRevenue')}</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">$329,000</p>
            <p className="text-xs text-green-600 mt-1">+18.2% from last period</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">{t('totalProfit')}</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">$95,500</p>
            <p className="text-xs text-green-600 mt-1">+15.4% from last period</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">{t('totalExpenses')}</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">$233,500</p>
            <p className="text-xs text-red-600 mt-1">+12.1% from last period</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">{t('profitMargin')}</p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">29%</p>
            <p className="text-xs text-green-600 mt-1">+2.3% from last period</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for different reports */}
      <Tabs defaultValue="sales">
        <TabsList>
          <TabsTrigger value="sales">{t('salesReport')}</TabsTrigger>
          <TabsTrigger value="inventory">{t('inventoryReport')}</TabsTrigger>
          <TabsTrigger value="profit">{t('profitAnalysis')}</TabsTrigger>
          <TabsTrigger value="tax">{t('taxReport')}</TabsTrigger>
        </TabsList>

        <TabsContent value="sales" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>{t('monthlyRevenueTrend')}</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="month" fontSize={12} tickLine={false} axisLine={false} className="fill-muted-foreground" />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} className="fill-muted-foreground" />
                    <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '12px' }} formatter={(v: number) => `$${v.toLocaleString()}`} />
                    <Legend />
                    <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: 'hsl(var(--primary))' }} />
                    <Line type="monotone" dataKey="profit" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e' }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t('salesByCategory')}</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {categoryData.map((_entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Export options */}
          <Card>
            <CardHeader>
              <CardTitle>{t('exportReports')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-20">
                  <FileText className="h-6 w-6 mr-2" />
                  <div className="text-left">
                    <p className="font-medium">{t('pdfReport')}</p>
                    <p className="text-xs text-muted-foreground">{t('downloadAsPdf')}</p>
                  </div>
                </Button>
                <Button variant="outline" className="h-20">
                  <FileSpreadsheet className="h-6 w-6 mr-2" />
                  <div className="text-left">
                    <p className="font-medium">{t('excelExport')}</p>
                    <p className="text-xs text-muted-foreground">{t('downloadAsXlsx')}</p>
                  </div>
                </Button>
                <Button variant="outline" className="h-20">
                  <Printer className="h-6 w-6 mr-2" />
                  <div className="text-left">
                    <p className="font-medium">{t('printReport')}</p>
                    <p className="text-xs text-muted-foreground">{t('printDirectly')}</p>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('inventorySummary')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-muted">
                    <p className="text-sm text-muted-foreground">{t('totalProducts')}</p>
                    <p className="text-2xl font-bold">3,456</p>
                  </div>
                  <div className="p-4 rounded-xl bg-muted">
                    <p className="text-sm text-muted-foreground">{t('totalStockValue')}</p>
                    <p className="text-2xl font-bold">$125,000</p>
                  </div>
                  <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20">
                    <p className="text-sm text-amber-600">{t('lowStockItems')}</p>
                    <p className="text-2xl font-bold text-amber-600">23</p>
                  </div>
                  <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20">
                    <p className="text-sm text-red-600">{t('expiredItems')}</p>
                    <p className="text-2xl font-bold text-red-600">5</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profit" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('profitAnalysis')}</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" fontSize={12} tickLine={false} axisLine={false} className="fill-muted-foreground" />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} className="fill-muted-foreground" />
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '12px' }} formatter={(v: number) => `$${v.toLocaleString()}`} />
                  <Legend />
                  <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="profit" fill="#22c55e" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tax" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('taxReport')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-muted">
                    <p className="text-sm text-muted-foreground">{t('totalTaxCollected')}</p>
                    <p className="text-2xl font-bold">$18,500</p>
                  </div>
                  <div className="p-4 rounded-xl bg-muted">
                    <p className="text-sm text-muted-foreground">{t('taxRate')}</p>
                    <p className="text-2xl font-bold">10%</p>
                  </div>
                  <div className="p-4 rounded-xl bg-muted">
                    <p className="text-sm text-muted-foreground">{t('taxPeriod')}</p>
                    <p className="text-2xl font-bold">Q1 2024</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
