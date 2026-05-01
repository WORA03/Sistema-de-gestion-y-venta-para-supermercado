'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { formatCurrency, formatDate, calculatePercentageChange } from '@/lib/utils';
import { useLanguageStore } from '@/stores/language-store';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Package,
  AlertTriangle,
  Users,
  ArrowRight,
} from 'lucide-react';
import { RevenueChart } from '@/components/dashboard/revenue-chart';
import { SalesOverviewChart } from '@/components/dashboard/sales-overview-chart';
import { RecentSalesTable } from '@/components/dashboard/recent-sales';
import { TopProductsList } from '@/components/dashboard/top-products';
import { getDashboardStats } from '@/actions/auth-actions';

interface DashboardData {
  totalSales: number;
  dailySales: number;
  monthlySales: number;
  totalProducts: number;
  lowStockProducts: number;
  totalCustomers: number;
  recentSales: Array<{
    id: string;
    invoiceNumber: string;
    customerName?: string;
    totalAmount: number;
    status: string;
    createdAt: Date;
  }>;
  topProducts: Array<{
    id: string;
    name: string;
    quantity: number;
    revenue: number;
  }>;
}

// Mock data for demonstration (will be replaced with real data from server)
const mockRevenueData = [
  { name: 'Mon', revenue: 4200, transactions: 45 },
  { name: 'Tue', revenue: 3800, transactions: 38 },
  { name: 'Wed', revenue: 5100, transactions: 52 },
  { name: 'Thu', revenue: 4600, transactions: 47 },
  { name: 'Fri', revenue: 6200, transactions: 65 },
  { name: 'Sat', revenue: 7800, transactions: 82 },
  { name: 'Sun', revenue: 5400, transactions: 56 },
];

const mockSalesData = [
  { name: 'Jan', sales: 12000 },
  { name: 'Feb', sales: 15000 },
  { name: 'Mar', sales: 18000 },
  { name: 'Apr', sales: 22000 },
  { name: 'May', sales: 19000 },
  { name: 'Jun', sales: 25000 },
  { name: 'Jul', sales: 28000 },
];

const mockRecentSales = [
  { id: '1', invoiceNumber: 'INV-240101-0001', customerName: 'John Doe', totalAmount: 156.50, status: 'COMPLETED', createdAt: new Date() },
  { id: '2', invoiceNumber: 'INV-240101-0002', customerName: 'Jane Smith', totalAmount: 89.25, status: 'COMPLETED', createdAt: new Date(Date.now() - 3600000) },
  { id: '3', invoiceNumber: 'INV-240101-0003', customerName: 'Walk-in Customer', totalAmount: 234.00, status: 'COMPLETED', createdAt: new Date(Date.now() - 7200000) },
  { id: '4', invoiceNumber: 'INV-240101-0004', customerName: 'Mike Johnson', totalAmount: 67.80, status: 'COMPLETED', createdAt: new Date(Date.now() - 10800000) },
  { id: '5', invoiceNumber: 'INV-240101-0005', customerName: 'Sarah Wilson', totalAmount: 412.30, status: 'COMPLETED', createdAt: new Date(Date.now() - 14400000) },
];

const mockTopProducts = [
  { id: '1', name: 'Organic Milk 1L', quantity: 156, revenue: 2340 },
  { id: '2', name: 'Whole Wheat Bread', quantity: 134, revenue: 1876 },
  { id: '3', name: 'Fresh Eggs (12 pack)', quantity: 98, revenue: 1568 },
  { id: '4', name: 'Chicken Breast 1kg', quantity: 87, revenue: 2610 },
  { id: '5', name: 'Orange Juice 2L', quantity: 76, revenue: 1140 },
];

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardData | null>(null);
  const { t } = useLanguageStore();

  useEffect(() => {
    async function fetchStats() {
      try {
        const result = await getDashboardStats();
        if (result.success && result.data) {
          setStats(result.data);
        }
      } catch {
        // Fallback to mock data
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  const displayStats = stats || {
    totalSales: 1247,
    dailySales: 45,
    monthlySales: 892,
    totalProducts: 3456,
    lowStockProducts: 23,
    totalCustomers: 1876,
    recentSales: mockRecentSales,
    topProducts: mockTopProducts,
  };

  const statCards = [
    {
      title: t('totalSales'),
      value: displayStats.totalSales.toLocaleString(),
      change: '+12.5%',
      trend: 'up' as const,
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
    },
    {
      title: t('dailySales') || 'Daily Sales',
      value: displayStats.dailySales.toString(),
      change: '+8.2%',
      trend: 'up' as const,
      icon: ShoppingCart,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    },
    {
      title: t('totalProducts'),
      value: displayStats.totalProducts.toLocaleString(),
      change: '+3.1%',
      trend: 'up' as const,
      icon: Package,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30',
    },
    {
      title: t('lowStockAlert'),
      value: displayStats.lowStockProducts.toString(),
      change: '-5.4%',
      trend: 'down' as const,
      icon: AlertTriangle,
      color: 'text-amber-600',
      bgColor: 'bg-amber-100 dark:bg-amber-900/30',
    },
  ];

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardHeader className="pb-2">
                <Skeleton className="h-4 w-24" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-32 mb-2" />
                <Skeleton className="h-3 w-20" />
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-40" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-64 w-full" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-40" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-64 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('dashboard')}</h1>
        <p className="text-muted-foreground mt-1">{t('welcomeBack')}! Here&apos;s what&apos;s happening with your store today.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <div className={`p-2 rounded-xl ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{stat.value}</p>
                <div className="flex items-center mt-1">
                  {stat.trend === 'up' ? (
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-amber-600 mr-1" />
                  )}
                  <span className={`text-xs font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-amber-600'}`}>
                    {stat.change}
                  </span>
                  <span className="text-xs text-muted-foreground ml-1">from last month</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>{t('revenue')} Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <RevenueChart data={mockRevenueData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly {t('sales')} Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <SalesOverviewChart data={mockSalesData} />
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{t('recentOrders')}</CardTitle>
              <Badge variant="outline" className="cursor-pointer">
                View All <ArrowRight className="h-3 w-3 ml-1" />
              </Badge>
            </CardHeader>
            <CardContent>
              <RecentSalesTable sales={displayStats.recentSales} />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t('topProducts')}</CardTitle>
          </CardHeader>
          <CardContent>
            <TopProductsList products={displayStats.topProducts} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
