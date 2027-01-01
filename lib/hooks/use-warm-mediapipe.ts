"use client";

import { useEffect } from "react";
import { loadHandLandmarker } from "@/lib/mediapipe/landmarker";

/** Load the hand model while the user is still choosing a level. */
export function useWarmMediaPipe() {
  useEffect(() => {
    const warm = () => void loadHandLandmarker().catch(() => {});
    // Safari has no requestIdleCallback.
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(warm);
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(warm, 200);
    return () => clearTimeout(id);
  }, []);
}
