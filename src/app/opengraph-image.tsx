import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Pallavi K P | GenAI Engineer & Full-Stack Systems Builder";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 70px",
          background: "linear-gradient(135deg, #07090e 0%, #0e1522 50%, #161F33 100%)",
          fontFamily: "sans-serif",
          color: "white",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #38bdf8, #6366f1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: "bold",
              }}
            >
              P
            </div>
            <span
              style={{
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "-0.5px",
              }}
            >
              Pallavi K P
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              borderRadius: "9999px",
              background: "rgba(56, 189, 248, 0.1)",
              border: "1px solid rgba(56, 189, 248, 0.3)",
              fontSize: "14px",
              color: "#38bdf8",
              fontFamily: "monospace",
            }}
          >
            Available for AI/ML Roles
          </div>
        </div>

        {/* Center content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-1.5px",
            }}
          >
            GenAI Engineer &amp; <br />
            <span
              style={{
                background: "linear-gradient(90deg, #38bdf8, #818cf8)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              AI/ML Systems Builder
            </span>
          </div>

          <div
            style={{
              fontSize: "20px",
              color: "#94a3b8",
              maxWidth: "850px",
              lineHeight: 1.4,
            }}
          >
            Multi-Agent Orchestration • GraphRAG • Fast &amp; Optimized Inference • Production-Grade AI Systems
          </div>
        </div>

        {/* Bottom stats row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "36px",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "28px", fontWeight: "bold", color: "#38bdf8" }}>
              7+
            </span>
            <span style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase" }}>
              Sequential Sub-Agents
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "28px", fontWeight: "bold", color: "#818cf8" }}>
              38.2M+
            </span>
            <span style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase" }}>
              GDELT Events Processed
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "28px", fontWeight: "bold", color: "#34d399" }}>
              96.7%
            </span>
            <span style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase" }}>
              Diagnostic Accuracy
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "28px", fontWeight: "bold", color: "#fbbf24" }}>
              73
            </span>
            <span style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase" }}>
              Passing E2E Tests
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
