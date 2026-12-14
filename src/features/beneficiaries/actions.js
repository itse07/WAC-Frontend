import { field, password } from '@/shared/forms/fieldDefinitions';
import { bound, recordOperations } from '@/shared/forms/operations';
import { can } from '@/shared/session/permissions';
import { editBeneficiaries, editCategories } from './forms';
import { editEnrollments } from '@/features/assistance/enrollmentForm';

export function beneficiariesActions(row, account) {
  const allowed = permission => can(account, permission);
  const { operations, path, add } = recordOperations('beneficiaries', row);
  if (allowed('beneficiaries:edit')) operations.push(editBeneficiaries(account, row));
  if (row.isActive) {
    if (allowed('beneficiaries:account') && !row.hasAccount) add(['Create beneficiary account', 'إنشاء حساب مستفيدة'], path + '/account', 'beneficiaries',
      [field('email', 'email'), password()]);
    if (allowed('enrollments:create')) operations.push(bound(editEnrollments(account), 'beneficiaryId', row._id, row.fullName));
  }
  return operations;
}

export function categoriesActions(row, account) {
  const allowed = permission => can(account, permission);
  const operations = [];
  if (allowed('categories:manage')) operations.push(editCategories(account, row));
  return operations;
}
