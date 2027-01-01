const BASE =
  "inline-flex min-h-12 items-center justify-center gap-3 px-6 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50";

/** Class names rather than a component, so links and buttons can share them. */
export const button = {
  primary: `${BASE} bg-lime text-on-lime hover:bg-bone hover:text-ink`,
  secondary: `${BASE} border border-bone-3 text-bone hover:border-acid hover:text-acid`,
  quiet:
    "inline-flex min-h-11 items-center gap-2 px-3 text-sm text-bone-2 transition-colors hover:text-acid",
};
