import { lazy, Suspense, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { api, endSession } from '@/shared/api/client';
import { overviewQuery } from '@/shared/api/queries';
import { can, roles } from '@/shared/session/permissions';
import { useLocale } from '@/shared/i18n/useLocale';
import { Button } from '@/shared/ui/Button';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { Loading } from '@/shared/ui/Loading';
import { PageBoundary } from '@/shared/ui/PageBoundary';
import { LoginPage } from '@/features/auth/LoginPage';

const Workspace = lazy(() => import('./router/WorkspaceRouter'));

export function App() {
  const dispatch = useDispatch();
  const token = useSelector(state => state.session.token);
  const { language, rtl, t } = useLocale();
  const session = api.useSessionQuery(undefined, { skip: !token });
  const account = session.currentData;
  useEffect(() => {
    if (!can(account, 'dashboard:read')) return;
    const [path, search] = window.location.hash.replace(/^#\/?/, '').split('?');
    if (path && path !== 'overview') return;
    const centerId = account.role === roles.ADMIN ? new URLSearchParams(search).get('centerId') || undefined : undefined;
    dispatch(api.util.prefetch('read', overviewQuery(centerId), { ifOlderThan: 45 }));
  }, [account, dispatch]);
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.title = t('Women’s Affairs Center', 'مركز شؤون المرأة');
  }, [language, rtl, t]);
  if (!token) return <LoginPage />;
  if (session.isError) return <main className="login-desktop"><div className="window panel-body stack">
    <ErrorMessage error={session.error} retry={session.refetch} />
    <Button onClick={() => endSession(dispatch)}>{t('Back to sign in', 'العودة لتسجيل الدخول')}</Button>
  </div></main>;
  if (!account) return <main className="login-desktop"><div className="window"><Loading /></div></main>;
  return <PageBoundary><Suspense fallback={<main className="login-desktop"><Loading /></main>}>
    <Workspace account={account} />
  </Suspense></PageBoundary>;
}
