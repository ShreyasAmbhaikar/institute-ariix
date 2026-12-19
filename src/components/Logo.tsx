import Image from "next/image";
import { site } from "@/lib/site";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const isLg = size === "lg";
  return (
    <span className="flex items-center gap-3.5 leading-none text-white">
      <Image
        src="/logo.png"
        alt={`${site.legalName} (${site.shortCode})`}
        width={isLg ? 60 : 48}
        height={isLg ? 60 : 48}
        priority
        className={`shrink-0 rounded-full ring-1 ring-gold-300/40 ${isLg ? "size-14 sm:size-15" : "size-11 sm:size-12"}`}
      />
      <span
        className={`flex flex-col font-display font-bold uppercase leading-[1.18] tracking-[0.04em] text-white ${
          isLg ? "text-[0.9rem] sm:text-base" : "text-[0.76rem] sm:text-[0.84rem]"
        }`}
      >
        <span>Ariix Institute of</span>
        <span>Aesthetic Medicine &amp; Surgery</span>
      </span>
    </span>
  );
}
