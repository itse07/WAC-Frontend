import { operation } from '@/shared/forms/operations';
import { EnrollmentResult } from '@/features/assistance/components/EnrollmentResult';

export const applyForActivity = ['Apply for Activity', 'التقديم على النشاط'];

export function onlineApplication(key, title) {
  return operation(applyForActivity, '/activities/registration/' + key + '/enroll', 'enrollment', [], {
    Result: EnrollmentResult, description: title, submit: ['Submit application', 'إرسال الطلب'], success: ['Application submitted.', 'تم تقديم الطلب.'],
  });
}
