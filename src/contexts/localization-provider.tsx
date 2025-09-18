'use client';

import { createContext, useState, ReactNode, useEffect } from 'react';
import { translations, Language, TranslationKey } from '@/lib/translations';

interface LocalizationContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey, fallback?: string) => string;
}

export const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

export function LocalizationProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const storedLang = localStorage.getItem('learnsphere-lang');
    if (storedLang && translations[storedLang as Language]) {
      setLanguage(storedLang as Language);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('learnsphere-lang', lang);
  };

  const t = (key: TranslationKey, fallback?: string): string => {
    return translations[language][key] || fallback || key;
  };

  return (
    <LocalizationContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LocalizationContext.Provider>
  );
}
