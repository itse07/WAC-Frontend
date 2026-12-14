import { Link } from 'react-router-dom';
import { useLocale } from '@/shared/i18n/useLocale';
import { can } from '@/shared/session/permissions';

export function ExceptionDetail({ row, account }) {
  const { t } = useLocale();
  return row.enrollmentId && can(account, 'enrollments:read') &&
    <Link className="button" to={'/enrollments?record=' + row.enrollmentId}>{t('View application', 'عرض الطلب')}</Link>;
}
