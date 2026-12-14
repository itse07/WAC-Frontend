import { useRef, useState } from 'react';
import { api } from '@/shared/api/client';
import { Button } from '@/shared/ui/Button';
import { Dialog } from '@/shared/ui/Dialog';
import { Empty } from '@/shared/ui/Empty';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { Loading } from '@/shared/ui/Loading';
import { useLocale } from '@/shared/i18n/useLocale';
import { arabicDigits } from '@/shared/lib/identifiers';

export function IdentityLookupDialog({ onClose, onEnroll, onContinue, initialNumber = '' }) {
  const { t, l } = useLocale();
  const [lookup, result] = api.useWriteMutation();
  const [number, setNumber] = useState(initialNumber);
  const [matchNumber, setMatchNumber] = useState('');
  const pending = useRef(false);
  async function find(event) {
    event.preventDefault();
    if (pending.current) return;
    pending.current = true;
    const nationalId = arabicDigits(number.trim());
    try {
      const identity = await lookup({ path: '/beneficiaries/identity-lookup', body: { nationalId } }).unwrap();
      if (identity.match === null && onContinue) {
        onContinue(nationalId);
        return;
      }
      setMatchNumber(nationalId);
    } catch { setMatchNumber(''); }
    finally { pending.current = false; }
  }
  const match = matchNumber === arabicDigits(number.trim()) ? result.data?.match : undefined;
  return <Dialog title={onContinue ? t('New Beneficiary', 'مستفيدة جديدة') : t('Match national ID', 'مطابقة الهوية')}
    onClose={onClose} busy={result.isLoading}>
    <form className="stack" onSubmit={find}>
      <label className="field">{l('nationalId')}<input name="nationalId" inputMode="numeric" dir="ltr"
        pattern="[0-9٠-٩۰-۹]{9}" maxLength={9} required value={number} disabled={result.isLoading}
        onChange={event => { setNumber(event.target.value); setMatchNumber(''); result.reset(); }} /></label>
      {result.isError && <ErrorMessage error={result.error} />}
      {result.isLoading && <Loading />}
      {match === null && <Empty text={t('No matching national ID.', 'لا توجد مطابقة لرقم الهوية.')} />}
      {match && <div className="inset stack">
        <div><bdi>{match.maskedName}</bdi>{' · '}<bdi>{match.beneficiaryCode}</bdi></div>
        <Button icon="plus" onClick={() => onEnroll(matchNumber, match)}>{t('Enroll in Person', 'تسجيل حضوري')}</Button>
      </div>}
      <div className="dialog-footer"><Button type="submit" variant="primary" icon="search" disabled={result.isLoading}>{t('Match', 'مطابقة')}</Button></div>
    </form>
  </Dialog>;
}
