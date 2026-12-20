import { site } from "@/lib/site";
import { PhoneIcon, PinIcon } from "./Icons";

export function TopBar() {
  return (
    <div className="topbar-shimmer border-b border-gold-500/50 text-[11px] text-plum-900 sm:text-xs">
      <div className="container-x relative z-10 flex items-center justify-between gap-3 py-1.5 font-semibold sm:py-2">
        <p className="flex min-w-0 items-center gap-1.5 truncate">
          <PinIcon className="size-3.5 shrink-0 text-plum-900" />
          <span className="truncate">
            <span className="sm:hidden">Anand Nagar, Pune</span>
            <span className="hidden sm:inline">{site.branch}</span>
            <span className="hidden md:inline"> · Aesthetic &amp; Cosmetology Training</span>
          </span>
        </p>
        <a
          href={site.phoneHref}
          className="flex shrink-0 items-center gap-1.5 whitespace-nowrap transition hover:text-plum-700"
        >
          <PhoneIcon className="size-3.5 shrink-0 text-plum-900" />
          <span className="hidden md:inline">Admissions Helpline:</span>
          <span>{site.phone}</span>
        </a>
      </div>
    </div>
  );
}
