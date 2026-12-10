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
| `index.html` | The landing page |
| `styles.css` | Brand tokens, layout and responsive rules |
| `script.js` | City switch for the search (₦ per year or KSh per month) and the early-access form |
| `assets/` | Verent logo, mark and app icon (SVG) |

## Page sections

1. **Hero:** headline, a home search, and an example listing with its verification record. The record's checks tick in on page load; this is skipped for visitors who have reduced motion turned on.
2. **How we verify:** the four checks a listing passes before it goes live.
3. **For renters:** no inspection fees, safe deposits, monthly rent, area prices and agent ratings.
4. **For agents:** the offer for agents, plus an early-access form for agents, landlords and developers.
5. **Cities:** launch neighbourhoods in Lagos and Nairobi.

## Brand

| Token | Value |
| --- | --- |
| Violet gradient | `#6D4AFF` → `#3B1FD1` |
| Lime | `#C6F432` (on violet or navy only) |
| Navy | `#17123A` |
| Lavender tint | `#F4F1FF` |
| Display font | Bricolage Grotesque (Google Fonts) |
| Body font | Figtree (Google Fonts) |

The pitch deck and the source brand files are in the separate `verent` repo.

## Before going live

- **The early-access form doesn't send anything yet.** It checks the fields and shows a thank-you message, but nothing is saved. Connect it to a form service or backend first.
- **Search is a placeholder** until there are listings to show.
- **The example listing is illustrative.** Replace it with a real verified home at launch.
- Add analytics, a privacy notice and terms of use. These are needed under Nigeria's data protection law (NDPA) and Kenya's Data Protection Act.
