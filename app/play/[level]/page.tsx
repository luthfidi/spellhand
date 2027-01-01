import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { LEVEL_NUMBERS, levelFromParam } from "@/lib/levels";
import { LevelDrill } from "./level-drill";

type Props = PageProps<"/play/[level]">;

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
    // The same level, one step further in.
    alternates: { canonical: `/levels/${level.number}` },
  };
}

export default async function PlayPage({ params }: Props) {
  const level = levelFromParam((await params).level);
  if (!level) notFound();
  return <LevelDrill level={level.number} />;
}
