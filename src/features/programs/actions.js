import { pick, decimal, inStages, optionalMemo } from '@/shared/forms/fieldDefinitions';
import { bound, recordOperations } from '@/shared/forms/operations';
import { can } from '@/shared/session/permissions';
import { operating } from '@/shared/records/stages';
import { registrationOpen } from '@/features/registration/registrationLink';
import { onlineApplication } from '@/features/registration/onlineApplication';
import { editProjects, editActivities } from './forms';
import { editRequests } from '@/features/finance/requestForm';
import { editEnrollments } from '@/features/assistance/enrollmentForm';

export function projectsActions(row, account) {
  const allowed = permission => can(account, permission);
  const { operations, path, add, transition } = recordOperations('projects', row);
  if (allowed('projects:manage') && inStages('draft', 'rejected')(row)) {
    operations.push(editProjects(account, row));
    transition('submit');
  }
  if (allowed('projects:review') && row.status === 'pending_approval' && row.coordinatorId !== account._id) {
    transition('approve');
    transition('reject');
  }
  if (allowed('projects:review') && !inStages('completed', 'cancelled')(row)) {
    transition('cancel', ['Cancel project', 'إلغاء المشروع']);
  }
  if (allowed('funding:forward') && row.status === 'approved') add(['Forward to donor', 'إرسال إلى جهة مانحة'], path + '/forward', 'funding', [
    pick('donorId', 'donors', { query: { isActive: true } }), pick('resourceId', 'resources', { query: { isActive: true } }),
    decimal('pledgedQuantity'), optionalMemo('notes'),
  ]);
  if (allowed('projects:manage') && row.status === 'approved') transition('activate');
  if (allowed('projects:manage') && row.status === 'active') transition('complete');
  if (allowed('activities:manage') && operating(row)) operations.push(bound(editActivities(account), 'projectId', row._id, row.title));
  return operations;
}

export function activitiesActions(row, account, context) {
  const allowed = permission => can(account, permission);
  const { operations, path, add, transition } = recordOperations('activities', row);
  if (allowed('activities:manage') && operating(context.project)) {
    if (row.status === 'draft') {
      if (row.enrollmentCount === 0) operations.push(editActivities(account, row));
      transition('schedule');
    }
    if (row.status === 'scheduled' && context.project.status === 'active') transition('activate');
    if (row.status === 'active') transition('complete');
    if (inStages('draft', 'scheduled', 'active')(row)) transition('cancel', ['Cancel activity', 'إلغاء النشاط']);
    if (inStages('scheduled', 'active')(row)) {
      if (row.enrollmentOpen || Date.parse(row.registrationEndDate) >= Date.now()) {
        const title = row.enrollmentOpen ? ['Close registration', 'إغلاق التسجيل'] : ['Open registration', 'فتح التسجيل'];
        add(title, path + '/registration', 'activities', [], { method: 'PATCH', body: { enrollmentOpen: !row.enrollmentOpen }, submit: title });
      }
      operations.push(bound(editRequests(account), 'activityId', row._id, row.title, { currency: context.project.currency }));
    }
  }
  if (allowed('enrollments:create') && registrationOpen(row)) operations.push(bound(editEnrollments(account), 'activityId', row._id, row.title));
  if (allowed('enrollments:online') && context.eligibility?.eligible && !context.applicationExists && row.publicLinkKey) {
    operations.push(onlineApplication(row.publicLinkKey, row.title));
  }
  return operations;
}
