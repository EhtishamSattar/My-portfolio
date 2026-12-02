"use client";
import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import clsx from "clsx";

export default function GlassCard({ children, className, tilt = true }: { children: ReactNode; className?: string; tilt?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    if (tilt) gsap.to(el, { rotateY: (px - 0.5) * 8, rotateX: (0.5 - py) * 8, duration: 0.5, ease: "power2.out", transformPerspective: 900 });
  };
  const onLeave = () => tilt && gsap.to(ref.current, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "power3.out" });
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={clsx("glass spotlight rounded-3xl", className)}>
      {children}
    </div>
  );
}
