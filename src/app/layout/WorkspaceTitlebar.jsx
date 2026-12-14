import { useRef } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { api, endSession } from '@/shared/api/client';
import { LanguageButton } from '@/shared/i18n/LanguageButton';
import { useLocale } from '@/shared/i18n/useLocale';
import { Brand } from '@/shared/ui/Brand';
import { Button } from '@/shared/ui/Button';

export function WorkspaceTitlebar({ onError }) {
  const dispatch = useDispatch();
  const { t } = useLocale();
  const [signOut, logout] = api.useWriteMutation();
  const pending = useRef(false);

  async function leave() {
    if (pending.current) return;
    pending.current = true;
    try {
      await signOut({ path: '/auth/logout' }).unwrap();
      endSession(dispatch);
    } catch (error) {
      onError(error);
    } finally {
      pending.current = false;
    }
  }

  return <header className="titlebar app-titlebar">
    <Link to="/overview" className="brand-link"><Brand /></Link>
    <div className="session-tools">
      <LanguageButton />
      <Button icon="logout" disabled={logout.isLoading} onClick={leave}>{t('Sign out', 'تسجيل الخروج')}</Button>
    </div>
  </header>;
}
