import { RecordsPage } from '@/shared/records/RecordsPage';
import { roles } from '@/shared/session/permissions';
import { statuses } from '@/shared/records/statuses';
import { editReceipts, receiptsLabel, editExpenses, expensesLabel } from './forms';
import { editRequests, requestsLabel } from './requestForm';
import { fundingActions, requestsActions } from './actions';

const pages = {
  funding: {
    columns: ['projectTitle', 'donorName', 'resource', 'pledgedQuantity', 'receivedQuantity', 'decision'],
    fields: ['projectId', 'donorId', 'resourceId', 'pledgedQuantity', 'receivedQuantity', 'decision', 'forwardedAt', 'decisionAt', 'notes'],
    filter: ['decision', statuses.funding],
    actions: fundingActions,
  },
  receipts: {
    columns: ['referenceNumber', 'projectTitle', 'resource', 'quantity', 'receivedAt'],
    fields: ['referenceNumber', 'fundingId', 'resourceId', 'quantity', 'receivedAt', 'notes'],
    write: 'receipts:record',
    create: editReceipts,
    createLabel: receiptsLabel,
  },
  requests: {
    columns: ['purpose', 'activityId', 'amount', 'status', 'requestDate'],
    fields: ['activityId', 'purpose', 'amount', 'spentAmount', 'status', 'requestDate', 'reviewedAt', 'rejectionReason'],
    write: 'requests:create', filter: ['status', statuses.review],
    create: editRequests,
    createLabel: requestsLabel,
    actions: requestsActions,
    filterOptions: account => account.role === roles.ACCOUNTANT ? ['approved'] : statuses.review,
  },
  expenses: {
    columns: ['referenceNumber', 'purpose', 'projectId', 'amount', 'expenseDate'],
    fields: ['referenceNumber', 'scope', 'centerId', 'projectId', 'financialRequestId', 'purpose', 'amount', 'expenseDate'],
    write: 'expenses:record',
    create: editExpenses,
    createLabel: expensesLabel,
  },
};

export default function FinancePages({ section, pageTitle }) {
  return <RecordsPage section={section} pageTitle={pageTitle} config={pages[section]} />;
}
