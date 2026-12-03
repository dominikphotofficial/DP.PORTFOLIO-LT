# Universal AI Website Replication Prompt — DP.PORTFOLIO (No Photo URLs + Full Stack Config)

> Copy everything below into any AI coding assistant, replace `[TARGET_LANGUAGE]` (e.g. `English`, `Polish`, `Russian`, `Korean`) and the `[IMAGE_PLACEHOLDER_*]` slots with your own hosted assets, and generate an **exact structural, visual, typographic, and architectural replica** of **DP.PORTFOLIO**.
> **Note:** All individual gallery photo URLs are intentionally omitted (`[PLACEHOLDER]` format). Paid local Lithuanian booking links are adapted for international showcase versions (routing to Portfolio Galleries, YouTube films, Instagram, and the Email Collaboration section).

---

```markdown
# SYSTEM ROLE & OBJECTIVE

You are a Senior Full-Stack & Editorial Frontend Engineer. Build a complete, production-ready photography, videography & short-film portfolio web application (**DP.PORTFOLIO**) in `[TARGET_LANGUAGE]`, matching the exact visual system, CSS tokens, grid rhythms, animations, page architecture, factual biography/film dossier, and Firebase + Express configuration defined below.

Do NOT invent extra colors, rounded pills, gradients, AI chatbots, placeholder lore, or unverified awards. Preserve every pixel of layout rhythm, typography, spacing, and technical configuration strictly as specified.

---

## 1. INTERNATIONALIZATION & PORTFOLIO-ONLY ADAPTATION RULES

1. **Language Placeholder**: Write all visible UI text, navigation labels, album stories, legal pages, and HTML `<meta>` / JSON-LD metadata in `[TARGET_LANGUAGE]`.
2. **International Portfolio Scope (Non-Lithuanian Versions)**:
   - Paid onsite shoots (`Mini / Standard / Maxi` packages) and local TFP exchanges take place exclusively in Lithuania (Kaunas & Švenčionėliai).
   - Therefore, on international language versions (`EN`, `PL`, `RU`, `KR`, etc.), **redirect all homepage hero and feature CTAs away from Lithuanian booking forms and directly toward the Portfolio (`#gallery`, `#nature-series`, `#winter-series`, album pages, or Instagram `@dominikphotofficial`) and the International Collaboration section (`#collaboration`)**.
   - Keep `services` / pricing either clearly labeled *"Available in Lithuania only"* or link directly to `#gallery` + `#collaboration` as primary actions.
3. **International Collaboration Section (`#collaboration`)**:
   - Include a dedicated `#collaboration` editorial section above the `#reviews` / footer area exclusively on international versions:
     - Kicker: `[Translated: Creative Collaboration]`
     - Heading: `[Translated: Would you like to collaborate?]`
     - Body copy: `[Translated: Based in Lithuania for local bookings, yet always open to international creative exchanges, inspiration, and shared visual ideas. Show me your creative work and send your portfolio or photo links by email.]`
     - Primary CTA button (`.btn-primary`): `mailto:info@dominikphotofficial.lt?subject=Collaboration%20—%20DP.PORTFOLIO` (`[Translated: Send work & photos to email]`)
     - Secondary link (`.btn-secondary`): `https://www.instagram.com/dominikphotofficial/` (`@dominikphotofficial`)
4. **Domain & Language Switcher**:
   - `LT`: `https://dominikphotofficial.lt`
   - `EN`: `https://en.dominikphotofficial.lt`
   - `PL`: `https://pl.dominikphotofficial.lt`
   - `RU`: `https://ru.dominikphotofficial.lt`
   - `KR`: `https://kr.dominikphotofficial.lt`

---

## 2. VERIFIED BRAND, CONTACT & EXTERNAL LINKS (FACTS ONLY)

- **Brand Name**: `DP.PORTFOLIO`
- **Brand Tagline / Descriptors**: `SPACE · LIGHT · EMOTION` (translate `[TARGET_LANGUAGE]` equivalent, e.g., LT: `ERDVĖ · ŠVIESA · EMOCIJA`)
- **Photographer & Creator**: Dominik Suskevič
- **Locations**: Kaunas & Švenčionėliai, Lithuania
- **Primary Email**: `info@dominikphotofficial.lt`
- **Phone / WhatsApp**: `+370 623 37615`
- **Instagram**: `https://www.instagram.com/dominikphotofficial/` (`@dominikphotofficial`)
- **Logo Mark Slot**: `[BRAND_LOGO_SQUARE_PNG]` (rendered inside a `36px × 36px` bordered frame `.logo-mark` in Header & Footer — NEVER used as a full-page watermark)

### 2.1 Winter Video Series (YouTube)
- **Winter | Cirkliškis (Video)**: `https://youtu.be/UHx5LrClink?si=C_FqG_lzavdhivVY`
- **Winter | Šventa (Video)**: `https://youtu.be/XRJbHKVramA?si=rSXv0swNZvrZUvhe`

### 2.2 Short Film Facts — *Frozen Time: What If* (`Sustingęs laikas: O jeigu?`, 2026)
*(Strictly factual — do NOT invent festivals, awards, box office numbers, or extra cast)*
- **Title**: *Frozen Time: What If* (LT: *Sustingęs laikas: O jeigu?*)
- **Release Year**: 2026
- **Format / Runtime**: Short drama (~4 min)
- **Director, Screenwriter, Cinematographer**: Dominik Suskevič
- **Cast**: Dominik Suskevič, Gabija Karaliūtė
- **Filming Locations**: Šventa (Švenčionys district) & Cirkliškis Manor, Lithuania
- **Core Theme**: Frozen memories, winter stillness, nature/trees, silence, and the fleeting question *"What if?"*
- **Festival Recognition (Fact)**: Selected at **Kaunas Ąžuolynas Film Festival 2026** (*Kauno Ąžuolyno kino festivalis*), nominated in **Best Dramatic Work** (*Geriausias draminis darbas*).
- **Festival Official Article**: `https://www.azuolynasfilmfestival.lt/lt/azuolynas-fest-2026.html`
- **IMDb Page**: `https://www.imdb.com/title/tt42315532/`
- **YouTube Film Watch Link**: `https://youtu.be/g926d4-kS7o` (Embed / Video ID: `g926d4-kS7o`)

### 2.3 Equestrian Partner Feature — *Žeimenos Žirgai*
- **Name**: `ŽEIMENOS ŽIRGAI`
- **Location**: Švenčionėliai, Lithuania (by the Žeimena River)
- **Offerings**: Summer camps, riding lessons, celebrations, and nature horseback photoshoots
- **Direct Phone**: `+370 623 45327`
- **Linked Album**: `/albums/zeimenos-zirgai.html`

---

## 3. DESIGN SYSTEM & EXACT CSS TOKENS (`style.css`)

Enforce a minimalist architectural gallery aesthetic inspired by museum monographs. **Zero rounded pills, zero neon glows, zero clutter, zero drop shadows.**

### 3.1 Font Import (Every HTML `<head>`)
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&display=swap" rel="stylesheet">
```
*Only weights `400`, `500`, and `600` (`--fw-bold: 600`) of Montserrat are used across the entire site.*

### 3.2 Exact `:root` CSS Variables
```css
:root {
  --bg: #ffffff;
  --bg-soft: #fafaf8;
  --text: #1a1a1a;
  --text-muted: #6b6b6b;
  --text-faint: #9a9a9a;
  --accent: #113939;
  --accent-hover: #1d5252;
  --border: #e8e8e8;

  --font: "Montserrat", system-ui, sans-serif;
  --fs-xs: 0.75rem;
  --fs-sm: 0.875rem;
  --fs-base: 1rem;
  --fs-lg: 1.25rem;
  --fs-xl: clamp(1.75rem, 4vw, 2.5rem);
  --fs-hero: clamp(2.5rem, 7vw, 5.75rem);
  --ls-label: 0.28em;
  --ls-title: 0.01em;

  --fw-regular: 400;
  --fw-medium: 500;
  --fw-bold: 600;
  --lh: 1.65;

  --sp-1: 4px;
  --sp-2: 8px;
  --sp-3: 16px;
  --sp-4: 24px;
  --sp-5: 40px;
  --sp-6: 64px;
  --sp-7: 112px;

  --radius: 2px;
  --maxw: 1280px;
  --gutter: clamp(16px, 4vw, 48px);
  --ease: cubic-bezier(0.2, 0.7, 0.2, 1);
  --ease-reveal: 500ms var(--ease);

  --series-accent: var(--accent);
  --series-tint: var(--bg);
  --series-motion: 500ms;
}
```

### 3.3 Per-Album Body Series Themes (Used on `<body class="has-hero series-*">`)
```css
.series-horses    { --series-accent: #8b5e3c; --series-tint: #f5efe6; --series-motion: 700ms; }
.series-portraits { --series-accent: #1a1a1a; --series-tint: #f4f4f4; --series-motion: 550ms; }
.series-nature    { --series-accent: #2f6b64; --series-tint: #eef4f2; --series-motion: 550ms; }
.series-urban     { --series-accent: #3d4f66; --series-tint: #eef1f5; --series-motion: 400ms; }
```

### 3.4 Key UI Component Specs & Responsive Behavior

1. **Header (`#main-header`)**:
   - `height: 64px` (mobile), `72px` (`>= 640px`).
   - On `body.has-hero` (`index.html` and `albums/*.html`): `position: fixed`, transparent dark top scrim initially; once `window.scrollY > 80`, JS adds `.scrolled` transitioning to `color-mix(in srgb, var(--series-tint, var(--bg)) 92%, transparent)` with `backdrop-filter: blur(10px)` and dark text.
   - Left: `.logo` (`36×36` bordered `.logo-mark` + uppercase `.logo-sub` `"Portfolio"`).
   - Right: Asymmetric 3-line `.burger` (`width: 44px; height: 44px;`, lines `26px`, `20px`, `26px` × `1.5px`), morphing to `X` on `.active`.
2. **Slide-Over Navigation Drawer (`#nav-overlay` / `.nav-panel`)**:
   - Fullscreen mobile drawer, `width: min(480px, 100vw)` on `>= 640px` anchored right.
   - Numbered links `01`–`06` (`28px` mobile, `36px` desktop) with `60ms` stagger animation + secondary links (`FAQ`, `Privacy Policy`, `Terms of Service`) + language bar + email/Instagram footer.
3. **Hero Slideshow (`.hero`, `height: 100svh; min-height: 520px`)**:
   - `4` full-bleed slides crossfading every `8000ms` (`1200ms` fade + `scale(1) -> scale(1.06)` Ken Burns):
     - Slide 1: `[HERO_SLIDE_1_AZUOLYNAS_STREET_NATURE]`
     - Slide 2: `[HERO_SLIDE_2_WINTER_SVENTA_MONO]`
     - Slide 3: `[HERO_SLIDE_3_ZEIMENOS_HORSE_JUMP]` (`object-position: 30% 48%` desktop / `26% 48%` mobile)
     - Slide 4: `[HERO_SLIDE_4_AUTOSHOW_KAUNAS_CAR]`
   - Center overlay: `h1.hero-title` (`DP.PORTFOLIO`), `p.hero-descriptors`, and minimal arrow link `.hero-cta-link` (routes to `#gallery` on international sites or `services.html` on LT).
   - Bottom-right: 4 progress indicator lines `.hero-progress-line`.
4. **Unboxed Quick-Jump Bar (`.portfolio-jump-bar`) — Mobile First Discipline**:
   - Desktop (`>= 960px`): Horizontal flex row (`justify-content: space-between`), category jump links left, meta (`20 albums · Kaunas & Švenčionėliai`) right.
   - Mobile (`< 960px`): **DO NOT wrap into a multi-row wall of text**. Render `.portfolio-jump-meta` (`order: -1`, `0.6875rem`, faint muted color) cleanly on top and render `.portfolio-jump-links` as a **single-row horizontally scrollable strip** (`flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; -webkit-mask-image: linear-gradient(90deg, #000 88%, transparent 100%);`).
5. **Unboxed Facts Strip (`.client-facts-bar`)**:
   - **Mobile (`< 1024px`)**: Compact `2 × 2` grid (`grid-template-columns: repeat(2, minmax(0, 1fr))`) so 4 items never stretch vertically on phones.
   - **Desktop (`>= 1024px`)**: `4`-column horizontal editorial grid (`01`..`04`).
6. **2-Column Editorial Feature Boards (`.film-promo-board`, `.zeimenos-feature-board`, `.feature-board`)**:
   - Mobile (`< 768px`): Single column with proportional `aspect-ratio: 16 / 10` (`min-height: 210px`) media and full-width stacked CTA buttons.
   - Desktop (`>= 768px`): `1fr 1fr` split with subtle `scale(1.04)` image zoom on hover.
7. **2-Column Split + Portrait Carousel (`.booking-block` / `.dp-carousel--portrait`)**:
   - Copy left + swipeable portrait `4:5` photo carousel right (`5` slides, prev/next arrows, keyboard support, thumbnail strip `.dp-carousel-thumbs`, click to open Lightbox).
8. **12-Column Editorial Staggered Album Grid (`.album-grid-columns`)**:
   - `< 640px`: `1` column (`aspect-ratio: 4 / 5`).
   - `640px–1023px`: `2` columns.
   - `>= 1024px`: `12` columns alternating `span 7` (`4:3` wide) and `span 5` (`4:5` tall, offset `margin-top: 112px`). Odd final cards span `1 / -1` as a horizontal `7fr / 5fr` showcase row.
9. **Album Gallery Wall (`.gallery-grid`)**:
   - CSS multi-column flow (`column-count: 1` mobile -> `2` tablet -> `3` desktop; `gap: 8px`) preserving **every photo's original aspect ratio** (`width: 100%; height: auto;`).
10. **Dark Lightbox (`#lightbox`)**:
    - Fixed `#111111` overlay (`z-index: 2000`), FLIP-style smooth open/close, keyboard arrows + Escape, horizontal swipe (`50px`), top tabular counter (`01 / 24`), bottom `2px` `--series-accent` progress bar, neighbor image preloading.
11. **Frozen Time Frost Aesthetic (`frozen-time.html`)**:
    - Cool ice-blue surface palette (`#eaf1f6`–`#dbe6ef`), animated subtle frost grain overlay (`.film-frost-grain`), delicate bare winter tree SVG silhouette behind hero, frosted glass cards (`.film-frosted-card` with `backdrop-filter: blur(16px)`), crisp specular `1px` ice borders, and YouTube click-to-load facade (`.film-player-facade`).

---

## 4. COMPLETE HOMEPAGE (`index.html`) SECTION ORDER

1. `<header id="main-header">` + `<div class="nav-overlay" id="nav-overlay">`
2. `<section class="hero">` (4 slides: Street Nature, Winter Šventa, Žeimenos Žirgai jump, Autoshow Kaunas)
3. `<main class="container">`:
   - `<nav class="portfolio-jump-bar">` (single swipe row on mobile; 2-sided bar on desktop)
   - `<section id="custom-albums" hidden>` (dynamically hydrated from Firestore if public custom albums exist)
   - **Showcase Board 1 (`#services-overview`)**: Photography & Video Visual Showcase (`[SERVICES_FEATURE_IMAGE]`). *International version*: Highlights visual disciplines (Portraits, Automotive, Events, 16:9 YouTube storytelling) and routes CTAs to `#gallery` & `#collaboration` (noting onsite shoots are in Lithuania only).
   - **`.client-facts-bar`**: 4 quick highlights (`01 Focus`, `02 Delivery`, `03 Locations`, `04 Contact`).
   - **Creative Portraits Split (`#tfp`)**: Copy left + 5-photo `.dp-carousel--portrait` (`[TFP_CAROUSEL_1..5]`) right. *International version*: invites viewers to explore portrait aesthetics & collaborate digitally or during visits.
   - **Feature Board (`#zeimenos-feature`)**: `ŽEIMENOS ŽIRGAI` (`[ZEIMENOS_HORSE_FEATURE_IMAGE]`), Švenčionėliai equestrian nature series -> `/albums/zeimenos-zirgai.html` + phone link `+370 623 45327`.
   - **Album Section 1 (`#nature-series` — Nature & Animals, 7 albums)**
   - **Album Section 2 (`#gallery` — Ąžuolynas & Kaunas, 2 albums)**
   - **Recommendation Board (`#winter-recommendation`)**: `[WINTER_REC_FEATURE_IMAGE]` recommending the 2-part monochrome Winter cycle (`WINTER | CIRKLIŠKIS` 36 frames & `WINTER | ŠVENTA` 13 frames) + direct buttons to both YouTube Winter films (`https://youtu.be/UHx5LrClink?si=C_FqG_lzavdhivVY` and `https://youtu.be/XRJbHKVramA?si=rSXv0swNZvrZUvhe`).
   - **Album Section 3 (`#winter-series` — Winter · Monochrome, 2 albums ONLY)** — *IMPORTANT: Do NOT include a third `WINTER | LITHUANIA` card.*
   - **Album Section 4 (`#cars-series` — Cars & Motorsport Events, 4 albums)**
   - **Album Section 5 (`#heritage-series` — Architecture, Heritage & Science, 5 albums)**
   - **International Collaboration Section (`#collaboration`)**: Email invitation (`mailto:info@dominikphotofficial.lt`) asking fellow creators/photographers/models to share their work and photos + Instagram link.
   - **Reviews Section (`#reviews`, hidden until visible reviews exist)**: Live-synced from `/api/reviews` and Firestore `reviews` (`visible == true`), responsive carousel/grid.
4. `<footer class="footer-minimal">` (3-column `.footer-editorial-grid` + language switcher).

---

## 5. EXACT 20-ALBUM CATALOGUE (`/albums/*.html`, NO PHOTO URLs)

Use `[ALBUM_COVER_IMAGE]` and `[ALBUM_GALLERY_IMAGES]` placeholders when generating the HTML templates. Each album page includes `<body class="has-hero series-*">`, 70svh `.album-hero`, `.album-intro-grid` (story + metadata rows `Frames / Location / Author`), `.gallery-grid` preserving native aspect ratios, `.album-info-band`, sequential `.next-album-strip`, `.footer-minimal`, and `#lightbox`.

### Section 1: `#nature-series` (7 albums)
1. **Žeimenos Žirgai** (`/albums/zeimenos-zirgai.html`) · `.series-horses` · 28 frames · Equestrian & Nature · Švenčionėliai · Special partner card `+370 623 45327`
2. **Gėlės (Flowers)** (`/albums/geles.html`) · `.series-nature` · 26 frames · Macro Nature
3. **Baltoji kielė (White Wagtail)** (`/albums/baltoji-kiele.html`) · `.series-nature` · 8 frames · Wildlife Photography
4. **Sirvėtos parkas (Sirvėta Regional Park)** (`/albums/sirvetos-parkas.html`) · `.series-nature` · 13 frames · Nature Landscapes · Švenčionys district
5. **Šventa** (`/albums/sventa.html`) · `.series-nature` · 18 frames · River & Landscape · Švenčionys district
6. **VDU Sodas (VMU Botanical Garden)** (`/albums/vdu-sodas.html`) · `.series-nature` · 18 frames · Botany · Kaunas
7. **Gandras (White Stork)** (`/albums/gandras.html`) · `.series-nature` · 11 frames · Wildlife · Next strip links to `winter-cirkliskis.html`

### Section 2: `#gallery` — Ąžuolynas & Kaunas (2 albums)
8. **Ąžuolynas** (`/albums/azuolynas.html`) · `.series-nature` · 51 frames · Nature & Street · 2026 · Kaunas
9. **Ąžuolyno Parkas** (`/albums/azuolyno-parkas.html`) · `.series-nature` · 55 frames · Nature & City · Kaunas

### Section 3: `#winter-series` (2 albums ONLY — No `WINTER | LITHUANIA`)
10. **WINTER | CIRKLIŠKIS** (`/albums/winter-cirkliskis.html`) · `.series-portraits` · 36 frames · Monochrome Winter · Include inline link to YouTube film `https://youtu.be/UHx5LrClink?si=C_FqG_lzavdhivVY`
11. **WINTER | ŠVENTA** (`/albums/winter-sventa.html`) · `.series-portraits` · 13 frames · Monochrome Winter · Include inline link to YouTube film `https://youtu.be/XRJbHKVramA?si=rSXv0swNZvrZUvhe`

### Section 4: `#cars-series` (4 albums)
12. **AUTOSHOW KAUNAS 09.05** (`/albums/autoshow-kaunas-09-05.html`) · `.series-urban` · 109 frames · Automotive Culture · 2026 · Kaunas
13. **CAR MEET | KAUNAS MEGA** (`/albums/car-meet-2026-05-26.html`) · `.series-urban` · 37 frames · Automotive · 2026 · Kaunas
14. **NOKA Gathering** (`/albums/noka.html`) · `.series-urban` · 4 frames · Automotive Meet · Kaunas
15. **BMW E36** (`/albums/bmw-e36.html`) · `.series-urban` · 6 frames · Night Automotive Aesthetic

### Section 5: `#heritage-series` (5 albums)
16. **Rundāle Palace** (`/albums/rundale.html`) · `.series-portraits` · 24 frames · Historic Architecture · Latvia
17. **Cirkliškis** (`/albums/cirkliskis.html`) · `.series-portraits` · 14 frames · Historic Manor Heritage · Lithuania
18. **Valdovų Rūmai (Palace of the Grand Dukes)** (`/albums/valdovu-rumai.html`) · `.series-portraits` · 10 frames · Architecture · Vilnius
19. **Observatorija (Molėtai Observatory)** (`/albums/moletu-observatorija.html`) · `.series-urban` · 3 frames · Science & Architecture · 165cm Telescope
20. **Petrauskų Namai** (`/albums/petrausku-namai.html`) · `.series-portraits` · 14 frames · Museum & History · Kaunas

---

## 6. CORE SUBPAGES SPECIFICATION

- **`/biography.html`**: Photographer dossier (`Dominik Suskevič`), numbered chapters `01`–`04`, portrait image placeholder (`[AUTHOR_PORTRAIT_IMAGE]`), **Frozen Time: What If** film festival spotlight, links to `frozen-time.html`, `about.html`, `index.html#gallery`.
- **`/frozen-time.html`**: Dedicated ice-frosted showcase for *Frozen Time: What If* (`2026`). Uses frost grain canvas/overlay, bare winter tree SVG backdrop silhouette, `.film-player-facade` for `g926d4-kS7o`, `.film-frosted-card` synopsis + technical specs table, IMDb link (`tt42315532`), Kaunas Ąžuolynas Film Festival 2026 nomination card linking `https://www.azuolynasfilmfestival.lt/lt/azuolynas-fest-2026.html`, and links to `winter-sventa.html` & `winter-cirkliskis.html`.
- **`/about.html`**: Project philosophy (`Vision & Aesthetics`, `DP | CORPORATION`), approach to visual composition & minimal retouching.
- **`/contacts.html`**: Direct email (`info@dominikphotofficial.lt`), phone/WhatsApp (`+370 623 37615`), Instagram (`@dominikphotofficial`), social channel selector (Instagram / WhatsApp / Phone / Email), and Firebase-backed + accessible contact inquiry form saving to `contact_messages`.
- **`/faq.html`**: Accordion FAQ covering image delivery timelines, Wfolio full-resolution galleries, copyright/usage, collaboration terms, and Lithuania booking FAQ if applicable.
- **`/privacy-policy.html`** & **`/terms-of-service.html`**: Clean readable single-column legal documents (`max-width: 760px`).
- **`/review.html`**: Token-verified client testimonial submission & public category showcase (`service` vs `tfp`), synced with `review_tokens` and `reviews`.
- **`/services.html` & `/tfp-booking.html`** *(Optional for international sites — redirect or clearly mark "Kaunas & Švenčionėliai, Lithuania only")*: Flatpickr date selection, preferred contact channel choice (WhatsApp / Mobile / Social handle), pricing packages (Mini 15€, Standard 30€, Maxi 45€, Video 60€), FAQ pointer banner with arrow to `faq.html`.
- **`/admin.html` & `/client-gallery.html`**: Protected Firebase Auth admin dashboard (Orders, TFP, Reviews visibility & invitation tokens, VMI expense tracker, A4 PDF invoice generator, Google Sheets sync, Role-based Team management) & client Wfolio/gallery token delivery view.

---

## 7. COMPLETE BACKEND, CONFIG & FIREBASE SETUP

Replicate the exact project runtime, public client config pattern, Firestore data model, Security Rules, Storage Rules, and Express server structure. **NEVER commit private API keys, Telegram tokens, or payment IBANs into source files — always read secrets from `.env`.**

### 7.1 `package.json`
```json
{
  "name": "dp-portfolio",
  "version": "1.0.0",
  "description": "DP.PORTFOLIO — Photography, Video & Visual Stories",
  "type": "module",
  "scripts": {
    "dev": "node server.js",
    "start": "node server.js",
    "build": "echo 'Build complete'",
    "lint": "node -c server.js google-sheets-service.js firebase-config.js reviews-manager.js email-templates.js script.js"
  },
  "dependencies": {
    "express": "^4.21.2"
  }
}
```

### 7.2 `.env.example` (Keep Real Secrets Out of Git)
```env
PORT=3000
FIREBASE_API_KEY=
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
PAYMENT_RECIPIENT=
PAYMENT_IBAN=
PAYMENT_BANK=
PAYMENT_PAYPAL=
```

### 7.3 `firebase.json`
```json
{
  "firestore": {
    "database": "ai-studio-dpportfoliolt-0d398e5b-e665-43c2-8ab2-94507a3cbbce",
    "rules": "firestore.rules"
  },
  "storage": {
    "rules": "storage.rules"
  },
  "functions": {
    "source": "functions"
  }
}
```

### 7.4 `firebase-applet-config.json` & `firebase-config.js`
Provide `firebase-applet-config.json` (and mirror its public Web SDK fields in `firebase-config.js` using modular Firebase JS SDK `v10.11.1`):
- `projectId`: `"tfp-form"`
- `authDomain`: `"dominikphotofficial.lt"`
- `firestoreDatabaseId`: `"ai-studio-dpportfoliolt-0d398e5b-e665-43c2-8ab2-94507a3cbbce"`
- `storageBucket`: `"tfp-form.firebasestorage.app"`
- `apiKey`, `appId`, `messagingSenderId`, `oAuthClientId`: configure from your Firebase Web App registration.
- Exports from `firebase-config.js`:
  - `app = initializeApp(firebaseConfig)`
  - `db = getFirestore(app, firebaseConfig.firestoreDatabaseId)`
  - `auth = getAuth(app)`
  - `storage = getStorage(app)`
  - `googleProvider = new GoogleAuthProvider()` (basic profile/email only for standard login)
  - `googleSheetsProvider = new GoogleAuthProvider()` (adds Google Drive & Sheets scopes *strictly* for on-demand Admin panel sync)

### 7.5 `server.js` (Express `v4.21` ESM Backend on Port `3000`)
Implement `/server.js` with:
1. **Static & Extensionless Routing**:
   - Port `process.env.PORT || 3000`, Host `0.0.0.0`.
   - Security middleware allowlisting only public `.html`, `.css`, `.js`, `/assets/*.{jpg,jpeg,png,webp}`, `/albums/:slug`, `portfolio-fields.json`, `robots.txt`, `sitemap.xml`, and `firebase-applet-config.json` (explicitly returning `404` for private local files `/reviews.json` and `/reviews-visibility.json`).
   - Friendly route aliases: `/service`, `/services`, `/tfp`, `/tfp-booking`, `/admin`, `/review`, `/albums/frozen-time` -> `frozen-time.html`, `/albums/:slug` -> `albums/:slug.html`.
2. **Firebase Auth Custom Domain Proxy (`/__/auth/*`)**:
   - Reverse-proxies `/__/auth/*` requests over HTTPS to `<projectId>.firebaseapp.com` so Google Sign-In popup & email action links operate seamlessly under `authDomain: dominikphotofficial.lt`.
3. **API Endpoints**:
   - `GET /api/config` -> Returns non-secret config status & Telegram notification availability (`telegramConfigured: Boolean(...)`).
   - `POST /api/notify-telegram` -> Validates request type/summary, dispatches alert via `process.env.TELEGRAM_BOT_TOKEN` & `process.env.TELEGRAM_CHAT_ID`.
   - `GET /api/reviews` -> Returns only `visible === true` reviews publicly (stripping `token` and `orderId`); returns full list only if `Authorization: Bearer <idToken>` verifies as Owner or active `admin_team` member with `Atsiliepimai` permission.
   - `POST /api/reviews` -> Public submission requires a valid unused/redeemed one-time invitation document in Firestore `review_tokens/{token}` matching `reviewId`; Admin submission bypasses token requirement.
   - `PATCH /api/reviews/:id` & `DELETE /api/reviews/:id` -> Protected by Firebase ID token + `Atsiliepimai` / `Trinimas` permissions.
   - `GET /api/reviews-visibility` & `POST /api/reviews-visibility` -> Syncs global section visibility state with `reviews-manager.js`.
   - Global `/api/*` 404 & JSON error handlers so API routes never leak HTML.

### 7.6 Firestore Collections & `firestore.rules` Schema (`firebase-blueprint.json`)
Enforce strict field validation (`keys().hasAll(...)`, `keys().hasOnly(...)`, string lengths, status enums) and RBAC via `isOwnerEmail()` + `admin_team/{uid}`:
1. `/tfp_requests/{requestId}` — Public create (strict schema); Admin/Team read, update, delete.
2. `/service_requests/{requestId}` — Public create (strict schema, deposit/payment calculations); Admin/Team read, update, delete.
3. `/contact_messages/{messageId}` — Public create (`name`, `email`, `subject`, `message`); Admin/Team read/manage.
4. `/reviews/{reviewId}` — Public read (`visible == true`); Token-gated create (`status: 'pending'`, `visible: false`) or Admin full CRUD.
5. `/review_tokens/{tokenId}` — One-time invitation token (`used: false -> true`, bound to single `reviewId`).
6. `/settings/{settingId}` — Public read (e.g. `settings/reviews` visibility toggle); Admin write.
7. `/admin_settings/{settingId}` — Admin-only read/write (Google Sheets sync link, private billing settings).
8. `/mail/{mailId}` — Outbound email notification queue (created on booking/updates).
9. `/admin_team/{memberId}` — UID-keyed roles (`superadmin`, `manager`, `photographer`, `accountant`), `active: boolean`, `permissions: string[]`.
10. `/vmi_expenses/{expenseId}` — Admin/Accountant CRUD for tax expense logs (EVRK 74.20).
11. `/audit_logs/{logId}` — Append-only admin action audit trail.
12. `/reviews_visibility/{docId}` — Legacy compatibility toggle.

### 7.7 Storage Security (`storage.rules`)
- `/tfp_references/{fileName}` & `/service_references/{fileName}`: Public image upload (`< 15 MB`, `image/(jpeg|png|webp|gif|heic|heif)`); Admin-only read/update/delete.
- `/receipts/{fileName}`: Admin-only CRUD (`< 20 MB`, images + `application/pdf`).
- `/client_delivery/{token}/{photo}`: Admin-only upload/read/delete (`< 15 MB` images).
- Deny all unmatched paths (`match /{allPaths=**} { allow read, write: if false; }`).

### 7.8 Live CMS Copy Hydration (`portfolio-fields.json` + `data-copy`)
- Every key headline and intro paragraph carries `data-copy="<page>-<id>"` (e.g., `index-1`, `index-2`, `index-booking-title`, `index-intro`, `index-5`, `index-6`, `index-7`, `index-8`, `index-9`, `index-10`).
- `portfolio-public.js` fetches `/portfolio-fields.json` (and optional Firestore overrides) to keep editable text decoupled from markup.

---

## 8. FINAL VERIFICATION CHECKLIST BEFORE COMPLETING BUILD

1. Zero horizontal overflow at `375px`, `430px`, `768px`, `1024px`, `1440px`.
2. Mobile quick-jump bar (`.portfolio-jump-bar`) renders as a single crisp horizontal scroll strip — never a cluttered stacked cloud of uppercase links.
3. All album galleries preserve true image aspect ratios (no stretched photos, no clipping).
4. Strictly `20` homepage albums (`7` Nature incl. `Žeimenos Žirgai` first, `2` Ąžuolynas & Kaunas, `2` Winter Cirkliškis & Šventa only, `4` Cars, `5` Architecture & Heritage).
5. *Frozen Time: What If* page shows only verified 2026 facts (`IMDb tt42315532`, `YouTube g926d4-kS7o`, Kaunas Ąžuolynas Film Festival 2026 nomination article link) in the frosted ice aesthetic.
6. All config files (`package.json`, `.env.example`, `firebase.json`, `firebase-config.js`, `firestore.rules`, `storage.rules`, `server.js`) pass syntax/lint checks with zero exposed private secrets.
```
