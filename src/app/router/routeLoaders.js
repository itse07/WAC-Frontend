const loadAdministration = () => import('@/features/administration/AdministrationPages');
const loadBeneficiaries = () => import('@/features/beneficiaries/BeneficiariesPages');
const loadPrograms = () => import('@/features/programs/ProgramsPages');
const loadAssistance = () => import('@/features/assistance/AssistancePages');
const loadFinance = () => import('@/features/finance/FinancePages');

export const recordLoaders = {
  centers: loadAdministration,
  points: loadAdministration,
  accounts: loadAdministration,
  donors: loadAdministration,
  resources: loadAdministration,
  audit: loadAdministration,
  beneficiaries: loadBeneficiaries,
  categories: loadBeneficiaries,
  projects: loadPrograms,
  activities: loadPrograms,
  enrollments: loadAssistance,
  exceptions: loadAssistance,
  deliveries: loadAssistance,
  employment: loadAssistance,
  funding: loadFinance,
  receipts: loadFinance,
  requests: loadFinance,
  expenses: loadFinance,
};

export const pageLoaders = {
  overview: () => import('@/features/dashboard/DashboardPage'),
  account: () => import('@/features/account/AccountPage'),
  profile: () => import('@/features/beneficiaries/ProfilePage'),
  registration: () => import('@/features/registration/PublicRegistrationPage'),
  report: () => import('@/features/finance/FinancialReport'),
  ...recordLoaders,
};
