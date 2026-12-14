import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EligibilitySummary } from '@/features/assistance/components/EligibilitySummary';
import { api } from '@/shared/api/client';
import { apiQuery } from '@/shared/api/queries';
import { OperationDialog } from '@/shared/forms/OperationDialog';
import { useLocale } from '@/shared/i18n/useLocale';
import { keyPattern } from '@/shared/lib/identifiers';
import { RecordDetails } from '@/shared/records/RecordDetails';
import { useAccount } from '@/shared/session/accountContext';
import { can } from '@/shared/session/permissions';
import { Button } from '@/shared/ui/Button';
import { Empty } from '@/shared/ui/Empty';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { Loading } from '@/shared/ui/Loading';
import { PageHeader } from '@/shared/ui/PageHeader';
import { Window } from '@/shared/ui/Window';
import { applyForActivity, onlineApplication } from './onlineApplication';

export default function PublicRegistration() {
  const { code } = useParams();
  const account = useAccount();
  const { t, text } = useLocale();
  const [form, setForm] = useState(null);
  const valid = keyPattern.test(code || '');
  const preview = api.useReadQuery(apiQuery('/activities/registration/' + code, 'registration', undefined, true), { skip: !valid });
  const activity = preview.currentData;
  const canApply = activity && can(account, 'enrollments:online');
  const eligibility = api.useReadQuery(apiQuery('/beneficiaries/' + account.beneficiaryId + '/eligibility', 'enrollments', { activityId: activity?.activityId }), { skip: !canApply });
  const applications = api.useReadQuery(apiQuery('/enrollments', 'enrollments', { activityId: activity?.activityId, limit: 1 }), { skip: !canApply });
  if (!valid) return <Empty text={t('Registration link is unavailable.', 'رابط التسجيل غير متاح.')} />;
  if (preview.isError) return <ErrorMessage error={preview.error} retry={preview.refetch} />;
  if (!activity) return <Loading />;
  return <div className="stack"><PageHeader title={activity.title} />
    <Window title={t('Activity details', 'تفاصيل النشاط')} icon="calendar"><div className="stack panel-body">
      <RecordDetails row={activity} fields={['description', 'activityType', 'registrationEndDate', 'activityDate']} />
      {!canApply && <p className="notice">{t('A beneficiary account is required to apply online.', 'التقديم الإلكتروني يتطلب حساب مستفيدة.')}</p>}
      {(eligibility.isFetching || applications.isFetching) && <Loading />}
      {eligibility.isError && <ErrorMessage error={eligibility.error} retry={eligibility.refetch} />}
      {applications.isError && <ErrorMessage error={applications.error} retry={applications.refetch} />}
      <EligibilitySummary result={eligibility.currentData} />
      {applications.currentData?.pagination.total > 0 ? <Link className="button" to="/enrollments">{t('View my applications', 'عرض طلباتي')}</Link> :
        eligibility.currentData?.eligible && applications.currentData &&
        <div><Button variant="primary" onClick={() => setForm(onlineApplication(code, activity.title))}>{text(applyForActivity)}</Button></div>}
    </div></Window>
    {form && <OperationDialog operation={form} onClose={() => setForm(null)} />}
  </div>;
}
