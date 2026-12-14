import { Navigate } from 'react-router-dom';
import { useAccount } from '@/shared/session/accountContext';
import { can } from '@/shared/session/permissions';

export function RequirePermission({ permission, children, hiddenFor }) {
  const account = useAccount();
  if (account.role !== hiddenFor && can(account, permission)) return children;

  return <Navigate to="/overview" replace state={{ restricted: true }} />;
}
