// All business details live here. Edit this file and the whole site updates.

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Ariix Institute",
  shortCode: "AIAMS",
  legalName: "Ariix Institute of Aesthetic Medicine & Surgery",
  tagline: "Aesthetic Medicine & Surgery (AIAMS)",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelUrl ? `https://${vercelUrl}` : "https://aiamsaestheticinstitute.com")
  ).replace(/\/$/, ""),
  description:
    "Ariix Institute of Aesthetic Medicine & Surgery (AIAMS) on Sinhgad Road, Anand Nagar, Pune. PGDMT & PGDCC for MBBS, BDS, BAMS, BHMS & BUMS doctors, hair transplant & injectables workshops (CCHT, CCI), microblading (CMM) and cosmetology diploma (DCT).",
  keywords: [
    "Ariix Institute of Aesthetic Medicine & Surgery",
    "AIAMS Aesthetic Institute",
    "AIAMS Pune",
    "cosmetology institute in Pune",
    "cosmetology courses Sinhgad Road Pune",
    "medical trichology course in Pune",
    "PG diploma in medical trichology Pune",
    "PGDMT course in Pune",
    "PG diploma in clinical cosmetology Pune",
    "PGDCC course in Pune",
    "hair transplant course Pune",
    "CCHT course Pune",
    "injectables course Pune",
    "CCI workshop Pune",
    "microblading course in Pune",
    "micropigmentation course Pune",
    "CMM course Sinhgad Road Pune",
    "diploma in cosmetology and trichology Pune",
    "DCT course Pune",
  ],
  phone: "+91 74474 24938",
  phoneHref: "tel:+917447424938",
  whatsapp: "917447424938",
  branch: "Anand Nagar, Sinhgad Rd, Pune",
  address: {
    street:
      "2nd Floor, Subhadra Smruti Building, Manikbag, Sinhgad Rd, opposite Indian Oil Petrol Pump, above Indian Overseas Bank",
    locality: "Anand Nagar",
    city: "Pune",
    region: "Maharashtra",
    postalCode: "411051",
    country: "IN",
  },
  geo: {
    latitude: 18.4721754,
    longitude: 73.8210038,
  },
  hours: [{ days: "Monday – Sunday", time: "10:00 AM – 7:00 PM (Call to book a campus visit)" }],
  areasServed: [
    "Anand Nagar",
    "Sinhgad Road",
    "Manikbag",
    "Kothrud",
    "Warje",
    "Dhankawadi",
    "Katraj",
    "Deccan",
    "Pune",
  ],
  social: [] as { label: string; href: string }[],
};

export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export const mapLink =
  "https://www.google.com/maps/place/ARIIX+HAIR+AND+SKIN+CLINIC/@18.4721754,73.8210038,17z/data=!3m1!4b1!4m6!3m5!1s0x3bc295485fab23a1:0x2795808d582f8da5!8m2!3d18.4721754!4d73.8210038!16s%2Fg%2F11hgf0p89n?hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D";

export const mapEmbed =
  "https://www.google.com/maps?q=18.4721754,73.8210038&z=17&output=embed";

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
