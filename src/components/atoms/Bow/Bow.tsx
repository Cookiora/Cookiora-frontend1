import { cn } from "@/lib/utils";

type BowProps = {
  className?: string;
  strokeWidth?: number;
};

export function Bow({ className, strokeWidth = 1.8 }: BowProps) {
  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-10 w-14", className)}
      aria-hidden="true"
    >
      <path
        d="M55 38C42 15 25 5 13 11C1 17 7 44 25 50C36 54 47 48 55 42M65 38C78 15 95 5 107 11C119 17 113 44 95 50C84 54 73 48 65 42M54 48L39 82L59 68L66 48M66 48L82 82L61 68M55 37C55 32 65 32 65 37V46C65 51 55 51 55 46V37Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
