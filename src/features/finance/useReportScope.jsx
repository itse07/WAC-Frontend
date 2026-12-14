import { useSearchParams } from 'react-router-dom';
import { api } from '@/shared/api/client';
import { apiQuery } from '@/shared/api/queries';
import { useLocale } from '@/shared/i18n/useLocale';
import { useAccount } from '@/shared/session/accountContext';
import { roles } from '@/shared/session/permissions';

export function useReportScope() {
  const account = useAccount();
  const { t } = useLocale();
  const [params, setParams] = useSearchParams();
  const admin = account.role === roles.ADMIN;
  const selected = admin ? params.get('centerId') : null;
  const centers = api.useReadQuery(apiQuery('/centers', 'centers', { limit: 100 }), { skip: !admin });
  const control = admin && <label className="field">{t('Report center', 'مركز التقرير')}
    <select value={selected || ''} onChange={event => setParams(event.target.value ? { centerId: event.target.value } : {})}>
      <option value="">{t('All centers', 'جميع المراكز')}</option>
      {centers.currentData?.items.map(center => <option value={center._id} key={center._id}>{center.name}</option>)}
    </select>
  </label>;
  return { selected: selected || undefined, control };
}
