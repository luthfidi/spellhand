import type { HandLandmarker } from "@mediapipe/tasks-vision";

// The WASM runtime must match the installed JS package exactly, so the version
// comes from node_modules at build time (see next.config.mjs).
const WASM_URL = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${process.env.MEDIAPIPE_VERSION}/wasm`;
const MODEL_URL =
  "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";

let shared: Promise<HandLandmarker> | null = null;

async function create(): Promise<HandLandmarker> {
  const { FilesetResolver, HandLandmarker } = await import("@mediapipe/tasks-vision");
  const wasm = await FilesetResolver.forVisionTasks(WASM_URL);
  const withDelegate = (delegate: "GPU" | "CPU") =>
    HandLandmarker.createFromOptions(wasm, {
      baseOptions: { modelAssetPath: MODEL_URL, delegate },
      runningMode: "VIDEO",
      numHands: 1,
    });
  // Some phones and locked-down browsers have no usable WebGL2.
  return withDelegate("GPU").catch(() => withDelegate("CPU"));
}

/**
 * One landmarker for the whole visit. Creating it costs ~11 MB of downloads and
 * a WebGL context, so pages share it instead of building one per letter.
 */
export function loadHandLandmarker(): Promise<HandLandmarker> {
  shared ??= create().catch((error) => {
    shared = null; // let a retry start clean
    throw error;
  });
  return shared;
}

/** Drop a landmarker that stopped working, so the next load builds a new one. */
export function forgetHandLandmarker() {
  shared = null;
}
