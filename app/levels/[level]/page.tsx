import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { LEVEL_NUMBERS, levelFromParam } from "@/lib/levels";
import { LevelIntro } from "./level-intro";

type Props = PageProps<"/levels/[level]">;

export function generateStaticParams() {
  return LEVEL_NUMBERS.map((n) => ({ level: String(n) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const level = levelFromParam((await params).level);
  if (!level) return {};
  const t = await getTranslations("metadata");
  return {
    title: t("play_title", { level: level.number }),
    description: t("play_description", { level: level.number }),
    alternates: { canonical: `/levels/${level.number}` },
  };
}

export default async function LevelPage({ params }: Props) {
  const level = levelFromParam((await params).level);
  if (!level) notFound();
  return <LevelIntro level={level.number} />;
}
