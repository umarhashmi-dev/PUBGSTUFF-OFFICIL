
// src/app/admin/layout.tsx
import AdminHeader from '@/components/admin/header';
import AdminSidebar from '@/components/admin/sidebar';
import type { Metadata } from 'next';
import { SidebarProvider } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
    title: 'Admin Dashboard',
    description: 'Admin dashboard for managing the website.',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider defaultOpen>
      <div className="flex min-h-screen w-full flex-col bg-muted/40">
        <AdminSidebar />
        <div className={cn(
            "flex flex-col sm:gap-4 sm:py-4 transition-all duration-300 ease-in-out",
            "md:group-data-[state=expanded]/sidebar-wrapper:pl-72 md:group-data-[state=collapsed]/sidebar-wrapper:pl-20"
          )}>
          <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
            <AdminHeader />
          </header>
          <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
