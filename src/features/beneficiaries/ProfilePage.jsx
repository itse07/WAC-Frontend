import { Link } from 'react-router-dom';
import { EligibilityButton } from '@/features/assistance/components/EligibilityButton';
import { api } from '@/shared/api/client';
import { apiQuery } from '@/shared/api/queries';
import { useLocale } from '@/shared/i18n/useLocale';
import { RecordDetails } from '@/shared/records/RecordDetails';
import { useAccount } from '@/shared/session/accountContext';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { Loading } from '@/shared/ui/Loading';
import { PageHeader } from '@/shared/ui/PageHeader';
import { Window } from '@/shared/ui/Window';
import { profileFields } from './profileFields';

export default function ProfilePage() {
  const { beneficiaryId } = useAccount();
  const { t, l } = useLocale();
  const profile = api.useReadQuery(apiQuery('/beneficiaries/' + beneficiaryId, 'profile'));

  return <div className="stack">
    <PageHeader title={l('profile')}>
      <EligibilityButton id={beneficiaryId} />
      <Link className="button primary" to="/activities">{t('Browse activities', 'تصفح الأنشطة')}</Link>
    </PageHeader>
    <Window title={t('Details', 'التفاصيل')} icon="contact"><div className="panel-body">
      {profile.isError ? <ErrorMessage error={profile.error} retry={profile.refetch} /> :
        profile.currentData ? <RecordDetails row={profile.currentData} fields={profileFields} /> : <Loading />}
    </div></Window>
  </div>;
}
