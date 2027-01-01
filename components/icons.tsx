import type { ReactNode } from "react";

/** One stroke weight, sized by the surrounding text. Always decorative. */
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="size-[1.15em] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
    >
      {children}
    </svg>
  );
}

export const ArrowRight = () => (
  <Icon>
    <path d="M2.5 8h10M9 4.5 12.5 8 9 11.5" />
  </Icon>
);
export const ArrowLeft = () => (
  <Icon>
    <path d="M13.5 8h-10M7 4.5 3.5 8 7 11.5" />
  </Icon>
);
export const Check = () => (
  <Icon>
    <path d="m3 8.5 3.25 3.25L13 5" />
  </Icon>
);
