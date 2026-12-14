import { Button } from '@/shared/ui/Button';
import { useLocale } from '@/shared/i18n/useLocale';

export function Pagination({ pagination, onPage }) {
  const { t } = useLocale();
  if (!pagination || pagination.totalPages < 2) return null;
  const { page, totalPages, total } = pagination;
  return <footer className="pagination"><span>{total} {t('records', 'سجل')}</span><div className="button-row">
    <Button disabled={page <= 1} onClick={() => onPage(page - 1)}>{t('Previous', 'السابق')}</Button>
    <span>{page} / {totalPages}</span>
    <Button disabled={page >= totalPages} onClick={() => onPage(page + 1)}>{t('Next', 'التالي')}</Button>
  </div></footer>;
}
