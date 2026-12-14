import { api } from '@/shared/api/client';
import { apiQuery } from '@/shared/api/queries';
import { useAccount } from '@/shared/session/accountContext';
import { useLocale } from '@/shared/i18n/useLocale';
import { Button } from '@/shared/ui/Button';
import { roles } from '@/shared/session/permissions';

export function RecordFilters({ config, params, onApply }) {
  const { t, l } = useLocale();
  const account = useAccount();
  const { filter, center } = config;
  const centerFilter = center && account.role === roles.ADMIN;
  const centers = api.useReadQuery(apiQuery('/centers', 'centers', { limit: 100 }), { skip: !centerFilter });
  const options = config.filterOptions?.(account) ?? filter?.[1];
  return <form className="filters" onSubmit={event => {
    event.preventDefault();
    onApply(Object.fromEntries([...new FormData(event.currentTarget)].filter(([, value]) => value.trim())
      .map(([key, value]) => [key, value.trim()])));
  }}>
    <label className="search"><span>{t('Search', 'بحث')}</span><input name="search" type="search" dir="auto"
      maxLength={100} defaultValue={params.search || ''} placeholder={t('Search records', 'بحث في السجلات')} /></label>
    {filter && <label><span>{l(filter[0])}</span><select name={filter[0]} defaultValue={params[filter[0]] || ''}>
      <option value="">{t('All', 'الكل')}</option>
      {options.map(option => <option key={option} value={option}>{l(option)}</option>)}
    </select></label>}
    {centerFilter && <label><span>{l('centerId')}</span><select name="centerId" defaultValue={params.centerId || ''}>
      <option value="">{t('All centers', 'جميع المراكز')}</option>
      {centers.currentData?.items.map(center => <option key={center._id} value={center._id}>{center.name}</option>)}
    </select></label>}
    <Button type="submit" icon="search">{t('Filter', 'تصفية')}</Button>
    {Object.values(params).some(Boolean) && <Button onClick={() => onApply({})}>{t('Clear', 'مسح')}</Button>}
  </form>;
}
