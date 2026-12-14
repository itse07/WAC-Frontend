export const statuses = {
  project: ['draft', 'pending_approval', 'approved', 'rejected', 'active', 'completed', 'cancelled'],
  activity: ['draft', 'scheduled', 'active', 'completed', 'cancelled'],
  activityType: ['cash_assistance', 'in_kind_assistance', 'employment'],
  review: ['pending', 'approved', 'rejected'], funding: ['pending', 'approved', 'declined'],
  enrollment: ['pending', 'approved', 'rejected', 'cancelled'], employment: ['referred', 'employed', 'ended', 'rejected'],
  channel: ['online', 'in_person', 'staff_nomination'], type: ['cash', 'in_kind'],
};
