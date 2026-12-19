import { ChevronIcon } from "./Icons";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-plum-200/80 border-y border-plum-200/80">
      {items.map((item, i) => (
        <details key={item.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-slate-900 transition hover:text-plum-800">
            <span className="flex items-baseline gap-3">
              <span className="font-display text-xs font-bold text-plum-500">0{i + 1}</span>
              <h3 className="text-base font-semibold sm:text-[1.05rem]">{item.q}</h3>
            </span>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-plum-100 text-plum-700 transition group-open:rotate-180 group-open:bg-plum-700 group-open:text-white">
              <ChevronIcon className="size-4" />
            </span>
          </summary>
          <p className="mt-3 pl-7 text-sm leading-relaxed text-slate-600 sm:text-base">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
