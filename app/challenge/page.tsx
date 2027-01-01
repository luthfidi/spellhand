import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ChallengeDrill } from "./challenge-drill";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("metadata");
  return {
    title: t("challenge_title"),
    description: t("challenge_description"),
    alternates: { canonical: "/challenge" },
  };
}

export default function ChallengePage() {
  return <ChallengeDrill />;
}
