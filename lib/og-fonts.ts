import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** The site's two typefaces as TTF, the only format next/og reads here. */
export async function ogFonts() {
  const [serif, mono] = await Promise.all(
    ["InstrumentSerif-Italic.ttf", "IBMPlexMono-Regular.ttf"].map((file) =>
      readFile(join(process.cwd(), "assets/fonts", file)),
    ),
  );
  return [
    { name: "Serif", data: serif, style: "italic" as const, weight: 400 as const },
    { name: "Mono", data: mono, style: "normal" as const, weight: 400 as const },
  ];
}
