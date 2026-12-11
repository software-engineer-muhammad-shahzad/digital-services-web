import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DetailPage from "@/components/DetailPage";
import { industries, services } from "@/lib/site";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.id }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const i = industries.find((x) => x.id === slug);
  return i ? { title: i.title, description: i.text } : {};
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const i = industries.find((x) => x.id === slug);
  if (!i) notFound();
  return (
    <DetailPage
      section="Industries"
      title={i.title}
      text={i.text}
      overviewTitle={`How we help in ${i.title.toLowerCase()}`}
      points={services.map((s) => s.title)}
      relatedTitle="Other industries"
      related={industries.filter((x) => x.id !== i.id).slice(0, 3).map((x) => ({ href: `/industries/${x.id}`, title: x.title, text: x.text }))}
    />
  );
}
