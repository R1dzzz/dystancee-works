import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Magic-UI style marquee: seamless loop, edges masked, pauses on hover. */
export function Marquee({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn("group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]", className)}
    >
      <div className="flex w-max animate-marquee items-center gap-16 pr-16 group-hover:[animation-play-state:paused]">
        <div className="flex shrink-0 items-center gap-16">{children}</div>
        <div className="flex shrink-0 items-center gap-16" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
