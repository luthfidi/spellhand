"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft } from "./icons";

declare global {
  interface Window {
    /** Navigation API; missing in older browsers and in TypeScript 5. */
    navigation?: { canGoBack: boolean };
  }
}

/** Back to wherever the visitor came from, or to `href` if they landed here. */
export function BackLink({ href }: { href: string }) {
  const t = useTranslations("common");
  const router = useRouter();

  const goBack = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || !window.navigation?.canGoBack) return;
    event.preventDefault();
    router.back();
  };

  return (
    <Link
      href={href}
      onClick={goBack}
      aria-label={t("back")}
      className="flex size-11 items-center justify-center text-lg text-bone-2 transition-colors hover:text-acid sm:w-auto sm:gap-2 sm:px-3 sm:text-sm"
    >
      <ArrowLeft />
      <span className="hidden sm:inline">{t("back")}</span>
    </Link>
  );
}
