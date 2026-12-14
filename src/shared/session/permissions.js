export const roles = {
  ADMIN: 'administrator', MANAGER: 'manager', COORDINATOR: 'coordinator', OFFICER: 'registration_officer',
  ACCOUNTANT: 'accountant', DONOR: 'donor', BENEFICIARY: 'beneficiary',
};
export const staffRoles = [roles.MANAGER, roles.COORDINATOR, roles.OFFICER, roles.ACCOUNTANT];
export const can = (account, permission) => Boolean(account?.permissions?.includes(permission));
