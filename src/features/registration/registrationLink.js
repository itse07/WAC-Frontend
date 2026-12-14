export function registrationKeyFromHash(hash) {
  return hash.match(/^#\/?registration\/([^/?]+)(?:\?|$)/)?.[1] ?? '';
}

export const registrationOpen = row => row.enrollmentOpen && ['scheduled', 'active'].includes(row.status) &&
  Date.parse(row.registrationStartDate) <= Date.now() && Date.parse(row.registrationEndDate) >= Date.now() &&
  row.enrollmentCount < row.maximumBeneficiaries;
