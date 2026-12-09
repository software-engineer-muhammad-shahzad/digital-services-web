export default function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="container-x py-14 lg:py-20">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="max-w-3xl text-4xl sm:text-5xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">{text}</p>
    </section>
  );
}
