'use client';

import type { Metadata } from 'next';
import './globals.css';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar, TeacherSidebar } from '@/components/AppSidebar';
import { AppHeader } from '@/components/AppHeader';
import { Toaster } from "@/components/ui/toaster";
import { usePathname } from 'next/navigation';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background">
        <Layout>{children}</Layout>
        <Toaster />
      </body>
    </html>
  );
}

// Conditionally render layout to exclude sidebar and header from login page
function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/login' || pathname === '/signup';

  if (isLoginPage) {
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
  )
}
