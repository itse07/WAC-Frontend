import { hideInternalIds } from '@/shared/lib/identifiers';

export function rowName(row) {
  const name = row?.fullName || row?.title || row?.organizationName || row?.name || row?.purpose || row?.position ||
    row?.description || row?.activityTitle || row?.projectTitle || row?.enrollmentLabel;
  return row?.referenceNumber || hideInternalIds(name, '')?.trim();
}
