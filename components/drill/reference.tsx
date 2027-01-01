import { useTranslations } from "next-intl";
import type { Hand } from "@/lib/hooks/use-hand";
import type { LetterCode } from "@/lib/letters";
import { HandSign } from "./hand-sign";

/** What to copy: the hand, the letter, and the shape in words. */
export function Reference({ letter, hand }: { letter: LetterCode; hand: Hand }) {
  const t = useTranslations("shapes");
  return (
    <section
      key={letter}
      className="flex min-h-0 animate-appear items-center justify-center gap-5 bg-ink-2 px-5 py-4 sm:gap-10 sm:px-10 landscape:flex-col lg:landscape:gap-6"
    >
      <div className="flex h-full min-h-0 min-w-0 flex-[3] items-center justify-center landscape:w-full">
        <HandSign letter={letter} hand={hand} priority className="max-h-full" />
      </div>
      <div className="min-w-0 flex-[2] landscape:flex landscape:flex-none landscape:items-center landscape:gap-6">
        <p aria-hidden className="font-display text-[min(6rem,13svh)] italic leading-[0.85] sm:text-[min(8rem,15svh)]">
          {letter}
        </p>
        <p className="mt-[2svh] max-w-[34ch] text-sm leading-normal text-bone-2 landscape:mt-0">{t(letter)}</p>
      </div>
    </section>
  );
}
