"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { setLocale } from "@/app/_actions/locale";
import { LOCALE_LABELS, LOCALES } from "@/lib/i18n/config";
import clsx from "clsx";

export function LocaleToggle() {
  const t = useTranslations("common");
  const current = useLocale();
  const [pending, startTransition] = useTransition();

  return (
    <div role="group" aria-label={t("language")} className="flex text-sm uppercase">
      {LOCALES.map((locale) => (
        <button
          key={locale}
          type="button"
          lang={locale}
          aria-label={LOCALE_LABELS[locale]}
          aria-pressed={locale === current}
          disabled={pending}
          onClick={() => startTransition(() => setLocale(locale))}
          className={clsx(
            "h-11 min-w-10 transition-colors",
            locale === current ? "text-acid underline underline-offset-4" : "text-bone-2 hover:text-acid",
          )}
        >
          {locale}
        </button>
      ))}
    </div>
  );
}
