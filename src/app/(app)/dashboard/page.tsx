'use client';

import { useAuth, UserRole } from '@/contexts/auth-context';
import { useTranslation } from '@/hooks/use-translation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import {
  BarChart2,
  BookOpen,
  FileText,
  Radio,
  MessageSquare,
  Share2,
  ArrowRight,
  Users,
  ClipboardList,
} from 'lucide-react';
import { TranslationKey } from '@/lib/translations';

type NavItem = {
  href: string;
  icon: React.ElementType;
  labelKey: TranslationKey;
  roles: UserRole[];
};

const navItems: NavItem[] = [
  { href: '/lessons', icon: BookOpen, labelKey: 'lessons', roles: ['student', 'teacher'] },
  { href: '/quizzes', icon: FileText, labelKey: 'quizzes', roles: ['student'] },
  { href: '/progress', icon: BarChart2, labelKey: 'progress_dashboard', roles: ['student', 'teacher'] },
  { href: '/broadcasts', icon: Radio, labelKey: 'broadcasts_news', roles: ['student', 'teacher'] },
  { href: '/chat', icon: MessageSquare, labelKey: 'classroom_chat', roles: ['student', 'teacher'] },
  { href: '/mesh-status', icon: Share2, labelKey: 'mesh_coverage', roles: ['student', 'teacher'] },
  { href: '/manage-quizzes', icon: ClipboardList, labelKey: 'manage_quizzes', roles: ['teacher'] },
  { href: '/class-analytics', icon: Users, labelKey: 'class_analytics', roles: ['teacher'] },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const { t } = useTranslation();

  if (!user) {
    return null; // Or a loading skeleton
  }

  const accessibleNavItems = navItems.filter(item => item.roles.includes(user.role));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">
          {t('welcome_back')}, {user.name}!
        </h1>
        <p className="text-muted-foreground">
          {t('login_subtitle')}
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold font-headline">{t('quick_access')}</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {accessibleNavItems.map((item) => (
            <Link href={item.href} key={item.href} passHref>
              <Card className="flex h-full flex-col justify-between transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg hover:border-primary/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <item.icon className="h-6 w-6 text-primary" />
                    <span>{t(item.labelKey)}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-end text-sm font-semibold text-primary">
                    {t('go_to_page')} <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
