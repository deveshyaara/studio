'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import { useTranslation } from '@/hooks/use-translation';
import { TranslationKey } from '@/lib/translations';

const pathToTitleMap: Record<string, TranslationKey> = {
  '/dashboard': 'dashboard',
  '/lessons': 'lessons',
  '/quizzes': 'quizzes',
  '/manage-quizzes': 'manage_quizzes',
  '/class-analytics': 'class_analytics',
  '/progress': 'progress_dashboard',
  '/broadcasts': 'broadcasts_news',
  '/chat': 'classroom_chat',
  '/mesh-status': 'mesh_coverage',
  '/settings': 'settings',
  '/ar-vr': 'ar_vr_learning',
  '/ai-recommendations': 'ai_recommendations',
  '/blockchain-certificates': 'blockchain_certificates',
};


export function Header() {
  const pathname = usePathname();
  const { t } = useTranslation();

  const getTitle = () => {
    const key = pathToTitleMap[pathname];
    if (key) {
      return t(key);
    }
    // Handle dynamic routes like /lessons/[id]
    if (pathname.startsWith('/lessons/')) return t('lessons');
    if (pathname.startsWith('/quizzes/')) return t('quizzes');
    
    return 'LearnSphere';
  };

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <h1 className="text-xl font-semibold font-headline">{getTitle()}</h1>
    </header>
  );
}
