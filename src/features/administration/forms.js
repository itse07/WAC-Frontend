import { choose, pick, field, active, currency, code, credentials, activeCenter } from '@/shared/forms/fieldDefinitions';
import { editRecord } from '@/shared/forms/operations';
import { roles, staffRoles } from '@/shared/session/permissions';
import { statuses } from '@/shared/records/statuses';

export const centersLabel = ['Add center', 'إضافة مركز'];

export function editCenters(account, row) {
  const edit = Boolean(row);
  const admin = account.role === roles.ADMIN;
  return editRecord('centers', row, centersLabel, [...(edit ? [] : [code()]), field('name'), field('serviceArea'), field('address'), field('phone', 'tel'),
      ...(edit && admin ? [active()] : [])]);
}

export const pointsLabel = ['Add registration point', 'إضافة نقطة تسجيل'];

export function editPoints(_account, row) {
  const edit = Boolean(row);
  const patch = fields => edit ? [...fields, active()] : fields;
  return editRecord('points', row, pointsLabel, patch([...(edit ? [] : [activeCenter()]), field('name'), field('location')]));
}

export const accountsLabel = ['Create account', 'إنشاء حساب'];

export function editAccounts(account, row) {
  const edit = Boolean(row);
  const admin = account.role === roles.ADMIN;
  return editRecord('accounts', row, accountsLabel, edit ? [field('fullName'), ...(row._id === account._id ? [] : [active()])] : [
      ...credentials(), choose('role', admin ? [...staffRoles, roles.DONOR] : staffRoles.filter(role => role !== roles.MANAGER)),
      ...(admin ? [activeCenter({ when: values => values.role && values.role !== roles.DONOR }),
        pick('donorId', 'donors', { when: values => values.role === roles.DONOR, query: { isActive: true } })] : []),
    ]);
}

export const donorsLabel = ['Add donor', 'إضافة جهة مانحة'];

export function editDonors(_account, row) {
  const edit = Boolean(row);
  const patch = fields => edit ? [...fields, active()] : fields;
  return editRecord('donors', row, donorsLabel, patch([field('organizationName'), field('contactPerson'), field('email', 'email'), field('phone', 'tel'), field('address')]));
}

export const resourcesLabel = ['Add resource', 'إضافة مورد'];

export function editResources(_account, row) {
  const edit = Boolean(row);
  const patch = fields => edit ? [...fields, active()] : fields;
  return editRecord('resources', row, resourcesLabel, edit ? patch([field('name')]) : [field('name'), choose('type', statuses.type), field('unit', 'text', { max: 60 }),
      { ...currency(), when: values => values.type === 'cash' }]);
}
