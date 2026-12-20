"use client";

import { useEffect, useRef, useState } from "react";

export type JumpSection = {
  id: string;
  label: string;
};

export function CourseJumpNav({ items }: { items: JumpSection[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const navListRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    let ticking = false;
    function updateActive() {
      ticking = false;
      const offset = 180;
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollBottom >= docHeight - 80) {
        setActive(sections[sections.length - 1].id);
        return;
      }

      let current = sections[0].id;
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= offset) {
          current = sec.id;
        }
      }
      setActive(current);
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateActive);
      }
    }

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  useEffect(() => {
    const activeLink = navListRef.current?.querySelector<HTMLAnchorElement>('[aria-current="location"]');
    activeLink?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [active]);

  return (
    <nav
      aria-label="Course sections"
      className="sticky top-20 z-30 border-b border-plum-200/80 bg-white/95 shadow-xs backdrop-blur-xs"
    >
      <div className="container-x overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ul ref={navListRef} className="flex min-w-max items-center gap-1 sm:gap-2">
          {items.map((item) => {
            const isCurrent = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setActive(item.id)}
                  aria-current={isCurrent ? "location" : undefined}
                  className={`relative block whitespace-nowrap px-3 py-4 text-sm font-semibold transition-colors sm:px-4 ${
                    isCurrent ? "text-plum-800" : "text-slate-600 hover:text-plum-800"
                  }`}
                >
                  {item.label}
                  {isCurrent && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-plum-700"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
