# kasana_real_estate

Kasana Real Estate — DHA Gujranwala plots, sector price ranges and videos.
Built with Next.js 14 (App Router), TypeScript and Tailwind CSS.

## Run locally
```bash
npm install
npm run dev
```

## Pages
- `/` — Home (DHA Gujranwala info, featured plots, services, video at the end)
- `/plots-for-sale` — Plots for sale (dummy listings for now — replace in `src/data/site.ts`)
- `/dha-sectors` — DHA Gujranwala sectors & indicative price ranges
- `/contact` — Call, WhatsApp and email

## Contact
- Phone / WhatsApp: +92 302 9293099
- Email: junaidashiq635@gmail.com
- YouTube video: https://youtu.be/YeONtQ-bWQs

Sector price ranges read the shared DHA Sector Pricing Ranges sheet hourly
(env `NEXT_PUBLIC_DHA_PRICES_CSV_URL` can override the CSV URL) with the
ranges in `src/data/site.ts` as fallback. Prices are indicative — confirm
the live rate before paying anything.
