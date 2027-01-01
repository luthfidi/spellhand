"use client";

import { useLocale, useTranslations } from "next-intl";
import { formatCertificateDate } from "@/lib/certificate";
import clsx from "clsx";

const SMALL = "text-[0.625rem] leading-relaxed tracking-[0.08em] text-bone-3 uppercase sm:text-xs";

const CORNERS = [
  "left-2 top-2 sm:left-3 sm:top-3",
  "right-2 top-2 sm:right-3 sm:top-3",
  "left-2 bottom-2 sm:left-3 sm:bottom-3",
  "right-2 bottom-2 sm:right-3 sm:bottom-3",
];

/**
 * The certificate on screen: landing preview, end of the Challenge, and its own
 * page. `app/cert/og/route.tsx` draws the same design as a PNG.
 *
 * `data-theme="dark"` pins it to the branded palette regardless of the page
 * theme: a certificate is a fixed artifact, and this keeps the on-screen card
 * matching the downloaded image (which is always dark) in light mode too.
 *
 * 4:3 by design. The caller supplies the entrance animation by wrapping this.
 */
export function CertificateCard({
  name,
  date,
  nameDim = false,
  className,
}: {
  name: string;
  /** YYYY-MM-DD. Left out on previews, which have no date yet. */
  date?: string;
  /** Dim the name (used for the landing placeholder, not a real recipient). */
  nameDim?: boolean;
  className?: string;
}) {
  const t = useTranslations("cert");
  const locale = useLocale();
  return (
    <div
      data-theme="dark"
      className={clsx(
        "relative aspect-[4/3] w-full border border-rule bg-ink-2 p-4 sm:p-10",
        className,
      )}
    >
      <div className="absolute inset-2 border border-rule sm:inset-5" aria-hidden />
      {CORNERS.map((c) => (
        <span key={c} aria-hidden className={`absolute ${c} h-1.5 w-1.5 bg-acid`} />
      ))}
      <div className="relative flex h-full flex-col items-center justify-center px-2 text-center sm:px-0">
        <p className="text-[0.625rem] tracking-[0.18em] text-acid uppercase sm:text-xs">Spellhand</p>
        {/* text-bone is needed: an inherited colour keeps the page's theme. */}
        <p className="mt-2 font-display text-2xl italic leading-tight text-bone sm:mt-3 sm:text-5xl">
          {t("title_line_1")}
          <br />
          {t("title_line_2")}
        </p>
        <p className={`${SMALL} mt-4 sm:mt-6`}>{t("awarded_to")}</p>
        <p
          className={clsx(
            "mt-1 font-display text-xl italic sm:text-3xl",
            nameDim ? "text-bone-2" : "text-bone",
          )}
        >
          {name}
        </p>
        <p className={`${SMALL} mt-4 max-w-xs sm:mt-6`}>{t("subtitle")}</p>
        {date ? (
          <p className={`${SMALL} mt-3 sm:mt-4`}>{formatCertificateDate(date, locale)}</p>
        ) : null}
      </div>
    </div>
  );
}
