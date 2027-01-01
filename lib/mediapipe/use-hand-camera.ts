"use client";

import { useEffect, useEffectEvent, useState, type RefObject } from "react";
import type { Landmark } from "@/lib/recognition/pose";
import { cameraProblem, type CameraProblem } from "./camera-problem";
import { forgetHandLandmarker, loadHandLandmarker } from "./landmarker";

export type CameraState = "asking" | "loading" | "running" | CameraProblem;

/** Enough to feel live without draining a phone. */
const FRAME_MS = 1000 / 25;
/** A lost GPU context fails on every frame, a hiccup only on one. */
const MAX_FAILED_FRAMES = 10;

async function openCamera(): Promise<MediaStream> {
  // Missing in some in-app browsers, and on any page that is not https.
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new DOMException("No camera access in this browser", "NotSupportedError");
  }
  return navigator.mediaDevices.getUserMedia({
    // 4:3 is the full view of most phone sensors; 16:9 crops the hand out.
    video: { facingMode: "user", width: { ideal: 960 }, height: { ideal: 720 } },
    audio: false,
  });
}

/**
 * Runs the camera and the hand tracker for as long as the component is mounted.
 * `onFrame` gets the 21 points, or null when no hand is in view.
 */
export function useHandCamera(
  videoRef: RefObject<HTMLVideoElement | null>,
  onFrame: (points: Landmark[] | null, now: number) => void,
) {
  const [state, setState] = useState<CameraState>("asking");
  const [attempt, setAttempt] = useState(0);
  const emit = useEffectEvent(onFrame);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let stopped = false;
    let stream: MediaStream | undefined;
    let frame = 0;

    const fail = (error: unknown) => {
      if (!stopped) setState(cameraProblem(error));
    };
    // Autoplay can be refused until the first touch.
    const resume = () => {
      if (video.srcObject && video.paused) video.play().catch(() => {});
    };
    document.addEventListener("pointerdown", resume, { passive: true });

    const run = async () => {
      // Download the model while the permission prompt is open.
      const model = loadHandLandmarker();
      model.catch(() => {});

      stream = await openCamera();
      const release = () => stream?.getTracks().forEach((track) => track.stop());
      if (stopped) return release();
      // A phone call, another app or a revoked permission ends the track.
      stream.getVideoTracks()[0]?.addEventListener("ended", () => {
        if (!stopped) setState("busy");
      });
      video.srcObject = stream;
      resume();
      setState("loading");

      const landmarker = await model;
      if (stopped) return;
      setState("running");

      let last = 0;
      let seen = -1;
      let failures = 0;
      const tick = (now: number) => {
        frame = requestAnimationFrame(tick);
        if (now - last < FRAME_MS || !video.videoWidth || video.currentTime === seen) return;
        last = now;
        seen = video.currentTime;
        try {
          const points = landmarker.detectForVideo(video, performance.now()).landmarks[0];
          failures = 0;
          emit(points ?? null, now);
        } catch (error) {
          if (++failures < MAX_FAILED_FRAMES) return;
          cancelAnimationFrame(frame);
          forgetHandLandmarker();
          fail(error);
        }
      };
      frame = requestAnimationFrame(tick);
    };
    run().catch(fail);

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      document.removeEventListener("pointerdown", resume);
      stream?.getTracks().forEach((track) => track.stop());
      video.srcObject = null;
    };
  }, [videoRef, attempt]);

  const retry = () => {
    setState("asking");
    setAttempt((n) => n + 1);
  };
  return { state, retry };
}
