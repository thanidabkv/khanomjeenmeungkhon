# ขนมจีนเมืองคอน ถนนพานยม · Khanom Jeen Mueang Khon

A two-page website (the story, plus a Restaurant Info page) for Khanom Jeen Mueang Khon, a family Southern Thai khanom jeen restaurant on Thanon Phanyom, Nakhon Si Thammarat (since 1977).

Plain HTML, CSS and JavaScript. No build step: open `index.html` or host the folder on GitHub Pages.

## What's on the page

- Fixed nav with a scroll progress bar, the active section highlighted, a phone menu, and a sound button
- An "Open now / Closed" badge using Thailand time (08:00–15:30)
- Hero: full-width noodle photo with a dark title card (Figma Hi-Fi v1 layout) holding the logo, the lede and the hours strip
- Story with a drag-or-tap timeline (1977 → today) and handwritten captions
- Pull quote: “Nothing is rushed, and nothing is made to impress…”
- City section: parallax temple photo; an illustrated street map (from the Figma "01 · The City" frame) with a dashed walking route that fills in and a pin that walks from Wat Phra Mahathat to the shop as you scroll; hover (or tap on phones) the temple or the shop to peek at a photo card; swipe sideways on phones; and an optional temple bell (synthesised in the browser, off until you turn it on)
- Five Pots infographic: tap a bowl and a plate drops in, then noodles, curry (in its colour) and vegetables, with crab pieces for น้ำยาปู; heat and richness meters; the best side dish to order with it, with its price
- Main ingredients for each curry in the Five Pots panel
- Menu teaser that leads to `info.html`: header, quick-facts band, the full menu in three columns (Thai first, English underneath, ★ = signature), “Good with your plate” photos, how to order, getting there with an illustrated map
- How to Eat, plus a "tap to taste" pairing guide with a crunch sound when sound is on
- Signature dessert (กวนขาว) that fades in slowly, with what’s in it, the price, an “Also try ขนมรวมมิตร” card and a link to the menu
- Special guests: a photo wall of famous visitors and their notes, with Google (4.2★, 1.8K reviews) and Facebook (90% recommend, 803 reviews) scores, from the restaurant's Canva intro post
- Visit: hours, address, phone, “Come hungry, and come before the pots run low.”, an illustrated map with a hover/tap peek above a smaller Google Map; photo credits in the footer
- Works on phones; respects "reduce motion"

## Files

```
index.html   the story
info.html    Restaurant Info page (menu, facts, getting there)
styles.css
info.css     extra styles for info.html
script.js
info.js      the small script for info.html
assets/
  logo-mark.png        real triple-spiral mark (from the restaurant's Canva files)
  logo-full-white.png  real full logo, white
  favicon.png
  map/                 illustrated city map pieces exported from Figma (SVG)
  img/                 restaurant photos + three Wikimedia Commons photos (credited)
```

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Still missing / to confirm

- **Phone numbers:** 075-342-615 and 089-871-8867 still need confirming.
- **Facebook and Google Reviews links:** the page shows the names but doesn't link to them yet. Add the real URLs.
- **Logo:** the logo PNGs were cut out of slide exports. A vector (SVG/AI) original would be sharper.
- **Photos:** the dessert and fried side photos are small crops from slides and look soft on large screens. The official menu photos would look better.
- **หนังไก่กรอบ** has a photo but no price on the official menu.
- **English descriptions** of the nam ya and some menu notes were written for the site. Ask the family to check them.
- **Thai copy on `info.html`** (how-to-order and getting-there steps) and the **main ingredients** per curry came from the Figma file or were written for the site. Ask the family to check them.
- **Signature ★ marks** on the menu follow the Figma design, not the official menu.
- **Facebook button** on `info.html` opens a Facebook search, not the page itself. Swap in the real page link.
- **Review scores** (Google 4.2★ from 1.8K, Facebook 90% from 803) are copied from the Canva intro post, so they will drift. Update them now and then.
- **Special guests photos** are not captioned with names. Add names only if the guests are happy to be named.
- **Heat/richness levels (น้ำพริก set as the mildest), best side dishes and pairings** in the Five Pots and Tap-to-taste features are a best guess. Ask the family to confirm.
- **Timeline:** only 1977 and "today" are facts. Add real family milestones (who started it, who cooks now) and old photos if there are any.
- **Photo credits / permission:** food photos come from the restaurant's Canva decks; confirm they can be published. Two photos come from Wikimedia Commons under CC BY-SA 4.0 and are credited in the footer:
  - Wat Phra Mahathat, by Preecha.MJ
  - Chedi with pigeons, by Pthawatc
- **No English/Thai toggle:** the page mixes both languages.
- **Not included:** ordering, delivery links (Grab, LINE MAN), a LINE contact, and a custom domain.
- **UNESCO claim** for Wat Phra Mahathat was left out because it hasn't been verified.
