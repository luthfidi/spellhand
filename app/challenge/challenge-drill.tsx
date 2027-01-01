"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { CertificateCard } from "@/components/certificate/certificate-card";
import { SkippedLetters } from "@/components/drill/skipped-letters";
import { WordDrill } from "@/components/drill/word-drill";
import { ArrowRight } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { button } from "@/lib/button";
import { certificateQuery, cleanName, NAME_MAX } from "@/lib/certificate";
import { useHand } from "@/lib/hooks/use-hand";
import { useProgress } from "@/lib/hooks/use-progress";
import { CHALLENGE } from "@/lib/levels";
import { accuracy, type Spelling } from "@/lib/spelling";

export function ChallengeDrill() {
  const t = useTranslations("challenge");
  const tCommon = useTranslations("common");
  const [hand] = useHand();
  const { finish } = useProgress();
  const [result, setResult] = useState<Spelling | null>(null);

  if (!result) {
    return (
      <WordDrill
        fromMemory
        words={CHALLENGE.words}
        back={{ href: "/levels", label: tCommon("levels") }}
        onFinish={(spelling) => {
          finish("challenge", accuracy(spelling, CHALLENGE.words));
          setResult(spelling);
        }}
      />
    );
  }

  const pct = accuracy(result, CHALLENGE.words);
  const passed = pct >= CHALLENGE.passPct;
  return (
    <main className="flex min-h-svh flex-col">
      <PageHeader />
      <div className="mx-auto flex w-full max-w-2xl flex-1 animate-appear flex-col justify-center px-4 py-12 sm:px-6">
        <h1 className="font-display text-5xl italic leading-[0.95] text-balance sm:text-7xl">
          {passed ? t("earned_title") : t("almost_title")}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-bone-2">
          {passed ? t("earned_body", { pct }) : t("almost_body", { pct, need: CHALLENGE.passPct })}
        </p>
        {passed ? <ClaimForm /> : null}
        <SkippedLetters letters={result.skipped} hand={hand} />
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setResult(null)}
            className={passed ? button.secondary : button.primary}
          >
            {t("again")}
          </button>
          <Link href="/levels" className={button.quiet}>
            {tCommon("levels")}
          </Link>
        </div>
      </div>
    </main>
  );
}

function ClaimForm() {
  const t = useTranslations("challenge");
  const tHero = useTranslations("hero");
  const router = useRouter();
  const [name, setName] = useState("");
  const clean = cleanName(name);

  const claim = (event: FormEvent) => {
    event.preventDefault();
    if (!clean) return;
    const date = new Date().toLocaleDateString("sv"); // the local day as YYYY-MM-DD
    router.push(`/cert?${certificateQuery({ name: clean, date })}`);
  };

  return (
    <form onSubmit={claim} className="mt-8">
      <CertificateCard name={clean || tHero("cert_name_placeholder")} nameDim={!clean} />
      <label htmlFor="cert-name" className="mt-8 block text-sm text-bone-2">
        {t("name_label")}
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id="cert-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={NAME_MAX}
          autoComplete="name"
          required
          // 16px: anything smaller makes iOS zoom the page on focus.
          className="min-h-12 min-w-0 flex-1 border border-rule bg-ink-2 px-4 text-base text-bone focus:border-acid"
        />
        <button type="submit" disabled={!clean} className={button.primary}>
          {t("claim")} <ArrowRight />
        </button>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-bone-3">{t("claim_note")}</p>
    </form>
  );
}
