import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocale } from '@/shared/i18n/useLocale';
import { Button } from '@/shared/ui/Button';
import { EligibilityDialog } from './EligibilityDialog';

export function EligibilityButton({ id, onNominate }) {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);

  return <>
    <Button icon="shield" onClick={() => setOpen(true)}>{t('Check eligibility', 'التحقق من الأهلية')}</Button>
    {open && createPortal(<EligibilityDialog id={id} onClose={() => setOpen(false)} onNominate={onNominate} />, document.body)}
  </>;
}
