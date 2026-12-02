"use client";
import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import clsx from "clsx";

type Props = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "ghost";
  className?: string;
  download?: boolean;
  external?: boolean;
};

export default function Magnetic({ children, href, variant = "primary", className, download, external }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      x: (e.clientX - (r.left + r.width / 2)) * 0.35,
      y: (e.clientY - (r.top + r.height / 2)) * 0.35,
      duration: 0.4,
      ease: "power3.out",
    });
  };
  const onLeave = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.35)" });
  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={clsx(
        "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors will-change-transform",
        variant === "primary"
          ? "bg-white text-black hover:bg-blue-100"
          : "glass text-white hover:bg-white/10",
        className
      )}
    >
      {children}
    </a>
  );
}
