'use client';

import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useLanguageStore } from '@/stores/language-store';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  Truck,
  FileText,
  BarChart3,
  Settings,
  ChevronDown,
  Store,
  Menu,
  X,
  Boxes,
} from 'lucide-react';

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

// Navigation items will be generated dynamically based on translations

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { t } = useLanguageStore();
  const [isMounted, setIsMounted] = useState(false);

  // Fix hydration mismatch by only rendering translations after mount
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Dynamic navigation items based on translations
  const mainNav: NavItem[] = [
    { title: t('dashboard'), href: '/dashboard', icon: LayoutDashboard },
    { title: t('posSystem'), href: '/pos', icon: ShoppingCart, badge: 'POS' },
    { title: t('products'), href: '/products', icon: Package },
    { title: t('inventory'), href: '/inventory', icon: Boxes },
  ];

  const managementNav: NavItem[] = [
    { title: t('customers'), href: '/customers', icon: Users },
    { title: t('suppliers'), href: '/suppliers', icon: Truck },
    { title: t('purchases'), href: '/purchases', icon: FileText },
  ];

  const analyticsNav: NavItem[] = [
    { title: t('reports'), href: '/reports', icon: BarChart3 },
    { title: t('settings'), href: '/settings', icon: Settings },
  ];

  const NavSection = ({ title, items }: { title: string; items: NavItem[] }) => (
    <div className="mb-6">
      <h3 className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{title}</h3>
      <nav className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium smooth-transition group',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              )}
            >
              <Icon
                className={cn(
                  'h-5 w-5 smooth-transition',
                  isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'
                )}
              />
              <span>{item.title}</span>
              {item.badge && (
                <span className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/20 text-primary">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />}

      <aside
        className={cn(
          'fixed top-0 left-0 z-50 h-screen w-72 bg-card border-r smooth-transition lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-5 border-b">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground">
              <Store className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg">{isMounted ? t('superMarket') : 'SuperMarket'}</h1>
              <p className="text-xs text-muted-foreground">{isMounted ? t('managementPro') : 'Management Pro'}</p>
            </div>
            <button onClick={onClose} className="ml-auto lg:hidden">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto px-4 py-6">
            <NavSection title={t('main')} items={mainNav} />
            <NavSection title={t('management')} items={managementNav} />
            <NavSection title={t('system')} items={analyticsNav} />
          </div>

          {/* Footer */}
          <div className="px-4 py-4 border-t">
            <div className="flex items-center gap-3 px-3 py-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-sm font-semibold text-primary">SA</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{t('superAdmin')}</p>
                <p className="text-xs text-muted-foreground truncate">admin@store.com</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
