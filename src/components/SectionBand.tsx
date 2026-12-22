import { Reveal } from "./Reveal";

export function SectionBand({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="bg-linear-to-r from-plum-800 via-plum-700 to-plum-600 py-8 text-center">
      <Reveal className="container-x">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h2>
        <span aria-hidden className="mx-auto mt-3 block h-0.5 w-14 bg-gold-400" />
        {subtitle && <p className="mx-auto mt-3 max-w-2xl text-sm text-plum-100/90">{subtitle}</p>}
      </Reveal>
    </div>
  );
}
