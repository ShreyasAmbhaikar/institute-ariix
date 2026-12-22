import Link from "next/link";
import { courses } from "@/lib/courses";
import { fullAddress, mapLink, site } from "@/lib/site";
import { ClockIcon, PhoneIcon, PinIcon } from "./Icons";
import { Logo } from "./Logo";

const footerLinkClass =
  "group inline-flex items-center gap-1.5 text-plum-100/85 transition-colors duration-200 hover:text-gold-300";

const arrowClass =
  "inline-block w-0 overflow-hidden text-gold-300 opacity-0 transition-all duration-200 group-hover:w-4 group-hover:opacity-100";

export function Footer() {
  return (
    <footer className="border-t border-white/15 bg-plum-900 text-sm text-plum-100/90">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1.05fr_0.85fr_1.05fr] lg:gap-12 lg:py-16">
        <div className="space-y-5">
          <Logo size="lg" />
          <p className="max-w-xs leading-relaxed text-plum-100/80">
            Practical, procedure-focused education in medical trichology, cosmetology and aesthetic clinic support at our Anand Nagar, Sinhgad Road, Pune campus.
          </p>
          {site.social.length > 0 && (
            <ul className="flex gap-4">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} rel="noopener" target="_blank" className={footerLinkClass}>
                    <span aria-hidden className={arrowClass}>→</span>
                    <span>{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Courses">
          <h2 className="mb-4 font-display text-base font-bold text-white">Courses</h2>
          <ul className="space-y-2.5">
            {courses.map((c) => (
              <li key={c.slug}>
                <Link href={`/courses/${c.slug}`} className={footerLinkClass}>
                  <span aria-hidden className={arrowClass}>→</span>
                  <span>{c.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Tracks & Institute">
          <h2 className="mb-4 font-display text-base font-bold text-white">Programs &amp; Info</h2>
          <ul className="space-y-2.5">
            {[
              { href: "/for-doctors", label: "For Doctors (PGDMT & PGDCC)" },
              { href: "/workshops", label: "Workshops (CCHT & CCI)" },
              { href: "/for-non-doctors", label: "For Non-Doctors" },
              { href: "/about", label: "About AIAMS" },
              { href: "/contact", label: "Contact Us" },
            ].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={footerLinkClass}>
                  <span aria-hidden className={arrowClass}>→</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="space-y-3 not-italic">
          <h2 className="mb-4 font-display text-base font-bold text-white">{site.branch}</h2>
          <p className="flex items-start gap-2.5 leading-relaxed">
            <PinIcon className="mt-0.5 size-4 shrink-0 text-gold-300" />
            <span>{fullAddress}</span>
          </p>
          <p className="flex items-center gap-2.5">
            <PhoneIcon className="size-4 shrink-0 text-gold-300" />
            <a href={site.phoneHref} className="font-semibold text-white transition hover:text-gold-300">
              {site.phone}
            </a>
          </p>
          {site.hours.map((h) => (
            <p key={h.days} className="flex items-start gap-2.5">
              <ClockIcon className="mt-0.5 size-4 shrink-0 text-gold-300" />
              <span>{h.days}: {h.time}</span>
            </p>
          ))}
          <a
            href={mapLink}
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-1 pt-1 font-medium text-gold-300 underline underline-offset-4 transition hover:text-gold-200"
          >
            <span aria-hidden className={arrowClass}>→</span>
            <span>Get directions</span>
          </a>
        </address>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-plum-200/80 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.legalName}, Pune. All rights reserved.</p>
          <p className="sm:text-right">
            Developed by{" "}
            <a
              href="https://wa.me/919284394722"
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center gap-1 font-semibold text-gold-300 underline decoration-gold-300/60 underline-offset-2 transition hover:text-gold-200"
            >
              <span>Quantum Reach Media</span>
              <span aria-hidden className="inline-block -translate-x-0.5 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">↗</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
