import Link from "next/link";
import { Check } from "@/components/icons";
import type { Hand } from "@/lib/hooks/use-hand";
import { practiceHref, type LetterCode } from "@/lib/letters";
import { HandSign } from "./drill/hand-sign";

/** A letter and how it is signed, one tap away from practising it. */
export function LetterCard({ letter, hand, learned }: { letter: LetterCode; hand: Hand; learned: boolean }) {
  return (
    <Link
      href={practiceHref(letter)}
      prefetch={false}
      className="group flex flex-col border-r border-b border-rule transition-colors hover:bg-ink-2"
    >
      <span className="flex h-28 items-center justify-center px-3 pt-4 sm:h-36 sm:pt-5">
        <HandSign letter={letter} hand={hand} className="max-h-full" />
      </span>
      <span className="flex items-center justify-between px-3 pt-1 pb-2 sm:px-4 sm:pb-3">
        <span
          aria-hidden
          className="font-display text-4xl italic leading-none transition-colors group-hover:text-acid"
        >
          {letter}
        </span>
        {learned ? (
          <span className="text-lg text-acid">
            <Check />
          </span>
        ) : null}
      </span>
    </Link>
  );
}
