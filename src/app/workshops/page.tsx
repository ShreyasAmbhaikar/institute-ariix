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
      ]}
    />
  );
}
