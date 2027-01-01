import clsx from "clsx";

/** The word being spelled: letters behind you underlined, the current one lime. */
export function WordProgress({ word, letter }: { word: string; letter: number }) {
  return (
    <span aria-hidden className="flex gap-1.5 font-display text-3xl italic leading-none sm:gap-2.5">
      {[...word].map((char, i) => (
        <span
          key={i}
          className={clsx(
            "border-b-2 pb-0.5 transition-colors",
            i < letter && "border-acid text-bone",
            i === letter && "border-bone text-acid",
            i > letter && "border-transparent text-bone-3",
          )}
        >
          {char}
        </span>
      ))}
    </span>
  );
}
