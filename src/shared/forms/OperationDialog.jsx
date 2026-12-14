import { useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { api, endSession } from '@/shared/api/client';
import { Button } from '@/shared/ui/Button';
import { Dialog } from '@/shared/ui/Dialog';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { useLocale } from '@/shared/i18n/useLocale';
import { useNotice } from '@/shared/ui/noticeContext';
import { defaultValue, getPayload } from '@/shared/forms/formPayload';
import { FormField } from '@/shared/forms/FormField';

export function OperationDialog({ operation, onClose, onBack }) {
  const { t, text } = useLocale();
  const notify = useNotice();
  const dispatch = useDispatch();
  const Result = operation.Result;
  const initial = useRef(Object.fromEntries(operation.fields.map(spec => [
    spec.name, defaultValue(spec, operation.defaults || {}),
  ])));
  const [values, setValues] = useState(initial.current);
  const [localError, setLocalError] = useState(null);
  const [result, setResult] = useState(null);
  const pending = useRef(false);
  const [run, mutation] = api.useWriteMutation();
  const error = localError || mutation.error;

  function update(name, value) {
    setLocalError(null);
    setValues(previous => {
      const next = { ...previous, [name]: value };
      for (const dependent of operation.fields.filter(spec => spec.dependsOn === name)) {
        if (previous[name] !== value) next[dependent.name] = dependent.multi ? [] : '';
      }
      return next;
    });
  }

  async function submit(event) {
    event.preventDefault();
    if (pending.current) return;
    const body = getPayload(operation, values, initial.current);
    if (operation.partial && !Object.keys(body).length) {
      setLocalError({ message: t('Change at least one field before saving.', 'غيّري حقلًا واحدًا على الأقل قبل الحفظ.') });
      return;
    }
    const invalidPassword = operation.fields.find(spec => spec.newPassword && values[spec.name] &&
      ([...values[spec.name]].length < 10 || new TextEncoder().encode(values[spec.name]).length > 72));
    if (invalidPassword) {
      const message = t('Use at least 10 characters and up to 72 UTF-8 bytes.', 'استخدمي عشرة أحرف على الأقل و٧٢ بايت بحد أقصى.');
      setLocalError({ data: { message, details: [{ field: invalidPassword.name, message }] } });
      return;
    }
    pending.current = true;
    notify('');
    try {
      const data = await run({ path: operation.path, method: operation.method, tag: operation.tag, body }).unwrap();
      if (operation.signout) { endSession(dispatch); return; }
      notify(text(operation.success || ['Saved successfully.', 'تم الحفظ بنجاح.']));
      if (Result) setResult(data);
      else onClose(true);
    } catch {
      // The mutation exposes the structured server error next to the form.
    } finally {
      pending.current = false;
    }
  }

  return <Dialog title={text(operation.title)} busy={mutation.isLoading} onClose={() => onClose(Boolean(result))}>
    {result ? <div className="stack">
      <Result data={result} />
      <div className="dialog-footer"><Button variant="primary" onClick={() => onClose(true)}>{t('Done', 'تم')}</Button></div>
    </div> : <form className="stack" onSubmit={submit} aria-busy={mutation.isLoading}>
      {operation.description && <p dir="auto">{text(operation.description)}</p>}
      <fieldset className="form-grid" disabled={mutation.isLoading}>
        {operation.fields.filter(spec => !spec.when || spec.when(values)).map(spec =>
          <FormField key={spec.name} spec={spec} values={values} update={value => update(spec.name, value)}
            locked={operation.locked?.[spec.name]} invalid={Boolean(error?.data?.details?.some(issue => issue.field?.split('.')[0] === spec.name))} />)}
      </fieldset>
      {error && <ErrorMessage error={error} />}
      <div className="dialog-footer">
        <Button disabled={mutation.isLoading} onClick={onBack || (() => onClose(false))}>{onBack ? t('Back', 'رجوع') : t('Cancel', 'إلغاء')}</Button>
        <Button type="submit" variant={operation.danger ? 'warning' : 'primary'} disabled={mutation.isLoading}>
          {mutation.isLoading ? t('Submitting…', 'جارٍ الإرسال…') : text(operation.submit || ['Save', 'حفظ'])}
        </Button>
      </div>
    </form>}
  </Dialog>;
}
