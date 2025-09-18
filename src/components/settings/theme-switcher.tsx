'use client';

import { useTheme } from '@/contexts/theme-provider';
import { Button } from '@/components/ui/button';
import { Sun, Moon } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const { t } = useTranslation();

  return (
    <div className="flex items-center space-x-2 rounded-lg bg-muted p-1">
      <Button
        variant={theme === 'light' ? 'default' : 'ghost'}
        onClick={() => setTheme('light')}
        className="flex-1"
      >
        <Sun className="mr-2 h-4 w-4" />
        {t('light_mode')}
      </Button>
      <Button
        variant={theme === 'dark' ? 'default' : 'ghost'}
        onClick={() => setTheme('dark')}
        className="flex-1"
      >
        <Moon className="mr-2 h-4 w-4" />
        {t('dark_mode')}
      </Button>
    </div>
  );
}
