import { skillRows } from "@/data/profile";
import SectionTitle from "./SectionTitle";

export default function Skills() {
  return (
    <section id="skills" className="overflow-hidden py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <SectionTitle eyebrow="Toolkit" title="What I build with." />
      </div>
      <div className="space-y-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        {skillRows.map((row, i) => (
          <div key={i} className="marquee flex overflow-hidden">
            <div
              className={`marquee-track flex shrink-0 gap-4 pr-4 ${i % 2 ? "reverse" : ""}`}
              style={{ ["--dur" as string]: `${35 + i * 8}s` }}
            >
              {[...row, ...row].map((s, j) => (
                <span
                  key={j}
                  aria-hidden={j >= row.length}
                  className="glass whitespace-nowrap rounded-2xl px-6 py-4 text-lg font-medium text-zinc-200 transition-colors hover:bg-white/15 sm:text-2xl"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
