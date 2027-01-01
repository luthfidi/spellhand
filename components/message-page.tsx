import type { ReactNode } from "react";
import { SpellhandMark } from "@/components/marks/spellhand-mark";

/** A full-page message with a way forward: 404s and expired links. */
export function MessagePage({
  title,
  body,
  children,
}: {
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <main className="flex min-h-svh flex-col bg-ink">
      <header className="ruled-b">
        <div className="mx-auto flex h-14 max-w-6xl items-center px-4 sm:px-6">
          <SpellhandMark href="/" />
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-16 sm:px-6">
        <h1 className="font-[family-name:var(--font-display-loaded)] text-5xl italic leading-[0.95] text-balance sm:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-bone-2">{body}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">{children}</div>
      </div>
    </main>
  );
}
