import { Button } from '@/shared/ui/Button';
import { useLocale } from '@/shared/i18n/useLocale';

export function ActionButtons({ actions, busy, onOperation }) {
  const { text } = useLocale();
  if (!actions.length) return null;
  return <div className="dialog-footer">{actions.map((action, index) =>
    <Button key={index} disabled={busy} variant={action.danger ? 'warning' : 'primary'}
      onClick={() => onOperation(action)}>{text(action.title)}</Button>)}</div>;
}
