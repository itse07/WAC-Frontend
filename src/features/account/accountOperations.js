import { field, password } from '@/shared/forms/fieldDefinitions';
import { operation } from '@/shared/forms/operations';

export function passwordChange() {
  return operation(['Change password', 'تغيير كلمة المرور'], '/auth/change-password', undefined,
    [field('currentPassword', 'password'), password('newPassword')], { method: 'PATCH', signout: true });
}

export function signOutEverywhere() {
  return operation(['Sign out of all sessions', 'تسجيل الخروج من جميع الجلسات'], '/auth/logout-all', null, [], {
    signout: true,
    description: ['This ends all active sessions for your account.', 'ينهي هذا الإجراء جميع الجلسات النشطة لحسابك.'],
  });
}
