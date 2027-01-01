import { useTranslations } from "next-intl";
import type { Hand } from "@/lib/hooks/use-hand";
import type { LetterCode } from "@/lib/letters";
import clsx from "clsx";

/** These four are drawn from the signer's side, so they mirror the other way. */
const FROM_BEHIND = new Set<LetterCode>(["G", "H", "P", "Q"]);

/** The reference drawing, turned to match what the signer sees in the mirror. */
export function HandSign({
  letter,
  hand = "right",
  decorative = false,
  priority = false,
  className,
}: {
  letter: LetterCode;
  hand?: Hand;
  decorative?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const t = useTranslations("common");
  const shape = useTranslations("shapes")(letter);
  const mirror = (hand === "right") !== FROM_BEHIND.has(letter);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small static SVGs, nothing to optimise
    <img
      src={`/letters/asl/${letter.toLowerCase()}.svg`}
      alt={decorative ? "" : t("reference_alt", { letter, shape })}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      draggable={false}
      className={clsx("max-w-full object-contain [filter:var(--sign-filter)]", mirror && "-scale-x-100", className)}
    />
  );
}
