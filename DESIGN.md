# Design plan — Ahmed Nagy, filmmaker

Subject: a UAE/KSA filmmaker's portfolio. Audience: brand managers and event clients in the Gulf, mostly on phones from an Instagram bio. Job: show the work fast, then get a WhatsApp message.

## First draft (rejected)
Near-black + one red "REC" accent, ring of video cards, card grid of work, fade-up on every section.
Review: that is the generic "dark + single hot accent" look and the identical-card grid. It is also what the
old site already was. Revised below.

## Revised plan

**Idea:** the page is a running film reel at dusk. The memorable thing is one 3D 35mm film strip that loops
through space in the hero, every frame playing one of Ahmed's clips; scrolling winds the film forward.
Everything else is quiet: the work is a credits-style index, the photos are a contact sheet.

**Colour (Sharjah at dusk, sodium street light):**
- Ink indigo `#141B30` — page
- Night `#0D1222` — deep panels, film base
- Sand `#EADFCB` — text
- Dust `#9A9AAE` — secondary text
- Sodium amber `#F3A63B` — light, links, focus, the WhatsApp button
- Glass teal `#5F8C8A` — small secondary marks (grease-pencil on the contact sheet)

**Type:**
- Rakkas — display (Arabic + Latin), a film-poster face, set very large
- IBM Plex Sans Arabic — body and UI, both scripts

**Layout:**
```
[ film strip 3D, full bleed ......................... ]
[                         big headline (RTL, right)   ]
[                         WhatsApp  |  see the work   ]
------------------------------------------------------
Featured film: wide 2.39:1 frame, letterboxed
Index of work: rows like end credits
  title ............ type ............ 1:18   (hover = floating preview)
Shorts: a vertical film strip that runs sideways
Contact sheet: frames with frame numbers, tap to enlarge
Services: three short paragraphs side by side
How it works: 3 steps (a real sequence, so numbered)
FAQ, then a big WhatsApp ending
```
Right-aligned in Arabic, left in English; no centred body text.

**Principles:**
- One orchestrated moment: the film runs in on load. No fade-up on every section.
- Letterbox, sprockets and frame numbers are real film structure, not decoration.
- No all-caps eyebrows, no middle-dot meta strings, no arrows on buttons.
