'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Bell, Check, X, Package, AlertTriangle, TrendingUp, Mail, Settings } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useLanguageStore } from '@/stores/language-store';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';

// Mock notifications data
const mockNotifications = [
  {
    id: '1',
    type: 'low_stock',
    title: 'Low Stock Alert',
    message: 'Organic Milk 1L is running low (10 units remaining)',
    status: 'unread',
    createdAt: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
    icon: Package,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
  },
  {
    id: '2',
    type: 'sale',
    title: 'New Sale Completed',
    message: 'Sale #12345 completed - Total: $156.50',
    status: 'unread',
    createdAt: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    icon: TrendingUp,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    id: '3',
    type: 'expired',
    title: 'Expired Product Alert',
    message: 'Tomato Sauce 500ml has expired',
    status: 'read',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
    icon: AlertTriangle,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
  },
  {
    id: '4',
    type: 'system',
    title: 'Daily Summary Available',
    message: 'Your daily sales report is ready',
    status: 'read',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    icon: Mail,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
];

export function NotificationDropdown() {
  const { t } = useLanguageStore();
  const { toast } = useToast();
  const [notifications, setNotifications] = useState(mockNotifications);
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.filter(n => n.status === 'unread').length;

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, status: 'read' as const } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, status: 'read' as const }))
    );
    toast({
      title: t('allNotificationsRead'),
      description: t('allNotificationsMarkedAsRead'),
    });
  };

  const clearNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    toast({
      title: t('notificationsCleared'),
      description: t('allNotificationsRemoved'),
    });
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-xl relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-96 p-0">
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            <span className="font-semibold">{t('notifications')}</span>
            {unreadCount > 0 && (
              <Badge variant="destructive" className="h-5 px-2 text-xs">
                {unreadCount}
              </Badge>
            )}
          </div>
          <div className="flex gap-1">
            {unreadCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={markAllAsRead}
                className="h-8 px-2 text-xs"
              >
                <Check className="h-3 w-3 mr-1" />
                {t('markAllRead')}
              </Button>
            )}
            {notifications.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllNotifications}
                className="h-8 px-2 text-xs"
              >
                <X className="h-3 w-3 mr-1" />
                {t('clearAll')}
              </Button>
            )}
          </div>
        </div>

        <ScrollArea className="h-96">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Bell className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground font-medium">{t('noNotifications')}</p>
              <p className="text-sm text-muted-foreground mt-1">
                {t('noNotificationsDesc')}
              </p>
            </div>
          ) : (
            <div className="p-2">
              {notifications.map((notification) => {
                const Icon = notification.icon;
                return (
                  <div
                    key={notification.id}
                    className={`p-3 rounded-lg mb-2 cursor-pointer transition-colors ${
                      notification.status === 'unread'
                        ? 'bg-muted/50 border-l-4 border-l-primary'
                        : 'hover:bg-muted/30'
                    }`}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-full ${notification.bgColor}`}>
                        <Icon className={`h-4 w-4 ${notification.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium text-sm truncate">
                            {notification.title}
                          </p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              clearNotification(notification.id);
                            }}
                            className="h-6 w-6 p-0 opacity-50 hover:opacity-100"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">
                          {notification.message}
                        </p>
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-muted-foreground">
                            {formatDistanceToNow(notification.createdAt, { addSuffix: true })}
                          </p>
                          {notification.status === 'unread' && (
                            <Badge variant="secondary" className="text-xs">
                              {t('new')}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>

        {notifications.length > 0 && (
          <div className="p-3 border-t">
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => {
                // Navigate to settings notifications tab
                window.location.href = '/settings?tab=notifications';
              }}
            >
              <Settings className="h-4 w-4 mr-2" />
              {t('notificationSettings')}
            </Button>
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
