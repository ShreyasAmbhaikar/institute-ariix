# Institute website

Next.js 16 (App Router, Turbopack) + Tailwind CSS 4. All pages are statically generated.

## Run

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Edit content

| What | Where |
| --- | --- |
| Name, phone, WhatsApp, address, hours, social links, keywords | `src/lib/site.ts` |
| Courses: syllabus, eligibility, duration, FAQs, SEO title | `src/lib/courses.ts` |
| Colours | `src/app/globals.css` |
| Course photos | put in `public/courses/`, set `image` on the course |

## Before going live

- [ ] Confirm the institute name (currently "Ariix Institute", taken from the folder name)
- [ ] Confirm syllabus, eligibility, duration and FAQs for all five courses (drafts)
- [ ] Confirm the certifying / affiliating body before claiming any recognition
- [ ] Confirm the helpline number receives WhatsApp (the enquiry form sends there)
- [ ] Add opening hours for all days
- [ ] Add real photos, logo and social links
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the live domain, then rebuild
- [ ] Add the site to Google Search Console and submit `/sitemap.xml`
- [ ] Create / claim the Google Business Profile with the same name, address and phone
