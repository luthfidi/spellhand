import { JOINTS, type Landmark, type Part } from "@/lib/recognition/pose";
import type { Check } from "@/lib/recognition/rules";

const RIGHT = "oklch(0.89 0.215 128)";
const WRONG = "oklch(0.68 0.01 70)";
const OUTLINE = "rgb(0 0 0 / 0.55)";

const PARTS = Object.keys(JOINTS) as Part[];
/** The outline of the palm: wrist, thumb base, four knuckles, back to the wrist. */
const PALM = [0, 1, 5, 9, 13, 17, 0];

type Place = (index: number) => readonly [number, number];

/** Clears the canvas and returns its context, scaled so 1 unit is 1 CSS pixel. */
export function prepare(canvas: HTMLCanvasElement): CanvasRenderingContext2D | null {
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const width = Math.round(canvas.clientWidth * dpr);
  const height = Math.round(canvas.clientHeight * dpr);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx?.clearRect(0, 0, width, height);
  return ctx;
}

/** Fingers named by a failing check are grey, the rest are lime. */
export function paintHand(
  ctx: CanvasRenderingContext2D,
  at: Place,
  checks: readonly Check[],
  width = 3.5,
) {
  const wrong = new Set(checks.filter((c) => !c.ok).flatMap((c) => c.parts));
  const line = (path: readonly number[], color: string, lineWidth: number) => {
    ctx.beginPath();
    path.forEach((i, n) => (n ? ctx.lineTo(...at(i)) : ctx.moveTo(...at(i))));
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  };

  ctx.lineCap = ctx.lineJoin = "round";
  line(PALM, OUTLINE, width * 1.5);
  for (const part of PARTS) line(JOINTS[part], OUTLINE, width * 2);
  line(PALM, RIGHT, width * 0.6);
  for (const part of PARTS) {
    const color = wrong.has(part) ? WRONG : RIGHT;
    line(JOINTS[part], color, width);
    ctx.fillStyle = color;
    for (const i of JOINTS[part]) {
      ctx.beginPath();
      ctx.arc(...at(i), width * 1.15, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/** Draws the tracked hand over a mirrored `object-cover` video. */
export function drawHand(
  canvas: HTMLCanvasElement,
  video: HTMLVideoElement,
  points: Landmark[] | null,
  checks: readonly Check[],
  /** Which edge of the unmirrored frame the video is aligned to. */
  align: "left" | "right",
) {
  const ctx = prepare(canvas);
  if (!ctx || !points) return;
  const { clientWidth: w, clientHeight: h } = canvas;
  const { videoWidth: vw, videoHeight: vh } = video;
  const scale = Math.max(w / vw, h / vh);
  const left = align === "left" ? 0 : w - vw * scale;
  const top = (h - vh * scale) / 2;
  paintHand(ctx, (i) => [w - (left + points[i].x * vw * scale), top + points[i].y * vh * scale], checks);
}
