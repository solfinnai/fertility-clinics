# Build FertilityFinder — A Fertility Clinic Directory

Build a complete Next.js directory website for Fertility Clinics in the US.

## Reference
Look at /Users/solfinn/.openclaw/workspace/developer/directory-business/sites/hot-springs/ for code structure.

## Requirements
1. Next.js + Tailwind CSS static site (output: export in next.config)
2. Brand: Name 'FertilityFinder', tagline 'Every Fertility Clinic in America. Reviewed and ready for you.'
3. Colors: Soft purple (#7c5cbf) + warm cream (#faf7f2) + rose (#c4637e)
4. Fonts: Playfair Display + Inter (Google Fonts)
5. Data file: src/data/clinics.ts with at least 80 fertility clinics across 20+ states
   - Each clinic: id, name, city, state, address, phone, website, services array, rating, reviewCount, acceptsInsurance, ivfSuccessRate, description
   - Services: IVF, IUI, Egg Freezing, Genetic Testing, Donor Programs, Surrogacy, Male Fertility, LGBTQ+ Family Building
6. Pages: / (homepage), /clinics (listing), /clinics/[id] (detail), /states/[state], /about
7. AI SEO: public/llms.txt, public/robots.txt, src/app/sitemap.ts, JSON-LD on detail pages
8. Components: SearchBar, FilterPanel, ClinicCard, RatingStars
9. generateStaticParams for all dynamic routes
10. Responsive, premium design

Use real clinic names. When done run: openclaw system event --text "Done: FertilityFinder built" --mode now
