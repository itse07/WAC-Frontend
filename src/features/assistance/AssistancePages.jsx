import { RecordsPage } from '@/shared/records/RecordsPage';
import { roles } from '@/shared/session/permissions';
import { statuses } from '@/shared/records/statuses';
import { editEnrollments, enrollmentsLabel } from './enrollmentForm';
import { enrollmentsActions, exceptionsActions, employmentActions } from './actions';
import { EnrollmentDetail } from './components/EnrollmentDetail';
import { ExceptionDetail } from './components/ExceptionDetail';

const enrollmentColumns = ['activityTitle', 'beneficiaryName', 'channel', 'status', 'submittedAt'];

const pages = {
  enrollments: {
    columns: enrollmentColumns,
    fields: ['activityId', 'beneficiaryId', 'channel', 'submittedAt', 'status', 'reviewedAt', 'rejectionReason'],
    write: 'enrollments:create', filter: ['status', statuses.enrollment],
    create: editEnrollments,
    createLabel: enrollmentsLabel,
    actions: enrollmentsActions,
    Detail: EnrollmentDetail,
    columnsFor: account => account.role === roles.BENEFICIARY
      ? enrollmentColumns.filter(field => field !== 'beneficiaryName') : enrollmentColumns,
  },
  exceptions: {
    columns: ['enrollmentId', 'reason', 'decision', 'requestedAt'],
    fields: ['enrollmentId', 'reason', 'decision', 'requestedAt', 'decidedAt', 'decisionNotes'],
    filter: ['decision', statuses.review],
    actions: exceptionsActions,
    Detail: ExceptionDetail,
  },
  deliveries: {
    columns: ['referenceNumber', 'activityTitle', 'resource', 'quantity', 'deliveredAt'],
    fields: ['referenceNumber', 'enrollmentId', 'beneficiaryId', 'activityId', 'projectId', 'centerId', 'resourceId',
    'quantity', 'deliveredAt', 'exceptionReviewId'],
  },
  employment: {
    columns: ['position', 'status', 'referredAt', 'startedAt', 'endedAt'],
    fields: ['position', 'enrollmentId', 'beneficiaryId', 'employerCenterId', 'status', 'referredAt', 'startedAt', 'endedAt'],
    filter: ['status', statuses.employment],
    actions: employmentActions,
  },
};

export default function AssistancePages({ section, pageTitle }) {
  return <RecordsPage section={section} pageTitle={pageTitle} config={pages[section]} />;
}
