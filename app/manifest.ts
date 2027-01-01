import type { MetadataRoute } from "next";
import { getTranslations } from "next-intl/server";
import { INK } from "@/lib/brand";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const t = await getTranslations("metadata");
  return {
    name: "Spellhand",
    short_name: "Spellhand",
    description: t("description"),
    id: "/",
    start_url: "/levels",
    scope: "/",
    display: "standalone",
    background_color: INK,
    theme_color: INK,
    categories: ["education"],
    icons: [
      { src: "/icons/192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
