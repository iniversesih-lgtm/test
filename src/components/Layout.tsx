
'use client';

import { usePathname } from 'next/navigation';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar, TeacherSidebar } from '@/components/AppSidebar';
import { AppHeader } from '@/components/AppHeader';
import { Suspense } from 'react';

function InnerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = pathname === '/login' || pathname === '/signup';

  if (isAuthPage) {
    return <>{children}</>;
  }

  const isTeacherRoute = pathname.startsWith('/teacher');
  const SidebarComponent = isTeacherRoute ? TeacherSidebar : AppSidebar;

  return (
    <SidebarProvider>
      <SidebarComponent />
      <SidebarInset>
        <div className="flex flex-col min-h-screen">
          <AppHeader />
          <main className="flex-1 p-4 md:p-6 lg:p-8">
            {children}
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}


export function Layout({ children }: { children: React.ReactNode }) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <InnerLayout>{children}</InnerLayout>
        </Suspense>
    )
}
