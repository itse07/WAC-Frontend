import { Link } from 'react-router-dom';
import { api } from '@/shared/api/client';
import { apiQuery } from '@/shared/api/queries';
import { paths } from '@/shared/api/paths';
import { useLocale } from '@/shared/i18n/useLocale';
import { recordTitle } from '@/shared/records/recordTitle';
import { recordIcons } from '@/shared/records/recordIcons';
import { useAccount } from '@/shared/session/accountContext';
import { can } from '@/shared/session/permissions';
import { Icon } from '@/shared/ui/Icon';

function Tile({ icon, value, label, to }) {
  const content = <><span className="tile-icon"><Icon name={icon} size={23} /></span>
    <span><strong>{value ?? '—'}</strong><span className="tile-label">{label}</span></span></>;
  return to ? <Link to={to} className="tile">{content}</Link> : <div className="tile">{content}</div>;
}

function CountTile({ section }) {
  const { language } = useLocale();
  const account = useAccount();
  const result = api.useReadQuery(apiQuery(paths[section], section, { limit: 1 }));
  return <Tile label={recordTitle(section, language, account.role)} icon={recordIcons[section]}
    value={result.currentData?.pagination?.total} to={'/' + section} />;
}

export function SummaryTiles({ report, reads, loading, links }) {
  const { t } = useLocale();
  const account = useAccount();
  const metrics = report ? [
    [t('Registered beneficiaries', 'المستفيدات المسجلات'), report.totalRegisteredBeneficiaries, 'users', 'beneficiaries'],
    [t('Active projects', 'المشاريع النشطة'), report.activeProjects, 'folder', 'projects'],
    [t('Pending enrollments', 'الطلبات المعلقة'), report.pendingEnrollments, 'clipboard', 'enrollments'],
    [t('Completed deliveries', 'التسليمات المكتملة'), report.completedDeliveries, 'package', 'deliveries'],
  ] : [];
  return <div className="tiles" aria-busy={loading}>
      {loading && !report && [0, 1, 2, 3].map(index =>
        <div key={index} className="tile tile-skeleton" aria-hidden="true"><span /><span /></div>)}
      {report ? metrics.map(([label, value, icon, key]) =>
      <Tile key={key} {...{ label, value, icon }} to={can(account, key + ':read') ? '/' + key : undefined} />) :
      !reads && links.filter(key => key !== 'report').map(key => <CountTile key={key} section={key} />)}</div>;
}
