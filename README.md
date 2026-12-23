# Meridian firebase website

Independent static website. Edit public/ as the authoritative codebase. All pages, styles, scripts and assets are private copies of the current baseline. No shared folders or dependencies on the sibling website or CRM source.

- Build: npm run build (only this project's dist/)
- Preview: npm run preview — http://127.0.0.1:4182
- Local inquiry requests target the local Firestore emulator on port 18887, never production. Without the emulator submissions fail safely.
- Production inquiry endpoint remains the existing meridian-518118 Firestore inbox; the private CRM imports it as before. No credentials are stored here. Both sites intentionally share this backend contract.
- Homepage: the "What do you sell?" buttons (globe.js) send a serviceChoice event that updates the example, company list, project and form. Picks are kept in localStorage (meridian-picks).
- Existing Firebase canonical URLs are preserved pending an SEO decision.

## Template reference
reference/templates preserves the older generation inputs. They may predate later direct edits. npm run generate:reference writes only generated-review/, NEVER public/ or dist/. Review and selectively copy changes; do not replace the baseline blindly.

## Deployment — only after explicit approval
Run npm run build, then firebase deploy --only hosting --project meridian-518118 from THIS directory. firebase.json explicitly targets only the meridianleads Hosting site. Do not deploy database rules or other resources.

The initial separation does not deploy anything. The repository is Meridian-Agency on GitHub. Pushing does not deploy the site. baseline.json records the starting public files.

## Verification
Run npm test for build and integration endpoint checks. See TEST-RESULTS.md for the completed local browser checks.

Pricing lives in public/pricing.html; the homepage only shows a summary, so update prices in both. The list at the top of public/reviews.js holds sample testimonials, and the page says so. Replace them with real client reviews and then remove that note.
