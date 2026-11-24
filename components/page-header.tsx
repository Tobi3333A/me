export function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="content-frame pt-10">
      <h1 className="page-title">
        {title}
      </h1>
      <p className="mt-3 text-base leading-7 text-ink-muted">
        {description}
      </p>
    </header>
  );
}
