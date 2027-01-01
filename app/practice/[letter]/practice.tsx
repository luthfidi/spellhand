"use client";

import { usePathname } from "next/navigation";
import { useEffect, useEffectEvent, useRef, useState, type MouseEvent } from "react";
import { useTranslations } from "next-intl";
import { HandCamera } from "@/components/camera/hand-camera";
import { DrillLayout } from "@/components/drill/drill-layout";
import { Reference } from "@/components/drill/reference";
import { HandToggle } from "@/components/hand-toggle";
import { ArrowRight } from "@/components/icons";
import { button } from "@/lib/button";
import { useHand } from "@/lib/hooks/use-hand";
import { useProgress } from "@/lib/hooks/use-progress";
import { LETTERS, practiceHref, type LetterCode } from "@/lib/letters";
import clsx from "clsx";

const CODES = LETTERS.map((l) => l.code);

/**
 * One letter at a time, any order. The address changes without a page load, so
 * the camera keeps running from letter to letter.
 */
export function Practice({ first }: { first: LetterCode }) {
  const t = useTranslations("practice");
  const tMeta = useTranslations("metadata");
  const [hand] = useHand();
  const { letters: learned, learn } = useProgress();

  const last = usePathname().split("/").pop()?.toUpperCase();
  const letter = CODES.find((code) => code === last) ?? first;
  const index = CODES.indexOf(letter);
  const next = CODES[(index + 1) % CODES.length];
  const [matched, setMatched] = useState<LetterCode | null>(null);
  const done = matched === letter;

  const go = (code: LetterCode) => {
    setMatched(null);
    // Replace, so Back leaves practice instead of stepping through letters.
    window.history.replaceState(null, "", practiceHref(code));
  };

  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "ArrowRight") go(next);
    if (event.key === "ArrowLeft") go(CODES.at(index - 1)!);
  });
  useEffect(() => {
    const listen = (event: KeyboardEvent) => onKey(event);
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, []);

  useEffect(() => {
    document.title = tMeta("title_template").replace("%s", tMeta("practice_title", { letter }));
  }, [letter, tMeta]);

  return (
    <DrillLayout
      backHref="/#alphabet"
      title={<h1 className="text-base">{t("title")}</h1>}
      aside={<HandToggle />}
      hand={hand}
      reference={<Reference letter={letter} hand={hand} />}
      camera={
        <HandCamera
          letter={letter}
          round={letter}
          hand={hand}
          done={done ? t("matched", { letter }) : undefined}
          onMatch={() => {
            learn(letter);
            setMatched(letter);
            navigator.vibrate?.(30);
          }}
          action={
            <button
              type="button"
              onClick={() => go(next)}
              className={clsx(done ? button.primary : button.quiet, "shrink-0")}
            >
              {t("next", { letter: next })} <ArrowRight />
            </button>
          }
        />
      }
      footer={<LetterStrip current={letter} learned={learned} onPick={go} label={t("letters_label")} />}
    />
  );
}

/** All 24 letters in one scrolling row; the ones already matched are lime. */
function LetterStrip({
  current,
  learned,
  onPick,
  label,
}: {
  current: LetterCode;
  learned: LetterCode[];
  onPick: (code: LetterCode) => void;
  label: string;
}) {
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const item = row.current?.querySelector<HTMLElement>("[aria-current]");
    if (!row.current || !item) return;
    row.current.scrollTo({ left: item.offsetLeft - (row.current.clientWidth - item.clientWidth) / 2 });
  }, [current]);

  return (
    <nav aria-label={label} className="shrink-0 border-t border-rule">
      <div ref={row} className="scrollbar-hidden relative flex overflow-x-auto overscroll-x-contain">
        {CODES.map((code) => (
          <a
            key={code}
            href={practiceHref(code)}
            aria-current={code === current ? "page" : undefined}
            onClick={(event: MouseEvent) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey) return;
              event.preventDefault();
              onPick(code);
            }}
            className={clsx(
              "flex h-14 min-w-12 flex-1 items-center justify-center font-display text-2xl italic transition-colors landscape:h-11 lg:landscape:h-14",
              learned.includes(code) ? "text-acid" : "text-bone-3",
              code === current ? "bg-bone text-ink" : "hover:bg-ink-3",
            )}
          >
            {code}
          </a>
        ))}
      </div>
    </nav>
  );
}
