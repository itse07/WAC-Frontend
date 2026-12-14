import { useLocale } from '@/shared/i18n/useLocale';
import { EligibilitySummary } from './EligibilitySummary';

export function EnrollmentResult({ data }) {
  const { t } = useLocale();
  return <>
    <p role="status">{t('Application submitted.', 'تم تقديم الطلب.')}</p>
    <EligibilitySummary result={data.eligibility} />
  </>;
}
