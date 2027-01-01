"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight } from "@/components/icons";
import { LetterCard } from "@/components/letter-card";
import { PageHeader } from "@/components/page-header";
import { button } from "@/lib/button";
import { useHand } from "@/lib/hooks/use-hand";
import { useProgress } from "@/lib/hooks/use-progress";
import { useWarmMediaPipe } from "@/lib/hooks/use-warm-mediapipe";
import { LEVELS, type LevelNumber } from "@/lib/levels";

export function LevelIntro({ level }: { level: LevelNumber }) {
  const t = useTranslations("level_intro");
  const tCommon = useTranslations("common");
  const [hand] = useHand();
  const { letters } = useProgress();
  useWarmMediaPipe();

  const { newLetters, pool, words } = LEVELS[level];
  const known = pool.filter((code) => !newLetters.includes(code));

  return (
    <main className="flex min-h-svh flex-col">
      <PageHeader>
        <Link href="/levels" className={button.quiet}>
          {tCommon("levels")}
        </Link>
      </PageHeader>
      <div className="mx-auto w-full max-w-4xl flex-1 px-4 pt-8 pb-10 sm:px-6 sm:pt-14">
        <h1 className="font-display text-5xl italic leading-none sm:text-7xl">{t("title", { n: level })}</h1>
        <p className="mt-4 text-base text-bone-2">
          {t("summary", { letters: newLetters.length, words: words.length })} {t("tap")}
        </p>

        <ul
          aria-label={t("new_letters")}
          className="mt-8 grid grid-cols-3 border-t border-l border-rule sm:grid-cols-4 lg:grid-cols-5"
        >
          {newLetters.map((code) => (
            <li key={code} className="contents">
              <LetterCard letter={code} hand={hand} learned={letters.includes(code)} />
            </li>
          ))}
        </ul>

        {known.length ? (
          <p className="mt-6 text-sm leading-relaxed text-bone-2">
            {t("also")} <span className="text-bone">{known.join(" ")}</span>
          </p>
        ) : null}
        {level === 4 ? <p className="mt-3 text-sm leading-relaxed text-bone-2">{t("motion")}</p> : null}
      </div>

      <div className="sticky bottom-0 border-t border-rule bg-ink pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex max-w-4xl flex-col gap-x-6 gap-y-2 px-4 py-3 sm:flex-row sm:items-center sm:px-6 sm:py-4">
          <Link href={`/play/${level}`} className={button.primary}>
            {t("cta")} <ArrowRight />
          </Link>
          <p className="text-center text-xs leading-relaxed text-bone-2 sm:text-left">{t("camera_note")}</p>
        </div>
      </div>
    </main>
  );
}
