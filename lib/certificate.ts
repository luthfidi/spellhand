/**
 * A certificate lives entirely in its link: /cert?name=Ada&date=2027-01-02.
 * Nothing is stored, so there is no account, no database and nothing to expire.
 * The trade-off is that anyone can type a link by hand; it is a keepsake, not proof.
 */
export interface Certificate {
  name: string;
  /** Local day the Challenge was finished, YYYY-MM-DD. */
  date: string;
}

export const NAME_MAX = 40;
const LAUNCH = Date.parse("2026-05-01");
const DAY = 24 * 60 * 60 * 1000;

/** Drop characters that can hide or reorder text, collapse spaces, cap the length. */
export function cleanName(raw: string): string {
  const visible = raw
    .toWellFormed()
    .replace(/\s+/g, " ")
    .replace(/[\p{Cc}\p{Cf}\uFFFD]/gu, "")
    .trim();
  return [...visible].slice(0, NAME_MAX).join("").trim();
}

export function certificateQuery({ name, date }: Certificate): string {
  return new URLSearchParams({ name, date }).toString();
}

export function parseCertificate(
  params: Record<string, string | string[] | undefined>,
  now = new Date(),
): Certificate | null {
  const { name, date } = params;
  if (typeof name !== "string" || typeof date !== "string") return null;

  const clean = cleanName(name);
  const time = /^\d{4}-\d{2}-\d{2}$/.test(date) ? Date.parse(date) : NaN;
  // Date.parse rolls 30 February over to March, so compare it with itself.
  const real = !Number.isNaN(time) && new Date(time).toISOString().startsWith(date);
  if (!clean || !real || time < LAUNCH || time > now.getTime() + DAY) return null;

  return { name: clean, date };
}

/** Read the date as UTC so it never slips a day in the visitor's time zone. */
export function formatCertificateDate(date: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(date),
  );
}
