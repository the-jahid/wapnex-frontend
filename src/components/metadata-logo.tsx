import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

// Embed the same SVG in ImageResponse without fetching the site over HTTP.
export async function MetadataLogo({ size }: { size: number }) {
  const svg = await readFile(join(process.cwd(), "public", site.logoPath), "base64");
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`data:image/svg+xml;base64,${svg}`} width={size} height={size} alt="" />
  );
}
