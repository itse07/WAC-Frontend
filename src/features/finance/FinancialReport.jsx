import { Link } from 'react-router-dom';
import { useLocale } from '@/shared/i18n/useLocale';
import { useAccount } from '@/shared/session/accountContext';
import { can } from '@/shared/session/permissions';
import { PageHeader } from '@/shared/ui/PageHeader';
import { FinancialData } from './components/FinancialData';
import { useReportScope } from './useReportScope';

export default function FinancialReport() {
  const account = useAccount();
  const { t } = useLocale();
  const scope = useReportScope();
  return <div className="stack"><PageHeader title={t('Financial report', 'التقرير المالي')}
    subtitle={t('Actual amounts in their original currencies and resource units.', 'المبالغ الفعلية بعملاتها ووحدات مواردها الأصلية.')}>
    {scope.control}
  </PageHeader>
    <FinancialData centerId={scope.selected} />
    {can(account, 'expenses:read') && <Link className="button" to="/expenses">{t('View expenses', 'عرض المصروفات')}</Link>}
  </div>;
}
