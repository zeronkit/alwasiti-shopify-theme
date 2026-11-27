# Alwasiti

A free Shopify theme for artists, galleries and print shops: original works, limited editions, archival prints and posters. Made by [ZeronKit](https://zeronkit.com).

Alwasiti is named after Yahya al-Wasiti, who painted the pictures of the Maqamat of al-Hariri in Baghdad in 1237. The design, called **Folio**, treats every page as a page of an illuminated manuscript: vellum grounds, iron gall ink text, lapis blue buttons, vermilion rubrics and thin gold rules. Works sit in ruled miniature frames with a caption below, numbered like folios. Section backgrounds stay plain: no textures, grids or watermarks. Headings use Alegreya and body text Alegreya Sans; Arabic pages use Cairo.

It is built on Online Store 2.0: JSON templates, sections everywhere, header and footer section groups, theme blocks (nested), app blocks and Custom Liquid. It ships with English and Arabic (full right-to-left support) and has no app dependencies, no build step and no frameworks.

## Free, as is, no warranty

- Alwasiti is free to use and change on your own store or stores. It is distributed only by ZeronKit, not from the Shopify Theme Store.
- It is **not for resale or redistribution**: do not sell it, share it, upload it to theme marketplaces or present it as your own work.
- It is provided **as is, without any warranty**, to the extent permitted by law. See `LICENSE`.
- **Support is best-effort, on request only**, through https://zeronkit.com. Support is not guaranteed.
- **Updates are released when needed and when time allows.** There is no schedule and no guarantee of future updates.

## Installing

1. Download the theme zip (`alwasiti-1.0.1.zip`).
2. In Shopify admin go to **Online Store > Themes > Add theme > Upload zip file**.
3. Choose a style preset in **Theme settings > Style** (Folio, Lapis Night, Saffron Page or Rubric), customize the pages, then publish when you are ready.

## Updating

Themes uploaded as a zip **do not update automatically** in Shopify. To update:

1. **Duplicate your current theme first** (Themes > ... > Duplicate). This keeps a backup of your settings and content.
2. Upload the new zip as a new theme.
3. Copy your settings across, or re-apply your customizations, and check every page before you publish.

## Made for art

### Header and footer
- **Folio header.** A running head (menu button, language, a short italic line, search, account and cart), the shop name in a title band between two gold double rules with small eight point stars, and the menu below with gold diamond markers. On phones it folds into one row: contents button, name, search and cart.
- **Contents menu.** The navigator opens as a table of contents with vermilion numbers, dotted rules and miniature tiles. The language picker sits at its foot.
- **Colophon footer.** A tapering studio note like a manuscript colophon (star, name, note, place and year), then an index of menus in ruled columns, the register sign up, and the legal line.

### Home page
- **Frontispiece.** One manuscript page with a title band, a text column with a vermilion initial and a framed miniature with its caption.
- **Contents.** Collections listed as chapters with numbers, dotted leaders and small miniatures.
- **New works, gallery wall, the painters, print studio sizes drawn to scale, work of the week, colour stories, exhibitions register** and a **register** sign up on a bordered page.

### Product page
- **An open book spread.** The miniature on one page, the text on the facing page, a gold gutter between them. The title block reads like a caption: artist in rubric capitals, title in italics, medium below.
- **Price cartouche** with a rubric **Sale** badge and the struck former price when a work is reduced, square option chips and frame tiles, a solid lapis **Add to cart** and an outlined **Buy it now** with a vermilion rule, and a **stock and delivery box** that follows the chosen variant. The box is the one place for delivery: dispatch time, the packing line, the free delivery amount from the theme settings and a link to the shipping page.
- Gift cards: no stock box, no shipping line and no Buy it now.
- Frame options, artwork details, view on a wall, collector notes, artist card and more works, all kept from the base.

### Other pages
- **Collection:** a chapter opening between gold double rules with the banner work as a miniature, and a ruled toolbar.
- **Collections list:** a table of contents with roman chapter numbers, leaders, counts and miniatures.
- **Search:** the index of the book, a boxed field and miniature results.
- **Cart and drawer:** the order leaf, framed line photos of about 110 to 120 px that are never stretched, the price once per line, a **free delivery rule** (lapis ink running to a gold lozenge, "Add $X more for free delivery", then a done line) and a bordered summary. With **Cart note** on, the order note is an open ruled field in both the drawer and the page.
- **Contact:** a letter sheet with a salutation and the studio card beside it.
- **Journal:** commentary pages with the newest article opened wide. **Article:** the text column with the date, author and tags as a gloss in the margin.
- **Page:** the title in a rubric margin beside the text. **404:** a missing folio. **Password:** a closed book cover.

### Kept from the ZeronKit base
Cart drawer and cart page, predictive search, filters with a per-page selector, slider arrows without scrollbars, a colour-filtered gallery with lightbox, six header layouts including a side bar, logo position, style presets, a theme credit setting and full RTL support.

## Theme Store feature checklist

| Feature | Where |
| --- | --- |
| Discounts per item, per order, in cart | `snippets/cart-lines.liquid`, `snippets/cart-summary.liquid` |
| Accelerated checkout on product and cart | `snippets/buy-form.liquid` (`payment_button`), `snippets/cart-summary.liquid` |
| Faceted filtering on collection and search | `snippets/facets.liquid`, `assets/facets.js` |
| Gift card page (Apple Wallet, code, QR 140 px, logo or shop name) | `templates/gift_card.liquid` |
| Image focal points | `snippets/image.liquid` |
| `page_image` for social sharing (else Brand > Default share image, else the brand logo) | `snippets/meta-tags.liquid` |
| Structured data: Product, BreadcrumbList, Organization, WebSite, CollectionPage, Blog, BlogPosting | `sections/main-product.liquid`, `snippets/aw-breadcrumb-ld.liquid`, `snippets/meta-tags.liquid`, `snippets/aw-list-ld.liquid` |
| Country/currency and language selectors | `snippets/localization.liquid` (header navigator and footer) |
| Nested menus (3 levels) | `sections/header.liquid` |
| Newsletter | footer block, `sections/newsletter.liquid`, password page |
| Pickup availability | `sections/pickup-availability.liquid` |
| Related and complementary products | `sections/product-recommendations.liquid`, complementary block |
| Rich media (video, external video, 3D, AR) incl. featured product | `snippets/media.liquid` |
| Search template and predictive search | `sections/main-search.liquid`, `sections/predictive-search.liquid` |
| Selling plans on product and in cart | `snippets/buy-form.liquid`, `snippets/cart-lines.liquid` |
| Shop Pay Installments banner | `payment_terms` in `snippets/buy-form.liquid` |
| Unit pricing on collection, product and cart | `snippets/price.liquid`, `snippets/cart-lines.liquid` |
| Variant images and swatches | `snippets/variant-picker.liquid`, `snippets/swatch.liquid` |
| Follow on Shop | footer |
| `shopify-account` component | header |
| SEO, canonical, Open Graph, Twitter, structured data | `layout/theme.liquid`, `snippets/meta-tags.liquid` |
| Social icons | `snippets/social-icons.liquid` |
| App blocks and Custom Liquid | product, footer, canvas, hero, apps section, Custom Liquid section and block |

## Metafields used (all optional)

All product metafields use the `alwasiti` namespace. Every one is optional: without it the theme falls back to the product's own data (vendor, options, description).

| Key | Type | Purpose |
| --- | --- | --- |
| `alwasiti.artist` | Metaobject reference or text | Artist card and artist bio |
| `alwasiti.artist_bio`, `alwasiti.artist_portrait`, `alwasiti.artist_url` | Rich text or multi-line text, file, URL | Artist details when there is no metaobject |
| `alwasiti.medium`, `alwasiti.support`, `alwasiti.year` | Single line text | Wall label and artwork details |
| `alwasiti.dimensions` | Single line text | Size text, for example `50 x 70 cm` |
| `alwasiti.width_cm` | Number | Width used by "View on a wall" |
| `alwasiti.edition_number`, `alwasiti.edition_size`, `alwasiti.unique` | Number, number, true or false | Edition line |
| `alwasiti.signed`, `alwasiti.framing`, `alwasiti.frame_note` | Text | Signature and framing lines |
| `alwasiti.certificate`, `alwasiti.collector_notes`, `alwasiti.shipping_format` | Text | Collector notes |
| `alwasiti.materials`, `alwasiti.care` | Rich text | Product tabs |
| `alwasiti.media_captions` | Multi-line text | One caption per image line |

The theme setting **Frame option names** (next to Size option names) lists the option names treated as a frame choice. Arabic names (الإطار, إطار) and Arabic frame colours (أسود, بلوط طبيعي, بلا إطار) are recognised too, so translated options keep working.

## Settings added in 1.0.1

- **Brand > Default share image:** the picture shown when a link to a page without its own image is shared (home, pages, policies, journal). Use 1200 x 630 px. Products, collections and journal posts use their own picture.
- **Brand > Favicon** is also used as the 180 px home screen icon on phones: use a square image of at least 180 x 180 px.

## Settings added in 1.0.0 (update)

- **Cart > Free delivery from (order total):** the order total from which delivery is free, in the store currency. Use the same amount as the free rate in Settings > Shipping and delivery. Empty means the theme promises nothing: no free delivery bar, no free delivery line, and the built-in announcement about free delivery is left out. **Free delivery applies to:** every address, or only addresses in the store's country (the country name is shown in the shopper's language).
- **Brand > Store contact email:** shown on the contact page card and in the footer colophon. Empty by default: then no email line shows and the contact form stays.
- **Product cards > New badge:** a product shows New when it has the tag `new`, or was published within this many days (30 by default, 0 = tag only). A card shows one badge: Sold out, then Sale, then New.

## Accessibility and performance

Keyboard support everywhere, visible focus, labelled controls, 4.5:1 text contrast in the default schemes, 24 px minimum touch targets (most are 44 px), `prefers-reduced-motion` respected, forced colours supported. One base CSS file plus one small file each for the home, product and other pages, loaded only by their sections. One small ES module, section scripts loaded only when their section is on the page, responsive images with focal points, video and 3D loaded on request. No tracking and no data sent anywhere.

## Theme credit

The footer shows a small "Theme by ZeronKit" link. You can switch it off in **Theme settings > Theme credit**.

## Licence

Copyright (c) 2026 ZeronKit. Alwasiti is released under the ZeronKit Free Theme Licence (see `LICENSE`). In short:

- You may use and modify it, free of charge, on stores you own or run.
- You may not redistribute, resell, sublicense or upload it to theme marketplaces, or present it as your own work.
- Copyright, author and signature notices must stay in the files.
- It is provided as is, with no warranty.

## Credits

- Design and code: ZeronKit.
- Fonts are served by Shopify's font library under their own licences.
- Payment icons, the Apple Wallet badge and the QR code script are provided by Shopify at runtime and are not part of this package.

## Authenticity

Every copy made by ZeronKit carries the signature `ZK-ALWASITI-5D2CD0502BC0`: in the `--zk-sig` property in `assets/theme.css`, a comment in `assets/theme.js`, and a comment, a generator meta tag and the `data-zk` attribute in `layout/theme.liquid` and `layout/password.liquid`. It is plain static text: it sends nothing, tracks nothing and does not change how the store works.

## Developer notes

Alwasiti is a free ZeronKit theme for artists, galleries and print shops. It is built on the ZeronKit base theme, renamed. The look is a quiet gallery wall: white-cube neutrals, solid hairline rules (no dashed lines), mat board and picture-frame cards, museum wall labels and small square "plate" markers.

### Naming

- Class and custom property prefix: `gs-` (BEM style: `.gs-block__element--modifier`). Custom elements: `<gs-...>`. JS global: `window.Alwasiti`. Custom events: `gs:open`.
- Body state classes: `gs-cards-{mat|caption|frame|bare}`, `gs-buttons-{solid|outline|underline|pill}`, `gs-space-{tight|regular|airy}`, `gs-type-{compact|balanced|bold}`, `gs-bg-{solid|soft_gradient|two_tone|dark}`.
- Colour schemes: wrap a section in `color-{{ section.settings.color_scheme }}`. Product metafield namespace: `alwasiti.*`.
- New CSS files: `assets/home.css`, `assets/product.css`, `assets/pages.css`. Load them with `{{ 'home.css' | asset_url | stylesheet_tag }}` at the top of your section files.

### Colour tokens (per scheme, set on `.color-scheme-N`)

| Variable | Use |
| --- | --- |
| `--gs-bg`, `--gs-bg-gradient` | Background |
| `--gs-text` | Text, rules, frame moulding |
| `--gs-accent` | Links, sale price, plate markers |
| `--gs-button`, `--gs-button-label` | Primary button |
| `--gs-line` | Hairline rules (22% text) |
| `--gs-muted` | Secondary text |
| `--gs-tint` | Image placeholder tint |
| `--gs-soft` | Soft panel background |
| `--gs-mat-color` | Mat board around artwork (bg mixed with white) |
| `--gs-frame-color` | Picture-frame moulding (text colour) |
| `--gs-wall` | Very light "wall" panel |

Default schemes (preset "Folio"): 1 vellum `#F4ECDC` / ink `#241C14` / vermilion `#A3321C` / lapis button `#1F3A6B`. 2 lapis `#182A4C` with gold `#E7C27A`. 3 margin `#EBE0C9`. 4 ink `#241C14`. 5 saffron `#E9D7A6`. 6 paper `#FBF7EE`. Use scheme-2 for dark bands, scheme-3 for soft bands. Folio tokens: `--aw-gold` (rules only), `--aw-rubric` (the accent), `--aw-page` (a lighter page fill).

### Global tokens (`:root`)

| Variable | Value | Use |
| --- | --- | --- |
| `--gs-font-heading`, `--gs-font-heading-weight`, `--gs-font-heading-style` | from settings | Titles, artwork titles |
| `--gs-font-body`, `--gs-font-body-weight`, `--gs-font-body-weight-bold` | from settings | Text |
| `--gs-heading-scale`, `--gs-body-scale` | from settings | Multiply font sizes |
| `--gs-page-width` | 1400px | `.gs-wrap` max width |
| `--gs-gutter` | clamp(1rem, 4vw, 2.5rem) | Side padding |
| `--gs-space-section` | clamp(3rem, 7vw, 6.5rem), airy is larger | Section padding |
| `--gs-radius`, `--gs-button-radius` | 0 by default (sharp) | Corners |
| `--gs-card-ratio` | 0.8 (4:5) by default, also 0.7071 (A paper) and 1.3333 | Card image ratio |
| `--gs-ease`, `--gs-fast` (160ms), `--gs-slow` (420ms) | | Motion |
| `--gs-dir` | 1 or -1 in RTL | Multiply X translations |
| `--gs-mat` | clamp(0.65rem, 2.4vw, 1.35rem) | Mat padding around art |
| `--gs-frame-width` | clamp(4px, 0.6vw, 7px) | Frame moulding width |
| `--gs-rule-width` | 1px | Solid rules |
| `--gs-label-size` / `--gs-label-tracking` | 0.6875rem / 0.16em | Uppercase small labels |
| `--gs-caption-size` | 0.8125rem | Wall-label captions, medium, dimensions |
| `--gs-shadow-wall` | soft drop shadow | A framed work hanging on a wall |
| `--gs-marker` | 0.5rem | Size of the square plate marker |

### Fonts

- Default pickers: heading `cormorant_n6` (Cormorant), body `karla_n4` (Karla).
- Presets: Folio, Lapis Night, Saffron Page and Rubric, all Alegreya + Alegreya Sans. Arabic pages load Cairo (snippets/nn-arabic-font.liquid).
- System pairings (no font download): `gallery` (Palatino style serif + system sans), `grotesk` (Helvetica style for all), `museum` (Didot titles + Charter text), `catalogue` (mono titles + sans), `arabic`.
- Headings use `.gs-display`, `.gs-h1` to `.gs-h4`. Small labels use `.gs-eyebrow` (gets a square accent marker). Arabic: letter spacing is forced to 0 under `:lang(ar)`, uppercase has no effect, so never rely on case or tracking to carry meaning.

### Shared components (already in theme.css, reuse them)

- Layout: `.gs-wrap`, `.gs-wrap--narrow`, `.gs-section`, `.gs-section__head`, `.gs-grid` + `.gs-grid--2..5`, `.gs-grid--m1/m2`, `.gs-grid--rail` with `slider-controls` snippet (arrows, no scrollbar).
- Text: `.gs-rte`, `.gs-muted`, `.gs-small`, `.gs-text--large`, `.gs-align-*`.
- Buttons: `.gs-button .gs-button--primary`, plus modifiers `.gs-button--ghost`, `.gs-button--text`, `.gs-button--full`, and `.gs-link-button`. Button style comes from the body class, do not restyle buttons per section.
- Cards: render `product-card`, `collection-card`, `article-card` snippets. Card look comes from `gs-cards-*`:
  - `mat` (default): artwork shown whole (`object-fit: contain`) inside a pale mat with a bevel line, lifts on hover.
  - `frame`: mat plus a solid moulding in the text colour and a wall shadow.
  - `caption`: full-bleed image, then a museum wall label: solid rule, italic title, small muted price.
  - `bare`: image and a short caption only.
- Badges `.gs-badge` (outlined square), counts `.gs-count` (square, accent), pills `.gs-pill`.

### Rules for new sections

- Rules are solid hairlines (`1px solid var(--gs-line)`), never dashed. Strong rules use `var(--gs-text)`.
- Section titles: optional `.gs-eyebrow` above, heading in the heading font. Plate numbers (01, 02...) in `font-variant-numeric: tabular-nums` at `--gs-label-size` fit the look.
- Never crop artwork where the whole piece matters (use `object-fit: contain` on a `--gs-mat-color` mat).
- Logical properties only (`margin-inline-start`, `inset-inline-end`, `border-block-end`), multiply X transforms by `var(--gs-dir)`.
- Motion: wrap in `@media (prefers-reduced-motion: no-preference)`, and add `.gs-reveal` to opt into the global reveal (it honours the Animations setting).
- Phone first: base styles for small screens, then `@media (min-width: 750px)` and `(min-width: 990px)` like theme.css.

### Header and footer

- All six ZeronKit base header layouts are kept (`inline`, `center_below`, `split`, `minimal`, `editorial`, `side`). Alwasiti default: `center_below`. Look: uppercase spaced wordmark, small uppercase menu, square menu button, firm bottom rule, square cart count.
- Announcement default: marquee, uppercase small labels, square separators.
- Footer default: `columns` on scheme-1 with a firm top rule, ruled columns, large wordmark, square markers before headings, small tabular base row.
