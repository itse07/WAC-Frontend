import { RecordsPage } from '@/shared/records/RecordsPage';
import { roles } from '@/shared/session/permissions';
import { statuses } from '@/shared/records/statuses';
import { editCenters, centersLabel, editPoints, pointsLabel, editAccounts, accountsLabel, editDonors, donorsLabel, editResources, resourcesLabel } from './forms';
import { centersActions, pointsActions, accountsActions, donorsActions, resourcesActions } from './actions';

const donorColumns = ['organizationName', 'contactPerson', 'email', 'isActive'];

const pages = {
  centers: {
    columns: ['name', 'code', 'serviceArea', 'isActive'],
    fields: ['name', 'code', 'serviceArea', 'address', 'phone', 'isActive'],
    write: 'centers:create',
    create: editCenters,
    createLabel: centersLabel,
    actions: centersActions,
  },
  points: {
    columns: ['name', 'centerId', 'location', 'isActive'],
    fields: ['name', 'centerId', 'location', 'isActive'],
    write: 'points:manage', center: true,
    create: editPoints,
    createLabel: pointsLabel,
    actions: pointsActions,
  },
  accounts: {
    columns: ['fullName', 'email', 'role', 'centerId', 'isActive'],
    fields: ['fullName', 'email', 'role', 'centerId', 'donorId', 'beneficiaryId', 'isActive'],
    write: 'accounts:manage', center: true, filter: ['role', Object.values(roles)],
    create: editAccounts,
    createLabel: accountsLabel,
    actions: accountsActions,
  },
  donors: {
    columns: donorColumns,
    fields: ['organizationName', 'contactPerson', 'email', 'phone', 'address', 'isActive'],
    write: 'donors:manage',
    create: editDonors,
    createLabel: donorsLabel,
    actions: donorsActions,
    columnsFor: account => account.role === roles.COORDINATOR ? ['organizationName', 'isActive'] : donorColumns,
  },
  resources: {
    columns: ['name', 'type', 'unit', 'currency', 'isActive'],
    fields: ['name', 'type', 'unit', 'currency', 'isActive'],
    write: 'resources:manage', filter: ['type', statuses.type],
    create: editResources,
    createLabel: resourcesLabel,
    actions: resourcesActions,
  },
  audit: {
    columns: ['action', 'entityType', 'description', 'centerId', 'createdAt'],
    fields: ['action', 'entityType', 'description', 'actorId', 'centerId', 'createdAt'],
    center: true,
  },
};

export default function AdministrationPages({ section, pageTitle }) {
  return <RecordsPage section={section} pageTitle={pageTitle} config={pages[section]} />;
}
