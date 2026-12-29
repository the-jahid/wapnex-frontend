import { LocalHomePage, localHomeMetadata } from "@/components/landing/local-home";
import { homePt } from "@/lib/home-pt";

export const metadata = localHomeMetadata(homePt);

export default function PortugueseHome() {
  return <LocalHomePage home={homePt} />;
}
