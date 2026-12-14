import { pick, memo, decimal, currency, inStages } from '@/shared/forms/fieldDefinitions';
import { editRecord } from '@/shared/forms/operations';

export const requestsLabel = ['Request funding', 'طلب تمويل'];

export function editRequests(_account, row) {
  return editRecord('requests', row, requestsLabel, [pick('activityId', 'activities', {
    query: { eligibility: 'true' }, accept: inStages('scheduled', 'active'),
  }),
      decimal('amount'), currency(), memo('purpose')]);
}
