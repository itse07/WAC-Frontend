import { useLocale } from '@/shared/i18n/useLocale';
import { Icon } from '@/shared/ui/Icon';
import { roleText } from '../roleContent';

export function DashboardHero({ centerName, role, scopeControl }) {
  const { t, l, text } = useLocale();
  return <section className="hero">
      <div className="hero-content">
        <div className="hero-context"><Icon name="shield" size={16} />{centerName || l(role)}</div>
        <h1>{t('Workspace overview', 'نظرة عامة على مساحة العمل')}</h1>
        <p>{text(roleText[role])}</p>
      </div>
      {scopeControl ? <div className="hero-scope">{scopeControl}</div> : <span className="hero-emblem"><Icon name="heart" size={75} /></span>}
    </section>;
}
