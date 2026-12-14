import { EligibilityButton } from '@/features/assistance/components/EligibilityButton';
import { editEnrollments } from '@/features/assistance/enrollmentForm';
import { bound } from '@/shared/forms/operations';
import { can, roles } from '@/shared/session/permissions';

export function BeneficiaryDetail({ row, account, onOperation }) {
  if (!can(account, 'beneficiaries:eligibility')) return null;
  const canNominate = account.role === roles.COORDINATOR && can(account, 'enrollments:create');

  function nominate(activity) {
    const operation = bound(editEnrollments(account), 'beneficiaryId', row._id, row.fullName || row.beneficiaryCode);
    onOperation(bound(operation, 'activityId', activity._id, activity.title));
  }

  return <div><EligibilityButton id={row._id} onNominate={canNominate ? nominate : undefined} /></div>;
}
