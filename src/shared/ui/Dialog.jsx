import { useId, useLayoutEffect, useRef } from 'react';
import { Button } from '@/shared/ui/Button';
import { useLocale } from '@/shared/i18n/useLocale';

export function Dialog({ title, children, onClose, busy = false }) {
  const element = useRef(null);
  const titleId = useId();
  const { t } = useLocale();
  useLayoutEffect(() => {
    const current = element.current;
    current.showModal();
    return () => { if (current.open) current.close(); };
  }, []);
  return <dialog ref={element} className="dialog" aria-labelledby={titleId} onCancel={event => {
    event.preventDefault();
    if (!busy) onClose();
  }}>
    <div className="titlebar dialog-titlebar">
      <h2 id={titleId} dir="auto">{title}</h2>
      <Button variant="caption-button" icon="close" aria-label={t('Close', 'إغلاق')} disabled={busy} onClick={onClose} />
    </div>
    <div className="dialog-body">{children}</div>
  </dialog>;
}
