"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import type { Hand } from "@/lib/hooks/use-hand";
import type { LetterCode } from "@/lib/letters";
import { useHandCamera } from "@/lib/mediapipe/use-hand-camera";
import { coach, IDLE } from "@/lib/recognition/coach";
import { checkLetter, type Hint } from "@/lib/recognition/rules";
import clsx from "clsx";
import { CameraNotice } from "./camera-notice";
import { drawHand } from "./draw-hand";

/** How long "hold up your hand" may go unanswered before offering help. */
const HELP_MS = 6000;

const PLAIN = ["place", "place_help", "hold"] as const;
type Message = Hint | (typeof PLAIN)[number];
const isPlain = (m: Message): m is (typeof PLAIN)[number] => (PLAIN as readonly string[]).includes(m);

/**
 * The camera half of every drill. Watches one letter at a time, draws the hand,
 * says what to fix, and calls `onMatch` once the shape has been held.
 */
export function HandCamera({
  letter,
  round,
  hand,
  onMatch,
  done,
  action,
  children,
}: {
  letter: LetterCode;
  /** Changes with every new attempt, also when the same letter comes up twice. */
  round: string;
  hand: Hand;
  onMatch: () => void;
  /** Replaces the instruction once there is nothing left to fix. */
  done?: string;
  /** A control beside the instruction. */
  action?: ReactNode;
  /** Shown over the video. */
  children?: ReactNode;
}) {
  const t = useTranslations("camera");
  const tHints = useTranslations("hints");
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const holdRef = useRef<HTMLSpanElement>(null);
  const memory = useRef({ round, coach: IDLE });
  const [message, setMessage] = useState<Message>("place");

  // Someone signing with the right hand holds it up on the right of the mirror,
  // which is the left edge of the camera's own picture.
  const align = hand === "right" ? "left" : "right";

  const { state, retry } = useHandCamera(videoRef, (points, now) => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const checks = points && checkLetter(letter, points, video.videoWidth / video.videoHeight);
    drawHand(canvas, video, points, checks ?? [], align);

    const before = memory.current.round === round ? memory.current.coach : { ...IDLE, at: now };
    const after = coach(before, done ? null : checks, now);
    memory.current = { round, coach: after };

    // The hold moves every frame, so it skips React.
    holdRef.current?.style.setProperty("scale", `${after.held} 1`);
    setMessage((shown) => {
      if (!after.hand) return shown === "place_help" ? shown : "place";
      return after.held > 0 || !after.hint ? "hold" : after.hint;
    });
    if (before.held < 1 && after.held === 1) onMatch();
  });

  useEffect(() => {
    if (state !== "running" || message !== "place") return;
    const timer = setTimeout(() => setMessage("place_help"), HELP_MS);
    return () => clearTimeout(timer);
  }, [state, message]);

  const text =
    done ??
    (state === "loading"
      ? t("loading")
      : state !== "running"
        ? null
        : isPlain(message)
          ? t(message)
          : tHints(message));

  return (
    <section data-theme="dark" className="flex min-h-0 min-w-0 flex-col bg-ink text-bone">
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <video
          ref={videoRef}
          className={clsx(
            "absolute inset-0 h-full w-full -scale-x-100 object-cover",
            align === "left" ? "object-left" : "object-right",
          )}
          playsInline
          muted
          autoPlay
          aria-label={t("viewport_label")}
        />
        <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
        <CameraNotice state={state} onRetry={retry} />
        {children}
      </div>

      <div className="relative flex min-h-16 items-center justify-between gap-4 border-t border-rule py-2 pr-2 pl-4 sm:pl-6">
        <span
          ref={holdRef}
          aria-hidden
          className="absolute inset-x-0 -top-px h-1 origin-left scale-x-0 bg-acid"
        />
        <p
          role="status"
          className={clsx(
            "text-[0.9375rem] leading-snug sm:text-base",
            (done || (state === "running" && message === "hold")) && "text-acid",
          )}
        >
          {text}
        </p>
        {action}
      </div>
    </section>
  );
}
