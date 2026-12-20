import { site } from "@/lib/site";
import { PhoneIcon, PinIcon } from "./Icons";

export function TopBar() {
  return (
    <div className="topbar-shimmer border-b border-gold-500/50 text-[11px] text-plum-900 sm:text-xs">
      <div className="container-x relative z-10 flex flex-nowrap items-center justify-between gap-x-3 py-1.5 font-semibold sm:flex-wrap sm:gap-x-6 sm:gap-y-1 sm:py-2">
        <p className="flex min-w-0 items-center gap-1 sm:gap-1.5">
          <PinIcon className="size-3 shrink-0 text-plum-900 sm:size-3.5" />
          <span className="truncate sm:hidden">Anand Nagar, Pune</span>
          <span className="hidden sm:inline">
            {site.branch} · Aesthetic &amp; Cosmetology Training
          </span>
        </p>
        <a
          href={site.phoneHref}
          className="flex shrink-0 items-center gap-1 whitespace-nowrap transition hover:text-plum-700 sm:gap-1.5"
        >
          <PhoneIcon className="size-3 shrink-0 text-plum-900 sm:size-3.5" />
          <span className="sm:hidden">{site.phone}</span>
          <span className="hidden sm:inline">Admissions Helpline: {site.phone}</span>
        </a>
      </div>
    </div>
  );
}
