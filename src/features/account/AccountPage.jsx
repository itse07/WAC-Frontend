import { useState } from 'react';
import { OperationDialog } from '@/shared/forms/OperationDialog';
import { useLocale } from '@/shared/i18n/useLocale';
import { RecordDetails } from '@/shared/records/RecordDetails';
import { useAccount } from '@/shared/session/accountContext';
import { Button } from '@/shared/ui/Button';
import { PageHeader } from '@/shared/ui/PageHeader';
import { Window } from '@/shared/ui/Window';
import { passwordChange, signOutEverywhere } from './accountOperations';

const fields = ['fullName', 'email', 'role', 'centerId', 'donorId'];

export default function AccountPage() {
  const account = useAccount();
  const { t, l } = useLocale();
  const [dialog, setDialog] = useState(null);

  return <div className="stack">
    <PageHeader title={l('account')} />
    <Window title={t('Details', 'التفاصيل')} icon="contact"><div className="panel-body">
      <RecordDetails row={account} fields={fields} />
      <div className="button-row dialog-footer">
        <Button icon="lock" onClick={() => setDialog(passwordChange())}>{t('Change password', 'تغيير كلمة المرور')}</Button>
        <Button icon="logout" onClick={() => setDialog(signOutEverywhere())}>
          {t('Sign out of all sessions', 'تسجيل الخروج من جميع الجلسات')}
        </Button>
      </div>
    </div></Window>
    {dialog && <OperationDialog operation={dialog} onClose={() => setDialog(null)} />}
  </div>;
}
