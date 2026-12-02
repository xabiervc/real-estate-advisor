export default function PageHero({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <section className="hero-glow">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-24">
        {eyebrow && <p className="text-sm uppercase tracking-[0.3em] text-gold">{eyebrow}</p>}
        <h1 className="mt-4 max-w-4xl text-4xl leading-tight md:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-neutral-300">{intro}</p>}
      </div>
    </section>
  );
}
