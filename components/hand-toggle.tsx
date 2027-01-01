"use client";

import { useTranslations } from "next-intl";
import { useHand, type Hand } from "@/lib/hooks/use-hand";
import clsx from "clsx";

const HANDS: Hand[] = ["left", "right"];

/** Which hand someone signs with. The drawings and the camera turn to match. */
export function HandToggle({ label = false }: { label?: boolean }) {
  const t = useTranslations("common");
  const [hand, setHand] = useHand();
  return (
    <div role="group" aria-label={t("hand_label")} className="flex items-center gap-3 text-sm">
      {label ? (
        <span aria-hidden className="text-bone-2">
          {t("hand_label")}
        </span>
      ) : null}
      <span className="flex border border-rule">
        {HANDS.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={value === hand}
            onClick={() => setHand(value)}
            className={clsx(
              "min-h-10 px-3 transition-colors",
              value === hand ? "bg-bone text-ink" : "text-bone-2 hover:text-acid",
            )}
          >
            {t(`hand_${value}`)}
          </button>
        ))}
      </span>
    </div>
  );
}
