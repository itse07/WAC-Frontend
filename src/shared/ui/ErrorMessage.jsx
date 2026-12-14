import { Button } from '@/shared/ui/Button';
import { Icon } from '@/shared/ui/Icon';
import { useLocale } from '@/shared/i18n/useLocale';
import { hideInternalIds } from '@/shared/lib/identifiers';

export function ErrorMessage({ error, retry }) {
  const { t, l } = useLocale();
  const unavailable = t('Unavailable', 'غير متاح');
  const body = error?.data;
  const message = body?.code === 'INVALID_CREDENTIALS' ? t('The email or password is incorrect.', 'البريد الإلكتروني أو كلمة المرور غير صحيحة.') :
    error?.status === 403 ? t('Access denied.', 'الوصول مرفوض.') + ' ' + (body?.message || '') :
    body?.message || error?.message || t('Could not reach the API. Check the connection and try again.', 'تعذر الاتصال بالخادم. تحققي من الاتصال وحاولي مجددًا.');
  return <div className="notice error" role="alert">
    <Icon name="alert" />
    <div><bdi dir="auto">{hideInternalIds(message, unavailable)}</bdi>
      {body?.details?.length > 0 && <ul>{body.details.map((issue, index) =>
        <li key={index}><strong>{l(issue.field?.split('.')[0]) || t('Form', 'النموذج')}</strong>{' · '}<bdi>{hideInternalIds(issue.message, unavailable)}</bdi></li>
      )}</ul>}
      {retry && <Button onClick={retry}>{t('Try again', 'إعادة المحاولة')}</Button>}
    </div>
  </div>;
}
