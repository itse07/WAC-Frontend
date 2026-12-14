import { useState } from 'react';
import { api } from '@/shared/api/client';
import { apiQuery } from '@/shared/api/queries';
import { usePickerSearch } from '@/shared/forms/usePickerSearch';
import { registrationOpen } from '@/features/registration/registrationLink';
import { Button } from '@/shared/ui/Button';
import { Dialog } from '@/shared/ui/Dialog';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { Empty } from '@/shared/ui/Empty';
import { Loading } from '@/shared/ui/Loading';
import { Pagination } from '@/shared/ui/Pagination';
import { useLocale } from '@/shared/i18n/useLocale';
import { EligibilitySummary } from './EligibilitySummary';

export function EligibilityDialog({ id, onClose, onNominate }) {
  const { t } = useLocale();
  const [activityId, setActivity] = useState('');
  const { typed, search, page, setTyped, startSearch, setPage } = usePickerSearch();
  const list = api.useReadQuery(apiQuery('/activities', 'activities', { eligibility: 'true', page, limit: 25, search: search || undefined }));
  const options = list.currentData?.items ?? [];
  const activity = options.find(item => item._id === activityId);
  const result = api.useReadQuery(apiQuery('/beneficiaries/' + id + '/eligibility', 'enrollments', { activityId }), { skip: !activity });
  const canNominate = onNominate && activity && registrationOpen(activity) && result.currentData?.eligible && !result.isFetching;
  const applications = api.useReadQuery(apiQuery('/enrollments', 'enrollments', { activityId, beneficiaryId: id, limit: 1 }), {
    skip: !canNominate,
  });
  return <Dialog title={t('Check eligibility', 'التحقق من الأهلية')} onClose={onClose}>
    <div className="stack">
      <form className="picker-search" onSubmit={event => { event.preventDefault(); setActivity(''); startSearch(); }}>
        <input type="search" aria-label={t('Search activities', 'بحث عن الأنشطة')} value={typed}
          placeholder={t('Search activities', 'بحث عن الأنشطة')}
          maxLength={100} onChange={event => { setTyped(event.currentTarget.value); setActivity(''); }} dir="auto" />
        <Button type="submit" icon="search">{t('Search', 'بحث')}</Button>
      </form>
      {list.isFetching && <Loading />}
      {list.isError && <ErrorMessage error={list.error} retry={list.refetch} />}
      {!list.isFetching && list.currentData?.pagination.total === 0 && <Empty text={search
        ? t('No activities match your search.', 'لا توجد أنشطة تطابق بحثك.')
        : t('No scheduled or active activities are available for an eligibility check.', 'لا توجد أنشطة مجدولة أو نشطة للتحقق من الأهلية.')} />}
      {options.length > 0 && <label className="field">{t('Activity', 'النشاط')}
          <select name="activityId" disabled={list.isFetching} value={activityId} onChange={event => setActivity(event.target.value)}>
            <option value="">{t('Select an activity', 'اختاري نشاطًا')}</option>
            {options.map(item => <option value={item._id} key={item._id}>
              {[item.title, item.projectTitle].filter(Boolean).join(' · ')}
            </option>)}
          </select>
        </label>}
      <Pagination pagination={list.currentData?.pagination} onPage={next => { setActivity(''); setPage(next); }} />
      {activity && (result.isFetching ? <Loading /> : result.isError ? <ErrorMessage error={result.error} retry={result.refetch} /> :
        <EligibilitySummary result={result.currentData} activityTitle={activity.title} />)}
      {canNominate && applications.isError && <ErrorMessage error={applications.error} retry={applications.refetch} />}
      {canNominate && applications.currentData?.pagination.total > 0 &&
        <p className="notice">{t('An application already exists for this activity.', 'يوجد طلب مسجل لهذا النشاط.')}</p>}
      {canNominate && !applications.isFetching && applications.currentData?.pagination.total === 0 &&
        <div><Button variant="primary" onClick={() => onNominate(activity)}>
          {t('Nominate Beneficiary', 'ترشيح مستفيدة')}
        </Button></div>}
    </div>
  </Dialog>;
}
