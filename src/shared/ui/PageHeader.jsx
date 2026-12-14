export function PageHeader({ title, subtitle, children }) {
  return <header className="page-header">
    <div><h1 dir="auto">{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
    {children && <div className="button-row">{children}</div>}
  </header>;
}
