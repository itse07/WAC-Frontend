import { useRef, useState, useSyncExternalStore } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { api } from '@/shared/api/client';
import { apiQuery } from '@/shared/api/queries';
import { useLocale } from '@/shared/i18n/useLocale';
import { Brand } from '@/shared/ui/Brand';
import { Button } from '@/shared/ui/Button';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { Icon } from '@/shared/ui/Icon';
import { Loading } from '@/shared/ui/Loading';
import { LanguageButton } from '@/shared/i18n/LanguageButton';
import { keyPattern } from '@/shared/lib/identifiers';
import { registrationKeyFromHash } from '@/features/registration/registrationLink';
import { startSession } from './startSession';

function subscribeToHash(listener) {
  function onNavigation() {
    if (history.state?.wacRoute) history.replaceState(null, '', '#/');
    listener();
  }
  onNavigation();
  window.addEventListener('hashchange', onNavigation);
  window.addEventListener('popstate', onNavigation);
  return () => {
    window.removeEventListener('hashchange', onNavigation);
    window.removeEventListener('popstate', onNavigation);
  };
}

const readHash = () => window.location.hash;

export function LoginPage() {
  const { t } = useLocale();
  const hash = useSyncExternalStore(subscribeToHash, readHash);
  const shareKey = registrationKeyFromHash(hash);
  const dispatch = useDispatch();
  const preview = api.useReadQuery(apiQuery('/activities/registration/' + shareKey, 'registration', undefined, true), {
    skip: !keyPattern.test(shareKey || ''),
  });
  const [login, result] = api.useLoginMutation();
  const [visible, setVisible] = useState(false);
  const pending = useRef(false);
  async function signIn(event) {
    event.preventDefault();
    if (pending.current) return;
    const fields = new FormData(event.currentTarget);
    pending.current = true;
    try {
      const { token, account } = await login({ email: fields.get('email').trim(), password: fields.get('password') }).unwrap();
      startSession(dispatch, token, account);
    } catch { /* The form displays the server error below. */ }
    finally { pending.current = false; }
  }
  const expired = useSelector(state => state.session.expired);
  return <main className="login-desktop">
    <div className="desktop-light" aria-hidden="true" />
    <div className="login-language"><LanguageButton /></div>
    <section className="login-window" aria-labelledby="login-heading">
      <div className="titlebar"><Brand /></div>
      <div className="login-inner">
        <div className="login-sign"><Icon name="lock" size={30} /></div>
        <h1 id="login-heading">{t('Sign in', 'تسجيل الدخول')}</h1>
        <p>{t('Use your Women’s Affairs Center account to access your workspace.', 'استخدمي حساب مركز شؤون المرأة للوصول إلى مساحة عملك.')}</p>
        {preview.isFetching && <Loading />}
        {preview.isError && <ErrorMessage error={preview.error} />}
        {preview.currentData && <div className="inset"><strong dir="auto">{preview.currentData.title}</strong>
          <p>{t('Sign in with a beneficiary account to apply.', 'سجّلي الدخول بحساب مستفيدة للتقديم.')}</p></div>}
        <form className="stack login-form" onSubmit={signIn} aria-busy={result.isLoading}>
          <label className="field">{t('Email address', 'البريد الإلكتروني')}
            <input name="email" type="email" dir="ltr" autoComplete="username" maxLength={254} required />
          </label>
          <label className="field">{t('Password', 'كلمة المرور')}
            <span className="password-field"><input name="password" type={visible ? 'text' : 'password'} autoComplete="current-password" required />
              <Button aria-pressed={visible} onClick={() => setVisible(!visible)}>
                {visible ? t('Hide', 'إخفاء') : t('Show', 'إظهار')}
              </Button>
            </span>
          </label>
          {expired && !result.error && <p className="notice" role="status">{t('Your session ended. Sign in again.', 'انتهت الجلسة. سجّلي الدخول مجددًا.')}</p>}
          {result.error && <ErrorMessage error={result.error} />}
          <Button variant="primary" icon="login" type="submit" disabled={result.isLoading}>
            {result.isLoading ? t('Signing in…', 'جارٍ تسجيل الدخول…') : t('Sign in', 'تسجيل الدخول')}
          </Button>
        </form>
      </div>
      <footer className="login-footer"><Icon name="shield" size={15} />
        {t('Need an account? Contact your registration point or center administrator.', 'هل تحتاجين إلى حساب؟ تواصلي مع نقطة التسجيل أو مسؤول المركز.')}
      </footer>
    </section>
  </main>;
}
