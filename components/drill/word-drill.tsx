"use client";

import { useEffect, useEffectEvent, useState } from "react";
import { useTranslations } from "next-intl";
import { HandCamera } from "@/components/camera/hand-camera";
import { ArrowRight } from "@/components/icons";
import { button } from "@/lib/button";
import { useHand } from "@/lib/hooks/use-hand";
import { useProgress } from "@/lib/hooks/use-progress";
import type { LetterCode } from "@/lib/letters";
import { isFinished, isSpelled, START, step, type Spelling } from "@/lib/spelling";
import clsx from "clsx";
import { DrillLayout } from "./drill-layout";
import { Reference } from "./reference";
import { WordProgress } from "./word-progress";

/** How long a finished word stays on screen. */
const CHEER_MS = 1100;

/** Spells a list of words letter by letter. Used by the levels and the Challenge. */
export function WordDrill({
  words,
  back,
  fromMemory = false,
  onFinish,
}: {
  words: readonly string[];
  back: { href: string; label: string };
  /** Show only the letter, not how to sign it. */
  fromMemory?: boolean;
  onFinish: (result: Spelling) => void;
}) {
  const t = useTranslations("play");
  const tCommon = useTranslations("common");
  const [hand] = useHand();
  const { learn } = useProgress();
  const [at, setAt] = useState(START);

  const word = words[at.word];
  const spelled = isSpelled(at, words);
  const letter = word[Math.min(at.letter, word.length - 1)] as LetterCode;

  const advance = (matched: boolean) => {
    if (spelled) return;
    if (matched) {
      learn(letter);
      navigator.vibrate?.(30);
    }
    setAt((now) => step(now, words, matched));
  };

  const nextWord = useEffectEvent(() => {
    const next = step(at, words, true);
    if (isFinished(next, words)) onFinish(next);
    else setAt(next);
  });
  useEffect(() => {
    if (!spelled) return;
    const timer = setTimeout(nextWord, CHEER_MS);
    return () => clearTimeout(timer);
  }, [spelled]);

  return (
    <DrillLayout
      back={back}
      hand={hand}
      title={
        <h1>
          <span className="sr-only">{t("spelling", { word })}</span>
          <WordProgress word={word} letter={at.letter} />
        </h1>
      }
      aside={
        <span className="tabular-nums">
          <span className="sr-only">{t("word_count", { current: at.word + 1, total: words.length })}</span>
          <span aria-hidden>
            {at.word + 1}/{words.length}
          </span>
        </span>
      }
      reference={
        fromMemory ? (
          <section key={letter} className="flex animate-appear items-center justify-center bg-ink-2">
            <p aria-hidden className="font-display text-[11rem] italic leading-none sm:text-[16rem]">
              {letter}
            </p>
          </section>
        ) : (
          <Reference letter={letter} hand={hand} />
        )
      }
      camera={
        <HandCamera
          letter={letter}
          round={`${at.word}.${at.letter}`}
          hand={hand}
          onMatch={() => advance(true)}
          done={spelled ? word : undefined}
          action={
            <button
              type="button"
              onClick={() => advance(false)}
              className={clsx(button.quiet, "shrink-0", spelled && "invisible")}
            >
              {tCommon("skip")} <ArrowRight />
            </button>
          }
        >
          {spelled ? (
            <p
              aria-hidden
              className="absolute inset-0 flex animate-cheer items-center justify-center bg-ink/80 font-display text-7xl italic text-acid sm:text-8xl"
            >
              {word}
            </p>
          ) : null}
        </HandCamera>
      }
    />
  );
}
