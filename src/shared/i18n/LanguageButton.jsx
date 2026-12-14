import { useDispatch } from 'react-redux';
import { Button } from '@/shared/ui/Button';
import { useLocale } from '@/shared/i18n/useLocale';
import { storage } from '@/shared/lib/tabStorage';
import { preferencesSlice } from '@/shared/i18n/preferencesSlice';

export function LanguageButton() {
  const { rtl } = useLocale();
  const dispatch = useDispatch();

  function toggleLanguage() {
    const language = rtl ? 'en' : 'ar';
    storage.set('wac-language', language);
    dispatch(preferencesSlice.actions.setLanguage(language));
  }
  return <Button icon="globe" lang={rtl ? 'en' : 'ar'} onClick={toggleLanguage}>
    {rtl ? 'English' : 'العربية'}
  </Button>;
}
