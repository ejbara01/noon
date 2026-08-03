export default function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <div className="mx-auto mb-12 max-w-3xl text-center"><p className="mb-3 text-sm font-bold tracking-[.25em] text-noon-sand">{eyebrow}</p><h2 className="font-display text-3xl font-bold sm:text-4xl md:text-5xl">{title}</h2><p className="mt-4 text-lg leading-8 text-noon-brown/70">{text}</p></div>
}
