import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { MessagePage } from "@/components/message-page";
import { button } from "@/lib/button";

export default async function OldCertificate() {
  const t = await getTranslations("cert");
  return (
    <MessagePage title={t("old_link_title")} body={t("old_link_body")}>
      <Link href="/challenge" className={button.primary}>
        {t("old_link_cta")}
      </Link>
      <Link href="/" className={button.quiet}>
        {t("home")}
      </Link>
    </MessagePage>
  );
}
