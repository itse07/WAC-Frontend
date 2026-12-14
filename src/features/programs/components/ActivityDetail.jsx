import { Link } from 'react-router-dom';
import { EligibilitySummary } from '@/features/assistance/components/EligibilitySummary';
import { api } from '@/shared/api/client';
import { apiQuery } from '@/shared/api/queries';
import { useLocale } from '@/shared/i18n/useLocale';
import { ActionButtons } from '@/shared/records/ActionButtons';
import { can } from '@/shared/session/permissions';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { Loading } from '@/shared/ui/Loading';
import { activitiesActions } from '../actions';
import { ShareRegistration } from './ShareRegistration';

export function ActivityDetail({ row, account, busy, onOperation }) {
  const { t } = useLocale();
  const managesActivity = can(account, 'activities:manage');
  const online = can(account, 'enrollments:online');
  const activityId = row._id;
  const project = api.useReadQuery(apiQuery('/projects/' + row.projectId, 'projects'), {
    skip: !row.projectId || !managesActivity,
  });
  const eligibility = api.useReadQuery(apiQuery(
    '/beneficiaries/' + account.beneficiaryId + '/eligibility', 'enrollments', { activityId },
  ), { skip: !online });
  const applications = api.useReadQuery(apiQuery('/enrollments', 'enrollments', { activityId, limit: 1 }), { skip: !online });
  const hasApplication = applications.currentData?.pagination.total > 0;
  const actions = activitiesActions(row, account, {
    project: project.currentData,
    eligibility: eligibility.currentData,
    applicationExists: !applications.currentData || hasApplication,
  });

  return <>
    {eligibility.isError && <ErrorMessage error={eligibility.error} retry={eligibility.refetch} />}
    {applications.isError && <ErrorMessage error={applications.error} retry={applications.refetch} />}
    {online && (eligibility.isFetching || applications.isFetching) &&
      <Loading text={t('Checking eligibility…', 'جارٍ التحقق من الأهلية…')} />}
    <EligibilitySummary result={eligibility.currentData} />
    {online && hasApplication && <Link className="button" to="/enrollments">{t('View my applications', 'عرض طلباتي')}</Link>}
    {managesActivity && row.publicLinkKey && row.enrollmentOpen && <ShareRegistration code={row.publicLinkKey} />}
    <ActionButtons actions={actions} busy={busy} onOperation={onOperation} />
  </>;
}
