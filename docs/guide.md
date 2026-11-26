# Alwasiti theme guide

Version 1.0.0, 26 November 2026. Made by ZeronKit (https://zeronkit.com).

Anything written in `code style` is the exact name you will see in the Shopify theme editor. Type it into the editor's search and it takes you to the right field.

## I. A page painted in Baghdad

Alwasiti is a free Shopify theme for people who sell pictures: painters, printmakers, illustrators, photographers, small galleries and print studios. It handles original works, signed limited editions and open edition prints, with sizes and frames. It comes in English and Arabic, and the Arabic store reads from right to left.

The theme takes its name from Yahya ibn Mahmud al-Wasiti. In 1237 he copied and painted the Maqamat of al-Hariri in Baghdad, a book of fifty comic tales about a silver-tongued wanderer. His pictures sit in the margins and between the lines of text: camels at rest, a village, a library, a ship. Each one has a ruled border, a caption and a place on the page. That manuscript is now in the Bibliothèque nationale de France in Paris.

A page like his and a gallery wall do much the same job. Each gives a picture space of its own and a label, and asks you to slow down. Alwasiti borrows from both, and calls them the book and the wall:

- **The book.** Lists and navigation read like a manuscript. The menu is a table of contents with roman numerals. Search is the index at the back. The footer is a colophon. Journal posts are manuscript pages with pictures in the margin.
- **The wall.** Works hang on plain walls with museum labels. A collection is a gallery wall where each work keeps its own shape. A product page is an exhibition room for one work. The cart is a gallery invoice.

The look is called Folio. Pages are warm vellum (#F4ECDC) with iron gall ink text (#241C14). Buttons are lapis blue (#1F3A6B), headings and numbers use vermilion rubric red (#A3321C), and thin gold rules (#E7C27A) and small eight-point stars mark the edges. Headings are set in Alegreya and text in Alegreya Sans. Arabic pages use Cairo.

[![Alwasiti home page: the full Folio store from the exhibition opening to the colophon footer](images/home-overview-en.jpg)](images/home-overview-en.jpg)

### Who it suits

Alwasiti suits a shop where every picture deserves its own label. It works well for an artist selling their own originals and prints, for a print studio with a few sizes and frames, and for a small gallery with several artists. A shop that sells hundreds of posters in one size can use it, but it will not get as much from it.

## II. What is in the zip, and the licence

You get one file, `alwasiti-1.0.0.zip`. Upload it to Shopify as it is. Do not unzip it.

Inside are the theme files, a `README.md`, a `LICENSE` and a `CHANGELOG.md` with every change in English and Arabic.

The theme is free to use and change on stores you own or run. You may not sell it, share the files, or upload it to a theme marketplace. It comes as it is, with no warranty. Help is free and best effort.

What you need:

- A Shopify store on any plan.
- The free Search & Discovery app if you want filters on your collections.
- The free Translate & Adapt app if you sell in Arabic or another second language.

## III. Hang it in a back room first

### Upload

1. In Shopify admin open `Online Store`, then `Themes`.
2. Click `Add theme`, then `Upload zip file`, and choose `alwasiti-1.0.0.zip`.
3. The theme arrives in your theme library, unpublished. Your shop keeps showing the old theme until you publish.

### Look before you publish

Click `Customize` on the new theme. Work through this guide in the editor while your customers still see the old theme. Use the page picker at the top of the editor to open a product, a collection, the cart and the contact page.

Before you publish, check one work, one collection and the cart on a phone. The editor has a phone preview button at the top.

### Publish

Once it looks right, go back to `Themes` and click `Publish` on Alwasiti.

### Update without losing work

Uploaded themes do not update by themselves. For a new version:

1. In `Themes`, open the menu on your current Alwasiti and choose `Duplicate`. This is your backup.
2. Upload the new zip. It arrives unpublished.
3. In the new copy, set your theme settings again, or copy them across. Check `Free delivery from (order total)` and `Store contact email` in particular.
4. If you changed templates, compare each page in the editor.
5. Check a product, a collection, the cart drawer, the cart page and the contact page in every language. Then publish.

## IV. Catalogue the works before you hang them

A gallery writes the labels before the opening. Do the same here. Alwasiti builds most of its pages from your product data, so a little care now fills the wall labels, the contents and the invoice for you.

### Titles, prices and photos

- Use the title of the work, the way it would read on a label: "First Moon over Pale Dunes".
- Put the year in the `alwasiti.year` metafield, not in the title. The theme sets it after the title in the right style.
- Upload the work itself as the first image, straight on and uncropped. Alwasiti never crops a work. It hangs it at its own proportion inside a mat.
- Extra images (a detail, the back, the work in a room) follow as small plates.
- The `Vendor` field is shown as the artist when there is no `alwasiti.artist` metafield.

### Sizes and frames as options

Most print shops sell a work in a few sizes and with or without a frame. Make those two options:

- **Size**, with values like `A4`, `A3`, `A2` or `50 x 70 cm`.
- **Frame**, with values like `Unframed`, `Black`, `White`, `Natural oak`.

The theme finds these options by name. The names it knows are in `Theme settings`, `Product cards`: `Size option names`, `Frame option names` and `Colour option names`. They already cover English, Arabic and several European languages. If your option is called something else, such as "Paper", add that word to the list.

A one-off original usually has no options at all. That is fine. The page then shows the facts of the work and a single Add to cart.

### The metafields Alwasiti reads

Metafields are extra fields on a product. Create them once in `Settings`, `Custom data`, `Products`, with the namespace and key letter for letter as below. Then fill them on each product in its admin page. All of them are optional. Fill what you know.

The work:

| Metafield | Type | What it does |
| --- | --- | --- |
| `alwasiti.artist` | Single line text | The artist's name above the title |
| `alwasiti.year` | Single line text | The year after the title |
| `alwasiti.medium` | Single line text | "Archival pigment print", "Oil on canvas" |
| `alwasiti.support` | Single line text | Paper or canvas, for example "310 gsm cotton rag paper" |
| `alwasiti.dimensions` | Single line text | The size as text, for example "29.7 x 21 cm" or "50 x 70 cm" |
| `alwasiti.width_cm` | Decimal number | The width in centimetres, used by View on a wall |
| `alwasiti.framing` | Single line text | "Unframed, ships flat" or "Framed in black ash" |
| `alwasiti.frame_note` | Single line text | A short note under the frame tiles |

Editions:

| Metafield | Type | What it does |
| --- | --- | --- |
| `alwasiti.unique` | True or false | Marks a one-off original ("Unique work") |
| `alwasiti.edition_size` | Integer | The size of a limited edition, for example 30 |
| `alwasiti.edition_number` | Integer | The number of this copy, for example 12 of 30 |
| `alwasiti.signed` | True or false | Shows "Signed" in the details |
| `alwasiti.certificate` | True or false | Adds the certificate of authenticity line |

Notes and care:

| Metafield | Type | What it does |
| --- | --- | --- |
| `alwasiti.collector_notes` | Multi-line text | The collector notes under About the work |
| `alwasiti.shipping_format` | Single line text | How the work travels, shown in the stock and delivery box |
| `alwasiti.materials` | Rich text | Paper and inks, in the care fold |
| `alwasiti.care` | Rich text | How to look after the work, in the care fold |
| `alwasiti.media_captions` | Multi-line text | One caption per image, line 1 for image 1 and so on |

The artist:

| Metafield | Type | What it does |
| --- | --- | --- |
| `alwasiti.artist_bio` | Multi-line text | The artist band under the work |
| `alwasiti.artist_portrait` | File (image) | The portrait in the artist band |
| `alwasiti.artist_url` | URL | Where "More by the artist" points |

If you fill only one metafield, make it `alwasiti.dimensions`. The wall labels, the gallery wall and View on a wall all read it.

You can also set `alwasiti.dimensions` and `alwasiti.width_cm` on a variant. Do that when each size has its own measurements. When neither is set, the theme reads the value of the Size option.

If you sell many works by one artist, you do not need to copy the bio into every product. The `Artist bio` section on the product page has its own `Artist bio` and `Artist portrait` fields for products that have none.

### Tags that do some work

- `new`: shows the New flag on the work, even after the `Show New badge for` days have passed.

Each label shows only one flag. Sold out comes first, then Sale, then New.

### Collections are chapters

Every collection becomes a chapter. It gets a roman numeral in the contents, a spine on the home page bookshelf and its own gallery wall. Give each collection a short description, one or two sentences. It appears under the title on the wall and in the contents.

A print shop might use chapters such as Archival prints, Limited editions, Original works, and a few by colour: Blue and indigo, Earth and ochre, Ink and graphite.

### Menus, pages and the journal

- **Main menu** (`Online Store`, `Navigation`): the chapters at the top level. Put colour collections under one item such as "By colour". The contents menu shows them indented.
- **Footer menu**: About, Contact, Shipping and returns, Questions and answers.
- **Pages**: About, Contact (template `page.contact`), and FAQ (template `page.faq`). Choose the template in the page's `Theme template` field.
- **Journal**: a blog called Journal. Studio news, how a print is made, how to choose a size.

## V. The exhibition room: the product page

Each work gets a room to itself. It hangs alone and centred on a plain wall. Under it runs a long wall label in three parts, then a quiet reading column, then the artist.

[![Alwasiti product page: the work alone in a mat on a plain wall, its caption and the View on a wall button](images/room-en.jpg)](images/room-en.jpg)

The whole page is the `Product information` section. Its `Artwork presentation` setting chooses how the work hangs: `Mat board` (the default), `Picture frame` or `Bare image`. `Show only the selected colour's images` hides images of the other frames when a shopper picks one.

### The wall label

Under the work, the label has three parts side by side:

1. **The label.** Artist, title in italics, year, medium and size, then the `Artwork details` list and the start of the description with a link to read more.
2. **The choices.** Size buttons and the frame tiles.
3. **The purchase.** Price, Add to cart, Buy it now and the stock and delivery box.

[![Alwasiti wall label in three parts: artwork details, size and frame tiles, the Sale price and the stock and delivery box](images/room-label-en.jpg)](images/room-label-en.jpg)

Each part is a block in `Product information`. You can drag them up and down in the editor, and switch parts of them off:

- `Wall label (title)`: `Show artist`, `Show year`, `Show medium and size`.
- `Price`: shows a vermilion `Sale` badge and the old price struck through when the work is reduced.
- `Variant picker`: `Style` is `Buttons` or `Dropdown`.
- `Frame options`: the frame tiles show a small framed preview of the work in each frame (`Show a framed preview of the artwork`) and the extra cost (`Show price difference`). For works that have no Frame option, `Frames to list` writes which frames you offer, and `Frame note` adds a line such as "Frames are made by hand to order in about 5 working days".
- `Artwork details`: one switch for each line: `Show medium`, `Show support (paper, canvas)`, `Show size`, `Show year`, `Show edition`, `Show how many are left`, `Show signature`, `Show framing`.
- `Buy buttons`: `Show quantity selector` is off by default, because most people buy one copy of a picture. `Show accelerated checkout buttons` adds Buy it now and wallet buttons. `Show pickup availability` shows pickup at your studio if you offer it.

### The stock and delivery box

This box under the buttons is the one place on the page that talks about delivery. It says whether the work is in stock or printed to order, how long it takes to leave the studio, how it travels (from `alwasiti.shipping_format`), and the free delivery line. The free delivery amount comes from `Free delivery from (order total)` in `Theme settings`, `Cart`. Leave that empty and the box makes no promise.

### About the work

Below the label, one centred column holds the description, the collector notes and a fold for paper, inks and care.

[![Alwasiti About the work column: the description, collector notes with the certificate line and the care fold](images/room-reading-en.jpg)](images/room-reading-en.jpg)

- `Description` shows the product description.
- `Collector notes` shows `alwasiti.collector_notes`, or the `Content` you type in the block. `Every work comes with a certificate of authenticity` adds the certificate line to every work. `Packing note` is a default for works with no `alwasiti.shipping_format`.
- `Collapsible tab` with `Content source` set to `Materials and care` reads `alwasiti.materials` and `alwasiti.care`. Set it to `Custom text only` for your own text, or pick a page in `Page content`.
- `Complementary products` lists works you link in Search & Discovery.

### The artist and more works

After the room comes the `Artist bio` section: the portrait, the bio and a few other works by the same artist. Then `Related products` shows more works.

[![Alwasiti artist band on a product page: portrait, bio from the artist metafields and four other works](images/room-artist-en.jpg)](images/room-artist-en.jpg)

`Related products` has a `Layout` setting. `Catalogue spread (two works)` shows two works side by side with full captions, like a page in an exhibition catalogue. `Grid` and `Scrolling row` show more at once.

[![Alwasiti More by the artist as a catalogue spread: two works with plate numbers, medium, edition, size and Add to cart](images/room-more-en.jpg)](images/room-more-en.jpg)

### Gift cards

A gift card has no frame, size or delivery, and the theme treats it that way. Its page shows the image, the values to choose from, the price and Add to cart. It hides the frames, the wall view, the details, the collector notes, the stock box and Buy it now. A gift card is never shown as sold out on a card.

[![Alwasiti gift card page: card image, the values and Add to cart, with no frames or delivery box](images/gift-card-en.jpg)](images/gift-card-en.jpg)

## VI. Sizes, frames and the wall

People who buy art online worry about two things: how big it is, and how it will look at home. Alwasiti gives them three tools for that.

### View on a wall

The `View on a wall` block puts a button under the work. It opens a wall with a bench, and the work hangs on it at its real size.

[![Alwasiti View on a wall: the print at its real size on a white wall above a bench, with wall colour choices](images/wall-view-en.jpg)](images/wall-view-en.jpg)

The size comes from `alwasiti.width_cm`. Without it, the theme works it out from `alwasiti.dimensions` or from the Size option (A4, A3 and A2 included). Settings on the block:

- `Wall colour`: `White`, `Stone`, `Green` or `Charcoal`. `Let shoppers change the wall colour` adds the colour chips.
- `Visible wall width` and `Hanging height` set the scale of the room.
- `Width when the size is unknown` is used when the theme can't find a size.
- `Room photo` replaces the drawn wall with your own photo. Set `Width of the wall in the photo` so the scale stays right.

### Print sizes to scale

On the home page, the `Print sizes to scale` section draws your sizes as outlines against each other. Shoppers click a size and see it next to the others.

[![Alwasiti Print sizes to scale: A4, A3, A2 and 50 x 70 drawn as outlines against each other, with prices](images/home-sizes-en.jpg)](images/home-sizes-en.jpg)

Add one `Print size` block per size, with `Size name`, `Width`, `Height`, `Price text` and a `Note` such as "Above a sofa or a bed". `Unit` switches between `Centimetres` and `Inches`. `Scale note` is the small line under the drawing.

### Frame tiles

The frame tiles on the product page show a small copy of the work in each frame, so shoppers can see the frame before they choose it. The price difference sits under each one. The theme knows the frame names Black, White, Natural oak, Unframed and their Arabic names. Other names work too, with a plain tone.

## VII. The gallery wall: collection pages

A collection opens like a gallery wall. The title and description are wall text at the top, on the start side. A small paper floor sheet sits at the other end, with the number of works and the sort order. The works hang in rows, each at its own proportion, each with a museum label.

[![Alwasiti collection as a gallery wall: wall text, the floor sheet and works hung at their own proportion with museum labels](images/wall-en.jpg)](images/wall-en.jpg)

The label gives a roman plate number, one flag, the title, the medium, the size and the price. Under it is "Acquire" (Add to cart) for a work with one choice, or "Choose a size" for a work with sizes or frames.

If `alwasiti.dimensions` gives the size of each work, larger works hang larger around one eye line, the way a curator would hang them. Without sizes, works hang as even rows of the same height.

### The floor sheet, filters and colour dots

The section is `Product grid`. Its settings:

- `Eyebrow text`, `Show number of works`, `Show collection description`: the wall text.
- `Products per page` and `Pagination`: with more works than fit, the foot of the wall shows "Previous wall" and "Next wall". `Load more button` and `Infinite scroll` are the other choices.
- `Let shoppers choose how many products to show`, `Enable filtering`, `Enable sorting`.
- `Show colour bar`: the colour dots under the wall text, built from your colour values.

Short lists stay simple. A collection with fewer than 12 works shows only the sort order. From 12 works the floor sheet adds a choice of how many to show and "Index of works", which opens the filters.

[![Alwasiti full collection: the floor sheet with sort, per page and Index of works, and a larger edition hung larger](images/wall-all-en.jpg)](images/wall-all-en.jpg)

[![Alwasiti filter drawer opened from Index of works, with filter groups from Search & Discovery](images/wall-filters-en.jpg)](images/wall-filters-en.jpg)

Filters come from the Search & Discovery app. Add filters such as price, size, frame and colour there. A filter group with only one choice is left out.

### The collections list

The page that lists all collections (`/collections`) is a contents spread. On the left page each chapter has a roman numeral, its title, one line of description, a dotted leader and the number of works. On the right page a large plate shows the chapter under the pointer.

[![Alwasiti collections list as a contents spread: chapters with roman numerals and leaders beside a large plate](images/chapters-en.jpg)](images/chapters-en.jpg)

## VIII. The index: search

Search is the index at the back of a book. The search icon opens a full page with one ruled line to type on. Results come in two columns as you type: works with their edition and price on a dotted leader, then collections, journal posts and pages. "See all results" is last.

[![Alwasiti search panel as a book index: one ruled search line, works with leaders and prices, collections and See all results](images/index-panel-en.jpg)](images/index-panel-en.jpg)

Before anyone types, the panel shows Frequent entries. Write them in `Theme settings`, `Search`, `Popular searches`, separated by commas. `Enable search suggestions` turns the live results on or off.

The search page has an index head: the query in large italics, the number of entries, tabs for works, collections, journal and pages, and the floor sheet. Works hang on the same gallery wall as a collection.

[![Alwasiti search results page: the index head, result tabs, matching collections and the floor sheet](images/search-index-en.jpg)](images/search-index-en.jpg)

If nothing matches, the page says "No entry for" the word, offers See also lines from your popular searches, and hangs three works to start with. Pick those works in `Search results`, `Suggested collection when nothing is found`.

[![Alwasiti search with no results: the No entry line, See also suggestions and three works to start with](images/search-none-en.jpg)](images/search-none-en.jpg)

## IX. The opening: the home page

With the works catalogued and the rooms ready, you can open the show. The home page is a sequence of sections. The order below is the one the demo store uses. Drag them into any order you like, or remove the ones you don't need.

### Exhibition opening

The first section is one tall plain wall. The wall text sits at the top on the start side: a small eyebrow, a large title, the dates in rubric italics, a short intro and two buttons. The work hangs in the middle in a wide frame, with its museum label beside it.

[![Alwasiti Exhibition opening: wall text with title and dates, the work in a picture frame and its museum label](images/home-opening-en.jpg)](images/home-opening-en.jpg)

Settings in `Exhibition opening`:

- Content: `Eyebrow text`, `Heading`, `Dates`, `Text`, `Button label`, `Link`, `Second button label`, `Second button link`.
- Artwork: pick a `Product` and the theme takes its image, title, year, medium and price. Or upload an `Image`. `Frame style` is `Picture frame`, `Mat board` or `Bare image`. `Artwork position` is `End` or `Start`.
- Wall label: `Show wall label`, `Wall label position` (`Beside` or `Bottom`), and fields to override the product's own: `Plate number`, `Artist name`, `Artwork title`, `Year`, `Medium`, `Dimensions`. `Show price` adds the price.

### Bookshelf

The `Collection list` section with `Style` set to `Bookshelf (spines)` stands your collections on a shelf as book spines. Each spine has a roman numeral at the top, the title running down and the number of works at the foot. A spine's width grows with its number of works, and the colours cycle through ink, lapis, paper, rubric and mat.

[![Alwasiti Bookshelf: one book spine per collection with roman numerals, titles and number of works on an ink shelf](images/home-shelf-en.jpg)](images/home-shelf-en.jpg)

Add one `Collection` block per spine. The other styles are `Cards` and `Catalogue index`.

### Catalogue spread

`Featured collection` with `Layout` set to `Catalogue spread (two works)` shows two new works side by side like a page from an exhibition catalogue. Each has a long caption: plate number, title and year, medium, edition, size, price and Add to cart or Choose a size.

[![Alwasiti Catalogue spread: two new works side by side with plate numbers, facts and Add to cart](images/home-spread-en.jpg)](images/home-spread-en.jpg)

Choose the two works in `First work (catalogue spread)` and `Second work (catalogue spread)`. Leave them empty to show the two newest works from `Collection`. `Show View all link` adds "All new works" under the spread. The other layouts, `Grid` and `Scrolling row`, use `Products to show` and `Columns on desktop`.

### Salon wall

`Salon wall` hangs several works close together, the old salon way, each with a small number. A key beside the wall lists the numbers with title, artist and price.

[![Alwasiti Salon wall: numbered works hung close together and the key with titles, artists and prices](images/home-salon-en.jpg)](images/home-salon-en.jpg)

Settings: `Collection`, `Products to show` (3 to 12, the demo uses 7), `Show the numbered key`, `Key position` (`End`, `Start` or `Bottom`), `Show vendor`, `Show price`, `Show View all link`.

### Artist bio

`Artist bio` introduces the painter or the studio: a portrait with a caption, the name, the practice, a biography, a quote, a few studio facts and a strip of works.

[![Alwasiti Artist bio on the home page: studio portrait, quote, studio facts and a strip of works](images/home-painters-en.jpg)](images/home-painters-en.jpg)

Fill `Artist name`, `Practice`, `Biography` and `Quote`. Under Portrait set `Portrait`, `Caption`, `Image ratio` and `Portrait position`. `Signature image` adds a scanned signature. Add `Studio fact` blocks for short facts such as "Medium: Oil, gouache and ink". `Show a strip of works` shows works from `Collection`.

### Print sizes to scale

See section VI, Sizes, frames and the wall, for its settings. It sits well right after the artist, before you show a single work for sale.

### Work of the week

`Featured product` shows one work centred in a wide mat, then a full-width label in three parts. The first gives the title, artist, year and medium. The second holds the edition and the frame choice. The third has the price, quantity, Add to cart, Buy it now and View the work.

[![Alwasiti Work of the week: the work in a wide mat on lapis, then a three-part label with edition, frame and Add to cart](images/home-week-en.jpg)](images/home-week-en.jpg)

Pick the `Product` and an `Eyebrow text` such as "Work of the week". `Show accelerated checkout buttons` adds Buy it now. The demo uses colour scheme 2, the deep lapis night.

### Colour story

`Colour story` lets people shop by the colours of their room. Each `Palette` block shows up to four colours, a name and a short note, and links to a collection. Under the palettes, a row of chips lists the colours found in your products.

[![Alwasiti Colour story: three palettes of colour bars with names and notes, and the colours found in products](images/home-palettes-en.jpg)](images/home-palettes-en.jpg)

In each block set `Palette name`, `Short note`, `Colour 1` to `Colour 4`, and a `Collection` or `Custom link`. An `Image` replaces the colour bars if you prefer a photo. `Collection for colour chips` sets where the chips at the bottom come from.

### Exhibitions and fairs

`Exhibitions and fairs` is a register of shows: where the work hangs now, what is coming and what has passed.

[![Alwasiti Exhibitions and fairs: dates, show titles, venues and cities with Now showing, Upcoming and Past marks](images/home-shows-en.jpg)](images/home-shows-en.jpg)

Add one `Show` block per show, with `Dates`, `Title`, `Venue`, `City`, `Status` (`Now showing`, `Upcoming` or `Past`) and a `Link`. `Hide past shows` keeps the list short.

### The register

`Newsletter` with `Layout` set to `Closing sentence (field inside the text)` ends the page with one sentence: "Add your name to the register [your email address] and receive new editions." The email field sits inside the sentence, and the button says Sign.

[![Alwasiti newsletter as a closing sentence: the email field inside the sentence, the Sign button and a short note](images/home-register-en.jpg)](images/home-register-en.jpg)

The other layouts are `Center` and `Guest book`. The footer link "Join the register" jumps here.

## X. The masthead and the contents

### The masthead

The `Header` section uses the layout `Folio: running head, ruled title band and menu`. A slim running head carries the Contents button, the language, a short italic line, search, account and the cart. Under it the store name sits in a title band between two gold rules with small stars. The menu runs below, with gold diamonds between the links.

[![Alwasiti masthead: announcement ribbon, Contents button, the store name between gold rules and the menu with gold diamonds](images/masthead-en.jpg)](images/masthead-en.jpg)

Settings you will use:

- `Logo` or `Text logo`, with `Text logo font` and `Text logo size`.
- `Menu`: usually `main-menu`.
- `Show the Shop navigator button` and `Navigator button label`: the Contents button.
- `Show search`, `Show account`, `Show cart`, `Show country/region selector`, `Show language selector`.
- `Sticky header`: `Show when scrolling up` is the default.

The italic running line ("Original works, signed editions and archival prints") is part of the theme's own text. Change it in `Online Store`, `Themes`, the menu on Alwasiti, `Edit default theme content`. Search for "running".

The other header layouts are there too, from `Logo left, menu inline` to `Side bar (desktop)`. The rest of the design is drawn around Folio, so keep it unless you have a reason to change.

### The contents

The Contents button opens the menu as an open book. On the left page are your menu items as chapters with roman numerals, their sub-items indented with small numerals, dotted leaders and the number of works. On the right page a plate shows the collection of the line under the pointer. Language and currency sit at the foot.

[![Alwasiti contents menu as an open book: chapters with roman numerals, sub-collections, a plate of the chapter and the language at the foot](images/contents-en.jpg)](images/contents-en.jpg)

The contents follow your main menu. Link menu items to collections and they get their plate and their count.

### The announcement ribbon

The `Announcement bar` runs across the top. `Display` is `Static`, `Rotating fade` or `Marquee` (a slow ribbon, with a pause button). `Let shoppers close the bar` adds a close button.

Each `Message` block has a `Text`, a `Link` and an `Icon`. Leave `Text` empty and the block uses the theme's own wording, already in English and Arabic. One of those built-in messages names your free delivery amount and country, read from `Free delivery from (order total)`. While that setting is empty, the message is left out, so the bar never promises a wrong amount.

## XI. The colophon: the footer

Old manuscripts end with a colophon that says who copied the book, where and when. Alwasiti's footer is one. One centred column holds a star, your store name and a line such as "Painted, printed and framed in Baghdad, 2026". Then all your footer links run as one paragraph in small capitals, separated by gold diamonds, with each menu introduced in rubric italics.

[![Alwasiti colophon footer: store name and place, menus as one running paragraph, country and language, policy links](images/colophon-en.jpg)](images/colophon-en.jpg)

Set the `Footer` section's `Layout` to `Colophon: tapering studio note above an index of menus`. Then:

- `Show store name` and `Text under the store name` for the place line.
- Add `Menu` blocks. Each block's `Heading` is the rubric word before its links, for example "The collection:" and "The studio:".
- A `Newsletter` block becomes a "Join the register" link to the sentence on the home page.
- Switches: `Show social icons`, `Show Follow on Shop`, `Show country/region selector`, `Show language selector`, `Show payment icons`, `Show policy links`, `Show Powered by Shopify`.

If you set `Store contact email` in `Theme settings`, `Brand assets`, the address shows in the colophon too.

## XII. Paper, ink and type

### Theme styles

Alwasiti comes with four ready looks: Folio (vellum and lapis, the default), Lapis Night (dark lapis pages with gold), Saffron Page (warm saffron paper) and Rubric (white paper with red buttons). In `Theme settings`, choose a theme style to switch all colours at once.

`Theme settings`, `Style` has more quick choices: `Palette`, `Background style`, `Font pairing`, `Heading scale`, `Corners`, `Button style`, `Product card style`, `Spacing` and `Animations`. Keep `Palette` on `Custom (use the colour schemes)` if you want to set colours yourself.

### Colour schemes

Every section has a `Color scheme` setting. The six schemes live in `Theme settings`, `Colors`. In the Folio style they are:

| Scheme | Background | Used for |
| --- | --- | --- |
| 1 | Vellum #F4ECDC | Most pages |
| 2 | Lapis night #182A4C | Work of the week, Exhibitions and fairs |
| 3 | Darker vellum #EBE0C9 | Salon wall, Colour story, the artist band |
| 4 | Iron gall ink #241C14 | Dark bands |
| 5 | Saffron #E9D7A6 | Highlights |
| 6 | Light paper #FBF7EE | Quiet sections |

Each scheme has `Background`, `Background gradient`, `Text`, `Accent and links`, `Button` and `Button label`. To change the vellum, open scheme 1 and change `Background`. Keep text and background contrast at 4.5 to 1 or more so everyone can read the store.

`Page color scheme` sets the page background. `Drawer and pop-up color scheme` sets the cart invoice, the contents and the index.

### Type

`Theme settings`, `Typography`: `Heading font` (Alegreya in the Folio style), `Heading size`, `Body font` (Alegreya Sans) and `Body size`.

### The Arabic font

Most library fonts have no Arabic letters. So Alwasiti loads Cairo for Arabic text on its own, and Latin words on Arabic pages keep your theme fonts. You don't need to set anything.

### Cards, corners and width

`Theme settings`, `Product cards`, `Image ratio` sets the shape of product images in grids. `Paper A sizes 1:1.41` fits A-series prints. `Show second image on hover`, `Show sizes in stock`, `Show colour swatches` and `Show vendor` add details to cards.

`Layout` has `Page width` and `Corner radius`. Folio uses square corners, like paper.

## XIII. The invoice: the cart

Add a work and the cart opens as a full-screen gallery invoice on paper: the studio name, "Invoice (draft)", the date and the number of works. A real table lists each work with its plate and italic title, the edition, the size and frame, the quantity and the price. Notes sit on one side and the totals on the other.

[![Alwasiti cart drawer as a gallery invoice: a table of works, the packing note, the free delivery rule and Check out](images/invoice-drawer-en.jpg)](images/invoice-drawer-en.jpg)

### The free delivery rule

Above the subtotal, a thin ruled line fills with lapis ink up to a small gold lozenge. It reads "Add $25 more for free delivery (United States)", then "Your order has free delivery" once the total is reached.

To turn it on, open `Theme settings`, `Cart`:

- `Free delivery from (order total)`: the amount of your free shipping rate, in your store currency. It must match the rate in `Settings`, `Shipping and delivery`.
- `Free delivery applies to`: `Addresses in the store's country` or `Every delivery address`.

Leave the amount empty if you have no free delivery. The rule then stays hidden, and so do the free delivery lines in the stock box and the announcement bar. It also hides itself when a shopper pays in another currency.

### The cart page

The cart page shows the same invoice at full width under the title "The works you have chosen".

[![Alwasiti cart page: the full invoice with quantity, the packing and care note and the free delivery rule](images/invoice-page-en.jpg)](images/invoice-page-en.jpg)

In the `Cart` section:

- `Heading`.
- `Show packing and care note`, `Note heading` and `Text`: a short note on how works travel. The drawer uses the theme's own packing note, which you change in `Edit default theme content`.
- `Show suggested works`, `Heading` and `Collection`: an empty cart shows "Nothing on the invoice yet" and a catalogue spread of two works.

In `Theme settings`, `Cart`: `Cart type` (`Drawer` or `Page`), `Enable order note` (an open ruled field for a message to the studio), `Show currency codes`.

### Match the checkout

Shopify's checkout has its own look. To make it match, open `Settings`, `Checkout`, `Customize`, then the brush icon:

- Background #F4ECDC, order summary background #EBE0C9, text #241C14.
- Accent #A3321C, buttons #1F3A6B with button text #F7F1E4, errors #A3321C.
- Headings Alegreya, body Alegreya Sans.
- Corner radius none.

Then click `Save`.

## XIV. Letters, questions and the journal

### Contact: a letter

The contact page is a letter. On the start side are the page title, its text in small type and links with small numbers. On the other side the form is written as a letter: "To the studio in Baghdad,", fields as writing lines, a ruled message area, "With thanks," and Send the letter. Under it, numbered footnotes give the studio details.

[![Alwasiti contact page as a letter: salutation, form fields as writing lines, the topic list and numbered footnotes](images/letter-en.jpg)](images/letter-en.jpg)

Use the `Contact form` section with `Layout` set to `Letter with footnotes (uses the page title and text)`. Write the intro in the page's own content in `Online Store`, `Pages`. Then:

- Field blocks: `Name field`, `Email field`, `Phone field`, `Order number field`, `Topic dropdown` (write the choices in `Topics`, separated by commas), `Message field`, `Consent checkbox`. Each has a `Label`, a `Placeholder`, `Required` and `Width`.
- Footnotes: `Commissions text`, `Opening hours`, `Address` and `Links menu`. `Contact email` adds an address line here.
- `Button label` and `Success message`.

The salutation ("To the studio in Baghdad,") is theme text. Change it in `Edit default theme content` to your own city.

### Questions and answers

The FAQ page has its own template, `page.faq`. It keeps the title in a column on the start side and the text beside it with a larger first paragraph. Pick the template in the page's `Theme template` field.

[![Alwasiti FAQ page: the title column beside the answers with a larger first paragraph](images/faq-en.jpg)](images/faq-en.jpg)

The `Page` section has `Layout` (`Single column` or `Title column and text`), `Eyebrow text` and `Larger first paragraph`. About and other pages use the same section.

### The journal

The journal is a catalogue of folios. The newest post opens as a large plate in a mat with its caption centred under it: date, title, one line and Read. The rest follow in three columns, each picture in its own proportion, with a folio number, the date and the title.

[![Alwasiti journal as folios: the newest post as a large plate with its caption, then folios in three columns](images/folios-en.jpg)](images/folios-en.jpg)

`Blog posts` settings: `Eyebrow text`, `Feature the newest post` and `Posts per page`.

### A post

A post is a manuscript page. A small ornament, the title in italics and a date line sit at the top. The text column stands off-centre toward the start, opening with a gold drop cap. The post image and any picture, quote or aside in the text float into the wide margin beside their paragraph. Tags and "Back to Journal" close the page.

[![Alwasiti journal post as a manuscript page: title and date, a picture in the margin, tags and Back to Journal](images/manuscript-en.jpg)](images/manuscript-en.jpg)

`Blog post` settings: `Show author`, `Image style` (`Mat board` or `Full width`), `Show image caption` and `Drop cap on first paragraph`. On a narrow screen the margin pictures move back into the text as indented notes.

### The missing folio

A wrong link lands on a wall with a gap. Four small works hang at one eye line, with a dashed empty frame and a pin in the middle. Its label says "This folio is missing from the book" and offers search and a way back. Under the wall the collections are listed as contents.

[![Alwasiti 404 page: works at one eye line, the empty frame with its label and search, and the collections as contents](images/missing-folio-en.jpg)](images/missing-folio-en.jpg)

`Page not found` settings: `Heading`, `Show collections` and `Show new works`.

### The password page

While your store is closed, the password page shows a plain wall with three empty dashed frames, and a museum label beside them with your store name, your message, the password field and a sign-up. `Show newsletter sign-up` switches the sign-up off. You see this page only when the store has a password and you are not logged in to the admin.

## XV. Arabic

Every theme text is written in Modern Standard Arabic, and every page reads from right to left. The book flips: the contents page starts on the right, roman numerals become Arabic-Indic numerals, and the floor sheet moves to the left.

To sell in Arabic:

1. In `Settings`, `Languages`, add Arabic and publish it.
2. Install Translate & Adapt and translate your products, collections, pages, menus and metafields. Option names and values need translating too. The theme knows the Arabic names for Size and Frame and for the common frame colours, so the frame tiles keep working.
3. Leave theme texts empty where you can. The theme's own Arabic then shows. Any text you type in the editor shows in every language until you translate it in Translate & Adapt.

Two things to know:

- Shopify's live search does not support Arabic. On the Arabic store, the search panel shows Frequent entries only, and Enter opens the full search page, which does work.
- An English word such as "blue" finds works on the Arabic search page if your product data is in English. Arabic words find only what you translated.

## XVI. On a phone

On a phone the masthead folds into one row: a small gold star and your store name at the start, then search, the bag and the word "Contents" at the end, where most themes put a three-line menu icon.

[![Alwasiti on a phone: one header row with the name and Contents, and the exhibition opening below](images/m-home-en.jpg)](images/m-home-en.jpg)

The bookshelf scrolls sideways, with a short contents list under it for easy tapping.

[![Alwasiti bookshelf on a phone: spines that scroll sideways and a contents list under them](images/m-shelf-en.jpg)](images/m-shelf-en.jpg)

The contents open as one page.

[![Alwasiti contents menu on a phone: chapters with roman numerals and the language at the foot](images/m-contents-en.jpg)](images/m-contents-en.jpg)

The gallery wall hangs one work per row, with its full label.

[![Alwasiti gallery wall on a phone: one work per row with its museum label](images/m-wall-en.jpg)](images/m-wall-en.jpg)

On a work's page the label parts stack: the label, the choices, then the purchase.

[![Alwasiti product on a phone: the wall label with artwork details, size buttons and frame tiles](images/m-room-en.jpg)](images/m-room-en.jpg)

Once the purchase part scrolls away, a bar with "Add to cart" and the price stays at the bottom of the screen.

[![Alwasiti phone Add to cart bar with the price, shown after the purchase part has scrolled away](images/m-buybar-en.jpg)](images/m-buybar-en.jpg)

The invoice turns its rows into stacked entries with their column names. The totals and Check out stay at the bottom of the screen.

[![Alwasiti cart invoice on a phone: the work as a stacked entry, the free delivery rule and Check out at the bottom](images/m-invoice-en.jpg)](images/m-invoice-en.jpg)

The letter keeps its writing lines, one field per row.

[![Alwasiti contact letter on a phone: the salutation and the fields as writing lines](images/m-letter-en.jpg)](images/m-letter-en.jpg)

Every link and button on a phone is at least 44 pixels tall, so it is easy to tap.

## XVII. When something looks wrong

**Works show as sold out in some countries.** Open `Settings`, `Markets`. A country in a market without your catalogue or without shipping sees your works as unavailable. Add those countries to your main market and give them a shipping rate in `Settings`, `Shipping and delivery`.

**A work says sold out but you have it.** The stock must sit at a location that fulfils online orders. Check `Settings`, `Locations`. Print-to-order works can have `Continue selling when out of stock` turned on.

**The free delivery rule is missing.** `Free delivery from (order total)` must be above 0, and the shopper must pay in your store currency.

**Every work says New.** Your products were created in the last 30 days. Set `Show New badge for` to 0 and tag the real new works `new`.

**The frame tiles don't show.** The option name is not in `Frame option names`. Add it there, in each language you use.

**View on a wall shows the wrong size.** Fill `alwasiti.width_cm`, or write `alwasiti.dimensions` as width x height with the unit, for example "50 x 70 cm".

**No filters on a collection.** Filters appear from 12 works. Add them in Search & Discovery.

**The artist band is empty.** Fill `alwasiti.artist_bio`, or write a bio in the `Artist bio` section for works that have none.

**English words on the Arabic store.** Translate that text in Translate & Adapt, or empty the setting so the theme's own Arabic shows.

**Contact messages don't arrive.** Check the sender email in `Settings`, `General` and look in your spam folder.

## XVIII. Help and changes

Help is free and best effort. Write through https://zeronkit.com or to info@zeronkit.com. Updates come when they are needed, with no schedule. Each one is listed here and in `CHANGELOG.md` inside the zip.

### Changelog

**1.0.0 (26 November 2026)**: first public release. Before release the theme went through a full store review and a round of page layouts of its own. It includes the gallery wall collections with museum labels and true proportions, the exhibition room product page with a three-part wall label, the contents menu as an open book, the index search, the gallery invoice cart with the free delivery rule, the bookshelf and catalogue spread on the home page, the letter contact page, the folio journal and manuscript posts, the `Store contact email` setting, one flag per work, a visible Sale badge on the product page, a description for every page for search engines, and Arabic for every theme text.
