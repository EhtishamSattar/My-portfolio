export default function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="reveal mb-14 max-w-2xl">
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-blue-400">{eyebrow}</p>
      <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h2>
      {sub && <p className="mt-4 text-lg text-zinc-400">{sub}</p>}
    </div>
  );
}
