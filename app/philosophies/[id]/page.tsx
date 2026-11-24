import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPosts } from "@/lib/getPosts";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const posts = await getPosts();
  const post = posts?.find((p) => p.id === id);
  if (!post) return { title: "Philosophy" };
  return { title: post.title };
}

export default async function PhilosophyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const posts = await getPosts();
  const post = posts?.find((p) => p.id === id);

  if (!post) notFound();

  return (
    <article className="content-frame pt-10">
      <Link href="/philosophies" className="link-quiet mb-5 inline-block text-sm">
        Back to writing
      </Link>
      <h1 className="page-title">
        {post.title}
      </h1>
      {post.description ? (
        <p className="mt-3 text-base leading-7 text-ink-muted">
          {post.description}
        </p>
      ) : null}
      <time className="mt-3 block text-sm font-medium text-ink-faint">
        {post.date}
      </time>
      <div
        className="philosophy-body mt-10"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}
