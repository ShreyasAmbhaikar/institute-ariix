import { fullAddress, mapEmbed, mapLink, site } from "@/lib/site";
import { ClockIcon, PhoneIcon, PinIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Location({ headingAs: Heading = "h3" }: { headingAs?: "h2" | "h3" }) {
  return (
    <div className="container-x py-16 lg:py-20">
      <Reveal>
        <div className="grid overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-card lg:grid-cols-[0.88fr_1.12fr]">
        <div className="flex flex-col justify-between bg-linear-to-br from-plum-900 via-plum-800 to-plum-700 p-8 text-white sm:p-10">
          <div>
            <p className="text-xs font-semibold tracking-wide text-gold-300">Campus Location</p>
            <Heading className="mt-2 text-2xl font-bold sm:text-3xl">{site.branch}</Heading>
            <ul className="mt-7 space-y-5 text-sm text-plum-100/95">
              <li className="flex gap-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 text-gold-300">
                  <PinIcon className="size-4" />
                </span>
                <address className="not-italic leading-relaxed">{fullAddress}</address>
              </li>
              <li className="flex items-center gap-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 text-gold-300">
                  <PhoneIcon className="size-4" />
                </span>
                <a href={site.phoneHref} className="text-base font-bold text-white hover:text-gold-300">{site.phone}</a>
              </li>
              <li className="flex gap-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 text-gold-300">
                  <ClockIcon className="size-4" />
                </span>
                <span>
                  {site.hours.map((h) => (
                    <span key={h.days} className="block leading-relaxed">{h.days}: {h.time}</span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
          <div className="mt-8 pt-6 border-t border-white/15">
            <a href={mapLink} target="_blank" rel="noopener" className="btn btn-gold font-bold">
              Open in Google Maps →
            </a>
          </div>
        </div>
        <iframe
          src={mapEmbed}
          title={`Map showing ${site.name}, ${site.address.locality}, Pune`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-88 w-full border-0 lg:h-full lg:min-h-[26rem]"
        />
        </div>
      </Reveal>
    </div>
  );
}
