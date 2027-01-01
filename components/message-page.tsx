import type { ReactNode } from "react";
import { PageHeader } from "@/components/page-header";

/** A full-page message with a way forward: 404s, expired links and crashes. */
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
    <main className="flex min-h-svh flex-col">
      <PageHeader />
      <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-16 sm:px-6">
        <h1 className="font-display text-5xl italic leading-[0.95] text-balance sm:text-7xl">{title}</h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-bone-2">{body}</p>
        <div className="mt-10 flex flex-wrap items-center gap-3">{children}</div>
      </div>
    </main>
  );
}
