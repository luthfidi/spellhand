const BASE =
  "inline-flex min-h-12 items-center justify-center gap-3 px-6 font-mono text-sm transition-colors disabled:opacity-50";

/** Class names rather than a component, so links and buttons can share them. */
export const button = {
  primary: `${BASE} bg-acid text-ink hover:bg-bone`,
  secondary: `${BASE} border border-rule text-bone hover:border-acid hover:text-acid`,
  quiet:
    "inline-flex min-h-11 items-center gap-2 font-mono text-sm text-bone-2 transition-colors hover:text-acid",
};
