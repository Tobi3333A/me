import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Philosophies } from "@/components/philosophies";
import { getPosts } from "@/lib/getPosts";

export const metadata: Metadata = {
  title: "Philosophies",
};

export default async function PhilosophiesPage() {
  const posts = await getPosts();
  return (
    <>
      <PageHeader
        title="Philosophies"
        description="My thoughts on life & tech."
      />
      {posts ? (
        <div className="content-frame mt-4">
          <Philosophies posts={posts} />
        </div>
      ) : (
        <p className="content-frame mt-3">Coming soon...</p>
      )}
    </>
  );
}
