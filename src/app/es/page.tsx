import { LocalHomePage, localHomeMetadata } from "@/components/landing/local-home";
import { homeEs } from "@/lib/home-es";

export const metadata = localHomeMetadata(homeEs);

export default function SpanishHome() {
  return <LocalHomePage home={homeEs} />;
}
