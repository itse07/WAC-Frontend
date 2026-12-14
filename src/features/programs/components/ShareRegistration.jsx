import { useRef } from 'react';
import { Button } from '@/shared/ui/Button';
import { useLocale } from '@/shared/i18n/useLocale';
import { useNotice } from '@/shared/ui/noticeContext';

export function ShareRegistration({ code }) {
  const { t } = useLocale();
  const notify = useNotice();
  const input = useRef(null);
  const href = new URL(location.href);
  href.hash = 'registration/' + code;
  async function copy() {
    try {
      await navigator.clipboard.writeText(href.href);
      notify(t('Registration link copied.', 'تم نسخ رابط التسجيل.'));
    } catch { input.current.select(); }
  }
  return <div className="inset stack">
    <label className="field">{t('Registration link', 'رابط التسجيل')}<input ref={input} dir="ltr" readOnly value={href.href} /></label>
    <Button icon="link" onClick={copy}>{t('Copy link', 'نسخ الرابط')}</Button>
  </div>;
}
