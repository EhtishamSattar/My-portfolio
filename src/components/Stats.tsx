"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { stats } from "@/data/profile";
import GlassCard from "./GlassCard";

export default function Stats() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
        const end = Number(el.dataset.value);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = Math.round(obj.v).toString()),
        });
      });
      gsap.from(".stat-card", {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 85%" },
      });
    },
    { scope: root }
  );
  return (
    <section ref={root} className="px-5 py-16 sm:px-10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="stat-card">
            <GlassCard className="h-full p-6">
              <p className="text-4xl font-semibold tracking-tight sm:text-5xl">
                <span className="stat-num" data-value={s.value}>
                  {s.value}
                </span>
                <span className="text-blue-400">{s.suffix}</span>
              </p>
              <p className="mt-2 text-sm text-zinc-400">{s.label}</p>
            </GlassCard>
          </div>
        ))}
      </div>
    </section>
  );
}
