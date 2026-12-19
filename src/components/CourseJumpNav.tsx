"use client";

import { useEffect, useState } from "react";

export type JumpSection = {
  id: string;
  label: string;
};

export function CourseJumpNav({ items }: { items: JumpSection[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-140px 0px -60% 0px", threshold: [0, 0.2, 0.5] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="Course sections"
      className="sticky top-20 z-30 border-b border-plum-200/80 bg-white/95 shadow-xs backdrop-blur-xs"
    >
      <div className="container-x overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ul className="flex min-w-max items-center gap-1 sm:gap-2">
          {items.map((item) => {
            const isCurrent = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setActive(item.id)}
                  aria-current={isCurrent ? "location" : undefined}
                  className={`relative block whitespace-nowrap px-3 py-4 text-sm font-semibold transition-colors sm:px-4 ${
                    isCurrent
                      ? "text-plum-800 after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-plum-700"
                      : "text-slate-600 hover:text-plum-800"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
