import Link from "next/link";
import { useTranslations } from "next-intl";
import type { Hand } from "@/lib/hooks/use-hand";
import { practiceHref, type LetterCode } from "@/lib/letters";
import { HandSign } from "./hand-sign";

/** The letters someone passed on, one tap away from practising them. */
export function SkippedLetters({ letters, hand }: { letters: LetterCode[]; hand: Hand }) {
  const t = useTranslations("play");
  if (!letters.length) return null;
  return (
    <section className="mt-10">
      <h2 className="text-sm text-bone-2">{t("practise")}</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {[...new Set(letters)].sort().map((code) => (
          <li key={code}>
            <Link
              href={practiceHref(code)}
              className="flex h-20 items-center gap-3 border border-rule px-4 transition-colors hover:border-acid hover:text-acid"
            >
              <HandSign letter={code} hand={hand} decorative className="h-14 w-12" />
              <span className="font-display text-4xl italic leading-none">{code}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
