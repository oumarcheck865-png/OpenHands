import { cn } from "#/utils/utils";

interface BrandMarkProps {
  size?: number;
  className?: string;
}

/**
 * Geometric "north star" mark used as the placeholder brand logo. Pure SVG,
 * inherits `currentColor` so it can be tinted by the parent. Swap this file
 * when you drop in your own logo.
 */
export function BrandMark({ size = 28, className }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={cn("shrink-0", className)}
      aria-hidden
    >
      <path
        d="M16 1.5l3.1 9.6a6 6 0 0 0 3.8 3.8l9.6 3.1-9.6 3.1a6 6 0 0 0-3.8 3.8L16 34.5l-3.1-9.6a6 6 0 0 0-3.8-3.8L-.5 18l9.6-3.1a6 6 0 0 0 3.8-3.8L16 1.5z"
        transform="scale(0.9) translate(1.8 1.8)"
        fill="currentColor"
      />
    </svg>
  );
}
