
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Award, LayoutDashboard, Leaf, Sprout, Trophy, LogOut, Users, BookOpen, CheckCircle, User as UserIcon, Camera } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { user, teacher } from '@/lib/data';
import { useRouter } from 'next/navigation';
import { ThemeToggle } from './ThemeToggle';


const studentMenuItems = [
  { href: '/profile', label: 'My Profile', icon: UserIcon },
  { href: '/feed', label: 'EcoFeed', icon: Camera },
  { href: '/quests', label: 'Eco-Quests', icon: Sprout },
  { href: '/rewards', label: 'Rewards', icon: Award },
  { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { href: '/friends', label: 'Friends', icon: Users },
];

const teacherMenuItems = [
  { href: '/teacher/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/teacher/profile', label: 'My Profile', icon: UserIcon },
  { href: '/teacher/students', label: 'Students', icon: Users },
  { href: '/teacher/quests', label: 'Manage Quests', icon: BookOpen },
  { href: '/teacher/submissions', label: 'Submissions', icon: CheckCircle },
];


export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    router.push('/login');
  };

  return (
    <Sidebar>
      <div className="flex flex-col h-full">
        <SidebarHeader className="p-4">
          <Link href="/profile" className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-sidebar-primary" />
            <h1 className="text-2xl font-bold text-sidebar-foreground font-headline">EcoEd</h1>
          </Link>
        </SidebarHeader>
        
        <SidebarContent className="p-4">
          <SidebarMenu>
            {studentMenuItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label }}
                  variant="default"
                  size="lg"
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
             <SidebarMenuItem>
              <SidebarMenuButton
                onClick={handleLogout}
                tooltip={{ children: 'Logout' }}
                variant="default"
                size="lg"
              >
                <LogOut />
                <span>Logout</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        
        <SidebarFooter className="p-4 border-t border-sidebar-border mt-auto">
          <div className="flex items-center justify-between">
            <Link href="/profile" className="flex items-center gap-3 group overflow-hidden">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="profile avatar" />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col overflow-hidden">
                  <span className="font-semibold text-sm text-sidebar-foreground truncate group-hover:underline">{user.name}</span>
                  <span className="text-xs text-sidebar-foreground/70 truncate">{user.id}</span>
                </div>
            </Link>
            <ThemeToggle />
          </div>
        </SidebarFooter>
      </div>
    </Sidebar>
  );
}

export function TeacherSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    router.push('/login');
  };

  return (
    <Sidebar>
      <div className="flex flex-col h-full">
        <SidebarHeader className="p-4">
          <Link href="/teacher/dashboard" className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-sidebar-primary" />
            <h1 className="text-2xl font-bold text-sidebar-foreground font-headline">EcoEd</h1>
          </Link>
        </SidebarHeader>
        
        <SidebarContent className="p-4">
          <SidebarMenu>
            {teacherMenuItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label }}
                  variant="default"
                  size="lg"
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
             <SidebarMenuItem>
              <SidebarMenuButton
                onClick={handleLogout}
                tooltip={{ children: 'Logout' }}
                variant="default"
                size="lg"
              >
                <LogOut />
                <span>Logout</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        
        <SidebarFooter className="p-4 border-t border-sidebar-border mt-auto">
          <div className="flex items-center justify-between">
            <Link href="/teacher/profile" className="flex items-center gap-3 group overflow-hidden">
              <Avatar className="h-10 w-10">
                <AvatarImage src={teacher.avatarUrl} alt={teacher.name} data-ai-hint="profile avatar" />
                <AvatarFallback>{teacher.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col overflow-hidden">
                <span className="font-semibold text-sm text-sidebar-foreground truncate group-hover:underline">{teacher.name}</span>
                <span className="text-xs text-sidebar-foreground/70 truncate">{teacher.id}</span>
              </div>
            </Link>
            <ThemeToggle />
          </div>
        </SidebarFooter>
      </div>
    </Sidebar>
  );
}
