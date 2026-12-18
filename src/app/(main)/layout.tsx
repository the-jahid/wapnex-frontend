import { SiteDocument } from "../site-document";

export { metadata, viewport } from "../site-document";

export default function MainLayout({ children }: LayoutProps<"/">) {
  return <SiteDocument>{children}</SiteDocument>;
}
