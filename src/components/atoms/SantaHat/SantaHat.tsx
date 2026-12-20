import { cn } from "@/lib/utils";

type SantaHatProps = {
  className?: string;
};

export function SantaHat({ className }: SantaHatProps) {
  return (
    <svg
      viewBox="0 0 64 52"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-8 w-10", className)}
      aria-hidden="true"
    >
      {/* Hat body flopping to the right */}
      <path
        d="M8 40C10 24 20 9 34 6C45 4 54 12 57 24C52 19 46 17 41 19C44 25 45 32 44 40Z"
        className="fill-accent stroke-cocoa"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {/* Fur trim */}
      <rect
        x={3}
        y={37}
        width={46}
        height={11}
        rx={5.5}
        className="fill-snow stroke-cocoa"
        strokeWidth={2}
      />
      {/* Pom-pom */}
      <circle cx={57} cy={27} r={6} className="fill-snow stroke-cocoa" strokeWidth={2} />
    </svg>
  );
}
