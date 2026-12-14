import { api } from '@/shared/api/client';
import { financialQuery, overviewQuery, recordsQuery } from '@/shared/api/queries';
import { can } from '@/shared/session/permissions';
import { recordLoaders } from '../router/routeLoaders';

export function prefetchRoute(dispatch, key, account) {
  let query;
  if (key === 'overview' && can(account, 'dashboard:read')) query = overviewQuery();
  else if (key === 'report' && can(account, 'report:read')) query = financialQuery();
  else if (recordLoaders[key] && can(account, key + ':read')) query = recordsQuery(key);
  if (query) dispatch(api.util.prefetch('read', query, { ifOlderThan: 45 }));
}
