import type { Metadata } from "next";
import type { Course } from "./courses";
import { courses } from "./courses";
import { mapLink, site } from "./site";

export const absoluteUrl = (path = "/") => `${site.url}${path === "/" ? "" : path}`;

export function pageMetadata({
  title,
  description,
  path,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  return {
    title: { absolute: `${title} | ${site.name}` },
    description,
    ...(keywords && keywords.length > 0 && { keywords }),
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.legalName }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

const organizationId = `${site.url}/#organization`;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  "@id": organizationId,
  name: site.name,
  alternateName: site.legalName,
  url: site.url,
  description: site.description,
  telephone: site.phone.replace(/\s/g, ""),
  logo: `${site.url}/logo.png`,
  image: `${site.url}/opengraph-image`,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street}, ${site.address.locality}`,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.latitude,
    longitude: site.geo.longitude,
  },
  hasMap: mapLink,
  areaServed: site.areasServed,
  ...(site.social.length > 0 && { sameAs: site.social.map((s) => s.href) }),
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.legalName,
  alternateName: site.shortCode,
  inLanguage: "en-IN",
  publisher: { "@id": organizationId },
};

export const courseJsonLd = (course: Course) => ({
  "@context": "https://schema.org",
  "@type": "Course",
  name: course.name,
  alternateName: course.code,
  description: course.seoDescription,
  url: absoluteUrl(`/courses/${course.slug}`),
  courseCode: course.code,
  educationalCredentialAwarded: course.award,
  coursePrerequisites: course.eligibility,
  provider: { "@id": organizationId },
});

export const courseListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: courses.map((course, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: absoluteUrl(`/courses/${course.slug}`),
    name: course.name,
  })),
};

export const faqJsonLd = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

export const breadcrumbJsonLd = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});
