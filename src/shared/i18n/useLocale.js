import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { label, pair } from '@/shared/i18n/labels';

export function useLocale() {
  const language = useSelector(state => state.preferences.language);
  return useMemo(() => ({
    language, rtl: language === 'ar',
    t: (en, ar) => pair(language, en, ar),
    text: token => Array.isArray(token) ? token[language === 'ar' ? 1 : 0] : token,
    l: key => label(key, language),
  }), [language]);
}
