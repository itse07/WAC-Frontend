import { Icon } from '@/shared/ui/Icon';
import { useLocale } from '@/shared/i18n/useLocale';

export function Empty({ text }) {
  const { t } = useLocale();
  return <div className="state"><Icon name="folder" size={25} /><strong>{text || t('No records found', 'لا توجد سجلات')}</strong></div>;
}
