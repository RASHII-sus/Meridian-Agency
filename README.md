# Meridian Web: Firebase

**The Firebase-hosted website for Meridian, a B2B prospect research service for web agencies, SEO teams and SaaS founders.**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6)
![Firebase Hosting](https://img.shields.io/badge/Firebase_Hosting-FFA000?logo=firebase&logoColor=white)
![No npm dependencies](https://img.shields.io/badge/npm_dependencies-0-2EA44F)

**[View the live site](https://meridianleads.web.app)**

A static site in plain HTML, CSS and JavaScript, with no framework or npm packages. Visitors can explore example accounts, compare prices and send a project brief.

## Features

- Interactive globe that updates the example, company list and form for the chosen service
- Company shortlist saved in the visitor's browser
- Service pages for web development, SEO and B2B SaaS
- Searchable questions, field guides and pricing
- Project brief form connected to the Meridian CRM

## Getting started

**Requirements:** Node.js. There is nothing to install.

```bash
git clone https://github.com/RASHII-sus/Meridian-FBase.git
cd Meridian-FBase
npm run preview
```

Open <http://127.0.0.1:4182>.

| Command | Purpose |
|---|---|
| `npm run preview` | Serve `public/` locally |
| `npm run build` | Copy the site into `dist/` |
| `npm test` | Check the build and inquiry endpoint |
| `npm run generate:reference` | Rebuild the older templates into `generated-review/` for comparison |

## How inquiries work

```mermaid
flowchart LR
    A[Visitor sends a brief] --> B[public/inquiry.js]
    B --> C[(Firestore inquiries)]
    C --> D[Meridian CRM]
```

- Visitors can create an inquiry but cannot read, change or delete one.
- Each inquiry records which website it came from.
- Local previews use the Firestore emulator on port `18887`, never the live inbox. Without the emulator, submissions fail safely.
- This repository contains no private credentials.

The field names and limits are shared with [Meridian-Verc](https://github.com/RASHII-sus/Meridian-Verc) and the private CRM. Change them in all three together.

## Project structure

```text
public/                The website; edit files here
scripts/               Build, preview and reference generation
tests/                 Build and inquiry endpoint checks
reference/templates/   Older generation inputs, not served
firebase.json          Hosting configuration
```

The service buttons in `globe.js` send a `serviceChoice` event that updates the rest of the homepage. Shortlisted companies are kept in `localStorage` under `meridian-picks`.

## Updating content

- **Prices:** update both `public/pricing.html` and the homepage summary.
- **Testimonials:** `public/reviews.js` holds sample testimonials, and the site labels them as samples. Keep that label until they are replaced with real client reviews.
- **Templates:** `reference/templates/` may be older than the live pages. Review generated files before copying anything into `public/`.

## Deployment

Pushing to GitHub does not deploy the site. After testing, run this from the repository root:

```bash
npm run build
firebase deploy --only hosting --project meridian-518118
```

This needs the Firebase CLI and project access. `firebase.json` targets the `meridianleads` Hosting site only. Do not deploy database rules from this repository.

## Contact

[officialrashid.biz@gmail.com](mailto:officialrashid.biz@gmail.com)

## License

No open-source license is granted. All rights reserved.
