"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { paintHand, prepare } from "@/components/camera/draw-hand";
import { WordProgress } from "@/components/drill/word-progress";
import { DEMO_SETTLED_MS, DEMO_WORD, demoHand } from "@/lib/demo";
import type { LetterCode } from "@/lib/letters";
import { coach, IDLE } from "@/lib/recognition/coach";
import { checkLetter, type Hint } from "@/lib/recognition/rules";
import clsx from "clsx";

/** A matched letter rests this long before the next one starts. */
const REST_MS = 700;

/**
 * The drill, playing itself: recorded hands judged by the same rules the camera
 * uses, so the grey fingers and the instructions are the real ones.
 */
export function Demo() {
  const t = useTranslations("hero");
  const tCamera = useTranslations("camera");
  const tHints = useTranslations("hints");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const holdRef = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);
  const [hint, setHint] = useState<Hint | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let frame = 0;
    let letter = 0;
    let started = performance.now();
    let state = { ...IDLE, at: started };

    const draw = (ms: number, now: number) => {
      const hand = demoHand(letter, ms);
      const checks = checkLetter(DEMO_WORD[letter] as LetterCode, hand, 1);
      const ctx = prepare(canvas);
      if (ctx) {
        // Every pose fits in 2.5 palms across and 2.15 up from the wrist. The
        // hands lean left of the wrist (from -1.38 to 0.76 palms), hence the shift.
        const palm = Math.min(canvas.clientWidth / 2.5, canvas.clientHeight / 2.15);
        const x = canvas.clientWidth / 2 + palm * 0.31;
        const y = canvas.clientHeight - palm * 0.08;
        paintHand(ctx, (i) => [x + hand[i].x * palm, y + hand[i].y * palm], checks, palm * 0.045);
      }
      state = coach(state, checks, now);
      holdRef.current?.style.setProperty("scale", `${state.held} 1`);
      setHint(state.held > 0 ? null : state.hint);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(DEMO_SETTLED_MS, started + 1);
      return;
    }

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      draw(now - started, now);
      if (state.held < 1 || now - started < DEMO_SETTLED_MS + REST_MS) return;
      letter = (letter + 1) % DEMO_WORD.length;
      started = now;
      state = { ...IDLE, at: now };
      setIndex(letter);
    };
    // Only while it can be seen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      started = performance.now();
      state = { ...IDLE, at: started };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <figure
      data-theme="dark"
      role="img"
      aria-label={t("demo_label", { word: DEMO_WORD })}
      className="flex h-full min-h-0 w-full flex-col border border-rule bg-ink-2 text-bone"
    >
      <div aria-hidden className="flex items-start justify-between px-4 pt-3 sm:px-6 sm:pt-5">
        <WordProgress word={DEMO_WORD} letter={index} />
      </div>
      <canvas ref={canvasRef} className="min-h-0 w-full flex-1" />
      <div aria-hidden className="relative mt-2 flex min-h-12 items-center border-t border-rule px-4 sm:min-h-14 sm:px-6">
        <span ref={holdRef} className="absolute inset-x-0 -top-px h-1 origin-left scale-x-0 bg-acid" />
        <span className={clsx("text-sm sm:text-base", !hint && "text-acid")}>
          {hint ? tHints(hint) : tCamera("hold")}
        </span>
      </div>
    </figure>
  );
}
