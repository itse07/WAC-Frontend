import { Button } from '@/shared/ui/Button';
import { Empty } from '@/shared/ui/Empty';
import { useLocale } from '@/shared/i18n/useLocale';
import { CellValue } from '@/shared/records/CellValue';
import { useDirectory } from '@/shared/records/useDirectory';

export function DataTable({ rows, columns, onOpen, emptyText }) {
  const { t, l } = useLocale();
  const directory = useDirectory(columns, rows ?? []);
  if (!rows?.length) return <Empty text={emptyText} />;
  return <div className="table-scroll" tabIndex={0}>
    <table><thead><tr>{columns.map(field => <th scope="col" key={field}>{l(field)}</th>)}
      {onOpen && <th scope="col" className="table-action">{t('Details', 'التفاصيل')}</th>}
    </tr></thead><tbody>{rows.map((row, index) =>
      <tr key={row._id || index}>{columns.map((field, position) =>
        <td key={field}>{position === 0 && onOpen ? <button className="text-button" type="button" onClick={() => onOpen(row)}>
          <CellValue row={row} field={field} directory={directory} />
        </button> : <CellValue row={row} field={field} directory={directory} />}</td>
      )}
      {onOpen && <td className="table-action"><Button data-record-id={row._id} onClick={() => onOpen(row)}>{t('Open', 'عرض')}</Button></td>}</tr>
    )}</tbody></table>
  </div>;
}
