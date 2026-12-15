import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Guido Santillan: Leveraging Technology to Build a Better World";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "white",
        color: "#191919",
        padding: 80,
      }}
    >
      <div style={{ display: "flex", fontSize: 64, letterSpacing: "-0.03em" }}>Leveraging Technology to Build a</div>
      <div
        style={{
          display: "flex",
          fontSize: 64,
          letterSpacing: "-0.03em",
          backgroundImage: "linear-gradient(to right, #3b82f6, #2dd4bf)",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        Better World
      </div>
      <div style={{ display: "flex", marginTop: 56, fontSize: 32, color: "#4b5563" }}>Guido Santillan</div>
      <div style={{ display: "flex", marginTop: 8, fontSize: 28, color: "#6b7280" }}>
        Software Engineer in Berlin, building AI products
      </div>
    </div>,
    size,
  );
}
