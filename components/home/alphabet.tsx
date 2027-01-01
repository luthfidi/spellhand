"use client";

import { LetterCard } from "@/components/letter-card";
import { useHand } from "@/lib/hooks/use-hand";
import { useProgress } from "@/lib/hooks/use-progress";
import { LETTERS } from "@/lib/letters";

export function Alphabet() {
  const [hand] = useHand();
  const { letters } = useProgress();
  return (
    <ul className="grid grid-cols-3 border-t border-l border-rule sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
      {LETTERS.map(({ code }) => (
        <li key={code} className="contents">
          <LetterCard letter={code} hand={hand} learned={letters.includes(code)} />
        </li>
      ))}
    </ul>
  );
}
