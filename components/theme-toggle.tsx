"use client";

import { useTranslations } from "next-intl";
import { Contrast } from "@/components/icons";
import { THEME_COOKIE } from "@/lib/theme";

/**
 * Flips between light and dark. Until it is used the page follows the device,
 * and the server learns the choice from a cookie, so there is no flash.
 */
export function ThemeToggle() {
  const t = useTranslations("common");

  const flip = () => {
    const root = document.documentElement;
    const isDark =
      (root.dataset.theme ??
        (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
    const next = isDark ? "light" : "dark";
    root.dataset.theme = next;
    document.cookie = `${THEME_COOKIE}=${next};path=/;max-age=${60 * 60 * 24 * 365};samesite=lax`;
  };

  return (
    <button
      type="button"
      onClick={flip}
      aria-label={t("theme")}
      title={t("theme")}
      className="flex size-11 items-center justify-center text-xl text-bone-2 transition-colors hover:text-acid"
    >
      <Contrast />
    </button>
  );
}
