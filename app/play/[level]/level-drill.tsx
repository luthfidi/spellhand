"use client";

import Link from "next/link";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { SkippedLetters } from "@/components/drill/skipped-letters";
import { WordDrill } from "@/components/drill/word-drill";
import { ArrowRight } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { button } from "@/lib/button";
import { useHand } from "@/lib/hooks/use-hand";
import { useProgress } from "@/lib/hooks/use-progress";
import { LEVELS, type LevelNumber } from "@/lib/levels";
import { accuracy, type Spelling } from "@/lib/spelling";

export function LevelDrill({ level }: { level: LevelNumber }) {
  const t = useTranslations("play");
  const [hand] = useHand();
  const { finish } = useProgress();
  const [result, setResult] = useState<Spelling | null>(null);
  const { words } = LEVELS[level];

  if (!result) {
    return (
      <WordDrill
        words={words}
        back={{ href: `/levels/${level}`, label: t("next_level", { n: level }) }}
        onFinish={(spelling) => {
          finish(level, accuracy(spelling, words));
          setResult(spelling);
        }}
      />
    );
  }

  const total = words.join("").length;
  const { skipped } = result;
  return (
    <main className="flex min-h-svh flex-col">
      <PageHeader />
      <div className="mx-auto flex w-full max-w-2xl flex-1 animate-appear flex-col justify-center px-4 py-12 sm:px-6">
        <p className="text-base text-acid">{t("level_done", { n: level })}</p>
        <h1 className="mt-3 font-display text-5xl italic leading-[0.95] text-balance sm:text-7xl">
          {skipped.length
            ? t("some_matched", { matched: total - skipped.length, total })
            : t("all_matched")}
        </h1>
        <SkippedLetters letters={skipped} hand={hand} />
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link href={level < 4 ? `/levels/${level + 1}` : "/challenge"} className={button.primary}>
            {level < 4 ? t("next_level", { n: level + 1 }) : t("to_challenge")} <ArrowRight />
          </Link>
          <button type="button" onClick={() => setResult(null)} className={button.secondary}>
            {t("again")}
          </button>
          <Link href="/levels" className={button.quiet}>
            {t("all_levels")}
          </Link>
        </div>
      </div>
    </main>
  );
}
