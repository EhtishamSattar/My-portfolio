"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { profile, education, award } from "@/data/profile";
import GlassCard from "./GlassCard";
import Magnetic from "./Magnetic";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.from(".edu-card", {
        y: 50, opacity: 0, stagger: 0.12, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ".edu-grid", start: "top 85%" },
      });
      gsap.from(".cta-big", {
        scale: 0.85, opacity: 0, duration: 1.2, ease: "expo.out",
        scrollTrigger: { trigger: ".cta-big", start: "top 85%" },
      });
    },
    { scope: root }
  );
  const year = 2026;
  return (
    <div ref={root}>
      <section className="px-5 py-28 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <SectionTitle eyebrow="Education" title="Foundations." />
          <div className="edu-grid grid gap-4 md:grid-cols-3">
            {education.map((e) => (
              <div key={e.title} className="edu-card">
                <GlassCard className="h-full p-6">
                  <p className="text-xs text-zinc-500">{e.period}</p>
                  <h3 className="mt-2 text-lg font-semibold">{e.title}</h3>
                  <p className="text-sm text-zinc-400">{e.place}</p>
                  <p className="mt-4 text-2xl font-semibold text-blue-300">{e.detail}</p>
                </GlassCard>
              </div>
            ))}
            <div className="edu-card">
              <GlassCard className="h-full bg-gradient-to-br from-amber-400/15 to-transparent p-6">
                <p className="text-xs text-amber-300">🏆 Award</p>
                <h3 className="mt-2 text-lg font-semibold">{award.title}</h3>
                <p className="mt-4 text-2xl font-semibold text-amber-300">{award.detail}</p>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden px-5 pb-16 pt-28 sm:px-10">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="blob absolute bottom-0 left-1/4 h-[460px] w-[460px] rounded-full bg-blue-600/30" />
          <div className="blob absolute bottom-10 right-1/4 h-[380px] w-[380px] rounded-full bg-violet-600/25" style={{ animationDelay: "-8s" }} />
        </div>
        <div className="cta-big mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-blue-400">Contact</p>
          <h2 className="text-5xl font-semibold tracking-tight sm:text-7xl">
            Let&apos;s build your <span className="text-gradient">next app.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-zinc-400">
            Hiring for iOS, or need an app taken all the way to the App Store? I&apos;d love to hear about it.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Magnetic href={`mailto:${profile.email}`}>✉ {profile.email}</Magnetic>
            <Magnetic href={profile.phoneHref} variant="ghost">☎ {profile.phone}</Magnetic>
            <Magnetic href={profile.linkedin} variant="ghost" external>in LinkedIn ↗</Magnetic>
            <Magnetic href={profile.resume} variant="ghost" download>Resume ↓</Magnetic>
          </div>
        </div>
        <footer className="mx-auto mt-28 flex max-w-6xl flex-wrap justify-between gap-2 border-t border-white/10 pt-6 text-xs text-zinc-500">
          <span>© {year} {profile.name}</span>
          <span>Built with Next.js, GSAP & Lenis</span>
        </footer>
      </section>
    </div>
  );
}
