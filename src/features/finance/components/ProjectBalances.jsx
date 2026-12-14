import { useState } from 'react';
import { api } from '@/shared/api/client';
import { apiQuery } from '@/shared/api/queries';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { Loading } from '@/shared/ui/Loading';
import { Pagination } from '@/shared/ui/Pagination';
import { Window } from '@/shared/ui/Window';
import { useLocale } from '@/shared/i18n/useLocale';
import { DataTable } from '@/shared/records/DataTable';

export function ProjectBalances({ id }) {
  const { t } = useLocale();
  const [page, setPage] = useState(1);
  const result = api.useReadQuery(apiQuery('/projects/' + id + '/balances', 'balances', { page, limit: 8 }));
  return <Window title={t('Project resource balances', 'أرصدة موارد المشروع')} icon="wallet">
    {!result.currentData && result.isFetching ? <Loading /> : result.isError ? <ErrorMessage error={result.error} retry={result.refetch} /> : <>
      <DataTable rows={result.currentData?.items} columns={['resource', 'totalReceived', 'totalDelivered', 'totalExpenses', 'availableQuantity']} />
      <Pagination pagination={result.currentData?.pagination} onPage={setPage} />
    </>}
  </Window>;
}
