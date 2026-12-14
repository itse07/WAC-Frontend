import { useLocale } from '@/shared/i18n/useLocale';
import { DataTable } from '@/shared/records/DataTable';
import { Window } from '@/shared/ui/Window';

export function ReportTables({ report }) {
  const { t } = useLocale();
  return <div className="stack">
    <div className="split">
      <Window title={t('Pledged contributions', 'التعهدات')} icon="wallet">
        <DataTable rows={report.pledgedContributions} columns={['resource', 'decision', 'quantity']} />
      </Window>
      <Window title={t('Actual receipts', 'المقبوضات الفعلية')} icon="receipt">
        <DataTable rows={report.receivedContributions} columns={['resource', 'quantity']} />
      </Window>
    </div>
    <Window title={t('Remaining balances by project and resource', 'الأرصدة المتبقية حسب المشروع والمورد')} icon="package">
      <DataTable rows={report.remainingResourceBalances}
        columns={['projectTitle', 'resource', 'totalReceived', 'totalDelivered', 'totalExpenses', 'availableQuantity']} />
    </Window>
    <Window title={t('Expenses by currency and scope', 'المصروفات حسب العملة والنطاق')} icon="chart">
      <DataTable rows={report.expenses} columns={['currency', 'scope', 'amount']} />
    </Window>
  </div>;
}
