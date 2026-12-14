import { lazy, useLayoutEffect } from 'react';
import { useSelector } from 'react-redux';
import { HashRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { useLocale } from '@/shared/i18n/useLocale';
import { recordTitle } from '@/shared/records/recordTitle';
import { AccountContext, useAccount } from '@/shared/session/accountContext';
import { roles } from '@/shared/session/permissions';
import { WorkspaceLayout } from '../layout/WorkspaceLayout';
import { RequirePermission } from './RequirePermission';
import { pageLoaders, recordLoaders } from './routeLoaders';

const pages = Object.fromEntries(Object.entries(pageLoaders).map(([key, load]) => [key, lazy(load)]));
const { overview: Overview, account: Account, profile: Profile, registration: Registration, report: Report } = pages;

function SessionHistory() {
  const route = useSelector(state => state.session.route);
  const location = useLocation();
  const entry = history.state?.wacRoute;
  const previousSession = Boolean(entry && entry !== route);

  // Every protected entry is tagged without storing credentials in browser history.
  useLayoutEffect(() => {
    if (!previousSession && entry !== route) {
      history.replaceState({ ...history.state, wacRoute: route }, '');
    }
  }, [location, entry, route, previousSession]);

  return previousSession ? <Navigate to="/overview" replace /> : <Outlet />;
}

function RecordRoute({ section }) {
  const { language } = useLocale();
  const { role } = useAccount();
  const Page = pages[section];

  return <RequirePermission permission={section + ':read'} hiddenFor={section === 'categories' ? roles.BENEFICIARY : undefined}>
    <Page key={section} section={section} pageTitle={recordTitle(section, language, role)} />
  </RequirePermission>;
}

export default function WorkspaceRouter({ account }) {
  return <AccountContext.Provider value={account}><HashRouter><Routes>
    <Route element={<SessionHistory />}>
    <Route element={<WorkspaceLayout />}>
      <Route index element={<Navigate to="/overview" replace />} />
      <Route path="overview" element={<Overview />} />
      <Route path="account" element={<Account />} />
      <Route path="profile" element={<RequirePermission permission="enrollments:online"><Profile /></RequirePermission>} />
      <Route path="registration/:code" element={<RequirePermission permission="enrollments:online"><Registration /></RequirePermission>} />
      <Route path="report" element={<RequirePermission permission="report:read"><Report /></RequirePermission>} />
      {Object.keys(recordLoaders).map(section =>
        <Route key={section} path={section} element={<RecordRoute section={section} />} />)}
      <Route path="*" element={<Navigate to="/overview" replace />} />
    </Route>
    </Route>
  </Routes></HashRouter></AccountContext.Provider>;
}
