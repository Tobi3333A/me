import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Projects } from "@/components/projects";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Projects"
        description="Products, tools, and experiments I’ve built."
      />
      <section className="content-frame mt-10" aria-labelledby="archive-title">
        <h2 className="sr-only" id="archive-title">Project archive</h2>
        <Projects />
      </section>
    </>
  );
}
