import { RecordsPage } from '@/shared/records/RecordsPage';
import { statuses } from '@/shared/records/statuses';
import { editProjects, projectsLabel, editActivities, activitiesLabel } from './forms';
import { projectsActions } from './actions';
import { ProjectDetail } from './components/ProjectDetail';
import { ActivityDetail } from './components/ActivityDetail';

const pages = {
  projects: {
    columns: ['title', 'centerId', 'proposedBudget', 'endDate', 'status'],
    fields: ['title', 'projectCode', 'centerId', 'description', 'status', 'coordinatorId', 'targetCategoryIds',
    'targetBeneficiaryCount', 'proposedBudget', 'startDate', 'endDate', 'reviewedAt', 'rejectionReason'],
    write: 'projects:manage', filter: ['status', statuses.project],
    create: editProjects,
    createLabel: projectsLabel,
    actions: projectsActions,
    Detail: ProjectDetail,
  },
  activities: {
    columns: ['title', 'activityType', 'registrationEndDate', 'activityDate', 'status'],
    fields: ['title', 'activityCode', 'projectId', 'description', 'activityType', 'status', 'resourceId', 'plannedQuantity',
    'quantityPerBeneficiary', 'maximumBeneficiaries', 'enrollmentCount', 'allocatedBudget', 'registrationStartDate',
    'registrationEndDate', 'activityDate', 'enrollmentOpen'],
    write: 'activities:manage', filter: ['activityType', statuses.activityType],
    create: editActivities,
    createLabel: activitiesLabel,
    Detail: ActivityDetail,
  },
};

export default function ProgramsPages({ section, pageTitle }) {
  return <RecordsPage section={section} pageTitle={pageTitle} config={pages[section]} />;
}
