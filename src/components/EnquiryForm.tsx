"use client";

import type { CourseMenu } from "@/lib/courses";

export function EnquiryForm({
  menu,
  whatsapp,
  defaultCourse = "",
}: {
  menu: CourseMenu;
  whatsapp: string;
  defaultCourse?: string;
}) {
  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "New course enquiry",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Course: ${data.get("course")}`,
      `City: ${data.get("city") || "-"}`,
    ].join("\n");
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  }

  const field =
    "w-full rounded-lg border border-plum-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500";

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2">
      <label>
        <span className="sr-only">Full name</span>
        <input name="name" required autoComplete="name" placeholder="Full name" suppressHydrationWarning className={field} />
      </label>
      <label>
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
      <label>
        <span className="sr-only">Course</span>
        <select name="course" required defaultValue={defaultCourse} suppressHydrationWarning className={field}>
          <option value="" disabled>Select course</option>
          {menu.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.items.map((c) => (
                <option key={c.slug} value={c.code}>{c.code} – {c.name}</option>
              ))}
            </optgroup>
          ))}
          <option value="Not sure">Not sure – need guidance</option>
        </select>
      </label>
      <label>
        <span className="sr-only">City</span>
        <input name="city" autoComplete="address-level2" placeholder="City" suppressHydrationWarning className={field} />
      </label>
      <button type="submit" suppressHydrationWarning className="btn btn-primary sm:col-span-2">Send enquiry on WhatsApp</button>
      <p className="text-center text-xs text-slate-500 sm:col-span-2">
        This opens WhatsApp with your details filled in. Nothing is stored on this website.
      </p>
    </form>
  );
}
