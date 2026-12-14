import { Icon } from '@/shared/ui/Icon';

export function Window({ title, icon, children, extra }) {
  return <section className="window">
    <header className="window-heading"><h2>{icon && <Icon name={icon} />}<span>{title}</span></h2>{extra}</header>
    {children}
  </section>;
}
