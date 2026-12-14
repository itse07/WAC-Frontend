import { optionalMemo } from '@/shared/forms/fieldDefinitions';
import { bound, recordOperations } from '@/shared/forms/operations';
import { can } from '@/shared/session/permissions';
import { operating } from '@/shared/records/stages';
import { editReceipts } from './forms';

export function fundingActions(row, account) {
  const allowed = permission => can(account, permission);
  const { operations, path, add } = recordOperations('funding', row);
  if (allowed('funding:decide') && row.decision === 'pending' && operating({ status: row.projectStatus })) {
    for (const [decision, title] of [
      ['approved', ['Approve commitment', 'الموافقة على الالتزام']],
      ['declined', ['Decline invitation', 'رفض الدعوة']],
    ]) add(title, path + '/decision', 'funding', [optionalMemo('notes')], { body: { decision }, submit: title, danger: decision === 'declined' });
  }
  if (allowed('receipts:record') && row.decision === 'approved') {
    operations.push(bound(editReceipts(account), 'fundingId', row._id, [row.projectTitle, row.donorName].filter(Boolean).join(' · ')));
  }
  return operations;
}

export function requestsActions(row, account) {
  const allowed = permission => can(account, permission);
  const { operations, transition } = recordOperations('requests', row);
  if (allowed('requests:review') && row.status === 'pending' && row.requestedBy !== account._id) {
    if (['scheduled', 'active'].includes(row.activityStatus)) transition('approve');
    transition('reject');
  }
  return operations;
}
