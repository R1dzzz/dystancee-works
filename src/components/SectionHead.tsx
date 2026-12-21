import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { BlurFade } from "@/components/ui/blur-fade";
import Logo from "./Logo";

export default function SectionHead({ badge, title, text }: { badge: string; title: ReactNode; text?: string }) {
  return (
    <BlurFade className="mx-auto mb-16 flex max-w-2xl flex-col items-center text-center">
      <Badge className="mb-6"><Logo className="h-3.5 w-3.5" />{badge}</Badge>
      <h2 className="text-fade text-4xl font-medium tracking-tight md:text-6xl">{title}</h2>
      {text && <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">{text}</p>}
    </BlurFade>
  );
}
