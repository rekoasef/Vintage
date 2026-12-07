import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/format";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label={`${site.name} — inicio`} className={cn("block shrink-0", className)}>
      <Image src="/images/brand/logo.svg" width={1072} height={777} alt="" priority unoptimized className="h-11 w-auto lg:h-14" />
    </Link>
  );
}
