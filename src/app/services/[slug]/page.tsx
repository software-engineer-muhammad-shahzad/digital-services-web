import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DetailPage from "@/components/DetailPage";
import { services } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.id === slug);
  return s ? { title: s.title, description: s.text } : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = services.find((x) => x.id === slug);
  if (!s) notFound();
  return (
    <DetailPage
      section="What we do"
      title={s.title}
      text={s.text}
      overviewTitle="What this includes"
      points={s.points}
      relatedTitle="Other services"
      related={services.filter((x) => x.id !== s.id).slice(0, 3).map((x) => ({ href: `/services/${x.id}`, title: x.title, text: x.text }))}
    />
  );
}
