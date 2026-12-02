"use client";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { profile } from "@/data/profile";

export default function Loader() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.documentElement.style.overflow = "hidden";
      const finish = () => {
        (window as unknown as { __introDone?: boolean }).__introDone = true;
        document.documentElement.style.overflow = "";
        window.dispatchEvent(new Event("intro:done"));
        setDone(true);
      };
      if (reduce) return finish();
      const tl = gsap.timeline({ onComplete: finish });
      tl.from(".ld-char", { yPercent: 120, opacity: 0, stagger: 0.035, duration: 0.7, ease: "power4.out" })
        .to(".ld-bar", { scaleX: 1, duration: 0.8, ease: "power2.inOut" }, "-=0.4")
        .to(".ld-inner", { yPercent: -40, opacity: 0, duration: 0.5, ease: "power2.in" }, "+=0.1")
        .to(ref.current, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut" }, "-=0.2");
    },
    { scope: ref }
  );

  if (done) return null;
  const words = [profile.firstName, profile.lastName];
  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05060a]"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <div className="ld-inner text-center">
        {words.map((w) => (
          <div key={w} className="overflow-hidden text-5xl font-semibold tracking-tight sm:text-7xl">
            {w.split("").map((c, i) => (
              <span key={i} className="ld-char inline-block">
                {c}
              </span>
            ))}
          </div>
        ))}
        <div className="mx-auto mt-8 h-px w-48 bg-white/10">
          <div className="ld-bar h-full origin-left scale-x-0 bg-gradient-to-r from-blue-400 to-violet-400" />
        </div>
      </div>
    </div>
  );
}
