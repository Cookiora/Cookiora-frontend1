import type { ReactNode } from "react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/** Shared look for the shadcn Input, Textarea and NativeSelect used inside a FormField. */
export const fieldControlClassName =
  "h-auto rounded-xl bg-background px-4 py-3 text-base md:text-sm";

type FormFieldProps = {
  label: string;
  htmlFor: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
};

export function FormField({ label, htmlFor, optional, className, children }: FormFieldProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 [&_[data-slot=native-select-wrapper]]:w-full",
        className,
      )}
    >
      <Label htmlFor={htmlFor} className="gap-1 leading-normal font-extrabold">
        {label}
        {optional && <span className="font-normal text-muted-foreground">(optional)</span>}
      </Label>
      {children}
    </div>
  );
}
