"use client";

import Link from "next/link";
import { useState } from "react";
import type { CategoryId, CategoryMeta, Course } from "@/lib/courses";

export function CurriculumExplorer({
  categories,
  courses,
}: {
  categories: CategoryMeta[];
  courses: Course[];
}) {
  const [selected, setSelected] = useState<CategoryId>("doctors");
  const currentCategory = categories.find((c) => c.id === selected) ?? categories[0];
  const trackCourses = courses.filter((c) => c.category === selected);

  return (
    <section className="relative overflow-hidden bg-plum-50 py-18 lg:py-22">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-0 size-96 rounded-full bg-plum-200/35 blur-3xl"
      />
      <div className="container-x relative">
        <div className="overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-card">
          {/* Dark plum editorial header with integrated track tabs */}
          <div className="flex flex-col justify-between gap-6 bg-linear-to-r from-plum-900 via-plum-800 to-plum-700 px-6 py-8 text-white sm:px-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-300">
                Curriculum &amp; Eligibility Matrix
              </p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                Explore Syllabus by Track
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-plum-100/90">
                Switch between our three pathways to inspect modules, practical focus, and career outcomes.
              </p>
            </div>
            <div
              role="tablist"
              aria-label="Course tracks"
              className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/15 bg-plum-900/50 p-1.5 backdrop-blur-xs"
            >
              {categories.map((cat) => {
                const active = cat.id === selected;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    suppressHydrationWarning
                    aria-selected={active}
                    onClick={() => setSelected(cat.id)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                      active
                        ? "bg-gold-metallic text-plum-900 shadow-sm"
                        : "text-plum-100 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active track summary bar */}
          <div className="flex flex-col justify-between gap-4 border-b border-plum-100 bg-plum-50/70 px-6 py-5 sm:flex-row sm:items-center sm:px-10">
            <div>
              <h3 className="text-lg font-bold text-plum-900">{currentCategory.headline}</h3>
              <p className="mt-0.5 text-sm text-slate-600">
                <strong className="text-slate-800">Eligibility:</strong> {currentCategory.eligibilitySummary}
              </p>
            </div>
            <Link href={currentCategory.href} className="btn btn-outline shrink-0 bg-white !py-2.5 text-xs uppercase tracking-wide">
              Open {currentCategory.label} →
            </Link>
          </div>

          {/* Course syllabus panels */}
          <div className={`grid divide-y divide-plum-100 ${trackCourses.length > 1 ? "lg:grid-cols-2 lg:divide-x lg:divide-y-0" : ""}`}>
            {trackCourses.map((course) => (
              <div key={course.slug} className="flex flex-col p-6 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-plum-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-plum-800">
                    {course.code} · {course.award}
                  </span>
                  <span className="text-xs font-medium text-slate-500">{course.format}</span>
                </div>
                <h4 className="mt-3 text-xl font-bold text-slate-900">{course.name}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{course.summary}</p>

                <div className="mt-6 grid gap-6 border-t border-plum-100 pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-plum-700">Core Modules</p>
                    <ol className="mt-3 space-y-2 text-sm text-slate-700">
                      {course.modules.map((m, idx) => (
                        <li key={m.title} className="flex gap-2.5">
                          <span className="font-display text-xs font-bold text-plum-600">0{idx + 1}</span>
                          <span className="leading-snug">{m.title}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-plum-700">Practical Focus</p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-700">
                      {course.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-500" />
                          <span className="leading-snug">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-7 text-sm">
                  <Link href={`/courses/${course.slug}`} className="font-bold text-plum-700 transition hover:text-plum-900">
                    Full syllabus &amp; FAQs →
                  </Link>
                  <a href="#enquiry" className="text-xs font-bold uppercase tracking-wider text-plum-800 underline underline-offset-4 hover:text-plum-600">
                    Request Batch Dates
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
