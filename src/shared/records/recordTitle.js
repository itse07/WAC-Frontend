import { roles } from '@/shared/session/permissions';
import { label, pair } from '@/shared/i18n/labels';

export function recordTitle(key, language, role) {
  if (role === roles.BENEFICIARY && key === 'enrollments') return pair(language, 'My applications', 'طلباتي');
  if (role === roles.DONOR && key === 'funding') return pair(language, 'Funding invitations', 'دعوات التمويل');
  if (role === roles.DONOR && key === 'donors') return label('organization', language);
  return label(key, language);
}
