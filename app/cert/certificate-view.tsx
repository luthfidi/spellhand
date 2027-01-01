"use client";

import { useState } from "react";
import Link from "next/link";
import { m } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { CertificateCard } from "@/components/certificate/certificate-card";
import { ArrowRight } from "@/components/icons";
import { SpellhandMark } from "@/components/marks/spellhand-mark";
import { button } from "@/lib/button";
import { certificateQuery, type Certificate } from "@/lib/certificate";

export function CertificateView({ cert }: { cert: Certificate }) {
  const t = useTranslations("cert");
  const locale = useLocale();
  const [copied, setCopied] = useState(false);
  const query = certificateQuery(cert);

  const share = async () => {
    const url = `${window.location.origin}/cert?${query}`;
    if (navigator.share) {
      // Rejects when the visitor closes the share sheet; nothing to do then.
      await navigator.share({ title: t("page_title", { name: cert.name }), url }).catch(() => {});
      return;
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="flex min-h-svh flex-col bg-ink">
      <header className="ruled-b">
        <div className="mx-auto flex h-14 max-w-6xl items-center px-4 sm:px-6">
          <SpellhandMark href="/" />
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 py-8 sm:px-6">
        <h1 className="sr-only">{t("page_title", { name: cert.name })}</h1>
        <m.div
          initial={{ opacity: 0, y: 24, scale: 1.04, rotate: -1.5 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-2xl"
        >
          <CertificateCard name={cert.name} date={cert.date} />
        </m.div>

        <div className="mt-8 flex w-full max-w-2xl flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={`/cert/og?${query}&lang=${locale}&format=download`}
            download={`spellhand-${cert.date}.png`}
            className={button.primary}
          >
            {t("download")}
          </a>
          <button type="button" onClick={share} className={button.secondary}>
            <span aria-live="polite">{copied ? t("copied") : t("share")}</span>
          </button>
        </div>
        <Link href="/levels" className={`${button.quiet} mt-6`}>
          {t("try_it")} <ArrowRight />
        </Link>
      </div>
    </main>
  );
}
