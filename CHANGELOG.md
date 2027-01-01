# Changelog

## 2027-01-01

### Changed
- Every page is redesigned. The homepage opens with service prices and has 6 sections instead of 10. (#4)
- The Staff Gallery replaces the team pages, with each person listed once. Old `/team` links go to `/gallery`. (#1)
- The hospital is called "Regional Hospital Bamenda" on every page. (#5)
- The sitemap and page metadata use `www.nwrfundforhealth.org`. (#2)
- The README no longer offers the code under the MIT License. All rights are reserved. (#7)
- Program pages and the truck article use plainer text, with the same facts. Program pages no longer end with a row of figures, which repeated the prices or could not be checked.
- The contact page no longer lists partners. They stay on the homepage and About page.

### Fixed
- The truck article gives the current email address instead of an old Yahoo one.
- The "Page not found" page has its own title, working button styles and a link to services and prices.
- A security warning in a package used only by the tests is resolved.
- Program, section and article pages no longer fail at random on the local server.
- `pnpm build` no longer breaks a running `pnpm dev`. The local server now keeps its files in `.next-dev`.
- `pnpm dev` no longer downloads `kill-port` when it starts.
- Photos are resized, taking `public` from about 100 MB to 18 MB. (#4)
- Activity captions describe what each photo shows. (#4)
- Next.js and other packages are updated for security patches. (#1, #2, #3)

### Removed
- The unused `/api/contact` endpoint, with its database and email code. (#5)
- Testimonials, because the quotes and patient consent are not confirmed. (#4)
- Old design documents that were public in `public/files`. (#6)
