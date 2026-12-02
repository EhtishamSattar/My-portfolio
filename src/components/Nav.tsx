"use client";
import { useEffect, useState } from "react";
import clsx from "clsx";

const links = [
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        className={clsx(
          "flex w-full max-w-3xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500",
          scrolled ? "glass !bg-[#0b0c12]/80 shadow-2xl" : "bg-transparent"
        )}
      >
        <a href="#top" className="text-sm font-semibold tracking-tight">
          M. Ehtisham<span className="text-blue-400">.</span>
        </a>
        <div className="hidden gap-6 text-sm text-zinc-300 sm:flex">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="transition-colors hover:text-white">
              {l}
            </a>
          ))}
        </div>
        <a href="#contact" className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-black">
          Hire me
        </a>
      </nav>
    </header>
  );
}
