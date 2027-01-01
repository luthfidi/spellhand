"use client";

import { useTranslations } from "next-intl";
import { MessagePage } from "@/components/message-page";
import { button } from "@/lib/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const t = useTranslations("error");
  return (
    <MessagePage title={t("title")} body={t("body")}>
      <button type="button" onClick={reset} className={button.primary}>
        {t("retry")}
      </button>
      <button type="button" onClick={() => location.reload()} className={button.quiet}>
        {t("reload")}
      </button>
    </MessagePage>
  );
}
