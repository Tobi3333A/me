import type { Metadata } from "next";
import { Experience } from "@/components/experience";
import { Involvements } from "@/components/involvements";
import { PageHeader } from "@/components/page-header";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About me" description={site.focus} />
      <Experience />
      <Involvements />
    </>
  );
}
