import { useLocale } from '@/shared/i18n/useLocale';
import { hideInternalIds } from '@/shared/lib/identifiers';
import { Status } from '@/shared/records/Status';
import { formatDate } from '@/shared/i18n/formatDate';
import { displayOption } from '@/shared/records/displayOption';
import { referenceFields, relatedNames, amountFields } from '@/shared/records/referenceFields';

const statusFields = new Set(['status', 'decision', 'isActive', 'enrollmentOpen', 'exceptionStatus']);
const enumFields = new Set(['role', 'status', 'decision', 'type', 'channel', 'scope', 'action', 'activityType']);
const dayFields = new Set(['dateOfBirth', 'lastDeliveryDate', 'nextEligibleDate']);
const businessFields = new Set(['code', 'nationalId', 'beneficiaryCode', 'activityCode', 'projectCode', 'referenceNumber']);

export function CellValue({ row, field, directory = {} }) {
  const { language, l, t } = useLocale();
  const value = row[field];
  const unavailable = t('Unavailable', 'غير متاح');
  const preferred = row[relatedNames[field]] || (field === 'beneficiaryId' && row.beneficiaryCode);
  if (preferred) return <bdi dir="auto">{hideInternalIds(preferred, unavailable)}</bdi>;
  if (field === 'fundingId' && row.projectTitle && row.donorName) {
    return <bdi dir="auto">{hideInternalIds([row.projectTitle, row.donorName].join(' · '), unavailable)}</bdi>;
  }
  const resourceLabel = field === 'resource' ? value : field === 'resourceId' ? row.resource : undefined;
  if (resourceLabel) return <bdi>{resourceLabel.name || resourceLabel.currency || resourceLabel.unit}</bdi>;
  if (value == null || value === '') return <>—</>;
  if (businessFields.has(field)) return <bdi dir="auto">{value}</bdi>;
  if (field === 'enrollmentOpen') return <Status value={value ? 'yes' : 'no'} />;
  if (statusFields.has(field)) return <Status value={value} />;
  if (enumFields.has(field)) return <bdi>{l(value)}</bdi>;
  if (referenceFields[field]) {
    const values = Array.isArray(value) ? value : [value];
    const catalog = row.categories && field === 'categoryIds'
      ? new Map(row.categories.map(item => [item._id, item])) : directory[referenceFields[field]];
    return <bdi dir="auto">{values.map(id => displayOption(catalog?.get(id), language) || unavailable).join(', ') || '—'}</bdi>;
  }
  if (field.endsWith('Id') || field === '_id') return <>{unavailable}</>;
  if (field.endsWith('Date') || field.endsWith('At') || dayFields.has(field)) return <bdi>{formatDate(value, language, dayFields.has(field))}</bdi>;
  if (amountFields.has(field)) {
    const resource = row.resource || directory.resources?.get(row.resourceId);
    return <bdi className="amount">{value}{(row.currency || resource?.currency || resource?.unit) && ' ' + (row.currency || resource?.currency || resource?.unit)}</bdi>;
  }
  if (typeof value === 'object') return <>—</>;
  return <bdi dir="auto">{hideInternalIds(value, unavailable)}</bdi>;
}
