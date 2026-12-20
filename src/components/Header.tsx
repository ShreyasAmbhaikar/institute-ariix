"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { CourseMenu } from "@/lib/courses";
import { ChevronIcon, PhoneIcon } from "./Icons";

const primaryLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/for-doctors", label: "For Doctors" },
  { href: "/for-non-doctors", label: "For Non-Doctors" },
];

const mobileLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/for-doctors", label: "For Doctors" },
  { href: "/for-non-doctors", label: "For Non-Doctors" },
  { href: "/courses", label: "Courses" },
  { href: "/workshops", label: "Workshops" },
  { href: "/contact", label: "Contact" },
];

// Drops focus after a click so the CSS dropdown closes on client-side navigation.
const blur = () => (document.activeElement as HTMLElement | null)?.blur();

export function Header({
  logo,
  menu,
  phoneHref,
}: {
  logo: React.ReactNode;
  menu: CourseMenu;
  phoneHref: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/courses") return pathname === "/courses" || pathname.startsWith("/courses/");
    return pathname === href;
  };

  const navLinkClass = (href: string) => {
    const active = isActive(href);
    return `relative whitespace-nowrap rounded px-2.5 py-2 text-sm font-medium transition-colors duration-200 xl:px-3 after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-gold-400 after:transition-transform after:duration-200 ${
      active
        ? "text-gold-300 font-semibold after:scale-x-100"
        : "text-white hover:text-gold-200 after:scale-x-0 hover:after:scale-x-100"
    }`;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-plum-900 shadow-lg">
      <div className="container-x flex h-20 items-center justify-between gap-2 sm:gap-3">
        <Link href="/" onClick={close} aria-label="Home" className="min-w-0 shrink">
          {logo}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={navLinkClass(link.href)}
            >
              {link.label}
            </Link>
          ))}
          <div className="group relative">
            <Link
              href="/courses"
              onClick={blur}
              aria-current={isActive("/courses") ? "page" : undefined}
              className={`${navLinkClass("/courses")} flex items-center gap-1`}
            >
              Courses <ChevronIcon className="size-4 transition-transform duration-200 group-hover:rotate-180" />
            </Link>
            <div className="invisible absolute left-1/2 top-full w-[46rem] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="grid grid-cols-3 gap-6 rounded-xl border border-plum-200 bg-white p-6 shadow-2xl">
                {menu.map((group) => (
                  <div key={group.label}>
                    <Link
                      href={group.href}
                      onClick={blur}
                      className="group/cat mb-2 inline-flex items-center gap-1 font-display text-sm font-bold text-plum-700 transition hover:text-plum-900"
                    >
                      <span>{group.label}</span>
                      <span aria-hidden className="transition-transform duration-200 group-hover/cat:translate-x-1">→</span>
                    </Link>
                    <ul className="space-y-1">
                      {group.items.map((course) => (
                        <li key={course.slug}>
                          <Link
                            href={`/courses/${course.slug}`}
                            onClick={blur}
                            className="block rounded-md p-2 text-sm transition-all duration-150 hover:translate-x-1 hover:bg-plum-50"
                          >
                            <span className="block font-semibold text-plum-900">{course.code}</span>
                            <span className="block text-xs text-slate-600">{course.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Link
            href="/workshops"
            aria-current={isActive("/workshops") ? "page" : undefined}
            className={navLinkClass("/workshops")}
          >
            Workshops
          </Link>
          <Link
            href="/contact"
            aria-current={isActive("/contact") ? "page" : undefined}
            className={navLinkClass("/contact")}
          >
            Contact
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a href="#enquiry" className="btn btn-gold hidden whitespace-nowrap !px-4 !py-2 text-xs font-bold sm:inline-flex">
            Enroll Now
          </a>
          <a
            href={phoneHref}
            aria-label="Call us"
            className="grid size-9 place-items-center rounded-full bg-white text-plum-900 shadow-sm transition hover:scale-105 hover:bg-plum-50 sm:size-10"
          >
            <PhoneIcon className="size-4 sm:size-5" />
          </a>
          <button
            type="button"
            suppressHydrationWarning
            className="grid size-9 place-items-center rounded-lg border border-white/40 text-white transition hover:bg-white/10 sm:size-10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
            onClick={() => setOpen((prev) => !prev)}
          >
            <span aria-hidden className="text-lg transition-transform duration-200">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {/* Animated Mobile & Tablet Navigation Drawer */}
      <div
        aria-hidden={!open}
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="min-h-0">
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-plum-100 bg-white px-4 py-4 shadow-xl"
          >
            <ul className="space-y-1">
              {mobileLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                        active
                          ? "bg-plum-900 text-white shadow-xs"
                          : "text-plum-900 hover:bg-plum-50"
                      }`}
                    >
                      <span>{link.label}</span>
                      {active && <span aria-hidden className="size-2 rounded-full bg-gold-400" />}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 space-y-4 border-t border-plum-100 pt-4">
              {menu.map((group) => (
                <div key={group.label}>
                  <Link
                    href={group.href}
                    onClick={close}
                    className="px-2 text-[11px] font-bold uppercase tracking-widest text-plum-700"
                  >
                    {group.label}
                  </Link>
                  <div className="mt-1 space-y-0.5">
                    {group.items.map((course) => {
                      const courseActive = pathname === `/courses/${course.slug}`;
                      return (
                        <Link
                          key={course.slug}
                          href={`/courses/${course.slug}`}
                          onClick={close}
                          aria-current={courseActive ? "page" : undefined}
                          className={`block rounded-lg px-3 py-2 text-sm transition ${
                            courseActive
                              ? "bg-plum-100 font-semibold text-plum-900"
                              : "text-slate-700 hover:bg-plum-50"
                          }`}
                        >
                          <strong className="text-plum-900">{course.code}</strong> — {course.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
