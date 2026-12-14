import { useLocale } from '@/shared/i18n/useLocale';
import { CellValue } from '@/shared/records/CellValue';
import { useDirectory } from '@/shared/records/useDirectory';
import { relatedNames } from '@/shared/records/referenceFields';

export function RecordDetails({ row, fields }) {
  const { l } = useLocale();
  const directory = useDirectory(fields, [row]);
  return <dl className="details">{fields.filter(field => field !== '_id' && field !== 'entityId' &&
    (row[field] != null || row[relatedNames[field]])).map(field =>
    <div key={field}><dt>{l(field)}</dt><dd><CellValue row={row} field={field} directory={directory} /></dd></div>
  )}</dl>;
}
