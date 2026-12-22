import { TrackPage } from "@/components/TrackPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Clinical Workshops in Pune (CCHT & CCI) | AIAMS",
  description:
    "Focused hands-on workshops in Pune (Anand Nagar, Sinhgad Rd): Certificate Course in Hair Transplant (CCHT) and Certificate Course in Injectables (CCI) supporting doctor-led clinics.",
  path: "/workshops",
});

export default function WorkshopsPage() {
  return (
    <TrackPage
      categoryId="workshops"
      heroTitle="Hair Transplant & Injectables Workshops (CCHT & CCI)"
      heroIntro="Intensive practical workshops in Pune covering hair transplant OT & graft workflows (CCHT) and aesthetic injectables clinic support (CCI)."
      careerNote="Specialist hair transplant centres and aesthetic dermatology clinics rely heavily on disciplined teams who uphold sterile theatre workflows, delicate graft viability, cold-chain inventory and client safety. Our CCHT and CCI workshops focus directly on these high-demand clinical skills."
      collageImages={[
        { src: "/courses/ccit.jpg", alt: "Sterile injectable clinic tray preparation workshop in Pune" },
        { src: "/images/prp-lab.jpg", alt: "Clinical preparation and hygiene lab suite at AIAMS Pune" },
      ]}
      comparison={{
        title: "CCHT vs. CCI: Choose the Right Workshop",
        subtitle: "Compare both focused certificate workshops to match the clinical setting you want to support—or complete both for multi-speciality clinics.",
        columns: ["CCHT (Hair Transplant)", "CCI (Injectables)"],
        rows: [
          {
            label: "Clinical Setting",
            left: "Hair transplant operating theatres & FUE/FUT/DHI restoration centres.",
            right: "Aesthetic dermatology clinics, anti-ageing centres & doctor-led medispas.",
          },
          {
            label: "Core Practical Skills",
            left: "OT prep, draping, graft counting/sorting, chilled hydration & post-op wash care.",
            right: "Injectable tray setup, cold-chain logging, batch stickers, danger-zone awareness & photo setup.",
          },
          {
            label: "Key Safety Focus",
            left: "Autoclave sterilisation, follicular viability & biomedical waste compliance.",
            right: "Asepsis, sharps disposal, pre-treatment screening & emergency kit readiness.",
          },
          {
            label: "Syllabus Structure",
            left: "4 intensive modules from hair anatomy to implantation support & care.",
            right: "4 intensive modules from facial landmarks to aftercare coordination.",
          },
          {
            label: "Scope of Practice",
            left: "Assisting surgeons safely inside OT (surgery restricted to registered doctors).",
            right: "Assisting physicians safely in procedure rooms (injections restricted to registered doctors).",
          },
          {
            label: "Schedule & Duration",
            left: "Fast-track in-clinic workshop (contact Pune Admissions Desk for exact intake dates).",
            right: "Fast-track in-clinic workshop (contact Pune Admissions Desk for exact intake dates).",
          },
        ],
      }}
      essentials={{
        eyebrow: "Hands-On Workshop Essentials",
        title: "What Every Workshop Session Covers",
        description: "Built around practical clinic readiness so staff leave comfortable with real equipment, sterile workflows and patient-safety protocols.",
        items: [
          "Guided sterile OT / procedure-room tray setup demonstrations",
          "Practical instrument familiarity (graft forceps, punches, cannulas & trays)",
          "Cold-chain temperature logs, consent files & graft-count documentation",
          "Sharps compliance, autoclave hygiene & emergency escalation drills",
          "Clear ethical orientation on doctor-led vs. support-staff boundaries",
          "Workshop certificate assessment at Anand Nagar, Sinhgad Road, Pune",
        ],
      }}
      whyPoints={[
        "CCHT: Sterile OT setup, FUE/FUT assisting & follicular graft sorting",
        "CCI: Injectable tray prep, cold-chain logging & emergency readiness",
        "Strict emphasis on asepsis, sharps safety & doctor-led scope",
        "Fast-track hands-on format tailored for clinic staff & aspiring learners",
      ]}
      extraFaqs={[
        {
          q: "Can non-doctors perform surgeries or inject clients after CCHT or CCI?",
          a: "No. Surgeries and injectable administration are legally restricted to qualified, registered doctors. Both workshops train clinical support teams to assist safely and efficiently inside hair transplant and aesthetic clinics.",
        },
        {
          q: "Can I enroll in both CCHT and CCI workshops?",
          a: "Yes. Many clinic professionals complete both CCHT and CCI to support multi-speciality hair and aesthetic dermatology centres.",
        },
        {
          q: "How do I get exact workshop dates and duration?",
          a: "Workshop batches are scheduled regularly at our Anand Nagar, Sinhgad Road campus. Call +91 74474 24938 or send a WhatsApp enquiry for the upcoming calendar and fee sheet.",
        },
      ]}
    />
  );
}
