import { Icon } from '@/shared/ui/Icon';
import { useLocale } from '@/shared/i18n/useLocale';
import { Status } from '@/shared/records/Status';
import { formatDate } from '@/shared/i18n/formatDate';

const reasonsAr = {
  'The beneficiary is inactive': 'حساب المستفيدة غير نشط',
  'The beneficiary does not match the project target categories': 'المستفيدة خارج الفئات المستهدفة للمشروع',
  'Previous assistance received within six months and active employment at this center': 'استلمت المستفيدة مساعدة خلال ستة أشهر وتعمل حاليًا في هذا المركز',
  'Previous assistance received within six months': 'استلمت المستفيدة مساعدة خلال الأشهر الستة الماضية',
  'Active employment at the assisting center': 'المستفيدة تعمل حاليًا في المركز المقدّم للمساعدة',
  'The beneficiary meets the activity eligibility rules': 'المستفيدة تستوفي شروط الأهلية للنشاط',
};

export function EligibilitySummary({ result, exceptionStatus, activityTitle }) {
  const { t, language } = useLocale();
  if (!result) return null;
  return <section className="inset eligibility">
    <h3><Icon name="shield" /> {t('Activity eligibility', 'أهلية النشاط')}</h3>
    <p><strong>{result.eligible ? t('Eligible', 'مؤهلة') : t('Ineligible', 'غير مؤهلة')}</strong>
      {' · '}<bdi>{language === 'ar' ? reasonsAr[result.reason] || result.reason : result.reason}</bdi></p>
    <dl className="details">
      {activityTitle && <div><dt>{t('Activity', 'النشاط')}</dt><dd><bdi>{activityTitle}</bdi></dd></div>}
      <div><dt>{t('Last delivery', 'آخر تسليم')}</dt><dd>{formatDate(result.lastDeliveryDate, language, true)}</dd></div>
      <div><dt>{t('Next eligible date', 'تاريخ الأهلية التالي')}</dt><dd>{formatDate(result.nextEligibleDate, language, true)}</dd></div>
      <div><dt>{t('Humanitarian exception', 'الاستثناء الإنساني')}</dt><dd>{exceptionStatus ? <Status value={exceptionStatus} /> :
        result.exceptionRequired ? t('Required', 'مطلوب') : t('Not required', 'غير مطلوب')}</dd></div>
      <div><dt>{t('Employment restriction', 'قيد التوظيف')}</dt><dd>{result.employmentRestriction ? t('Yes', 'نعم') : t('No', 'لا')}</dd></div>
    </dl>
  </section>;
}
