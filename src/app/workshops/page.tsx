import { TrackPage } from "@/components/TrackPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Clinical Technician Workshops in Pune (CHTT & CCIT) | AIAMS",
  description:
    "Focused hands-on technician workshops in Pune (Anand Nagar, Sinhgad Rd): Hair Transplant Technician (CHTT) and Injectables Technician (CCIT) supporting doctor-led clinics.",
  path: "/workshops",
});

export default function WorkshopsPage() {
  return (
    <TrackPage
      categoryId="workshops"
      heroTitle="Clinical Technician Workshops (CHTT & CCIT)"
      heroIntro="Intensive practical workshops in Pune training support technicians in hair transplant graft care and aesthetic injectable clinic assistance."
      careerNote="Specialist hair transplant centres and aesthetic dermatology clinics rely heavily on disciplined technicians who uphold sterile theatre workflows, delicate graft viability, cold-chain inventory and client safety. Our CHTT and CCIT workshops focus directly on these high-demand clinic skills."
      whyPoints={[
        "CHTT: Sterile OT setup, FUE/FUT assisting & follicular graft sorting",
        "CCIT: Injectable tray prep, cold-chain logging & emergency readiness",
        "Strict emphasis on asepsis, sharps safety & doctor-led scope",
        "Fast-track hands-on format tailored for clinic staff & aspiring technicians",
      ]}
      extraFaqs={[
        {
          q: "Can technicians perform surgeries or inject clients after CHTT or CCIT?",
          a: "No. Both workshops train clinical support technicians to assist qualified, registered doctors safely and efficiently inside hair transplant and aesthetic clinics.",
        },
        {
          q: "Can I enroll in both CHTT and CCIT workshops?",
          a: "Yes. Many clinic assistants complete both CHTT and CCIT to qualify for multi-speciality hair and aesthetic dermatology centres.",
        },
      ]}
    />
  );
}
