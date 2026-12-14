import { pick, field, memo, active, code, category, nationalId } from '@/shared/forms/fieldDefinitions';
import { bound, editRecord } from '@/shared/forms/operations';
import { can } from '@/shared/session/permissions';
import { birthDateLimits, currentAge } from './birthDate';

function profileFields(row) {
  const edit = Boolean(row);
  const today = birthDateLimits().max;
  const limits = row?.registrationDate ? birthDateLimits(new Date(row.registrationDate)) : birthDateLimits();
  return [
    field('fullName'), ...(!edit ? [nationalId()] : []), field('phone', 'tel'),
    field('dateOfBirth', 'date', {
      ...limits, optional: edit && !row.dateOfBirth,
      help: value => {
        const age = currentAge(value, today);
        if (age != null) return ['Current age: ' + age, 'العمر الحالي: ' + age];
        return row?.ageAtRegistration == null ? undefined :
          ['Age recorded at registration: ' + row.ageAtRegistration, 'العمر المسجل عند التسجيل: ' + row.ageAtRegistration];
      },
    }),
    field('maritalStatus', 'text', { max: 80 }), field('educationLevel', 'text', { max: 100 }),
    field('disabilityType', 'text', { optional: true, nullable: true }),
    ...(!edit ? [pick('registrationPointId', 'points', { query: { isActive: true } })] : []),
    field('governorateBeforeDisplacement'), field('areaBeforeDisplacement'),
    field('governorateAfterDisplacement'), field('areaAfterDisplacement'),
    category('categoryIds'), memo('notes', { optional: true, nullable: true }),
  ];
}

export const beneficiariesLabel = ['Register beneficiary', 'تسجيل مستفيدة'];

export function editBeneficiaries(account, row) {
  const edit = Boolean(row);
  return editRecord('beneficiaries', row, beneficiariesLabel,
    edit && can(account, 'beneficiaries:correct') ? [nationalId(), active()] : profileFields(row));
}

export function registerMatchedIdentity(account, number, onBack) {
  return { ...bound(editBeneficiaries(account), 'nationalId', number, number), onBack };
}

export const categoriesLabel = ['Add category', 'إضافة فئة'];

export function editCategories(_account, row) {
  const edit = Boolean(row);
  const patch = fields => edit ? [...fields, active()] : fields;
  return editRecord('categories', row, categoriesLabel, patch([...(edit ? [] : [code()]), field('nameEn'), field('nameAr')]));
}
