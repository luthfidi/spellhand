import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { isLetter, LETTERS } from "@/lib/letters";
import { Practice } from "./practice";

type Props = PageProps<"/practice/[letter]">;

export function generateStaticParams() {
  return LETTERS.map(({ code }) => ({ letter: code.toLowerCase() }));
}

async function letterFrom(params: Props["params"]) {
  const code = (await params).letter.toUpperCase();
  return isLetter(code) ? code : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const letter = await letterFrom(params);
  if (!letter) return {};
  const t = await getTranslations("metadata");
  const shape = (await getTranslations("shapes"))(letter);
  return {
    title: t("practice_title", { letter }),
    description: t("practice_description", { letter, shape }),
    alternates: { canonical: `/practice/${letter.toLowerCase()}` },
  };
}

export default async function PracticePage({ params }: Props) {
  const letter = await letterFrom(params);
  if (!letter) notFound();
  return <Practice first={letter} />;
}
