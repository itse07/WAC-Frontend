import { useId } from 'react';
import { useLocale } from '@/shared/i18n/useLocale';
import { hideInternalIds } from '@/shared/lib/identifiers';
import { RecordPicker } from '@/shared/forms/RecordPicker';

export function FormField({ spec, values, update, locked, invalid }) {
  const { t, l, text } = useLocale();
  const id = useId();
  const label = spec.title ? text(spec.title) : l(spec.name);
  const value = values[spec.name];
  const unavailable = t('Unavailable', 'غير متاح');
  const help = typeof spec.help === 'function' ? spec.help(value) : spec.help;
  let control;
  if (locked != null) control = <div className="inset"><bdi>{hideInternalIds(locked || unavailable, unavailable)}</bdi></div>;
  else if (spec.type === 'picker') control = <RecordPicker key={spec.dependsOn ? values[spec.dependsOn] : spec.name} spec={spec} values={values}
    id={id} value={value} update={update} invalid={invalid} />;
  else {
    const props = { id, name: spec.name, value, required: !spec.optional, 'aria-invalid': invalid || undefined,
      'aria-describedby': help ? id + '-help' : undefined,
      onChange: event => update(event.target.value) };
    if (spec.type === 'select') control = <select {...props}>
      <option value="">{t('Select an option', 'اختاري خيارًا')}</option>
      {spec.options.map(option => <option value={option} key={option}>
        {l(spec.boolean ? (option === 'true' ? 'yes' : 'no') : option)}</option>)}
    </select>;
    else if (spec.type === 'textarea') control = <textarea {...props} dir="auto" maxLength={spec.max || 2000} />;
    else control = <input {...props} type={spec.type === 'decimal' ? 'text' : spec.type}
      dir={spec.ltr || ['decimal', 'email', 'tel', 'number', 'date', 'datetime-local'].includes(spec.type) ? 'ltr' : 'auto'}
      inputMode={spec.type === 'decimal' ? 'decimal' : spec.inputMode}
      pattern={spec.type === 'decimal' ? '[0-9٠-٩۰-۹]{1,13}([.٫][0-9٠-٩۰-۹]{1,2})?' : spec.pattern}
      min={spec.min} max={['number', 'date'].includes(spec.type) ? spec.max : undefined}
      placeholder={spec.placeholder ? text(spec.placeholder) : undefined}
      maxLength={spec.type === 'decimal' ? 16 : ['number', 'date', 'datetime-local'].includes(spec.type) ? undefined : spec.max || (spec.type === 'email' ? 254 : 200)}
      autoComplete={spec.type === 'password' ? (spec.newPassword ? 'new-password' : 'current-password') : undefined} />;
  }

  return <div className={'field ' + (spec.wide ? 'wide' : '')}>
    <label htmlFor={locked != null || spec.multi ? undefined : id}>{label}</label>
    {control}
    {help && <small id={id + '-help'}>{text(help)}</small>}
    {spec.type === 'decimal' && <small>{t('Up to two decimal places.', 'حتى منزلتين عشريتين.')}</small>}
    {spec.type === 'datetime-local' && <small>{t('Local date and time.', 'التاريخ والوقت المحليان.')}</small>}
  </div>;
}
