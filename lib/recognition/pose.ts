export interface Landmark {
  x: number;
  y: number;
  z: number;
}

export type Finger = "index" | "middle" | "ring" | "pinky";
export type Part = Finger | "thumb";

/** MediaPipe's 21 points: 0 is the wrist, then knuckle to tip for each finger. */
export const JOINTS: Record<Part, readonly [number, number, number, number]> = {
  thumb: [1, 2, 3, 4],
  index: [5, 6, 7, 8],
  middle: [9, 10, 11, 12],
  ring: [13, 14, 15, 16],
  pinky: [17, 18, 19, 20],
};

/** The outline of the palm: wrist, thumb base, four knuckles, back to the wrist. */
export const PALM = [0, 1, 5, 9, 13, 17, 0] as const;

const WRIST = 0;
const KNUCKLE = 0;
const MIDDLE_JOINT = 1;
const TIP = 3;

/**
 * What the letter rules look at. Every length is measured in palms (wrist to
 * middle knuckle), so hand size and distance to the camera cancel out, and
 * nothing depends on left or right.
 */
export interface Pose {
  /**
   * How far a fingertip is from the wrist, compared with its own knuckle.
   * About 1.8 straight, 1.4 curved, under 1 folded into the palm.
   */
  reach(finger: Finger): number;
  /**
   * How far the last bone has turned away from the first, in degrees: 0 for a
   * straight finger, 90 and more for a hook. Catches bends at either joint.
   */
  curl(finger: Finger): number;
  /** Distance between two fingertips. */
  gap(a: Part, b: Part): number;
  /** Distance from the thumb tip to a finger's knuckle or middle joint. */
  thumbTo(finger: Finger, joint: "knuckle" | "middle"): number;
  /** Angle at the thumb's last joint. 180 is straight. */
  thumbBend: number;
  /** Where the index finger points: 90 up, 0 sideways, -90 down. */
  indexAim: number;
  /**
   * How far the middle fingertip sits on its own side of the index fingertip.
   * Near zero or negative once the fingers cross.
   */
  uncrossed: number;
}

const sub = (a: Landmark, b: Landmark) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
const dot = (a: Landmark, b: Landmark) => a.x * b.x + a.y * b.y + a.z * b.z;
const length = (v: Landmark) => Math.hypot(v.x, v.y, v.z);

function angle(a: Landmark, at: Landmark, b: Landmark): number {
  const u = sub(a, at);
  const v = sub(b, at);
  const cos = dot(u, v) / (length(u) * length(v) || 1);
  return (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI;
}

/**
 * @param points The 21 landmarks as MediaPipe returns them: x and y are
 * fractions of the frame, so a wide frame squashes x.
 * @param aspect Frame width over height, to undo that.
 */
export function readPose(points: Landmark[], aspect: number): Pose {
  const p = points.map(({ x, y, z }) => ({ x: x * aspect, y, z: z * aspect }));
  const dist = (a: number, b: number) => length(sub(p[a], p[b]));
  const palm = dist(WRIST, JOINTS.middle[KNUCKLE]) || 1;
  const tip = (part: Part) => JOINTS[part][TIP];

  const [indexKnuckle, , , indexTip] = JOINTS.index;
  const aim = sub(p[indexTip], p[indexKnuckle]);

  // The palm's own sideways axis, index knuckle to pinky knuckle, on screen.
  const flat = (v: Landmark) => ({ ...v, z: 0 });
  const up = flat(sub(p[JOINTS.middle[KNUCKLE]], p[WRIST]));
  const row = flat(sub(p[JOINTS.pinky[KNUCKLE]], p[indexKnuckle]));
  const along = dot(row, up) / (dot(up, up) || 1);
  const side = sub(row, { x: up.x * along, y: up.y * along, z: 0 });

  return {
    reach: (finger) => dist(tip(finger), WRIST) / (dist(JOINTS[finger][KNUCKLE], WRIST) || 1),
    curl: (finger) => {
      const [a, b, c, d] = JOINTS[finger];
      return 180 - angle(sub(p[a], p[b]), { x: 0, y: 0, z: 0 }, sub(p[d], p[c]));
    },
    gap: (a, b) => dist(tip(a), tip(b)) / palm,
    thumbTo: (finger, joint) =>
      dist(tip("thumb"), JOINTS[finger][joint === "knuckle" ? KNUCKLE : MIDDLE_JOINT]) / palm,
    thumbBend: angle(p[2], p[3], p[4]),
    indexAim: (Math.atan2(-aim.y, Math.abs(aim.x)) * 180) / Math.PI,
    uncrossed:
      dot(sub(p[JOINTS.middle[TIP]], p[indexTip]), side) / ((length(side) || 1) * (length(up) || 1)),
  };
}
