export const referenceFields = {
  centerId: 'centers', employerCenterId: 'centers', donorId: 'donors', projectId: 'projects',
  activityId: 'activities', registrationPointId: 'points', resourceId: 'resources',
  categoryIds: 'categories', targetCategoryIds: 'categories',
};
export const amountFields = new Set(['amount', 'spentAmount', 'proposedBudget', 'allocatedBudget', 'quantity', 'pledgedQuantity',
  'receivedQuantity', 'availableQuantity', 'totalReceived', 'totalDelivered', 'totalExpenses']);
export const relatedNames = {
  centerId: 'centerName', registrationPointId: 'registrationPointName', projectId: 'projectTitle',
  activityId: 'activityTitle', donorId: 'donorName', beneficiaryId: 'beneficiaryName',
  coordinatorId: 'coordinatorName', actorId: 'actorName', enrollmentId: 'enrollmentLabel',
};
