import { ProjectBalances } from '@/features/finance/components/ProjectBalances';
import { can } from '@/shared/session/permissions';

export function ProjectDetail({ row, account }) {
  return can(account, 'projects:balances') && <ProjectBalances id={row._id} />;
}
