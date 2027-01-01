import { DEMO_HANDS } from "./demo-hands.ts";
import { JOINTS, type Landmark, type Part } from "./recognition/pose.ts";

export const DEMO_WORD = "FLOW";
type DemoLetter = keyof typeof DEMO_HANDS;

/** Time to read the letter before the hand moves. */
const WAIT_MS = 900;
const MOVE_MS = 480;
/** Fingers move one after another, so each can be seen turning right. */
const STAGGER_MS = 260;
const ORDER: Part[] = ["pinky", "ring", "middle", "index", "thumb"];

const HANDS = Object.fromEntries(
  Object.entries(DEMO_HANDS).map(([letter, flat]) => [
    letter,
    Array.from({ length: 21 }, (_, i) => {
      const [x, y, z] = flat.slice(i * 3, i * 3 + 3).map((v) => v / 100);
      return { x, y, z };
    }),
  ]),
) as Record<DemoLetter, Landmark[]>;

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Swing a bone from one direction to another without shortening it on the way. */
function swing(a: Landmark, b: Landmark, t: number): Landmark {
  const la = Math.hypot(a.x, a.y, a.z) || 1;
  const lb = Math.hypot(b.x, b.y, b.z) || 1;
  const cos = (a.x * b.x + a.y * b.y + a.z * b.z) / (la * lb);
  const angle = Math.acos(Math.max(-1, Math.min(1, cos)));
  const sin = Math.sin(angle);
  const wa = sin < 1e-3 ? 1 - t : Math.sin((1 - t) * angle) / sin;
  const wb = sin < 1e-3 ? t : Math.sin(t * angle) / sin;
  const length = mix(la, lb, t);
  const at = (k: "x" | "y" | "z") => ((a[k] / la) * wa + (b[k] / lb) * wb) * length;
  return { x: at("x"), y: at("y"), z: at("z") };
}

/** The demo hand `ms` after the word moved on to `index`. */
export function demoHand(index: number, ms: number): Landmark[] {
  const word = [...DEMO_WORD] as DemoLetter[];
  const from = HANDS[word[(index + word.length - 1) % word.length]];
  const to = HANDS[word[index]];
  const hand = [...to];
  ORDER.forEach((part, i) => {
    const t = ease(Math.max(0, Math.min(1, (ms - WAIT_MS - i * STAGGER_MS) / MOVE_MS)));
    const joints = JOINTS[part];
    const [base] = joints;
    hand[base] = {
      x: mix(from[base].x, to[base].x, t),
      y: mix(from[base].y, to[base].y, t),
      z: mix(from[base].z, to[base].z, t),
    };
    for (let j = 1; j < joints.length; j++) {
      const [a, b] = [joints[j - 1], joints[j]];
      const bone = (h: Landmark[]) => ({ x: h[b].x - h[a].x, y: h[b].y - h[a].y, z: h[b].z - h[a].z });
      const d = swing(bone(from), bone(to), t);
      hand[b] = { x: hand[a].x + d.x, y: hand[a].y + d.y, z: hand[a].z + d.z };
    }
  });
  return hand;
}

/** When every finger has arrived. */
export const DEMO_SETTLED_MS = WAIT_MS + (ORDER.length - 1) * STAGGER_MS + MOVE_MS;
