import { profileFields } from './profileFields';
import { RecordsPage } from '@/shared/records/RecordsPage';
import { editCategories, categoriesLabel } from './forms';
import { beneficiariesActions, categoriesActions } from './actions';
import { IdentityToolbar } from './components/IdentityToolbar';
import { BeneficiaryDetail } from './components/BeneficiaryDetail';

const pages = {
  beneficiaries: {
    columns: ['fullName', 'beneficiaryCode', 'registrationPointId', 'isActive'],
    fields: profileFields,
    actions: beneficiariesActions,
    Toolbar: IdentityToolbar,
    Detail: BeneficiaryDetail,
  },
  categories: {
    columns: ['code', 'nameEn', 'nameAr', 'isActive'],
    fields: ['code', 'nameEn', 'nameAr', 'isActive'],
    write: 'categories:manage',
    create: editCategories,
    createLabel: categoriesLabel,
    actions: categoriesActions,
  },
};

export default function BeneficiariesPages({ section, pageTitle }) {
  return <RecordsPage section={section} pageTitle={pageTitle} config={pages[section]} />;
}
