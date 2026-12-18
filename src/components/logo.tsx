import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function LogoMark({ className = "size-10" }: { className?: string }) {
  return <Image src="/logo.svg" alt="" width={40} height={40} className={className} loading="eager" />;
}

export function Logo({ onClick, label = `${site.name} home` }: { onClick?: () => void; label?: string }) {
  return (
    <Link href="/#top" className="brand" aria-label={label} onClick={onClick}>
      <LogoMark />
      {site.name}
    </Link>
  );
}
