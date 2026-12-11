import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Khyati Chaturvedi — AI Developer and Software Engineer";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#33493A",
          padding: "64px 72px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            color: "#F6EEE1",
            fontSize: 28,
          }}
        >
          <svg width="30" height="30" viewBox="0 0 24 24">
            <path
              d="M12 0 C12.9 7.2 16.8 11.1 24 12 C16.8 12.9 12.9 16.8 12 24 C11.1 16.8 7.2 12.9 0 12 C7.2 11.1 11.1 7.2 12 0 Z"
              fill="#F05A31"
            />
          </svg>
          <span>Khyati Chaturvedi</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 208,
              lineHeight: 0.92,
              letterSpacing: "-0.03em",
              color: "#DCD2BF",
              display: "flex",
            }}
          >
            PORTFOLIO
          </div>
          <div
            style={{
              fontSize: 96,
              lineHeight: 1,
              color: "transparent",
              WebkitTextStroke: "2px #FBAD1B",
              display: "flex",
              letterSpacing: "0.02em",
            }}
          >
            TFOLIO
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(246,238,225,0.24)",
            paddingTop: 24,
            color: "#F6EEE1",
            fontSize: 26,
          }}
        >
          <div style={{ display: "flex", gap: 14 }}>
            <span>AI Developer</span>
            <span style={{ color: "#FBAD1B" }}>/</span>
            <span>Software Development Engineer</span>
            <span style={{ color: "#FBAD1B" }}>/</span>
            <span>AI/ML Engineer</span>
          </div>
          <div style={{ color: "rgba(246,238,225,0.6)", fontSize: 22 }}>
            IIT Madras · Chennai
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
