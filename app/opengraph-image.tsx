import { ImageResponse } from "next/og";
import { ACID, BONE, BONE_3, INK } from "@/lib/brand";
import { DEMO_HANDS } from "@/lib/demo-hands";
import { ogFonts } from "@/lib/og-fonts";
import { JOINTS, PALM } from "@/lib/recognition/pose";

export const alt = "Spellhand: learn the alphabet by hand. A tracked hand signing the letter L.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PALM_PX = 235;

export default async function OpengraphImage() {
  const at = (i: number) =>
    [DEMO_HANDS.L[i * 3], DEMO_HANDS.L[i * 3 + 1]].map((v) => (v / 100) * PALM_PX);
  const line = (path: readonly number[]) => path.map((i) => at(i).join(",")).join(" ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 80px",
          background: INK,
          color: BONE,
          fontFamily: "Mono",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 620 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Serif",
              fontStyle: "italic",
              fontSize: 124,
              lineHeight: 0.93,
            }}
          >
            <span>Learn the</span>
            <span>alphabet</span>
            <span>by hand.</span>
          </div>
          <div style={{ display: "flex", marginTop: 40, fontSize: 27, lineHeight: 1.5, color: BONE_3 }}>
            Your camera checks each finger of your ASL fingerspelling.
          </div>
          <div style={{ display: "flex", marginTop: 40, fontSize: 27, color: ACID }}>Spellhand</div>
        </div>
        <svg width="460" height="540" viewBox="-330 -470 460 540" style={{ marginLeft: "auto" }}>
          <polyline points={line(PALM)} fill="none" stroke={ACID} strokeWidth="6" />
          {Object.values(JOINTS).map((path) => (
            <polyline key={path[0]} points={line(path)} fill="none" stroke={ACID} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          ))}
          {Object.values(JOINTS)
            .flat()
            .map((i) => (
              <circle key={i} cx={at(i)[0]} cy={at(i)[1]} r="13" fill={ACID} />
            ))}
        </svg>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
