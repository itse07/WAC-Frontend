import { useState } from 'react';
import { api } from '@/shared/api/client';
import { apiQuery } from '@/shared/api/queries';
import { Button } from '@/shared/ui/Button';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { useLocale } from '@/shared/i18n/useLocale';
import { paths } from '@/shared/api/paths';
import { displayOption } from '@/shared/records/displayOption';
import { usePickerSearch } from './usePickerSearch';

export function RecordPicker({ spec, id, values, value, update, disabled, invalid }) {
  const { language, t, l } = useLocale();
  const { search, page, typed, setTyped, setPage, startSearch } = usePickerSearch();
  const [names, setNames] = useState(new Map());
  const query = typeof spec.query === 'function' ? spec.query(values) : spec.query;
  const result = api.useReadQuery(apiQuery(paths[spec.source], spec.source, {
    ...query, ...(search ? { search } : {}), limit: 20, page,
  }));
  const options = (result.currentData?.items || []).filter(row => !spec.accept || spec.accept(row, values));
  const selections = spec.multi ? value : [value].filter(Boolean);
  const title = row => displayOption(row, language) || t('Unavailable', 'غير متاح');
  function choose(id, label, checked) {
    setNames(previous => new Map(previous).set(id, label));
    update(spec.multi ? (checked ? [...value, id] : value.filter(item => item !== id)) : id);
  }
  const selectedName = id => names.get(id) || title(options.find(row => row._id === id) || { _id: id });
  return <div className="picker">
    <div className="picker-search">
      <input type="search" dir="auto" aria-label={t('Search options', 'البحث في الخيارات') + ' · ' + l(spec.name)}
        placeholder={t('Search options', 'البحث في الخيارات')} value={typed} maxLength={100}
        onChange={event => setTyped(event.target.value)} onKeyDown={event => {
          if (event.key === 'Enter') { event.preventDefault(); startSearch(); }
        }} />
      <Button icon="search" onClick={startSearch}>{t('Search', 'بحث')}</Button>
    </div>
    {spec.multi ? <>
      <div className="picker-options" id={id} role="group" aria-label={l(spec.name)}>
        {options.map(row => <label key={row._id}>
          <input type="checkbox" checked={value.includes(row._id)}
            onChange={event => choose(row._id, title(row), event.target.checked)} />
          <bdi>{title(row)}</bdi>
        </label>)}
      </div>
      {!spec.hideSelectionSummary && selections.length > 0 && <div className="button-row">
        {selections.map(item => <button className="chip" type="button" key={item}
          onClick={() => choose(item, selectedName(item), false)}><bdi>{selectedName(item)}</bdi> ×</button>)}
      </div>}
    </> : <select name={spec.name} id={id} required={!spec.optional} value={value} disabled={disabled}
      aria-invalid={invalid || undefined} onChange={event => {
        const selected = event.target.selectedOptions[0];
        choose(event.target.value, selected?.label, true);
      }}>
      <option value="">{t('Select an option', 'اختاري خيارًا')}</option>
      {selections.filter(item => !options.some(row => row._id === item)).map(item =>
        <option key={item} value={item}>{selectedName(item)}</option>)}
      {options.map(row => <option key={row._id} value={row._id}>{title(row)}</option>)}
    </select>}
    {result.isFetching && <small role="status">{t('Loading choices…', 'جارٍ تحميل الخيارات…')}</small>}
    {result.isError && <ErrorMessage error={result.error} retry={result.refetch} />}
    {!result.isFetching && !result.isError && !options.length && <small>
      {search && result.currentData?.pagination?.total === 0 ? t('No matching choices.', 'لا توجد خيارات مطابقة.') :
        t('No choices on this page.', 'لا توجد خيارات في هذه الصفحة.')}
    </small>}
    {(page > 1 || page < (result.currentData?.pagination?.totalPages || 0)) && <div className="button-row">
      <Button disabled={page === 1} onClick={() => setPage(page - 1)}>{t('Previous', 'السابق')}</Button>
      <Button disabled={page >= result.currentData?.pagination?.totalPages} onClick={() => setPage(page + 1)}>{t('Next', 'التالي')}</Button>
    </div>}
  </div>;
}
