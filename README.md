# Verent website

**Live site:** https://ebuks247.github.io/verent-website/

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
| `index.html`, `script.js` | Homepage: search, filters, listing cards, neighbourhoods |
| `listing.html`, `listing.js`, `listing.css` | Listing page, opened as `listing.html?id=<listing id>` |
| `common.js` | Shared sample listings, city settings, card markup and saved homes |
| `styles.css` | Shared layout, header, footer, cards and buttons |
| `assets/` | Verent logo, mark and app icon (SVG) |
| `assets/photos/`, `assets/photos/rooms/` | Photos from Unsplash (see Photo credits) |
| `assets/pano/` | 360° panoramas from Poly Haven (CC0) |
| `assets/vendor/` | [Pannellum](https://pannellum.org) 2.5.6, the 360° viewer (MIT licence) |

## Page sections

The layout follows property and stay sites such as Nigeria Property Centre, Airbnb and Booking.com:

1. **Search hero:** a photo background with a search box. It has Lagos and Nairobi tabs and fields for location, property type, bedrooms and maximum rent.
2. **Verified homes:** filter chips by property type (self contain, mini flat, duplex, bedsitter and so on) above a grid of listing cards. Each card shows a photo, a "Verified" date badge, a save heart, the price, type, location, beds and baths, and the agent's rating.
3. **Popular neighbourhoods:** photo tiles. Clicking one filters the listings to that area.
4. **Renting through Verent:** four short promises to renters.
5. **Agent or landlord banner:** the offer for agents and landlords, with calls to action.
6. **Footer:** link columns for renters, agents, Lagos and Nairobi.

## Listing page

Clicking any listing card opens its page. The layout follows Apartments.com, with Airbnb and Booking.com styling:

- **Title bar:** breadcrumb, title, street and area, the "Verified" date badge, and Share and Save buttons.
- **Gallery:** one large photo and four small ones. "Show all photos" opens a full-screen viewer that works with the arrow keys and thumbnails. "360° tour" opens a full-screen panorama.
- **Sticky section tabs:** Overview, Pricing and fees, Amenities, Location, Agent and reviews.
- **Overview:** key facts (rent, beds, baths, size, available date), the Verent verification record, a description, and a table of home details.
- **Pricing and fees:** every cost due before move-in, with a total. Lagos shows yearly rent plus agency, legal, caution and service charge. Nairobi shows the first month, deposit and utility deposits. A pay-monthly or money-protection note follows.
- **Amenities:** a two-column checklist.
- **360° virtual tour:** an inline panorama that loads when you press start.
- **Location:** an OpenStreetMap map of the area and nearby places with distances. The exact address is shared only after a viewing is booked.
- **Lease terms**, plus the **agent's profile** with rating, rentals closed, licence and tenant reviews.
- **Sticky contact card:** price, total to move in, a free-viewing booking form (pick a day and time, name and phone), and Message and Call buttons. On mobile it becomes a bottom bar with the price and "Request viewing".
- **Similar verified homes** in the same city.

## Brand

| Token | Value |
| --- | --- |
| Violet gradient | `#6D4AFF` → `#3B1FD1` |
| Lime | `#C6F432` (on violet or navy only) |
| Navy | `#17123A` |
| Font | Figtree (Google Fonts) |

The pitch deck and the source brand files are in the separate `verent` repo.

## Before going live

- **The listings, prices, agents, reviews and distances are sample data** in `common.js`. Replace them with real verified homes from a backend or API.
- **The viewing form, Message and Call don't send anything yet.** The form only shows a confirmation on the page.
- **Search and filters run in the browser** against the sample data. Saved homes are stored only in this browser.
- **The "Sign in", "List a property" and "Join as an agent" links don't go anywhere yet.**
- **Photos and 360° panoramas are illustrative.** Use your own verification photos and 360° captures at launch.
- **Map pins are approximate** area locations.
- Add analytics, a privacy notice and terms of use. These are needed under Nigeria's data protection law (NDPA) and Kenya's Data Protection Act.

## Photo credits

The photos come from [Unsplash](https://unsplash.com) and are free to use under the [Unsplash License](https://unsplash.com/license). Each file in `assets/photos/` was downloaded from `https://images.unsplash.com/photo-<id>`:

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

Room photos in `assets/photos/rooms/` (same source):

| File | Unsplash photo id |
| --- | --- |
| bed-a.jpg | 1560448075-57d0285fc59b |
| bed-b.jpg | 1758803275226-1bfc87aa6660 |
| bath-a.jpg | 1584622650111-993a426fbf0a |
| bath-b.jpg | 1631048499052-e6d9f305d2c0 |
| bath-c.jpg | 1629079447777-1e605162dc8d |
| kitchen-a.jpg | 1630699376167-3870469e7598 |
| kitchen-b.jpg | 1689043528099-2ba014dd7c64 |
| kitchen-c.jpg | 1702014861373-527115231f8c |
| living-a.jpg | 1629042306558-7d1e15cc02fa |
| living-b.jpg | 1738168246881-40f35f8aba0a |
| living-c.jpg | 1665249934445-1de680641f50 |
| living-d.jpg | 1613575831056-0acd5da8f085 |
| living-e.jpg | 1662454419736-de132ff75638 |
| empty-a.jpg | 1630699144867-37acec97df5a |
| dining-a.jpg | 1617806118233-18e1de247200 |
| dining-b.jpg | 1602872030490-4a484a7b3ba6 |

360° panoramas in `assets/pano/` are from [Poly Haven](https://polyhaven.com) (CC0): `living-empty.jpg` from "lebombo", `furnished-suite.jpg` from "hotel_room", and `tiled-flat.jpg` from "small_empty_house". They were resized to 4096 × 2048.
