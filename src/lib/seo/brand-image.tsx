import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

const background = "#0b1017";
const accent = "#ff944e";

async function brandMark(size: number) {
  const mark = await readFile(
    join(process.cwd(), "public/brand/channel.svg"),
    "base64",
  );

  return (
    // ImageResponse renders a self-contained SVG into a PNG at build time.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      width={size}
      height={size}
      alt=""
      src={`data:image/svg+xml;base64,${mark}`}
    />
  );
}

export async function studioIcon(size: number) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background,
      }}
    >
      {await brandMark(Math.round(size * 0.85))}
    </div>,
    { width: size, height: size },
  );
}

export async function shareImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background,
        color: "#faf8f3",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 38 }}
      >
        {await brandMark(74)}
        Francesca Digital
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 108,
          lineHeight: 1.05,
          letterSpacing: "-0.055em",
          fontWeight: 700,
        }}
      >
        <span>FRANCESCA</span>
        <span style={{ color: accent }}>DIGITAL</span>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 34,
          borderTop: "2px solid #faf8f3",
          paddingTop: 24,
        }}
      >
        Web design · Development · Redesign
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
