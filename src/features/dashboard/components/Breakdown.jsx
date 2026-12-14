import { useLocale } from '@/shared/i18n/useLocale';
import { Empty } from '@/shared/ui/Empty';

export function Breakdown({ items }) {
  const { rtl } = useLocale();
  if (!items?.length) return <Empty />;
  const maximum = Math.max(1, ...items.map(item => item.total));
  return <ul className="breakdown">
    {items.map(item => <li key={item._id}>
      <div><bdi>{item.name || (rtl ? item.nameAr : item.nameEn)}</bdi><strong>{item.total}</strong></div>
      <progress aria-label={item.name || (rtl ? item.nameAr : item.nameEn)} value={item.total} max={maximum} />
    </li>)}
  </ul>;
}
