"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { experience } from "@/data/profile";
import GlassCard from "./GlassCard";
import SectionTitle from "./SectionTitle";

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.fromTo(
        ".tl-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".tl-wrap", start: "top 70%", end: "bottom 60%", scrub: true },
        }
      );
      gsap.utils.toArray<HTMLElement>(".tl-item").forEach((el) => {
        gsap.from(el, {
          x: 60,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 80%" },
        });
        gsap.from(el.querySelector(".tl-dot"), {
          scale: 0,
          duration: 0.6,
          ease: "back.out(3)",
          scrollTrigger: { trigger: el, start: "top 75%" },
        });
      });
    },
    { scope: root }
  );
  return (
    <section id="experience" ref={root} className="px-5 py-28 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Experience" title="Where I've shipped." sub="From internship to owning features on a live US healthcare product." />
        <div className="tl-wrap relative pl-8 sm:pl-12">
          <div className="absolute left-[7px] top-2 h-full w-px bg-white/10 sm:left-[11px]" />
          <div className="tl-line absolute left-[7px] top-2 h-full w-px origin-top bg-gradient-to-b from-blue-400 via-violet-400 to-emerald-400 shadow-[0_0_12px_#60a5fa] sm:left-[11px]" />
          <div className="space-y-8">
            {experience.map((job) => (
              <div key={job.role + job.period} className="tl-item relative">
                <span className="tl-dot absolute -left-8 top-7 h-4 w-4 rounded-full border-2 border-blue-400 bg-[#05060a] shadow-[0_0_16px_#60a5fa] sm:-left-12 sm:h-6 sm:w-6" />
                <GlassCard className="p-6 sm:p-8" tilt={false}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold sm:text-2xl">
                      {job.role} <span className="text-zinc-400">· {job.company}</span>
                    </h3>
                    <span className="text-sm text-zinc-400">{job.period}</span>
                  </div>
                  {job.badge && (
                    <span className="mt-3 inline-block rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-300">
                      ↑ {job.badge}
                    </span>
                  )}
                  <ul className="mt-4 space-y-2 text-zinc-300">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-relaxed sm:text-base">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
