'use client';

import { useTranslation } from '@/hooks/use-translation';
import { languages, Language } from '@/lib/translations';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function LanguageSwitcher() {
  const { language, setLanguage } = useTranslation();

  return (
    <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
      <SelectTrigger className="w-full sm:w-[280px]">
        <SelectValue placeholder="Select a language" />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(languages).map(([langCode, langData]) => (
          <SelectItem key={langCode} value={langCode}>
            {langData.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
