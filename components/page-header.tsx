import Link from "next/link";
import type { ReactNode } from "react";

export function PageHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex min-h-11 items-center transition-opacity hover:opacity-80">
          <span className="font-display text-[1.75rem] italic leading-none text-acid">S</span>
          <span className="pt-1 tracking-[0.04em]">pellhand</span>
        </Link>
        <div className="-mr-3 flex items-center gap-1 sm:gap-3">{children}</div>
      </div>
    </header>
  );
}
