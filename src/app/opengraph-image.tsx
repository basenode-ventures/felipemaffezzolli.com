import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — ${SITE.subtitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const archivo = await readFile(
    join(process.cwd(), "src/app/fonts/Archivo-SemiBold.ttf"),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          background: "#000000",
          color: "#ece8e1",
          padding: "80px 88px 76px",
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 112,
              fontWeight: 600,
              letterSpacing: "-0.06em",
              lineHeight: 0.9,
            }}
          >
            Felipe
          </div>
          <div
            style={{
              fontSize: 112,
              fontWeight: 600,
              letterSpacing: "-0.06em",
              lineHeight: 0.9,
              color: "rgba(236, 232, 225, 0.52)",
            }}
          >
            Maffezzolli
          </div>
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 28,
            color: "#cfc8be",
            letterSpacing: "0.005em",
          }}
        >
          {SITE.subtitle}
        </div>
        <div style={{ marginTop: 48, fontSize: 20, color: "#8a8680" }}>
          www.felipemaffezzolli.com
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Archivo",
          data: archivo,
          weight: 600,
          style: "normal",
        },
      ],
    },
  );
}
