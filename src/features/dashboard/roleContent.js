import { roles } from '@/shared/session/permissions';

export const roleText = {
  [roles.ADMIN]: ['Review both centers and manage organization settings.', 'راجعي المركزين وأديري إعدادات المؤسسة.'],
  [roles.MANAGER]: ['Review center requests and manage center staff.', 'راجعي طلبات المركز وأديري فريقه.'],
  [roles.COORDINATOR]: ['Manage programs, applications, and deliveries for your center.', 'أديري برامج المركز وطلباته وتسليماته.'],
  [roles.OFFICER]: ['Find beneficiary records and register applications in person.', 'ابحثي عن سجلات المستفيدات وسجّلي الطلبات حضوريًا.'],
  [roles.ACCOUNTANT]: ['Record receipts and expenses and track actual balances.', 'سجّلي المقبوضات والمصروفات وتابعي الأرصدة الفعلية.'],
  [roles.DONOR]: ['Review invitations and receipts for your organization.', 'راجعي الدعوات والمقبوضات لجهتك المانحة.'],
  [roles.BENEFICIARY]: ['Find an activity or follow an application.', 'ابحثي عن نشاط أو تابعي طلبًا.'],
};
export const linksFor = {
  [roles.ADMIN]: ['centers', 'accounts', 'report', 'audit'],
  [roles.MANAGER]: ['accounts', 'projects', 'requests', 'exceptions'],
  [roles.COORDINATOR]: ['projects', 'activities', 'enrollments', 'deliveries'],
  [roles.OFFICER]: ['beneficiaries', 'activities', 'enrollments'],
  [roles.ACCOUNTANT]: ['funding', 'receipts', 'expenses', 'report'],
  [roles.DONOR]: ['funding', 'receipts', 'projects', 'donors'],
  [roles.BENEFICIARY]: ['activities', 'enrollments', 'deliveries', 'employment'],
};
