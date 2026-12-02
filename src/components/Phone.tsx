import type { ReactNode } from "react";
import clsx from "clsx";

export default function Phone({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={clsx(
        "relative aspect-[9/19.5] w-[260px] rounded-[3rem] border border-white/15 bg-gradient-to-b from-zinc-700 to-zinc-900 p-[10px] shadow-[0_40px_120px_-20px_rgba(96,165,250,0.45)]",
        className
      )}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[2.4rem] bg-black">
        <div className="absolute left-1/2 top-2.5 z-20 h-[26px] w-[90px] -translate-x-1/2 rounded-full bg-black" />
        <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-7 pt-3.5 text-[11px] font-semibold text-white">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <span className="inline-block h-2 w-3 rounded-[2px] bg-white/90" />
          </span>
        </div>
        {children}
      </div>
      <div className="absolute -left-[3px] top-28 h-12 w-[3px] rounded-l bg-zinc-600" />
      <div className="absolute -right-[3px] top-36 h-16 w-[3px] rounded-r bg-zinc-600" />
    </div>
  );
}
