import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '@/shared/api/client';
import { useAccount } from '@/shared/session/accountContext';
import { useLocale } from '@/shared/i18n/useLocale';
import { Button } from '@/shared/ui/Button';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { Loading } from '@/shared/ui/Loading';
import { PageHeader } from '@/shared/ui/PageHeader';
import { Pagination } from '@/shared/ui/Pagination';
import { can } from '@/shared/session/permissions';
import { recordsQuery } from '@/shared/api/queries';
import { OperationDialog } from '@/shared/forms/OperationDialog';
import { RecordFilters } from '@/shared/records/RecordFilters';
import { RecordDialog } from '@/shared/records/RecordDialog';
import { DataTable } from '@/shared/records/DataTable';

export function RecordsPage({ section, pageTitle, config }) {
  const { t, text } = useLocale();
  const account = useAccount();
  const [params, setParams] = useSearchParams();
  const [operation, setOperation] = useState(null);
  const page = Number(params.get('page')) || 1;
  const recordId = params.get('record');
  const { Toolbar } = config;
  const filters = Object.fromEntries(['search', config.filter?.[0], config.center ? 'centerId' : null].filter(Boolean)
    .map(key => [key, params.get(key) || undefined]));
  const result = api.useReadQuery(recordsQuery(section, page, filters));
  function record(value) {
    setParams(previous => {
      const next = new URLSearchParams(previous);
      if (value) next.set('record', value);
      else next.delete('record');
      return next;
    }, { replace: !value });
  }
  return <div className="stack" data-section={section}>
    <PageHeader title={pageTitle}>
      {Toolbar && <Toolbar account={account} onOperation={setOperation} />}
      {config.create && can(account, config.write) &&
        <Button data-action="create" variant="primary" icon="plus" onClick={() => setOperation(config.create(account))}>
          {text(typeof config.createLabel === 'function' ? config.createLabel(account) : config.createLabel)}
        </Button>}
    </PageHeader>
    <div className="window">
      <RecordFilters key={JSON.stringify(filters)} config={config} params={filters} onApply={setParams} />
      {result.isFetching && !result.currentData ? <Loading /> : result.isError ? <ErrorMessage error={result.error} retry={result.refetch} /> :
        <><DataTable rows={result.currentData?.items} columns={config.columnsFor?.(account) ?? config.columns}
          emptyText={filters.search ? t('No matching records.', 'لا توجد سجلات مطابقة.') : undefined}
          onOpen={row => record(row._id)} />
          <Pagination pagination={result.currentData?.pagination} onPage={next => setParams({ ...Object.fromEntries(
            Object.entries(filters).filter(([, value]) => value)), page: next })} /></>}
    </div>
    {recordId && <RecordDialog key={recordId} section={section} config={config} pageTitle={pageTitle} id={recordId} hidden={Boolean(operation)}
      onClose={() => record(null)} onOperation={setOperation} />}
    {operation && <OperationDialog operation={operation} onClose={saved => {
      setOperation(null);
      if (saved && recordId) record(null);
    }} onBack={operation.onBack || (recordId ? () => setOperation(null) : undefined)} />}
  </div>;
}
