import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-30">
      <a
        href={whatsappLink(`Hello ${site.name}, I would like details about your courses in Pune.`)}
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
        className="grid size-14 place-items-center rounded-full bg-linear-to-br from-[#25D366] via-[#20BD5A] to-[#128C7E] text-white shadow-[0_8px_24px_-4px_rgba(37,211,102,0.55)] ring-2 ring-white/90 transition duration-200 hover:scale-105 hover:brightness-105"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </div>
  );
}
