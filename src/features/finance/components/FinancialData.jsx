import { api } from '@/shared/api/client';
import { financialQuery } from '@/shared/api/queries';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { Loading } from '@/shared/ui/Loading';
import { ReportTables } from './ReportTables';

export function FinancialData({ centerId }) {
  const result = api.useReadQuery(financialQuery(centerId));
  return <>
    {result.isError && <ErrorMessage error={result.error} retry={result.refetch} />}
    {result.currentData ? <ReportTables report={result.currentData} /> : result.isFetching && <Loading />}
  </>;
}
