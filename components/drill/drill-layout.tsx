import type { ReactNode } from "react";
import { BackLink } from "@/components/back-link";
import type { Hand } from "@/lib/hooks/use-hand";
import clsx from "clsx";

/**
 * Full-screen drill: what to copy above (or beside) the camera. The camera gets
 * the larger share on a phone, because that is where the work happens.
 */
export function DrillLayout({
  backHref,
  title,
  aside,
  hand,
  reference,
  camera,
  footer,
}: {
  backHref: string;
  title: ReactNode;
  aside: ReactNode;
  hand: Hand;
  reference: ReactNode;
  camera: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <main className="flex h-svh flex-col bg-ink">
      <header className="grid min-h-14 shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-3 border-b border-rule pr-4 pl-1 sm:px-3">
        <div className="justify-self-start">
          <BackLink href={backHref} />
        </div>
        {title}
        <div className="justify-self-end text-right text-sm text-bone-2">{aside}</div>
      </header>
      <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,2fr)_minmax(0,3fr)] landscape:grid-cols-2 landscape:grid-rows-1">
        {reference}
        <div className={clsx("grid min-h-0 min-w-0", hand === "left" && "landscape:-order-1")}>{camera}</div>
      </div>
      {footer}
    </main>
  );
}
