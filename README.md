# DOLA — Golden Cinema Gallery

A mobile-first, interactive portrait & cinematic photo gallery built with zero-build HTML, CSS, and vanilla JavaScript.

## Features
- **Cinematic Reel & Fullscreen Theater Mode** — Slow Ken Burns camera motion, `2.35:1` scope / `16:9` wide / `4:5` portrait framing, golden light-leak dissolves, touch tap zones, playback speed control, and a dual **Bangla Romantic Music Player** (official YouTube vocal embeds + offline Rabindra Sangeet piano MP3s).

## Music Credits
**Official YouTube Vocal Songs** (embedded via official channels):
- *Jhoom (ঝুম)* — Minar Rahman (Gaanchill Music)
- *Cholo Niralai (চলো নিরালায়)* — Ayon Chaklader & Atiya Anisha (*Poran*, Live Tech)
- *Bhalobashar Morshum (ভালবাসার মরশুম)* — Arijit Singh (*X=Prem*, SVF)

**Offline Piano MP3s** — **CC BY 4.0** piano covers by **Paramanu Sarkar** (via Wikimedia Commons):
- *Amaro Porano Jaha Chay* (আমারও পরাণ যাহা চায়) — Rabindranath Tagore
- *Phule Phule Dhole Dhole* (ফুলে ফুলে ঢলে ঢলে) — Rabindranath Tagore
- *Pran Chai Chokkhu Na Chay* (প্রাণ চায় চক্ষু না চায়) — Rabindranath Tagore
- **Curated Gallery** — Editorial bento layout & uniform Grid toggle, animated category filter pill (`All`, `Close-ups`, `Portraits`, `Group`, `Saved`), persistent favorites (`localStorage`), 3D hover tilt & spotlight glow.
- **Interactive 3D Swipeable Card Deck** — Pointer/touch drag physics, shuffle, dot indicators, and synced English + Bengali captions.
- **Fullscreen Lightbox** — Pinch/double-tap/wheel zoom, swipe navigation, swipe-down dismiss, 7-thumbnail filmstrip, download JPG, and native share.
- **Universal Mobile Ready** — Safe-area inset support, `100svh`/`100dvh`, floating bottom dock on phones, compact landscape handling, Dark Golden Noir & Sunlit Ivory theme toggle, and `prefers-reduced-motion` support.

## Local Preview
Open `index.html` directly in any browser, or serve locally:

```bash
python -m http.server 4173
```

Then visit `http://localhost:4173`.
