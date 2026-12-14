import { choose, pick, field, memo, decimal, timestamp, count, currency, category } from '@/shared/forms/fieldDefinitions';
import { editRecord } from '@/shared/forms/operations';
import { operating } from '@/shared/records/stages';
import { statuses } from '@/shared/records/statuses';

export const projectsLabel = ['New project', 'مشروع جديد'];

export function editProjects(_account, row) {
  return editRecord('projects', row, projectsLabel, [field('title'), memo('description'), category('targetCategoryIds'), count('targetBeneficiaryCount'),
      decimal('proposedBudget'), currency(), timestamp('startDate'), timestamp('endDate')]);
}

export const activitiesLabel = ['New activity', 'نشاط جديد'];

export function editActivities(_account, row) {
  const edit = Boolean(row);
  return editRecord('activities', row, activitiesLabel, [
      ...(edit ? [] : [pick('projectId', 'projects', { query: { statusGroup: 'operating' }, accept: operating })]), field('title'), memo('description'),
      choose('activityType', statuses.activityType), pick('resourceId', 'resources', {
        when: values => ['cash_assistance', 'in_kind_assistance'].includes(values.activityType), dependsOn: 'activityType',
        query: values => ({ isActive: true, type: values.activityType === 'cash_assistance' ? 'cash' : 'in_kind' }),
      }),
      { ...decimal('plannedQuantity'), when: values => values.activityType !== 'employment' },
      { ...decimal('quantityPerBeneficiary'), when: values => values.activityType !== 'employment' },
      count('maximumBeneficiaries'), decimal('allocatedBudget'), timestamp('registrationStartDate'),
      timestamp('registrationEndDate'), timestamp('activityDate'),
    ], { prepare: (body, values, initial) => prepareActivity(body, values, edit ? initial : {}) });
}

function prepareActivity(body, values, initial) {
  // Employment activities do not allocate assistance resources.
  if (values.activityType === 'employment' && initial.activityType !== 'employment') {
    Object.assign(body, { resourceId: null, plannedQuantity: '0', quantityPerBeneficiary: '0' });
  }
  return body;
}
