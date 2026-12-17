import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DetailPage from "@/components/DetailPage";
import { aboutPages } from "@/lib/site";

export function generateStaticParams() {
  return aboutPages.map((a) => ({ slug: a.id }));
}

export async function generateMetadata({ params }: PageProps<"/about/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = aboutPages.find((x) => x.id === slug);
  return a ? { title: a.title, description: a.text } : {};
}

export default async function AboutSubPage({ params }: PageProps<"/about/[slug]">) {
  const { slug } = await params;
  const a = aboutPages.find((x) => x.id === slug);
  if (!a) notFound();
  return (
    <DetailPage
      section="About"
      title={a.title}
      text={a.text}
      overviewTitle={a.title}
      points={a.points}
      relatedTitle="More about us"
      related={aboutPages.filter((x) => x.id !== a.id).slice(0, 3).map((x) => ({ href: `/about/${x.id}`, title: x.title, text: x.text }))}
    />
  );
}
