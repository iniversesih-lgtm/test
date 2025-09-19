
'use client';

import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Layout } from '@/components/Layout';
import { SplashScreen } from '@/components/SplashScreen';
import { ThemeProvider } from "next-themes"
import type { Metadata } from 'next';
import { LanguageProvider } from '@/contexts/LanguageContext';


// This part is not ideal for client components, but we'll leave it for now
// as we are not using a real metadata solution.
// export const metadata: Metadata = {
//   title: 'EcoEd',
//   description: 'A gamified environmental education platform.',
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>EcoEd</title>
        <meta name="description" content="A gamified environmental education platform." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background">
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <LanguageProvider>
              <SplashScreen />
              <Layout>{children}</Layout>
              <Toaster />
            </LanguageProvider>
          </ThemeProvider>
      </body>
    </html>
  );
}
