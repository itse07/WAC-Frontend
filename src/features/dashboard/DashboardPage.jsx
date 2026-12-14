import { Link } from 'react-router-dom';
import { DeferredFinancialData } from '@/features/finance/components/DeferredFinancialData';
import { useReportScope } from '@/features/finance/useReportScope';
import { api } from '@/shared/api/client';
import { apiQuery, overviewQuery } from '@/shared/api/queries';
import { useLocale } from '@/shared/i18n/useLocale';
import { DataTable } from '@/shared/records/DataTable';
import { useAccount } from '@/shared/session/accountContext';
import { can, roles } from '@/shared/session/permissions';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { Window } from '@/shared/ui/Window';
import { Breakdown } from './components/Breakdown';
import { DashboardHero } from './components/DashboardHero';
import { QuickLinks } from './components/QuickLinks';
import { SummaryTiles } from './components/SummaryTiles';
import { linksFor } from './roleContent';

export default function DashboardPage() {
  const account = useAccount();
  const { t } = useLocale();
  const reads = can(account, 'dashboard:read');
  const scope = useReportScope();
  const result = api.useReadQuery(overviewQuery(scope.selected), { skip: !reads });
  const center = api.useReadQuery(apiQuery('/centers/' + account.centerId, 'centers'), {
    skip: !account.centerId || !can(account, 'centers:read'),
  });
  const report = result.currentData;
  const links = linksFor[account.role].filter(key => can(account, key + ':read'));
  return <div className="stack" data-section="overview">
    <DashboardHero centerName={center.currentData?.name} role={account.role} scopeControl={scope.control} />
    {reads && result.isError && <ErrorMessage error={result.error} retry={result.refetch} />}
    <SummaryTiles report={report} reads={reads} loading={reads && result.isFetching} links={links} />
    <div className="split dashboard-split">
      <QuickLinks keys={links} />
      {report && <Window title={t('Recent activity', 'النشاط الأخير')} icon="clock">
        <DataTable rows={report.recentActivity?.slice(0, 6)} columns={['description', 'createdAt']} />
      </Window>}
      {!report && !reads && account.role === roles.BENEFICIARY && <Window title={t('My profile', 'ملفي الشخصي')} icon="contact">
        <div className="panel-body"><Link className="button" to="/profile">{t('Open profile and check eligibility', 'عرض الملف والتحقق من الأهلية')}</Link></div>
      </Window>}
    </div>
    {report && <div className="split">
      <Window title={t('Beneficiaries by center', 'المستفيدات حسب المركز')} icon="building">
        <Breakdown items={report.beneficiariesByCenter} />
      </Window>
      <Window title={t('Beneficiaries by category', 'المستفيدات حسب الفئة')} icon="tags">
        <Breakdown items={report.beneficiariesByCategory} />
      </Window>
    </div>}
    {report && can(account, 'report:read') && <DeferredFinancialData key={scope.selected ?? 'all'} centerId={scope.selected} />}
  </div>;
}
