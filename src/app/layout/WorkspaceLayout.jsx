import { Suspense, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useLocale } from '@/shared/i18n/useLocale';
import { recordIcons } from '@/shared/records/recordIcons';
import { recordTitle } from '@/shared/records/recordTitle';
import { useAccount } from '@/shared/session/accountContext';
import { Button } from '@/shared/ui/Button';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { Icon } from '@/shared/ui/Icon';
import { Loading } from '@/shared/ui/Loading';
import { NoticeContext } from '@/shared/ui/noticeContext';
import { PageBoundary } from '@/shared/ui/PageBoundary';
import { Sidebar } from './Sidebar';
import { WorkspaceTitlebar } from './WorkspaceTitlebar';

export function WorkspaceLayout() {
  const { role } = useAccount();
  const { t, language } = useLocale();
  const { pathname, state } = useLocation();
  const [menuPath, setMenuPath] = useState(null);
  const [notice, setNotice] = useState(null);
  const open = menuPath === pathname;
  const current = pathname.split('/')[1] || 'overview';
  const closeMenu = () => setMenuPath(null);

  return <div className="desktop">
    <div className="app-window">
      <WorkspaceTitlebar onError={error => setNotice({ path: pathname, error })} />
      <div className={'frame' + (open ? ' menu-open' : '')}>
        <button type="button" className="menu-scrim" aria-label={t('Close navigation', 'إغلاق التنقل')} onClick={closeMenu} />
        <Sidebar onNavigate={closeMenu} />
        <main className="workspace">
          <div className="toolbar">
            <Button variant="menu-button" aria-label={t('Open navigation', 'فتح قائمة التنقل')} aria-controls="navigation"
              aria-expanded={open} icon="menu" onClick={() => setMenuPath(open ? null : pathname)} />
            <span className="crumb"><Icon name={recordIcons[current] || 'dashboard'} size={16} />
              {current === 'registration' ? t('Activity registration', 'التسجيل في النشاط') : recordTitle(current, language, role)}</span>
          </div>
          <div className="content">
            {state?.restricted && <div className="notice" role="status">
              {t('This page is outside your account permissions. Overview is shown instead.',
                'هذه الصفحة خارج صلاحيات حسابك. تم فتح النظرة العامة.')}
            </div>}
            {notice?.path === pathname && (notice.error ? <ErrorMessage error={notice.error} /> :
              <div className="notice success" role="status"><Icon name="check" />{notice.message}</div>)}
            <NoticeContext.Provider value={message => setNotice(message ? { path: pathname, message } : null)}>
              <PageBoundary key={pathname}><Suspense fallback={<Loading />}><Outlet /></Suspense></PageBoundary>
            </NoticeContext.Provider>
          </div>
        </main>
      </div>
    </div>
  </div>;
}
