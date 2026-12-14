import { api } from '@/shared/api/client';
import { apiQuery } from '@/shared/api/queries';
import { useAccount } from '@/shared/session/accountContext';
import { useLocale } from '@/shared/i18n/useLocale';
import { Dialog } from '@/shared/ui/Dialog';
import { Empty } from '@/shared/ui/Empty';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { Loading } from '@/shared/ui/Loading';
import { paths } from '@/shared/api/paths';
import { rowName } from '@/shared/records/recordName';
import { RecordDetails } from '@/shared/records/RecordDetails';
import { ActionButtons } from '@/shared/records/ActionButtons';
import { objectIdPattern } from '@/shared/lib/identifiers';

export function RecordDialog({ section, config, pageTitle, id, onClose, hidden, onOperation }) {
  const account = useAccount();
  const { t } = useLocale();
  const valid = objectIdPattern.test(id);
  const read = api.useReadQuery(apiQuery(paths[section] + '/' + id, section), { skip: !valid });
  const row = read.currentData;
  const { Detail, actions, fields, columns } = config;
  if (hidden) return null;

  return <Dialog title={rowName(row) || pageTitle} onClose={onClose}>
    {!valid ? <Empty text={t('Invalid record ID.', 'معرّف السجل غير صالح.')} /> :
      read.isError ? <ErrorMessage error={read.error} retry={read.refetch} /> :
      !row ? <Loading /> : <div className="stack">
        <RecordDetails row={row} fields={[...new Set([...fields, ...columns])]} />
        {Detail && <Detail row={row} account={account} busy={read.isFetching} onOperation={onOperation} />}
        {actions && <ActionButtons actions={actions(row, account)} busy={read.isFetching} onOperation={onOperation} />}
      </div>}
  </Dialog>;
}
