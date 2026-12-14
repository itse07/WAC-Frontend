import { Icon } from '@/shared/ui/Icon';
import { useLocale } from '@/shared/i18n/useLocale';

export function Brand() {
  const { t } = useLocale();
  return <span className="brand">
    <span className="brand-icon"><Icon name="heart" size={23} /></span>
    <span>{t('Women’s Affairs Center', 'مركز شؤون المرأة')}</span>
  </span>;
}
