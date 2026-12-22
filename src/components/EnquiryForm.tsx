"use client";

import { useEffect, useRef, useState } from "react";
import type { CourseMenu } from "@/lib/courses";
import { ChevronIcon, WhatsAppIcon } from "./Icons";

export function EnquiryForm({
  menu,
  whatsapp,
  defaultCourse = "",
}: {
  menu: CourseMenu;
  whatsapp: string;
  defaultCourse?: string;
}) {
  const [selected, setSelected] = useState(defaultCourse);
  const [open, setOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const [courseError, setCourseError] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const allOptions = menu.flatMap((g) => g.items.map((c) => ({ value: c.code, label: `${c.code} – ${c.name}` })));
  const selectedLabel =
    selected === "Not sure"
      ? "Not sure – need guidance"
      : (allOptions.find((o) => o.value === selected)?.label ?? "");

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) {
      setCourseError(true);
      setOpen(true);
      return;
    }
    setCourseError(false);
    const data = new FormData(event.currentTarget);
    const message = [
      "New course enquiry",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Course: ${selected}`,
      `City: ${data.get("city") || "-"}`,
    ].join("\n");
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  }

  const field =
    "w-full rounded-xl border border-plum-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 transition focus:border-plum-600 focus:outline-none focus:ring-2 focus:ring-plum-200";

  return (
    <form onSubmit={onSubmit} className="grid min-w-0 gap-3.5 sm:grid-cols-2">
      <label className="min-w-0">
        <span className="sr-only">Full name</span>
        <input name="name" required autoComplete="name" placeholder="Full name" suppressHydrationWarning className={field} />
      </label>
      <label className="min-w-0">
        <span className="sr-only">Mobile number</span>
        <input
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          pattern="[0-9+ \-]{10,15}"
          title="Enter a valid mobile number"
          placeholder="Mobile number"
          suppressHydrationWarning
          className={field}
        />
      </label>

      <div ref={dropdownRef} className="relative min-w-0">
        <input type="hidden" name="course" value={selected} />
        <button
          type="button"
          suppressHydrationWarning
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => {
            if (!open && dropdownRef.current) {
              const rect = dropdownRef.current.getBoundingClientRect();
              const spaceBelow = window.innerHeight - rect.bottom;
              const spaceAbove = rect.top - 96; // leave clearance for sticky header
              setOpenUp(spaceBelow < 260 && spaceAbove > spaceBelow);
            }
            setOpen((prev) => !prev);
            setCourseError(false);
          }}
          className={`${field} flex items-center justify-between gap-2 text-left ${
            open ? "border-plum-600 ring-2 ring-plum-200" : courseError ? "border-red-400 ring-2 ring-red-100" : ""
          }`}
        >
          <span className={`truncate ${selectedLabel ? "font-medium text-slate-900" : "text-slate-500"}`}>
            {selectedLabel || "Select course"}
          </span>
          <ChevronIcon
            className={`size-4 shrink-0 text-plum-600 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>
        {courseError && (
          <p className="mt-1 text-xs font-medium text-red-600">Please choose a course to continue.</p>
        )}

        {open && (
          <div
            role="listbox"
            aria-label="Select course"
            className={`absolute left-0 right-0 z-30 max-h-60 overflow-y-auto rounded-xl border border-plum-200 bg-white p-1.5 shadow-2xl sm:min-w-[20rem] ${
              openUp ? "bottom-full mb-2" : "top-full mt-2"
            }`}
          >
            {menu.map((group) => (
              <div key={group.label} className="mb-1 last:mb-0">
                <p className="rounded-lg bg-plum-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-plum-700">
                  {group.label}
                </p>
                <div className="mt-1 space-y-0.5">
                  {group.items.map((c) => {
                    const active = selected === c.code;
                    return (
                      <button
                        key={c.slug}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => {
                          setSelected(c.code);
                          setOpen(false);
                          setCourseError(false);
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition ${
                          active
                            ? "bg-plum-900 font-semibold text-white"
                            : "text-slate-700 hover:bg-plum-100/75 hover:text-plum-900"
                        }`}
                      >
                        <span className="leading-snug">
                          <span className={active ? "text-gold-300 font-bold" : "font-bold text-plum-800"}>{c.code}</span>
                          <span className={active ? "text-white/90" : "text-slate-600"}> – {c.name}</span>
                        </span>
                        {active && (
                          <span aria-hidden className="size-2 shrink-0 rounded-full bg-gold-400" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            <div className="mt-1 border-t border-plum-100 pt-1">
              <button
                type="button"
                role="option"
                aria-selected={selected === "Not sure"}
                onClick={() => {
                  setSelected("Not sure");
                  setOpen(false);
                  setCourseError(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
                  selected === "Not sure"
                    ? "bg-plum-900 font-semibold text-white"
                    : "text-slate-700 hover:bg-plum-100/75 hover:text-plum-900"
                }`}
              >
                <span>Not sure – need guidance</span>
                {selected === "Not sure" && <span aria-hidden className="size-2 shrink-0 rounded-full bg-gold-400" />}
              </button>
            </div>
          </div>
        )}
      </div>

      <label className="min-w-0">
        <span className="sr-only">City</span>
        <input name="city" autoComplete="address-level2" placeholder="City" suppressHydrationWarning className={field} />
      </label>

      <button type="submit" suppressHydrationWarning className="btn btn-primary gap-2 sm:col-span-2">
        <WhatsAppIcon className="size-5 text-[#4ADE80]" />
        Send enquiry on WhatsApp
      </button>
      <p className="text-center text-xs text-slate-500 sm:col-span-2">
        Opens WhatsApp with your details pre-filled. No server storage required.
      </p>
    </form>
  );
}
