# Spa Santangelo: demo home page

Single-page pitch demo for **Spa Santangelo** (Melissa Santangelo, "The Groovy Goddess"), 912 Lakeside Drive, Felton, CA 95018.

Their current site, spasantangelo.com, is WordPress + WooCommerce + The Events Calendar. This demo rebuilds the home page from that site (home, about, awards, spa information, services, product, events and overnight pages, read 11 Dec 2026). Yelp blocks automated reads and the Airbnb Services pages would not load, so nothing was taken from either.

Built by Devibi. Stack: Next.js 16.4.6, React 19, Tailwind 4, `cacheComponents`, fully static.

```powershell
npm run build
npm run start
```

## What's on the page

- Hero with their real cottage photo, winged-heart mark, Melissa's portrait, live "appointments now" status in Pacific time, award trust row
- **Free Bio-Well scan** offer band (their current promo, normally $75)
- **Spa menu**: 18 treatments with prices and durations in five tabs. Each one either starts the ritual builder or texts Melissa, and links to its WooCommerce page to prepay or gift
- **Ritual builder** (signature feature): pick a session, add-ons (sauna, HALO salt, red light, mask, Bio-Well) and a day, see the running total, then **one tap opens an SMS to Melissa** with the whole plan written out (they book by text). It can also prefill the booking form. Add-ons a session already includes are blocked
- The Reset Circuit (2-hour circuit) timeline
- Sound baths: weekend sessions plus special dates (Winter Solstice and Full Moon, 20 Dec 2026), which hide themselves once past
- Meet Melissa: story, team, books
- Awards and three guest quotes
- Buddha Room overnight stay, plus Airbnb Services links (massage, aloe body wraps)
- Gift cards, Sparties, garden ceremonies
- FAQ (FAQ schema), hours with today highlighted, map, directions, booking request form (demo only, sends nothing)
- Sticky "Build a ritual / Text to book" bar on phones, branded loading screen once per session
- JSON-LD: DaySpa (offer catalog, hours, awards, amenities), Person, WebSite, FAQPage, Event x2

All client facts live in `src/lib/site.ts`.

## Content to confirm with the client

1. **Phone.** Home and contact pages say (831) 335-8335 (used). The overnight page says (831) 331-8006.
2. **Awards.** Demo says "Best Day Spa, Santa Cruz Sentinel Readers' Choice 2022" and "Best of San Lorenzo Valley 2022 and 2023 (Press Banner)". Their Sentinel graphic reads "Day Spa & Yoga Center" plus "2nd Massage & Facials". Confirm the exact wording, and whether there is anything newer than 2023.
3. **Guest quotes** (Pam M., Anji Rose, Alicia Blanco) come from the Sentinel article reprinted on their awards page. Confirm they are happy to show them. No Google or Yelp rating is shown (couldn't verify one).
4. **Aloe body wraps** are only on Airbnb Services; there is no product or price on their own site. Demo just links out. Same for the Airbnb massage listing.
5. **Hours.** Home page hours used (Sun 11-5, Tue/Thu/Fri 6-9 PM, Sat 2-5). Weekend sound baths run 9-10:30 AM, outside those hours.
6. **Bio-Well scan** shown as free ($75 value). Their own banner says free; confirm how long it runs.
7. **Durations** shown only where their product pages state them. "Mind & Body Tune-Up" 75 min, "Age-Defy Clay Facial" 65 min, "Chakra Balance" 40 min.
8. **Gift card expiry.** Their site says gift certificates expire in 6 months. California law (Civil Code 1749.5) generally bans expiry dates on gift cards, so the demo leaves it out. Worth raising.
9. **Melissa's story** is told gently ("a young single mom starting over"); their about page says more. Confirm she is comfortable with this version.
10. **Name.** "Spa Santangelo" used throughout. Their home page also says "Center 4 Balance"; the old name "Balance Studio Spa" is still on LinkedIn.
11. **COVID-era text** on their spa-information page (masks, rapid tests) is not carried over.
12. **Photos.** All from their site. Real photos: cottage, Melissa (portrait is only 200x300, ask for a larger one), Melissa at work, crystal bowl, night garden. The service images are the artwork on their service pages. Ask for more real photos of the rooms and garden.
13. `areaServed` in the JSON-LD (Santa Cruz, Scotts Valley, Ben Lomond, Boulder Creek, Los Gatos) is our inference.

## Deploy notes

- `vercel.json` pins the framework to Next.js.
- `metadataBase` follows `VERCEL_PROJECT_PRODUCTION_URL`; the canonical points at spasantangelo.com.
- Local preview: launch.json config `spa` (port 3141).
