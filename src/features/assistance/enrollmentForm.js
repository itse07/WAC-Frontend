import { pick } from '@/shared/forms/fieldDefinitions';
import { editRecord } from '@/shared/forms/operations';
import { roles } from '@/shared/session/permissions';
import { registrationOpen } from '@/features/registration/registrationLink';
import { EnrollmentResult } from './components/EnrollmentResult';

export const enrollmentsLabel = account => account.role === roles.COORDINATOR
  ? ['Nominate Beneficiary', 'ترشيح مستفيدة'] : ['Enroll in Person', 'تسجيل حضوري'];

export function editEnrollments(account, row) {
  return editRecord('enrollments', row, enrollmentsLabel(account), [
      pick('beneficiaryId', 'beneficiaries', { query: { isActive: true } }),
      pick('activityId', 'activities', { query: { registrationOpen: 'true' }, accept: registrationOpen }),
    ], {
    body: { channel: account.role === roles.COORDINATOR ? 'staff_nomination' : 'in_person' },
    Result: EnrollmentResult,
  });
}

export function identityEnrollment(account, nationalIdValue, match) {
  const op = editEnrollments(account);
  return {
    ...op,
    fields: op.fields.filter(item => item.name !== 'beneficiaryId'),
    body: { nationalId: nationalIdValue, channel: 'in_person' },
    description: [match.maskedName, match.beneficiaryCode].join(' · '),
  };
}
