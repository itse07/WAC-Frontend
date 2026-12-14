import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { useLocale } from '@/shared/i18n/useLocale';
import { recordIcons } from '@/shared/records/recordIcons';
import { recordTitle } from '@/shared/records/recordTitle';
import { useAccount } from '@/shared/session/accountContext';
import { can, roles } from '@/shared/session/permissions';
import { Icon } from '@/shared/ui/Icon';
import { navGroups } from '../navigation/navigationModel';
import { prefetchRoute } from '../navigation/prefetchRoute';
import { pageLoaders } from '../router/routeLoaders';

export function Sidebar({ onNavigate }) {
  const account = useAccount();
  const dispatch = useDispatch();
  const { t, l, language } = useLocale();
  const hover = useRef();
  useEffect(() => () => clearTimeout(hover.current), []);

  function navigation(key, icon) {
    return <NavLink key={key} to={'/' + key} onClick={() => {
      prefetchRoute(dispatch, key, account);
      onNavigate();
    }} onPointerEnter={event => {
      const connection = navigator.connection;
      if (event.pointerType !== 'mouse' || connection?.saveData || connection?.effectiveType?.endsWith('2g')) return;
      clearTimeout(hover.current);
      hover.current = setTimeout(() => { void pageLoaders[key]().catch(() => {}); }, 150);
    }} onPointerLeave={() => clearTimeout(hover.current)}>
      <Icon name={icon} size={17} />{recordTitle(key, language, account.role)}
    </NavLink>;
  }

  return <aside id="navigation" className="sidebar">
    <div className="account-badge">
      <span className="tile-icon"><Icon name="contact" size={24} /></span>
      <span><strong dir="auto">{account.fullName}</strong><small>{l(account.role)}</small></span>
    </div>
    <nav aria-label={t('Workspace navigation', 'التنقل في مساحة العمل')}>
      {navigation('overview', 'dashboard')}
      {account.role === roles.BENEFICIARY && navigation('profile', 'contact')}
      {navGroups.map(group => {
        const keys = group.keys.filter(key => can(account, key + ':read') &&
          !(key === 'donors' && account.role === roles.COORDINATOR) &&
          !(key === 'categories' && account.role === roles.BENEFICIARY));
        return keys.length > 0 && <div className="nav-group" key={group.en}>
          <h2>{t(group.en, group.ar)}</h2>
          {keys.map(key => navigation(key, recordIcons[key]))}
        </div>;
      })}
      <div className="nav-group">{navigation('account', 'lock')}</div>
    </nav>
  </aside>;
}
