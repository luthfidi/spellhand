import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

/**
 * Certificates issued before January 2027 lived in a database that is gone.
 * Their links land here and get an explanation (not-found.tsx) instead of an error.
 */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("cert");
  return { title: t("old_link_title"), robots: { index: false } };
}

export default function OldCertificatePage(): never {
  notFound();
}
