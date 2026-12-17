import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cn("font-hand text-3xl font-bold text-primary", className)}>{children}</p>;
}
