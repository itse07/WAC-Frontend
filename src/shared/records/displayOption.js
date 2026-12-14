import { rowName } from '@/shared/records/recordName';

export function displayOption(row, language) {
  if (row?.beneficiaryCode) return [row.fullName, row.beneficiaryCode].filter(Boolean).join(' · ');
  if (row?.nameEn) return language === 'ar' ? row.nameAr : row.nameEn;
  if (row?.pledgedQuantity) return [row.projectTitle, row.donorName, row.resource?.name, row.pledgedQuantity].filter(Boolean).join(' · ');
  return rowName(row);
}
