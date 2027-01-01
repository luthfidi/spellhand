import { useTranslations } from "next-intl";
import { button } from "@/lib/button";
import type { CameraState } from "@/lib/mediapipe/use-hand-camera";

/** Covers the viewport until the camera runs, and says what to do if it cannot. */
export function CameraNotice({ state, onRetry }: { state: CameraState; onRetry: () => void }) {
  const t = useTranslations("camera");
  if (state === "running" || state === "loading") return null;

  if (state === "asking") {
    return (
      <p className="absolute inset-0 flex animate-appear-late items-center justify-center px-8 text-center text-base text-bone-2">
        {t("asking")}
      </p>
    );
  }
  return (
    <div
      role="alert"
      className="absolute inset-0 flex flex-col items-center justify-center overflow-y-auto bg-ink px-6 py-4 text-center"
    >
      <h2 className="font-display text-3xl italic leading-none text-balance">{t(`${state}_title`)}</h2>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-bone-2">{t(`${state}_body`)}</p>
      <button type="button" onClick={onRetry} className={`${button.primary} mt-5`}>
        {t("retry")}
      </button>
    </div>
  );
}
