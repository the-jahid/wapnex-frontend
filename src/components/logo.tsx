import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function LogoMark({ className = "size-10" }: { className?: string }) {
  return <Image src={site.logoPath} alt="" width={40} height={40} className={className} loading="eager" />;
}

export function InlineLogo() {
  return (
    <span className="inline-flex items-center gap-[0.4em] align-middle whitespace-nowrap">
      <LogoMark className="size-[1.5em] shrink-0" />
      {site.name}
    </span>
  );
}

export function Logo({ onClick, label = `${site.name} home` }: { onClick?: () => void; label?: string }) {
  return (
    <Link href="/#top" className="brand" aria-label={label} onClick={onClick}>
      <LogoMark />
      {site.name}
    </Link>
  );
}
