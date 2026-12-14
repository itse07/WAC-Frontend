import { useLocale } from '@/shared/i18n/useLocale';

export function Loading({ text }) {
  const { t } = useLocale();
  return <div className="state" role="status"><span className="spinner" />{text || t('Loading…', 'جارٍ التحميل…')}</div>;
}
