"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { projects, otherWork } from "@/data/profile";
import Phone from "./Phone";
import { Screen } from "./Screens";
import GlassCard from "./GlassCard";
import SectionTitle from "./SectionTitle";

function ProjectText({ p, i }: { p: (typeof projects)[number]; i: number }) {
  return (
    <div>
      <p className="text-sm font-medium" style={{ color: p.accent }}>
        0{i + 1} — {p.kicker}
      </p>
      <h3 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{p.title}</h3>
      <p className="mt-5 max-w-md text-lg leading-relaxed text-zinc-400">{p.description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span key={t} className="glass rounded-full px-3 py-1 text-xs text-zinc-300">
            {t}
          </span>
        ))}
      </div>
      {p.link && (
        <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm text-blue-400 hover:underline">
          {p.link.label} ↗
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const n = projects.length;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".pin-stage",
            start: "top top",
            end: `+=${n * 90}%`,
            pin: true,
            scrub: 0.8,
            snap: { snapTo: 1 / (n - 1), duration: 0.5, ease: "power2.inOut" },
          },
        });
        gsap.set(".p-text:not(.p-text-0), .p-screen:not(.p-screen-0)", { autoAlpha: 0 });
        for (let i = 1; i < n; i++) {
          tl.to(`.p-text-${i - 1}`, { autoAlpha: 0, y: -60, duration: 0.5 }, i)
            .fromTo(`.p-text-${i}`, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.5 }, i + 0.2)
            .to(`.p-screen-${i - 1}`, { autoAlpha: 0, scale: 0.92, duration: 0.5 }, i)
            .fromTo(`.p-screen-${i}`, { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: 0.5 }, i + 0.1)
            .to(".p-phone", { rotateY: i % 2 ? -14 : 14, duration: 0.5 }, i)
            .to(`.p-dot-${i}`, { backgroundColor: "#fff", scale: 1.4, duration: 0.3 }, i + 0.2)
            .to(`.p-dot-${i - 1}`, { backgroundColor: "rgba(255,255,255,0.2)", scale: 1, duration: 0.3 }, i + 0.2);
        }
        tl.to({}, { duration: 0.6 });
      });

      gsap.utils.toArray<HTMLElement>(".ow-card, .m-project").forEach((el) =>
        gsap.from(el, { y: 60, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } })
      );
    },
    { scope: root }
  );

  return (
    <section id="work" ref={root} className="py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <SectionTitle eyebrow="Selected work" title="Apps people actually use." sub="Production healthcare apps, games and AI tools, all shipped to the stores." />
      </div>

      {/* Desktop: pinned showcase */}
      <div className="pin-stage relative hidden h-screen items-center lg:flex">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="blob absolute right-1/4 top-1/4 h-[420px] w-[420px] rounded-full bg-blue-600/20" />
        </div>
        <div className="mx-auto grid w-full max-w-6xl grid-cols-2 items-center gap-10 px-10">
          <div className="relative h-[360px]">
            {projects.map((p, i) => (
              <div key={p.id} className={`p-text p-text-${i} absolute inset-0 flex items-center`}>
                <ProjectText p={p} i={i} />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-10" style={{ perspective: 1200 }}>
            <div className="p-phone" style={{ transformStyle: "preserve-3d" }}>
              <Phone className="w-[290px]">
                {projects.map((p, i) => (
                  <div key={p.id} className={`p-screen p-screen-${i} absolute inset-0`}>
                    <Screen id={p.id} />
                  </div>
                ))}
              </Phone>
            </div>
            <div className="flex flex-col gap-3">
              {projects.map((p, i) => (
                <span key={p.id} className={`p-dot-${i} h-2 w-2 rounded-full ${i === 0 ? "scale-[1.4] bg-white" : "bg-white/20"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile/tablet: stacked */}
      <div className="mx-auto max-w-6xl space-y-20 px-5 sm:px-10 lg:hidden">
        {projects.map((p, i) => (
          <div key={p.id} className="m-project grid items-center gap-10 md:grid-cols-2">
            <ProjectText p={p} i={i} />
            <div className="flex justify-center">
              <Phone>
                <Screen id={p.id} />
              </Phone>
            </div>
          </div>
        ))}
      </div>

      {/* Other work */}
      <div className="mx-auto mt-28 max-w-6xl px-5 sm:px-10">
        <h3 className="mb-8 text-2xl font-semibold">More builds</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {otherWork.map((w) => (
            <div key={w.title} className="ow-card">
              <GlassCard className="h-full p-6">
                <p className="text-xs uppercase tracking-widest text-zinc-500">{w.meta}</p>
                <h4 className="mt-2 text-xl font-semibold">{w.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{w.text}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {w.tags.map((t) => (
                    <span key={t} className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-zinc-400">
                      {t}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
