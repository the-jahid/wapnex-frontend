import { ImageResponse } from "next/og";
import { MetadataLogo } from "./metadata-logo";

/** The picture that links to Wapnex show on social networks and in chats. */
export function socialImage({ title, line, foot }: { title: string; line: string; foot: string }) {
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
            {title}
          </div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#047857" }}>
            {line}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#475569" }}>
          {foot}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
