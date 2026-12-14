import { useMemo } from 'react';
import { api } from '@/shared/api/client';
import { useAccount } from '@/shared/session/accountContext';
import { apiQuery } from '@/shared/api/queries';
import { paths } from '@/shared/api/paths';
import { can } from '@/shared/session/permissions';
import { referenceFields, relatedNames, amountFields } from '@/shared/records/referenceFields';

const catalogKeys = ['centers', 'donors', 'projects', 'activities', 'points', 'resources', 'categories'];

export function useDirectory(fields, rows) {
  const account = useAccount();
  const needed = new Set();
  for (const field of fields) {
    const catalog = referenceFields[field];
    if (catalog && rows.some(row => {
      if (row[relatedNames[field]] || (field === 'resourceId' && row.resource) || (field === 'categoryIds' && row.categories)) return false;
      return Array.isArray(row[field]) ? row[field].length > 0 : Boolean(row[field]);
    })) needed.add(catalog);
    if (amountFields.has(field) && rows.some(row => row[field] != null && row.resourceId && !row.resource && !row.currency)) {
      needed.add('resources');
    }
  }
  // One bounded directory query per visible reference type, independent of row count.
  const centers = useCatalog('centers', account, needed);
  const donors = useCatalog('donors', account, needed);
  const projects = useCatalog('projects', account, needed);
  const activities = useCatalog('activities', account, needed);
  const points = useCatalog('points', account, needed);
  const resources = useCatalog('resources', account, needed);
  const categories = useCatalog('categories', account, needed);
  return useMemo(() => Object.fromEntries(catalogKeys.map((key, index) => [key, new Map(
    ([centers, donors, projects, activities, points, resources, categories][index]?.items ?? []).map(row => [row._id, row])
  )])), [centers, donors, projects, activities, points, resources, categories]);
}
function useCatalog(key, account, needed) {
  return api.useReadQuery(apiQuery(paths[key], key, { limit: 100 }), {
    skip: !needed.has(key) || !can(account, key + ':read'),
  }).currentData;
}
