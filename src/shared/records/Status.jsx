import { useLocale } from '@/shared/i18n/useLocale';

export function Status({ value }) {
  const { l } = useLocale();
  const key = typeof value === 'boolean' ? (value ? 'active' : 'inactive') : value;
  if (!key) return <>—</>;
  const tone = ['approved', 'active', 'completed', 'employed', 'yes'].includes(key) ? 'positive' :
    ['rejected', 'declined', 'cancelled', 'inactive', 'no'].includes(key) ? 'negative' : 'pending';
  return <span className={'status ' + tone}>{l(key)}</span>;
}
