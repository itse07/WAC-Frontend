import { field, memo, decimal, reference, inStages } from '@/shared/forms/fieldDefinitions';
import { recordOperations } from '@/shared/forms/operations';
import { can } from '@/shared/session/permissions';

export function enrollmentsActions(row, account) {
  const allowed = permission => can(account, permission);
  const { operations, add, transition } = recordOperations('enrollments', row);
  const open = inStages('pending', 'approved')(row);
  const reviewable = open && ['approved', 'active'].includes(row.projectStatus) && ['scheduled', 'active'].includes(row.activityStatus);
  const eligible = row.eligibility?.eligible || (row.eligibility?.exceptionRequired && row.exceptionStatus === 'approved');
  if (allowed('enrollments:review') && reviewable && row.status === 'pending') {
    if (eligible) transition('approve');
    transition('reject');
  }
  if (allowed('exceptions:create') && reviewable && !row.fulfilled && row.eligibility?.exceptionRequired &&
      !['pending', 'approved'].includes(row.exceptionStatus)) {
    add(['Request exception', 'طلب استثناء'], '/exceptions', 'exceptions', [memo('reason')], { body: { enrollmentId: row._id } });
  }
  const fulfil = reviewable && row.status === 'approved' && row.activityStatus === 'active' && row.projectStatus === 'active' && !row.fulfilled;
  if (fulfil && row.activityType === 'employment' && allowed('employment:manage')) {
    add(['Record employment referral', 'تسجيل إحالة للتوظيف'], '/employment', 'employment', [field('position')], { body: { enrollmentId: row._id } });
  } else if (fulfil && eligible && allowed('deliveries:record')) {
    add(['Record delivery', 'تسجيل تسليم'], '/deliveries', 'delivery', [decimal('quantity'), reference('delivery')], {
      body: { enrollmentId: row._id }, defaults: { quantity: row.quantityPerBeneficiary },
    });
  }
  if (allowed('enrollments:cancel') && open && !row.fulfilled) transition('cancel', ['Cancel application', 'إلغاء الطلب']);
  return operations;
}

export function exceptionsActions(row, account) {
  const allowed = permission => can(account, permission);
  const { operations, path, add } = recordOperations('exceptions', row);
  if (allowed('exceptions:decide') && row.decision === 'pending' && row.requestedBy !== account._id) {
    for (const [decision, title] of [
      ['approved', ['Approve exception', 'الموافقة على الاستثناء']],
      ['rejected', ['Reject exception', 'رفض الاستثناء']],
    ]) add(title, path + '/decision', 'exceptions', [memo('decisionNotes')], { body: { decision }, submit: title, danger: decision === 'rejected' });
  }
  return operations;
}

export function employmentActions(row, account) {
  const allowed = permission => can(account, permission);
  const { operations, path, add } = recordOperations('employment', row);
  if (allowed('employment:manage')) {
    const changes = row.status === 'referred' ? [
      ['employed', ['Confirm employment', 'تأكيد التوظيف']], ['rejected', ['Reject referral', 'رفض الإحالة']],
    ] : row.status === 'employed' ? [['ended', ['End employment', 'إنهاء التوظيف']]] : [];
    for (const [status, title] of changes) add(title, path, 'employment', [], { method: 'PATCH', body: { status }, submit: title });
  }
  return operations;
}
