import Link from "next/link";
import { useTranslations } from "next-intl";
import { CertificateCard } from "@/components/certificate/certificate-card";
import { Alphabet } from "@/components/home/alphabet";
import { Demo } from "@/components/home/demo";
import { ArrowRight } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { SiteToggles } from "@/components/site-toggles";
import { SITE } from "@/lib/brand";
import { button } from "@/lib/button";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: "Spellhand",
      url: SITE,
      description:
        "Mobile-first ASL fingerspelling trainer with in-browser MediaPipe hand tracking.",
      inLanguage: ["en", "id"],
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE}/#app`,
      name: "Spellhand",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      browserRequirements:
        "Requires JavaScript, a camera, and a modern browser (Chrome, Safari, Firefox, Edge).",
      description:
        "Mobile-first remake of fingerspelling.xyz. Learn the 24 static ASL letters with on-device MediaPipe hand tracking and per-finger feedback. Finish the Challenge for a shareable certificate, no account needed.",
      url: SITE,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "24 static ASL letters",
        "In-browser hand tracking via MediaPipe HandLandmarker",
        "Rule-based per-finger classifier",
        "Right- and left-handed support",
        "Shareable completion certificate",
      ],
    },
  ],
};

export default function HomePage() {
  const t = useTranslations("hero");
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <PageHeader>
        <SiteToggles />
      </PageHeader>
      <main>
        <section className="mx-auto grid min-h-[calc(100svh-3.5rem)] max-w-6xl grid-rows-[auto_minmax(16rem,1fr)_auto] gap-x-16 gap-y-5 px-4 py-6 sm:px-6 lg:max-h-[52rem] lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-y-8 lg:py-14">
          <div className="lg:row-start-2">
            <h1 className="font-display text-[3.25rem] italic leading-[0.92] tracking-[-0.02em] text-balance sm:text-7xl lg:text-8xl">
              {t("title")}
            </h1>
            <p className="mt-4 max-w-[46ch] text-[0.9375rem] leading-relaxed text-bone-2 sm:mt-6 sm:text-base">
              {t("lead")}
            </p>
          </div>
          <div className="min-h-0 lg:col-start-2 lg:row-span-4 lg:row-start-1">
            <Demo />
          </div>
          <div className="lg:col-start-1 lg:row-start-3">
            <Link href="/levels" className={`${button.primary} min-h-14 w-full text-base sm:w-auto sm:px-12`}>
              {t("cta")} <ArrowRight />
            </Link>
            <p className="mt-3 text-center text-sm text-bone-2 sm:text-left">{t("privacy")}</p>
          </div>
        </section>

        <section className="border-t border-rule">
          <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-6 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1fr_2fr]">
            <h2 className="font-display text-4xl italic leading-none sm:text-5xl">{t("steps_title")}</h2>
            <ol className="grid gap-6 sm:grid-cols-3 sm:gap-8">
              {[t("step_1"), t("step_2"), t("step_3")].map((step, i) => (
                <li key={step} className="flex gap-4 sm:block">
                  <span aria-hidden className="w-6 font-display text-4xl italic leading-none text-acid">
                    {i + 1}
                  </span>
                  <p className="text-[0.9375rem] leading-relaxed text-bone-2 sm:mt-3">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="alphabet" className="scroll-mt-4 border-t border-rule">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <h2 className="font-display text-4xl italic leading-none sm:text-5xl">{t("alphabet_title")}</h2>
            <p className="mt-4 mb-8 max-w-[60ch] text-[0.9375rem] leading-relaxed text-bone-2">
              {t("alphabet_body")}
            </p>
            <Alphabet />
          </div>
        </section>

        <section className="border-t border-rule">
          <div className="mx-auto grid max-w-6xl items-center gap-x-16 gap-y-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[2fr_3fr]">
            <div>
              <h2 className="font-display text-4xl italic leading-none text-balance sm:text-5xl">{t("cert_title")}</h2>
              <p className="mt-4 max-w-[46ch] text-[0.9375rem] leading-relaxed text-bone-2">{t("cert_body")}</p>
              <Link href="/levels" className={`${button.secondary} mt-6`}>
                {t("cert_cta")} <ArrowRight />
              </Link>
            </div>
            <CertificateCard name={t("cert_name_placeholder")} nameDim />
          </div>
        </section>
      </main>

      <footer className="border-t border-rule">
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-8 px-4 py-6 text-sm text-bone-2 sm:px-6">
          {FOOTER.map(({ key, href }) => (
            <li key={key}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center transition-colors hover:text-acid"
              >
                {t(key)}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </>
  );
}

const FOOTER = [
  { key: "footer_made", href: "https://github.com/luthfidi" },
  { key: "footer_source", href: "https://github.com/luthfidi/spellhand" },
  { key: "footer_illustrations", href: "https://commons.wikimedia.org/wiki/Category:American_manual_alphabet" },
  { key: "footer_mediapipe", href: "https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker" },
  { key: "footer_inspired", href: "https://fingerspelling.xyz" },
] as const;
