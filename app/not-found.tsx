import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { MessagePage } from "@/components/message-page";
import { button } from "@/lib/button";

export default async function NotFound() {
  const t = await getTranslations("not_found");
  return (
    <MessagePage title={t("title")} body={t("body")}>
      <Link href="/levels" className={button.primary}>
        {t("levels")}
      </Link>
      <Link href="/" className={button.quiet}>
        {t("home")}
      </Link>
    </MessagePage>
  );
}
