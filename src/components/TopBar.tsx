import { site } from "@/lib/site";
import { PhoneIcon, PinIcon } from "./Icons";

export function TopBar() {
  return (
    <div className="topbar-shimmer border-b border-gold-500/50 text-xs text-plum-900">
      <div className="container-x relative z-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 py-2 font-semibold sm:justify-between">
        <p className="flex items-center gap-1.5">
          <PinIcon className="size-3.5 text-plum-900" />
          {site.branch} · Aesthetic &amp; Cosmetology Training
        </p>
        <a href={site.phoneHref} className="flex items-center gap-1.5 transition hover:text-plum-700">
          <PhoneIcon className="size-3.5 text-plum-900" />
          Admissions Helpline: {site.phone}
        </a>
      </div>
    </div>
  );
}
