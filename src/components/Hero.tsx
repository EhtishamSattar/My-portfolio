"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { profile } from "@/data/profile";
import Phone from "./Phone";
import { Screen } from "./Screens";
import Magnetic from "./Magnetic";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const play = () => {
        if (reduce) return;
        gsap
          .timeline()
          .from(".h-word", { yPercent: 110, opacity: 0, stagger: 0.06, duration: 1, ease: "power4.out" })
          .from(".h-fade", { y: 24, opacity: 0, stagger: 0.1, duration: 0.8, ease: "power3.out" }, "-=0.6")
          .from(".h-phone", { y: 120, rotateX: 25, opacity: 0, duration: 1.4, ease: "expo.out" }, "-=1");
      };
      if ((window as unknown as { __introDone?: boolean }).__introDone) play();
      else window.addEventListener("intro:done", play, { once: true });

      if (reduce) return;
      // Parallax on scroll
      gsap.to(".h-phone-wrap", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root }
  );

  const onMove = (e: React.MouseEvent) => {
    if (!tiltRef.current) return;
    const { innerWidth: w, innerHeight: h } = window;
    gsap.to(tiltRef.current, {
      rotateY: (e.clientX / w - 0.5) * 30,
      rotateX: (0.5 - e.clientY / h) * 20,
      duration: 0.8,
      ease: "power3.out",
      transformPerspective: 1000,
    });
  };

  const line1 = ["Hi,", "I'm", profile.firstName];
  const line2 = [profile.lastName + "."];

  return (
    <section
      id="top"
      ref={root}
      onMouseMove={onMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-16 pt-28 sm:px-10"
    >
      {/* Gradient blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob absolute -left-20 top-10 h-[420px] w-[420px] rounded-full bg-blue-600/40" />
        <div className="blob absolute right-0 top-1/3 h-[380px] w-[380px] rounded-full bg-violet-600/35" style={{ animationDelay: "-6s" }} />
        <div className="blob absolute bottom-0 left-1/3 h-[340px] w-[340px] rounded-full bg-emerald-500/25" style={{ animationDelay: "-12s" }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#05060a_80%)]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="h-fade glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to iOS roles · {profile.location}
          </p>
          <h1 className="text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
            {[line1, line2].map((line, i) => (
              <span key={i} className="block">
                {line.map((w) => (
                  <span key={w} className="mr-[0.22em] inline-block overflow-hidden pb-2 align-bottom">
                    <span className={`h-word inline-block ${i === 1 ? "text-gradient" : ""}`}>{w}</span>
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="h-fade mt-4 text-xl font-medium text-zinc-200 sm:text-2xl">
            {profile.role} · Swift · SwiftUI · App Store
          </p>
          <p className="h-fade mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">{profile.tagline}</p>
          <div className="h-fade mt-9 flex flex-wrap gap-3">
            <Magnetic href="#work">View my work →</Magnetic>
            <Magnetic href={profile.resume} variant="ghost" download>
              Download resume ↓
            </Magnetic>
          </div>
        </div>

        <div className="h-phone-wrap flex justify-center">
          <div className="h-phone" style={{ perspective: 1000 }}>
            <div ref={tiltRef} style={{ transformStyle: "preserve-3d" }} className="float">
              <Phone>
                <Screen id="amaze" />
              </Phone>
            </div>
          </div>
        </div>
      </div>

      <div className="h-fade absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-zinc-500 sm:flex">
        Scroll
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-zinc-400 to-transparent" />
      </div>
    </section>
  );
}
