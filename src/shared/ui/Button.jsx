import { Icon } from '@/shared/ui/Icon';

export function Button({ children, icon, variant = '', ...props }) {
  return <button type="button" {...props} className={'button ' + variant}>
    {icon && <Icon name={icon} size={16} />}
    {children}
  </button>;
}
