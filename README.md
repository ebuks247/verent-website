# Verent website

The marketing site for **Verent**, a rental marketplace for Lagos and Nairobi where every listing has been visited by our team.

This is a plain HTML, CSS and JavaScript site with no build step.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The homepage |
| `styles.css` | Layout, components and responsive rules |
| `script.js` | Sample listings, the search, the type filters, the city switch (₦ per year or KSh per month) and saved homes |
| `assets/` | Verent logo, mark and app icon (SVG) |
| `assets/photos/` | Photos from Unsplash (see Photo credits) |

## Page sections

The layout follows property and stay sites such as Nigeria Property Centre, Airbnb and Booking.com:

1. **Search hero:** a photo background with a search box. It has Lagos and Nairobi tabs and fields for location, property type, bedrooms and maximum rent.
2. **Verified homes:** filter chips by property type (self contain, mini flat, duplex, bedsitter and so on) above a grid of listing cards. Each card shows a photo, a "Verified" date badge, a save heart, the price, type, location, beds and baths, and the agent's rating.
3. **Popular neighbourhoods:** photo tiles. Clicking one filters the listings to that area.
4. **Renting through Verent:** four short promises to renters.
5. **Agent or landlord banner:** the offer for agents and landlords, with calls to action.
6. **Footer:** link columns for renters, agents, Lagos and Nairobi.

## Brand

| Token | Value |
| --- | --- |
| Violet gradient | `#6D4AFF` → `#3B1FD1` |
| Lime | `#C6F432` (on violet or navy only) |
| Navy | `#17123A` |
| Font | Figtree (Google Fonts) |

The pitch deck and the source brand files are in the separate `verent` repo.

## Before going live

- **The listings, prices, agents and ratings are sample data** in `script.js`. Replace them with real verified homes from a backend or API.
- **Search and filters run in the browser** against the sample data.
- **The "Sign in", "List a property" and "Join as an agent" links don't go anywhere yet.**
- **Some photos are illustrative,** not real Verent listings. Use your own verification photos at launch.
- Add analytics, a privacy notice and terms of use. These are needed under Nigeria's data protection law (NDPA) and Kenya's Data Protection Act.

## Photo credits

The photos come from [Unsplash](https://unsplash.com) and are free to use under the [Unsplash License](https://unsplash.com/license). Each file in `assets/photos/` was downloaded from `https://unsplash.com/photos/<id>`:

| File | Unsplash photo id |
| --- | --- |
| hero.jpg | 1745725427804-4d94df0c5eb7 |
| yaba-flat.jpg | 1531300365552-da5abe58a725 |
| lekki-duplex.jpg | 1643297551340-19d8ad4f20ad |
| surulere-miniflat.jpg | 1633119713175-c53c29479984 |
| ikate-terrace.jpg | 1752622176337-5d9315e2df6e |
| ikeja-serviced.jpg | 1658218635253-64728f6234be |
| magodo-detached.jpg | 1643297550841-1386b3a10612 |
| kilimani-2bed.jpg | 1651151084802-867d6a55dd25 |
| westlands-1bed.jpg | 1658218729615-167c32d70537 |
| kileleshwa-3bed.jpg | 1779487281243-17500b8ad384 |
| ruaka-studio.jpg | 1561848277-141e09d45928 |
| kilimani-studio.jpg | 1638454668466-e8dbd5462f20 |
| lavington-3bed.jpg | 1757924461488-ef9ad0670978 |
| area-lagos-island.jpg | 1744907895363-d351aa6019ef |
| area-lagos-mainland.jpg | 1559833064-6f4573ec1ac9 |
| area-nairobi.jpg | 1611348524140-53c9a25263d6 |
| area-westlands.jpg | 1781504841876-0718e1aeb9de |
| area-kilimani.jpg | 1585523658894-cc78fc2c8f67 |
| agents-banner.jpg | 1628144688607-c373d8e3f31b |

The ids above are the image ids from images.unsplash.com.
