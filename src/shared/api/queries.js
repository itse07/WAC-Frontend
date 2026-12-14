import { paths } from '@/shared/api/paths';

export const apiQuery = (path, tag, params, publicRequest = false) => ({ path, tag, params, public: publicRequest });
export const overviewQuery = centerId => apiQuery('/reports/dashboard', 'dashboard', { centerId, view: 'overview' });
export const financialQuery = centerId => apiQuery('/reports/financial', 'report', { centerId });
export const recordsQuery = (section, page = 1, filters = {}) =>
  apiQuery(paths[section], section, { page, limit: 15, ...filters });
