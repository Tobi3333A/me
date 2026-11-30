import Link from "next/link";
import type { Philosophy } from "@/lib/getPosts";

function PhilosophyRow({ item }: { item: Philosophy }) {
  return (
    <Link
      href={`/philosophies/${item.id}`}
      className="group list-row flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-8"
    >
      <time className="w-28 shrink-0 text-xs font-medium tracking-wide text-ink-faint">
        {item.date}
      </time>
      <div className="min-w-0 flex-1">
        <h2 className="text-base font-semibold tracking-tight text-ink transition-colors group-hover:text-accent-bright">
          {item.title}
        </h2>
        <p className="mt-1.5 max-w-xl text-sm leading-7 text-ink-muted">
          {item.description}
        </p>
      </div>
    </Link>
  );
}

export function Philosophies({ posts }: { posts: Philosophy[] }) {
  return (
    <ul>
      {posts.map((item) => (
        <li key={item.id}>
          <PhilosophyRow item={item} />
        </li>
      ))}
    </ul>
  );
}
