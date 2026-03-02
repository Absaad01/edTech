'use client';

import en from '@/i18n/locales/en.json';
import ha from '@/i18n/locales/ha.json';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

type Locale = 'en' | 'ha';
type Dict = typeof en;

const dictionaries: Record<Locale, Dict> = { en, ha };

const LanguageContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dict;
} | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');

  useEffect(() => {
    const persisted = localStorage.getItem('locale') as Locale | null;
    if (persisted && dictionaries[persisted]) {
      setLocale(persisted);
    }
  }, []);

  const updateLocale = (value: Locale) => {
    setLocale(value);
    localStorage.setItem('locale', value);
  };

  const value = useMemo(() => ({ locale, setLocale: updateLocale, t: dictionaries[locale] }), [locale]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
