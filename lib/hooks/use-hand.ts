"use client";

import { useStored } from "./use-stored";

export type Hand = "right" | "left";

/** The hand someone signs with. Right until they say otherwise. */
export function useHand() {
  const [stored, update] = useStored("spellhand:hand");
  const hand: Hand = stored === "left" ? "left" : "right";
  return [hand, (next: Hand) => update(() => next)] as const;
}
