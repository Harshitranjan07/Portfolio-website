# TODO Content Placeholders & Missing Resume Details

This file lists items that were **not present** in your resume (`Harshit_Ranjan_-_Resume.pdf`) and therefore contain clearly marked placeholders rather than invented facts, metrics, awards, or links.

## Missing Sections & Active Placeholders

1. **Work Experience / Internships (`Studio Room -> Experience`)**
   - **Current Placeholder**: `"Work Experience & Internships (Placeholder) — Seeking Web Development / Full-Stack Internship"` in [src/data/portfolioData.js](src/data/portfolioData.js) and texture `public/textures/studio/experience_placeholder.webp`.
   - **Action**: Replace with internship role title, company/organization, dates, and quantified project impact when available, then re-run `python3 scripts/generate_phase2_assets.py`.

2. **Certifications (`Studio Room -> Certifications` & `About Room -> Awards Milestone`)**
   - **Current Placeholder**: `"Certifications (Placeholder) — No formal certifications listed in current resume"` in [src/data/portfolioData.js](src/data/portfolioData.js) and texture `public/textures/studio/certifications_placeholder.webp`.
   - **Action**: Add verified course/cloud/hackathon certificates with issuing organization, date, and credential verification URL.

3. **Honors & Awards (`About Room -> Awards Milestone` & `GlobalOverlay`)**
   - **Current Placeholder**: `ABOUT_AWARDS_PLACEHOLDER` in [src/data/portfolioData.js](src/data/portfolioData.js) (`"Honors & Awards (Placeholder)"`) and `public/textures/about/awards_placeholder.webp`.
   - **Action**: Replace with verified awards, hackathon rankings, or scholarships (plus certificate images) if desired.

4. **MeterRead Live Deployment URL (`Gallery Room -> MeterRead`)**
   - **Current Placeholder**: `isLiveUrlPlaceholder: true` on `MeterRead — Smart Meter Reading Application` in [src/data/portfolioData.js](src/data/portfolioData.js) (only the GitHub repository URL `https://github.com/Harshitranjan07/MeterRead` was in the resume).
   - **Action**: Deploy MeterRead (e.g., Vercel / GitHub Pages) and add `url` + set `isLiveUrlPlaceholder: false` in `src/data/portfolioData.js`.

5. **Production Domain & Optional Form Endpoint**
   - **Current State**: Hardcoded references to the previous author's domain (`itomdev.com`) and Sanity CMS (`kv5wjjmj`) were removed. `VITE_SITE_URL` defaults to relative paths, and `VITE_WEB3FORMS_KEY` is unset (Contact uses `mailto:ara.harshitraj@gmail.com` + direct social links + Download Resume PDF).
   - **Action**: After deploying to Vercel or Netlify, set `VITE_SITE_URL`, update `public/sitemap.xml` `<loc>` URLs and `public/robots.txt` `Sitemap:` line to your live HTTPS URL, and optionally set `VITE_WEB3FORMS_KEY` in hosting env vars if you re-enable the 3D bottle form.
