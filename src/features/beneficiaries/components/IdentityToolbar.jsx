import { useState } from 'react';
import { identityEnrollment } from '@/features/assistance/enrollmentForm';
import { useLocale } from '@/shared/i18n/useLocale';
import { can } from '@/shared/session/permissions';
import { Button } from '@/shared/ui/Button';
import { IdentityLookupDialog } from './IdentityLookupDialog';
import { registerMatchedIdentity } from '../forms';

export function IdentityToolbar({ account, onOperation }) {
  const { t } = useLocale();
  const [dialog, setDialog] = useState(null);
  if (!can(account, 'beneficiaries:lookup')) return null;

  function continueRegistration(number) {
    setDialog(null);
    onOperation(registerMatchedIdentity(account, number, () => {
      onOperation(null);
      setDialog({ create: true, number });
    }));
  }

  return <>
    <Button icon="search" onClick={() => setDialog({})}>{t('Match national ID', 'مطابقة الهوية')}</Button>
    {can(account, 'beneficiaries:register') && <Button data-action="create" variant="primary" icon="plus"
      onClick={() => setDialog({ create: true })}>{t('New Beneficiary', 'مستفيدة جديدة')}</Button>}
    {dialog && <IdentityLookupDialog initialNumber={dialog.number} onClose={() => setDialog(null)}
      onContinue={dialog.create ? continueRegistration : undefined} onEnroll={(number, match) => {
      setDialog(null);
      onOperation(identityEnrollment(account, number, match));
    }} />}
  </>;
}
