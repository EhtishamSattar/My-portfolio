"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
    const move = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      const hit = (e.target as HTMLElement).closest("a, button, [data-cursor]");
      gsap.to(el, { scale: hit ? 2.6 : 1, opacity: 1, duration: 0.3 });
    };
    const leave = () => gsap.to(el, { opacity: 0, duration: 0.3 });
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="cursor-blob pointer-events-none fixed left-0 top-0 z-[70] -ml-3 -mt-3 h-6 w-6 rounded-full opacity-0 mix-blend-difference"
      style={{ background: "#fff" }}
    />
  );
}
