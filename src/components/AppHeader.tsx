'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';

const pageTitles: { [key: string]: string } = {
  '/': 'Student Dashboard',
  '/profile': 'My Profile',
  '/quests': 'Eco-Quests',
  '/rewards': 'Rewards Gallery',
  '/leaderboard': 'Leaderboard',
  '/friends': 'Friends',
  '/feed': 'EcoFeed',
  '/login': 'Login',
  '/teacher/dashboard': 'Teacher Dashboard',
  '/teacher/profile': 'My Profile',
  '/teacher/students': 'Manage Students',
  '/teacher/quests': 'Manage Quests',
  '/teacher/submissions': 'Review Submissions',
};

export function AppHeader() {
  const pathname = usePathname();
  let title = pageTitles[pathname] || 'EcoEd';

  // This check is intentionally simple for the prototype.
  // A real app would fetch the student's name.
  if (pathname.startsWith('/teacher/students/')) {
    title = "Student Profile";
  }

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <h1 className="text-xl font-semibold md:text-2xl font-headline">{title}</h1>
    </header>
  );
}
