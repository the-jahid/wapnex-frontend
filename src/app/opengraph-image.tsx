import { ImageResponse } from "next/og";
import { MetadataLogo } from "@/components/metadata-logo";

export const alt = "Wapnex – Free WhatsApp AI Chatbot Maker. No Meta API key, no code, 100% free.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #ecfdf5 0%, #ffffff 45%, #d1fae5 100%)",
          color: "#0f172a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <MetadataLogo size={72} />
          <div style={{ fontSize: 44, fontWeight: 700 }}>Wapnex</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Free WhatsApp AI Chatbot Maker
          </div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#047857" }}>
            No Meta API key · No coding · 100% free
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#475569" }}>
          Scan a QR code and let AI answer your WhatsApp customers 24/7
        </div>
      </div>
    ),
    size,
  );
}
