import { ImageResponse } from "next/og";
import { ACID, BONE, BONE_3, INK, INK_2, RULE } from "@/lib/brand";
import { formatCertificateDate, parseCertificate } from "@/lib/certificate";
import en from "@/lib/i18n/messages/en.json";
import id from "@/lib/i18n/messages/id.json";
import { ogFonts } from "@/lib/og-fonts";

const CORNERS = [
  { top: 14, left: 14 },
  { top: 14, right: 14 },
  { bottom: 14, left: 14 },
  { bottom: 14, right: 14 },
];

/** The certificate as a PNG: 1.91:1 for link previews, 4:3 for downloads. */
export async function GET(request: Request) {
  const params = Object.fromEntries(new URL(request.url).searchParams);
  const cert = parseCertificate(params);
  if (!cert) return new Response("Certificate not found", { status: 404 });

  const locale = params.lang === "id" ? "id" : "en";
  const t = (locale === "id" ? id : en).cert;
  const caption = {
    color: BONE_3,
    fontFamily: "Mono",
    fontSize: 17,
    letterSpacing: 3,
    textTransform: "uppercase",
  } as const;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 32, background: INK }}>
        <div
          style={{
            position: "relative",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: INK_2,
            border: `2px solid ${RULE}`,
          }}
        >
          <div style={{ position: "absolute", top: 20, right: 20, bottom: 20, left: 20, border: `1px solid ${RULE}` }} />
          {CORNERS.map((corner, i) => (
            <div key={i} style={{ position: "absolute", width: 12, height: 12, background: ACID, ...corner }} />
          ))}
          <div style={{ ...caption, color: ACID, fontSize: 22, letterSpacing: 5 }}>Spellhand</div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginTop: 24,
              color: BONE,
              fontFamily: "Serif",
              fontStyle: "italic",
              fontSize: 86,
              lineHeight: 1.05,
            }}
          >
            <span>{t.title_line_1}</span>
            <span>{t.title_line_2}</span>
          </div>
          <div style={{ ...caption, marginTop: 44 }}>{t.awarded_to}</div>
          <div
            style={{
              marginTop: 8,
              color: BONE,
              fontFamily: "Serif",
              fontStyle: "italic",
              fontSize: cert.name.length > 28 ? 44 : 60,
            }}
          >
            {cert.name}
          </div>
          <div style={{ ...caption, marginTop: 36 }}>{t.subtitle}</div>
          <div style={{ ...caption, marginTop: 16 }}>{formatCertificateDate(cert.date, locale)}</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: params.format === "download" ? 900 : 630,
      fonts: await ogFonts(),
      // The picture depends only on the link, so the CDN can keep it.
      headers: { "Cache-Control": "public, max-age=31536000, immutable" },
    },
  );
}
