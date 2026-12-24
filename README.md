# The ePlane Company Hiring | Product with Sasi

Mobile-first, independent hiring resource. A static HTML/CSS/JavaScript site that reuses the Growfin series design system, avatar, favicon and header/footer patterns.

## Deploy to Vercel

Import **Sasisampath/eplanjobsdec**, select the root directory, framework **Other** (static), and leave install/build commands empty. `vercel.json` defines the output as the repository root. There are no packages, build steps, environment variables or API credentials. Open Graph image uses the expected project URL `https://eplanjobsdec.vercel.app/cover.png`; update both OG and Twitter image URLs if the assigned production domain differs.

## Run locally

```sh
python3 -m http.server 8000
```

Visit `http://localhost:8000/`. Direct opening of index.html also works.

## Job-data verification

- Official board: https://eplane.zohorecruit.in/jobs/Careers
- On **24 December 2026**, the portal reported 90 Chennai and 90 Full time listings. All 90 job links were collected, all 90 individual job detail pages were opened, and each showed an “I'm interested” application control. 90 distinct requisition URLs represent 84 distinct exact job titles; repeated titles are retained.
- Qualifications, skills and experience come from employer detail pages. Where the structured portal experience differs from the detail requirements, the latter is prioritized and the portal experience is shown separately. Where no numeric detail requirement was supplied, the portal field is used, if it specifies years. Categories are editorial groupings by role discipline, not necessarily the employer's department. Official department is shown only when explicit. Work mode is displayed only when confirmed. No listing explicitly confirmed fresher eligibility.
- No application submissions, third-party job boards, inferred salaries or invented qualifications.
- This is a **dated snapshot**. Jobs can close after verification. Recheck the portal and update `jobs.json` before republishing, then run `python3 scripts/generate-jobs.py`. Experience bands are overlapping numerical intervals based on the primary stated requirement, not promises of eligibility.

## Sources and images

- Company: https://www.eplane.ai/ (e200X programme, IIT Madras incubation and Chennai location).
- PIB announcement dated 23 September 2026: https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2313853&lang=2&reg=48. TDB-DST approved ₹285 crore financial support under the Research, Development and Innovation Fund, to be provided as optionally convertible debentures. This is **approved financial support**, not a grant, venture funding or a confirmation of disbursement.
- Authentic aircraft photo: The ePlane Company website, image caption "The e200X PT-01 under the hangar rig during ground testing". Downloaded from https://www.eplane.ai/_next/image?url=%2Ftimeline%2Fground-testing.webp&w=3840&q=75&dpl=dpl_74hiiGe5kojvQe33SHfDSKNBy9Em and stored locally as assets/eplane-prototype.webp for fast loading. Also used in the social preview.
- Official government announcement photograph: https://static.pib.gov.in/WriteReadData/userfiles/image/2026/sep/image001_20260923142853_259062.jpg ; stored locally and attributed in page.
- Source design: https://github.com/sksasikumar0712-cell/growfindec . Direct clone was blocked by the execution environment TLS trust chain, so the repository's actual HTML, CSS, JS, JSON snapshot and assets were retrieved through authenticated GitHub tools and inspected. The original creator portrait was reused unchanged, as requested.
- Existing Product with Sasi links retained. LinkedIn searches use search result links, not unverified named recruiters.

## Checks

Run `python3 tests/check.py`. See TEST-REPORT.json for results and limitations.
