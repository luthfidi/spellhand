import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Levels } from "./levels";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("metadata");
  return {
    title: t("levels_title"),
    description: t("levels_description"),
    alternates: { canonical: "/levels" },
  };
}

export default function LevelsPage() {
  return <Levels />;
}
