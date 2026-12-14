export const invalidate = {
  projects: ['activities', 'funding', 'balances', 'report'],
  activities: ['projects', 'enrollments', 'registration'],
  beneficiaries: ['enrollments', 'profile'], enrollment: ['enrollments', 'activities', 'registration'],
  enrollments: ['activities', 'registration', 'exceptions', 'employment', 'deliveries'],
  exceptions: ['enrollments', 'profile'], delivery: ['deliveries', 'enrollments', 'balances', 'report', 'profile'],
  employment: ['enrollments', 'profile'], funding: ['receipts', 'balances', 'report'],
  receipts: ['funding', 'balances', 'report'], expenses: ['requests', 'balances', 'report'],
  accounts: ['centers'], centers: ['points', 'accounts'], points: ['beneficiaries'],
};
