# Bilingual LJK IT Wing Website

## Scope
- Use the supplied wording verbatim in English and Tamil across all nine pages.
- Keep the attached image as the homepage banner and use the provided page URLs.
- Add one site-wide English/Tamil switch, defaulting to English; preserve the choice while navigating.
- Leave unspecified leadership and contact details as the supplied placeholders, and do not invent social-media links.

## Page structure
- Keep `/` as Home and add `/about-us`, `/ideology`, `/leadership`, `/mission-vision`, `/activities`, `/join-it-wing`, `/digital-connect`, and `/contact-us` as separate pages.
- Use each page's supplied English SEO title and description; keep page-specific Open Graph metadata.
- Show public page copy and form fields; keep internal development instructions out of visitor-facing pages.

## Technical details
- Use shared language state, navigation, and footer with the existing TanStack file-based routes and semantic style tokens.
- Display the supplied join/contact forms without sending or storing personal data; submission needs an approved recipient and backend.
- Verify all routes, English/Tamil switching, Tamil rendering, and desktop/mobile layouts.