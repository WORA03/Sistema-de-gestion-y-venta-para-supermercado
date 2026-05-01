'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:ml-72">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          user={{
            name: 'Super Admin',
            email: 'admin@store.com',
            role: 'Super Admin',
          }}
        />

        <main className="p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
