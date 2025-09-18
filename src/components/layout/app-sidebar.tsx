'use client';

import { useAuth } from '@/contexts/auth-context';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import {
  BarChart2,
  BookOpen,
  FileText,
  Radio,
  Settings,
  LogOut,
  MessageSquare,
  Share2,
  Rocket,
  Lightbulb,
  ShieldCheck,
  User,
  PanelLeft,
  Loader2,
  Users,
  ClipboardList,
} from 'lucide-react';
import { Logo } from '../logo';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useTranslation } from '@/hooks/use-translation';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function AppSidebar() {
  const { user, logout, loading } = useAuth();
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };
  
  const navItems = [
    { href: '/dashboard', icon: PanelLeft, label: t('dashboard'), roles: ['student', 'teacher'] },
    { href: '/lessons', icon: BookOpen, label: t('lessons'), roles: ['student', 'teacher'] },
    { href: '/quizzes', icon: FileText, label: t('quizzes'), roles: ['student'] },
    { href: '/manage-quizzes', icon: ClipboardList, label: t('manage_quizzes'), roles: ['teacher'] },
    { href: '/progress', icon: BarChart2, label: t('progress_dashboard'), roles: ['student', 'teacher'] },
    { href: '/class-analytics', icon: Users, label: t('class_analytics'), roles: ['teacher'] },
    { href: '/broadcasts', icon: Radio, label: t('broadcasts_news'), roles: ['student', 'teacher'] },
    { href: '/chat', icon: MessageSquare, label: t('classroom_chat'), roles: ['student', 'teacher'] },
    { href: '/mesh-status', icon: Share2, label: t('mesh_coverage'), roles: ['student', 'teacher'] },
  ];

  const futureNavItems = [
    { href: '/ar-vr', icon: Rocket, label: t('ar_vr_learning'), roles: ['student', 'teacher'] },
    { href: '/ai-recommendations', icon: Lightbulb, label: t('ai_recommendations'), roles: ['student', 'teacher'] },
    { href: '/blockchain-certificates', icon: ShieldCheck, label: t('blockchain_certificates'), roles: ['student', 'teacher'] },
  ];

  const isActive = (href: string) => pathname === href;

  if (loading) {
     return (
       <Sidebar>
         <div className="flex h-full items-center justify-center">
            <Loader2 className="animate-spin text-primary" />
         </div>
       </Sidebar>
     )
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.filter(item => user && item.roles.includes(user.role)).map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref legacyBehavior>
                <SidebarMenuButton asChild isActive={isActive(item.href)} tooltip={item.label}>
                    <a>
                        <item.icon />
                        <span>{item.label}</span>
                    </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        
        <SidebarSeparator />
        
        <SidebarMenu>
           <SidebarMenuItem>
                <div className="px-2 text-xs font-medium text-muted-foreground uppercase">{t('futuristic_vision')}</div>
           </SidebarMenuItem>
          {futureNavItems.map((item) => (
            <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref legacyBehavior>
                    <SidebarMenuButton asChild isActive={isActive(item.href)} tooltip={item.label}>
                        <a>
                            <item.icon />
                            <span>{item.label}</span>
                        </a>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarSeparator />

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/settings" passHref legacyBehavior>
                <SidebarMenuButton asChild isActive={isActive('/settings')} tooltip={t('settings')}>
                    <a>
                        <Settings />
                        <span>{t('settings')}</span>
                    </a>
                </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout} tooltip={t('logout')}>
              <LogOut />
              <span>{t('logout')}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <SidebarSeparator />
        
        {user && (
          <div className="flex items-center gap-3 p-2">
            <Avatar>
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>
                <User />
              </AvatarFallback>
            </Avatar>
            <div className="overflow-hidden">
              <p className="truncate font-semibold">{user.name}</p>
              <p className="truncate text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
