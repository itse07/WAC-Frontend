import { choose, pick, memo, decimal, timestamp, currency, reference, inStages, optionalMemo } from '@/shared/forms/fieldDefinitions';
import { editRecord } from '@/shared/forms/operations';

export const receiptsLabel = ['Record receipt', 'تسجيل مقبوض'];

export function editReceipts(_account, row) {
  return editRecord('receipts', row, receiptsLabel, [pick('fundingId', 'funding', { query: { decision: 'approved' } }), decimal('quantity'),
      reference('receipt'), timestamp('receivedAt', { optional: true }), optionalMemo('notes')]);
}

export const expensesLabel = ['Record expense', 'تسجيل مصروف'];

export function editExpenses(_account, row) {
  return editRecord('expenses', row, expensesLabel, [
      choose('_scope', ['center', 'project'], { local: true, title: ['Scope', 'النطاق'] }),
      pick('projectId', 'projects', { query: { statusGroup: 'spending' },
        accept: inStages('approved', 'active', 'completed'), when: values => values._scope === 'project' }),
      pick('financialRequestId', 'requests', { query: values => ({ status: 'approved', projectId: values.projectId }), optional: true, dependsOn: 'projectId',
        when: values => Boolean(values.projectId) && values._scope === 'project',
        accept: (request, values) => request.projectId === values.projectId }),
      decimal('amount'), currency(), memo('purpose'), reference('expense'), timestamp('expenseDate', { optional: true }),
    ], { defaults: { _scope: 'center' } });
}
