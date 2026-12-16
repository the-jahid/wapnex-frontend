import { ImageResponse } from "next/og";
import { MetadataLogo } from "@/components/metadata-logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", padding: 22, background: "#fff" }}>
        <MetadataLogo size={136} />
      </div>
    ),
    size,
  );
}
