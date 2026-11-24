import Link from "next/link";

export function SectionHeading({
  title,
  href,
  linkLabel = "View all",
}: {
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-4">
      <h2 className="section-title">
        {title}
      </h2>
      {href ? (
        <Link href={href} className="link-quiet text-sm">
          {linkLabel}
        </Link>
      ) : null}
    </div>
  );
}
