'use client';

import { useAuth } from '@/contexts/auth-context';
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
} from 'lucide-react';

const navItems = [
  { href: '/lessons', icon: BookOpen, labelKey: 'lessons' },
  { href: '/quizzes', icon: FileText, labelKey: 'quizzes' },
  { href: '/progress', icon: BarChart2, labelKey: 'progress_dashboard' },
  { href: '/broadcasts', icon: Radio, labelKey: 'broadcasts_news' },
  { href: '/chat', icon: MessageSquare, labelKey: 'classroom_chat' },
  { href: '/mesh-status', icon: Share2, labelKey: 'mesh_coverage' },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const { t } = useTranslation();

  if (!user) {
    return null; // Or a loading skeleton
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">
          {t('login_title')}, {user.name}!
        </h1>
        <p className="text-muted-foreground">
          {t('login_subtitle')}
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold font-headline">{t('quick_access')}</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {navItems.map((item) => (
            <Link href={item.href} key={item.href} passHref>
              <Card className="flex h-full flex-col justify-between transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg hover:border-primary/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <item.icon className="h-6 w-6 text-primary" />
                    <span>{t(item.labelKey as any)}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-end text-sm font-semibold text-primary">
                    Go <ArrowRight className="ml-2 h-4 w-4" />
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
