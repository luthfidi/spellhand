"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { HandToggle } from "@/components/hand-toggle";
import { ArrowRight } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { SiteToggles } from "@/components/site-toggles";
import { useProgress } from "@/lib/hooks/use-progress";
import { useWarmMediaPipe } from "@/lib/hooks/use-warm-mediapipe";
import { LETTERS, practiceHref } from "@/lib/letters";
import { CHALLENGE, LEVELS, LEVEL_NUMBERS } from "@/lib/levels";

export function Levels() {
  const t = useTranslations("level_select");
  const { best, letters } = useProgress();
  useWarmMediaPipe();
  const nextLetter = LETTERS.find(({ code }) => !letters.includes(code)) ?? LETTERS[0];

  return (
    <main className="min-h-svh">
      <PageHeader>
        <SiteToggles />
      </PageHeader>
      <div className="mx-auto max-w-4xl px-4 pt-8 pb-12 sm:px-6 sm:pt-14">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <h1 className="font-display text-5xl italic leading-none sm:text-7xl">{t("title")}</h1>
          <HandToggle label />
        </div>

        <ul className="mt-8 border-t border-rule sm:mt-12">
          {LEVEL_NUMBERS.map((n) => (
            <Row
              key={n}
              href={`/levels/${n}`}
              mark={n}
              title={t("level", { n })}
              note={t("words", { count: LEVELS[n].words.length })}
              best={best[n] === undefined ? null : t("best", { pct: best[n] })}
            >
              <span className="font-display text-[min(1.5rem,6vw)] italic leading-tight tracking-[0.08em] sm:text-3xl">
                {LEVELS[n].newLetters.join("\u200a ")}
              </span>
            </Row>
          ))}
          <Row
            href="/challenge"
            title={t("challenge")}
            best={best.challenge === undefined ? null : t("best", { pct: best.challenge })}
          >
            <span className="block max-w-[46ch] text-sm leading-relaxed text-bone-2">
              {t("challenge_body", { letters: CHALLENGE.pool.length, words: CHALLENGE.words.length })}
            </span>
          </Row>
        </ul>

        <Link
          href={practiceHref(nextLetter.code)}
          className="group mt-8 flex min-h-11 flex-wrap items-baseline gap-x-3 gap-y-1 text-base transition-colors hover:text-acid"
        >
          <span className="underline decoration-rule underline-offset-4 group-hover:decoration-acid">
            {t("practice")}
          </span>
          {letters.length ? (
            <span className="text-sm text-bone-3">
              {t("practice_progress", { count: letters.length, total: LETTERS.length })}
            </span>
          ) : null}
        </Link>
      </div>
    </main>
  );
}

function Row({
  href,
  mark,
  title,
  note,
  best,
  children,
}: {
  href: string;
  mark?: number;
  title: string;
  note?: string;
  best: string | null;
  children: ReactNode;
}) {
  return (
    <li className="border-b border-rule">
      <Link
        href={href}
        className="group -mx-4 flex items-center gap-4 px-4 py-5 transition-colors hover:bg-ink-2 sm:gap-8 sm:py-6"
      >
        {mark ? (
          <span
            aria-hidden
            className="w-10 shrink-0 font-display text-7xl italic leading-[0.8] transition-colors group-hover:text-acid sm:w-16 sm:text-8xl"
          >
            {mark}
          </span>
        ) : null}
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap gap-x-4 text-sm text-bone-2">
            <span className={mark ? "sr-only" : "font-display text-4xl italic leading-none text-bone sm:text-5xl"}>
              {title}
            </span>
            {note ? <span>{note}</span> : null}
            {best ? <span className="self-end text-acid">{best}</span> : null}
          </span>
          <span className="mt-1.5 block">{children}</span>
        </span>
        <span className="text-xl text-bone-3 transition-colors group-hover:text-acid">
          <ArrowRight />
        </span>
      </Link>
    </li>
  );
}
