import { paths } from '@/shared/api/paths';
import { memo } from '@/shared/forms/fieldDefinitions';

export function operation(title, path, tag, fields = [], options = {}) {
  return { title, path, tag, fields, method: 'POST', ...options };
}

export function bound(op, name, id, text, extraDefaults = {}) {
  return { ...op, defaults: { ...op.defaults, ...extraDefaults, [name]: id }, locked: { ...op.locked, [name]: text } };
}

export function editRecord(section, row, title, fields, options = {}) {
  return operation(row ? ['Edit record', 'تعديل السجل'] : title, paths[section] + (row ? '/' + row._id : ''), section, fields, {
    method: row ? 'PATCH' : 'POST',
    partial: Boolean(row),
    defaults: row,
    ...options,
  });
}

const transitions = {
  submit: ['Submit for approval', 'إرسال للموافقة'], approve: ['Approve', 'موافقة'], reject: ['Reject', 'رفض'],
  activate: ['Activate', 'تفعيل'], complete: ['Complete', 'إكمال'], cancel: ['Cancel', 'إلغاء'], schedule: ['Schedule', 'جدولة'],
};

export function recordOperations(section, row) {
  const operations = [];
  const path = paths[section] + '/' + row._id;
  const add = (...args) => operations.push(operation(...args));
  const transition = (action, title = transitions[action]) => add(title, path + '/' + action, section,
    action === 'reject' ? [memo('reason')] : [], { submit: title, danger: ['reject', 'cancel'].includes(action) });
  return { operations, path, add, transition };
}
