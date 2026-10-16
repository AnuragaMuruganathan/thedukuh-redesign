# The Dukuh Retreat — Next.js redesign

Rebuild of https://thedukuh.com/ (WordPress + Avada) that keeps the original brand: the logos, photos and copy, the Montserrat / Open Sans / Heebo type, and the saffron `#fba800` and dark `#212934` palette.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

- **Content:** all copy, prices, itineraries and image paths are in `content/site.ts`, so edits happen there.
- **Images:** originals downloaded from the live site are in `public/images/`. The file names follow `YYYY-MM-original-name`.
- **Booking:** the booking bar sends the same GET parameters the old site did (`checkin`, `checkout`, `adult`, `child`) to `thedukuh.reserveonline.id/book/257`.
- **Redirects:** old WordPress URLs (`/deluxe-room`, `/photo`, `/cooking-class`, …) redirect permanently to the new routes. They're set up in `next.config.ts`.
- **Re-scraping:** run `node scripts/scrape.mjs` to pull fresh page content and images from the live site.
