'use client';

import { AuthProvider } from '@/contexts/auth-context';
import { LocalizationProvider } from '@/contexts/localization-provider';
import { ThemeProvider } from '@/contexts/theme-provider';
import type { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LocalizationProvider>
        <AuthProvider>{children}</AuthProvider>
      </LocalizationProvider>
    </ThemeProvider>
  );
}
