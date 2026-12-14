import { credentials } from '@/shared/forms/fieldDefinitions';
import { recordOperations } from '@/shared/forms/operations';
import { can, roles } from '@/shared/session/permissions';
import { editCenters, editPoints, editAccounts, editDonors, editResources } from './forms';

export function centersActions(row, account) {
  const allowed = permission => can(account, permission);
  const operations = [];
  if (allowed('centers:edit')) operations.push(editCenters(account, row));
  return operations;
}

export function pointsActions(row, account) {
  const allowed = permission => can(account, permission);
  const operations = [];
  if (allowed('points:manage')) operations.push(editPoints(account, row));
  return operations;
}

export function accountsActions(row, account) {
  const allowed = permission => can(account, permission);
  const { operations, path, add } = recordOperations('accounts', row);
  if (allowed('accounts:manage') && row.role !== roles.ADMIN && (account.role === roles.ADMIN || row.role !== roles.MANAGER)) {
    operations.push(editAccounts(account, row));
    if (row.isActive && [roles.MANAGER, roles.COORDINATOR].includes(row.role)) {
      add(['Replace center lead', 'استبدال مسؤول المركز'], path + '/replace', 'accounts', credentials(), {
        description: ['The current account is deactivated and its sessions are revoked.', 'سيُعطل الحساب الحالي وتُلغى جلساته.'],
      });
    }
  }
  return operations;
}

export function donorsActions(row, account) {
  const allowed = permission => can(account, permission);
  const operations = [];
  if (allowed('donors:manage')) operations.push(editDonors(account, row));
  return operations;
}

export function resourcesActions(row, account) {
  const allowed = permission => can(account, permission);
  const operations = [];
  if (allowed('resources:manage')) operations.push(editResources(account, row));
  return operations;
}
