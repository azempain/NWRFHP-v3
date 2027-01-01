# Changelog

## 2027-01-01

### Changed
- Every page is redesigned. The homepage opens with service prices and has 6 sections instead of 10. (#4)
- The Staff Gallery replaces the team pages, with each person listed once. Old `/team` links go to `/gallery`. (#1)
- The hospital is called "Regional Hospital Bamenda" on every page. (#5)
- The sitemap and page metadata use `www.nwrfundforhealth.org`. (#2)
- The README no longer offers the code under the MIT License. All rights are reserved. (#7)

### Fixed
- Photos are resized, taking `public` from about 100 MB to 18 MB. (#4)
- Activity captions describe what each photo shows. (#4)
- Next.js and other packages are updated for security patches. (#1, #2, #3)

### Removed
- The unused `/api/contact` endpoint, with its database and email code. (#5)
- Testimonials, because the quotes and patient consent are not confirmed. (#4)
- Old design documents that were public in `public/files`. (#6)
