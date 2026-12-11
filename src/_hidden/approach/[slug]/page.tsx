import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DetailPage from "@/components/DetailPage";
import { engagements } from "@/lib/site";

export function generateStaticParams() {
  return engagements.map((e) => ({ slug: e.id }));
}

export async function generateMetadata({ params }: PageProps<"/approach/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = engagements.find((x) => x.id === slug);
  return e ? { title: e.title, description: e.text } : {};
}

export default async function EngagementPage({ params }: PageProps<"/approach/[slug]">) {
  const { slug } = await params;
  const e = engagements.find((x) => x.id === slug);
  if (!e) notFound();
  return (
    <DetailPage
      section="How we work"
      title={e.title}
      text={e.text}
      overviewTitle="What you get"
      points={["A named lead and a clear plan", "Regular reporting on progress", "Documentation your team keeps", "[CONFIRM SCOPE FOR THIS MODEL]"]}
      relatedTitle="Other ways to work together"
      related={engagements.filter((x) => x.id !== e.id).map((x) => ({ href: `/approach/${x.id}`, title: x.title, text: x.text }))}
    />
  );
}
