# Aditya Kumar Portfolio — Product Record

## Original problem statement
Build a premium, professional, responsive personal portfolio for Aditya Kumar that showcases his web development skills, projects, internship experience, education, certifications and contact details. The portfolio must use React, JavaScript, Tailwind-compatible styling, Lucide icons, Framer Motion where useful, smooth navigation, theme switching, responsive behavior, real uploaded resume/screenshots, editable project/social placeholders, and a direct email contact flow without fake successful submissions.

## Architecture decisions
- Single-page React experience in `frontend/src/App.js`, with reusable data-driven sections and a focused contact form component.
- Motion uses Framer Motion for reveal/hero transitions and Lenis for smooth momentum scrolling.
- Uploaded resume and project screenshots are public asset URLs supplied by the asset system; no private expiring links are embedded.
- Contact form uses validated `mailto:` draft creation by explicit user choice; no submission storage or mocked API.
- Backend starter routes remain untouched because this portfolio does not require persisted data or authentication.

## Implemented
- Distinctive dark editorial art direction with lime/violet accent system, kinetic masked hero reveal, code visual, parallax orb, marquee, hover states and responsive mobile navigation.
- About, toolkit, projects, experience/education timeline, certifications, contact and footer sections with recruiter-ready copy.
- Clothify and Kisaan Saathi project cards using all uploaded screenshots; live/source links are visibly pending and disabled until real URLs are provided.
- Real resume download, GitHub link, editable LinkedIn placeholder, email/phone/location links, direct email form validation, theme toggle, active section state and scroll-to-top.
- Added verified live demo links for Clothify and Kisaan Saathi, final LinkedIn profile URL, the uploaded DeltaWare internship certificate, and concise case-study context for both projects.
- Added public PDF links for Python, Tata/Forage GenAI Data Analytics, and Power BI certificates; all four certification cards are now clickable.
- SEO title and description, unique `data-testid` attributes for interactive and critical elements, and mobile overflow fix for the contact layout.

## Prioritized backlog
- P0: Add the real Clothify and Kisaan Saathi GitHub repository URLs when available.
- P1: Add verification URLs for the four certificates if official verification pages become available.
- P2: Add a lightweight project case-study detail view if more project context becomes available.