import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { certificateQuery, parseCertificate } from "@/lib/certificate";
import { CertificateView } from "./certificate-view";

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const t = await getTranslations("cert");
  const cert = parseCertificate(await searchParams);
  if (!cert) return { title: t("not_found_title") };

  const title = t("page_title", { name: cert.name });
  const description = t("page_description", { name: cert.name });
  const image = `/cert/og?${certificateQuery(cert)}&lang=${await getLocale()}`;
  return {
    title,
    description,
    // Anyone can type a name into the link, so keep these pages out of search.
    robots: { index: false },
    openGraph: {
      title,
      description,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function CertificatePage({ searchParams }: Props) {
  const cert = parseCertificate(await searchParams);
  if (!cert) notFound();
  return <CertificateView cert={cert} />;
}
