import { Link } from 'react-router-dom';
import { useLocale } from '@/shared/i18n/useLocale';
import { can } from '@/shared/session/permissions';
import { EligibilitySummary } from './EligibilitySummary';

export function EnrollmentDetail({ row, account }) {
  const { t } = useLocale();
  return <>
    <EligibilitySummary result={row.eligibility} exceptionStatus={row.exceptionStatus} />
    {row.deliveryId && can(account, 'deliveries:read') &&
      <Link className="button" to={'/deliveries?record=' + row.deliveryId}>{t('View delivery', 'عرض التسليم')}</Link>}
    {row.employmentId && can(account, 'employment:read') &&
      <Link className="button" to={'/employment?record=' + row.employmentId}>{t('View employment record', 'عرض سجل التوظيف')}</Link>}
  </>;
}
