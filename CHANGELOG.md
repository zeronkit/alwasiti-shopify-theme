# Changelog

## 1.0.1 (26 November 2026)

A small update after the owner's review of the Alwasiti demo store on 26 November 2026. Nothing in the design changes.

### Added

- **Favicon and home screen icon.** The **Brand > Favicon** setting is now written as a 32 px browser icon and a 180 px apple-touch-icon (also on the password page). Reason: phones showed a blank or generic icon when the store was saved to the home screen.
- **Brand > Default share image** (new setting, 1200 x 630 px). Every page now has a share picture (og:image and twitter:image): the page's own image for products, collections and journal posts, else the default share image, else the brand logo. Reason: links to the home page, About, Contact, FAQ, policies and the journal had no picture when shared.
- **Structured data:** collection pages describe themselves as a CollectionPage with a list of the works shown, the journal as a Blog with its posts, and each post as a BlogPosting with author, dates and picture. Product, BreadcrumbList, Organization and WebSite data stay as before. Reason: search engines had no description of lists and posts.

### Changed

- **Product page:** the wall now starts right under the header and the work hangs near its top, and the main picture is at most 62% of the screen height. Reason: there was a large empty area above the frame, so the work and its title showed late on desktop and phones. The gallery look stays.
- **Option names and values** (Size, Frame) are kept apart by a small gold diamond and a real separator, and the value is isolated for right to left. Reason: in Arabic the name and value read as one word ("المقاسA4").

### Fixed

- Phones: work titles under the pictures on collection and search pages have a 44 px tap area (they were 27 px tall); the label does not move.

### Updating from 1.0.0

1. In Online Store > Themes, duplicate your current Alwasiti theme as a backup.
2. Upload the new zip (Add theme > Upload zip file). It arrives unpublished.
3. Copy your settings into the new copy (or use Customize > Theme actions to compare). In **Theme settings > Brand**, choose a **Favicon** (a square image, at least 180 x 180 px) and a **Default share image** (1200 x 630 px).
4. Check a product page in every language, then publish.

---

## التحديث 1.0.1 (26 نوفمبر 2026)

تحديث صغير بعد مراجعة صاحب المتجر لمتجر الواسطي التجريبي في 26 نوفمبر 2026. التصميم لم يتغير.

### أُضيف

- **أيقونة الموقع وأيقونة الشاشة الرئيسية.** إعداد **العلامة > أيقونة الموقع** يظهر الآن أيقونةً للمتصفح بمقاس 32 بكسل وأيقونةً للشاشة الرئيسية في الهواتف بمقاس 180 بكسل (وفي صفحة كلمة المرور أيضًا).
- **العلامة > صورة المشاركة الافتراضية** (إعداد جديد، 1200 × 630 بكسل). لكل صفحة الآن صورة عند المشاركة: صورة الصفحة نفسها للمنتجات والمجموعات والمقالات، وإلا صورة المشاركة الافتراضية، وإلا شعار العلامة. السبب: روابط الرئيسية وصفحة من نحن والتواصل والأسئلة الشائعة والسياسات والمجلة كانت تُشارك بلا صورة.
- **البيانات المنظمة:** صفحات المجموعات تصف نفسها بقائمة الأعمال المعروضة، والمجلة بمقالاتها، وكل مقال بكاتبه وتاريخه وصورته. بيانات المنتج ومسار التنقل والمؤسسة والموقع باقية كما هي.

### تغيّر

- **صفحة المنتج:** الجدار يبدأ تحت الترويسة مباشرة والعمل معلّق قرب أعلاه، والصورة الرئيسية لا تتجاوز 62% من ارتفاع الشاشة. السبب: كانت فوق الإطار مساحة فارغة كبيرة فيتأخر ظهور العمل وعنوانه.
- **اسم الخيار وقيمته** (المقاس، الإطار) يفصل بينهما معيّن ذهبي صغير وفاصل حقيقي، والقيمة معزولة لاتجاه النص من اليمين إلى اليسار. السبب: كانا يُقرآن كلمة واحدة («المقاسA4»).

### أُصلح

- الهواتف: عناوين الأعمال تحت الصور في صفحات المجموعات والبحث صارت مساحة لمسها 44 بكسل (كانت 27 بكسل) دون أن تتحرك البطاقة.

### طريقة التحديث من 1.0.0

1. انسخ قالبك الحالي من المتجر الإلكتروني > القوالب كنسخة احتياطية.
2. ارفع الملف المضغوط الجديد، فيصل غير منشور.
3. انقل إعداداتك إلى النسخة الجديدة، واختر في **إعدادات القالب > العلامة** **أيقونة الموقع** (صورة مربعة لا تقل عن 180 × 180 بكسل) و**صورة المشاركة الافتراضية** (1200 × 630 بكسل).
4. راجع صفحة منتج بكل اللغات، ثم انشر القالب.

---

## 1.0.0 (updated 26 November 2026)

1.0.0 was not public yet, so these fixes are folded into the same version number. They come from four store reviews of themes built the same way, and from a full review of the Alwasiti demo store.

### Added

- **Free delivery rule in the cart drawer and on the cart page.** Lapis ink runs along a ruled line to a gold lozenge: "Add $X more for free delivery", then "Your order has free delivery" once the total is reached. It reads a new theme setting, **Cart > Free delivery from**, which should match the free rate in Settings > Shipping and delivery. Reason: shoppers could not see how far they were from free delivery, and the theme texts named an amount that did not match the store rates.
- **Store contact email** theme setting (Brand). Shown on the contact page card and in the footer colophon. Empty by default: then no email line shows and the contact form stays. Reason: the theme vendor's address appeared as the store's address.
- **Sale badge on the product page**, the same rubric badge as on the cards, beside the struck former price. Reason: a reduced price was only announced to screen readers there.
- **Meta description on every template.** When a page has no SEO description, the theme uses the product, collection, article or page text, or a short sentence with the shop name for the cart, search, journal, collections list, policies and 404.
- **BreadcrumbList structured data** on product pages (home, collection, work).
- Arabic names for the frame option and frame colours (الإطار, أسود, بلوط طبيعي, بلا إطار), so translated options keep the frame tiles, the wall view and the dispatch line.

### Changed

- **Delivery is said in one place.** The stock and delivery box under the buy buttons carries the dispatch time, the packing line and the free delivery line with a link to the shipping page. The "Shipping calculated at checkout" line under the price, the Shipping and returns tab and the packing line in the collector notes no longer repeat it. Reason: the same information appeared three or four times on one page, and one of them contradicted the box.
- **Cart lines show the price once**, as the line total (a unit price only appears for more than one copy). Line photos are larger: about 116 px on the cart page and 110 px in the drawer.
- **One badge per card:** Sold out, then Sale, then New. **New** shows for products tagged `new`, or published within the number of days in Product cards > New badge (now 30 by default, 0 = tag only).
- **Short lists stay simple:** no Filter button and no per page choice when a list has fewer than 12 works, and a filter group with only one choice is left out.
- The order note, when Cart note is on, is an open ruled field in the drawer and on the cart page instead of a closed fold.
- The built-in free delivery announcement takes its amount and country from the new setting, and is left out while the setting is empty.

### Fixed

- Gift cards: no stock and delivery box, no shipping line, no Buy it now, no frame tiles, wall view, artwork details, collector notes, product tabs or artist band on the gift card product page, and a gift card is never shown as sold out on a card.
- The frame list on works without a frame option was shown in English on Arabic pages.
- Phones: every visible tap target is at least 44 px (announcement links and buttons, logo, footer and policy links, pills, card swatches, icon, slider, quantity and search buttons, links inside sentences). Reason: many were 14 to 36 px tall.
- Phones: the search hint text fits the large search fields in English and Arabic.
- The contact page card showed the admin name of the menu ("Footer menu"); it now shows "Help and information" in the page language.
- The cart line number sits inside the photo frame instead of being clipped by it. The card and product Sale badge says "Sale" instead of the longer screen reader text.

### Changed: page layouts of its own

Alwasiti's pages are now arranged as a book and a gallery wall, so the store no longer shares its page skeleton with other themes. Reason: the owner's rule that every store is different on every page. All shopper functions stay: filters, sorting, prices, Add to cart, the cart, search, keyboard use, Arabic right to left and 44 px tap targets on phones.

- **Collection: the gallery wall.** The title is wall text at the top, with a small floor sheet (number of works, sort, "Index of works" for the filters) and colour dots. Works hang in rows at their own proportion; when the size is known (`alwasiti.dimensions`), bigger works hang bigger. Each has a museum label with "Acquire" (Add to cart, or Choose a size). Pages are "Previous wall / Next wall". The collection banner, hang and column settings are gone.
- **Product: the exhibition room.** The work hangs alone with its other views as small plates and View on a wall beside them; under it a three-part wall label (label, choices, purchase), then About the work in one reading column, and More by the artist as a catalogue spread. Phones get an Add to cart bar once the purchase part has scrolled away.
- **Menu: a contents spread.** An open book: the table of contents with roman numerals, leaders and the number of works, and the plate of the line in focus. Phones show the contents page. The phone and tablet header shows the name at the start and the word "Contents" at the end.
- **Search: the index.** The search panel is an index page (one ruled field, results in two text columns with leaders, See also, Frequent entries). The search page has an index head and uses the gallery wall.
- **Cart: the invoice.** The cart drawer is a full-screen invoice and the cart page the same invoice at full width: a table of works (edition, size and frame, quantity, price), notes beside the totals.
- **Collections list:** a contents spread with a large plate. **Journal:** a centred feature and masonry folios. **Article:** a manuscript page with pictures and quotes in the margin. **Contact:** a letter with footnotes (the page title and text now come from the contact section). **404:** a wall with a gap where a work is missing. **Footer:** a colophon with all links in one paragraph (the newsletter becomes a "Join the register" link). **Password:** three empty frames and a label.
- **Home:** the opening is one tall wall with the label beside the work; the chapters are book spines on a shelf (new Collection list style "Bookshelf"); new works are a catalogue spread of two works (new Featured collection layout "Catalogue spread", with two work pickers); the work of the week is the work then a three-part label; the newsletter is one closing sentence (new Newsletter layout "Closing sentence").
- **FAQ** has its own template, `page.faq`, so it can change separately from About.

### Updating from an earlier 1.0.0 download

1. In Online Store > Themes, duplicate your current Alwasiti theme as a backup.
2. Upload the new zip (Add theme > Upload zip file). It arrives unpublished.
3. In the new copy, set **Theme settings > Cart > Free delivery from** to the amount of your free shipping rate (leave it empty if you have none), and **Brand > Store contact email** if you want an email line. Copy any other settings you changed, and copy your template changes (or use Customize > Theme actions to compare).
4. The layouts changed on almost every page: if you customised templates, check each page in the editor. Assign the template **page.faq** to your FAQ page (Pages > FAQ > Theme template). The contact template now shows the page title and text inside the contact section.
5. Check the product page, the cart drawer, the cart page, a collection with few products and the contact page in every language, then publish.

---

## التحديث 1.0.0 (26 نوفمبر 2026)

لم يكن الإصدار 1.0.0 منشورًا للعامة بعد، لذلك أُضيفت هذه الإصلاحات إلى الرقم نفسه. مصدرها مراجعات أربعة متاجر لقوالب بُنيت بالطريقة نفسها، ومراجعة كاملة لمتجر الواسطي التجريبي.

### أُضيف

- **شريط التوصيل المجاني في درج السلة وصفحة السلة:** خط لازوردي يمتد نحو معيّن ذهبي، مع عبارة «أضف X لتحصل على توصيل مجاني» ثم «طلبك يشمل التوصيل المجاني». يعتمد على إعداد جديد هو **السلة > التوصيل مجاني ابتداءً من**، ويجب أن يطابق سعر الشحن المجاني في إعدادات الشحن والتوصيل. السبب: لم يكن المتسوق يعرف كم يبقى له، وكانت نصوص القالب تذكر مبلغًا لا يطابق أسعار المتجر.
- إعداد **البريد الإلكتروني للمتجر**. يظهر في بطاقة صفحة التواصل وفي التذييل، ويكون فارغًا في البداية فيبقى نموذج التواصل وحده. السبب: كان عنوان بائع القالب يظهر كأنه عنوان المتجر.
- **شارة التخفيض في صفحة المنتج** بنفس شكل شارة البطاقات، بجانب السعر القديم المشطوب.
- **وصف ميتا لكل القوالب**، مع بدائل من نص المنتج أو المجموعة أو المقال أو الصفحة أو اسم المتجر.
- **بيانات BreadcrumbList المنظَّمة** في صفحات المنتجات.
- أسماء عربية لخيار الإطار وألوانه، فتبقى بطاقات الإطارات وعرض الجدار وسطر الشحن تعمل مع الخيارات المترجمة.

### تغيّر

- **معلومات التوصيل في مكان واحد:** مربع التوفر والتوصيل تحت أزرار الشراء. لم يعد سطر «تُحسب تكلفة الشحن عند الدفع» تحت السعر ولا تبويب الشحن ولا سطر التغليف في ملاحظات المقتني يكررها.
- **يظهر سعر كل سطر في السلة مرة واحدة**، وصور الأسطر أكبر (نحو 116 بكسل في الصفحة و110 في الدرج).
- **شارة واحدة لكل بطاقة:** نفدت الكمية، ثم تخفيض، ثم جديد. تظهر «جديد» للمنتجات التي تحمل الوسم new أو التي نُشرت خلال عدد الأيام المحدد (30 افتراضيًا).
- **القوائم القصيرة أبسط:** لا زر للتصفية ولا اختيار لعدد المنتجات في الصفحة إذا كانت أقل من 12، وتُحذف مجموعة التصفية ذات الخيار الواحد.
- ملاحظة الطلب، عند تفعيلها، حقل مفتوح في الدرج وصفحة السلة.

### أُصلح

- بطاقات الهدايا: لا مربع توصيل ولا سطر شحن ولا زر «اشترِ الآن»، ولا تظهر «نفدت الكمية» على بطاقة الهدية.
- قائمة الإطارات في الأعمال التي لا خيار إطار لها كانت تظهر بالإنجليزية في الصفحات العربية.
- على الهاتف صار كل عنصر يُلمس بحجم 44 بكسل على الأقل، ونص التلميح في حقول البحث يتسع للحقل باللغتين.
- بطاقة صفحة التواصل كانت تعرض الاسم الإداري للقائمة، وصارت تعرض «مساعدة ومعلومات».
- بطاقة الهدية لم تعد تعرض الإطارات أو عرض الجدار أو التفاصيل أو التبويبات أو قسم الفنان.

### تغيّر: تخطيط خاص لكل صفحة

صارت صفحات الواسطي مرتّبة ككتاب وجدار معرض، فلم يعد المتجر يشارك القوالب الأخرى هيكل صفحاتها. السبب: قاعدة المالك أن يختلف كل متجر عن غيره في كل صفحة. بقيت كل وظائف التسوّق: التصفية والترتيب والأسعار والإضافة إلى السلة والسلة والبحث واستخدام لوحة المفاتيح والعربية من اليمين إلى اليسار وأهداف لمس بحجم 44 بكسل على الهاتف.

- **المجموعة: جدار المعرض.** العنوان نصّ على الجدار، وبجانبه ورقة صغيرة فيها عدد الأعمال والترتيب و«فهرس الأعمال» لعوامل التصفية، ثم نقاط الألوان. تُعلَّق الأعمال صفوفًا بنسبها الحقيقية، والأكبر حجمًا يُعلَّق أكبر حين يُعرف المقاس، ولكل عمل بطاقة متحفية فيها «اقتنِ». التنقّل «الجدار السابق / الجدار التالي».
- **المنتج: قاعة العرض.** العمل وحده على الجدار وتحته صور صغيرة و«عرض على جدار»، ثم بطاقة من ثلاثة أجزاء (البطاقة، الخيارات، الشراء)، ثم «عن العمل» في عمود قراءة واحد، و«المزيد من الفنان» صفحتي كتالوج. وعلى الهاتف شريط «أضف إلى السلة» بعد تجاوز جزء الشراء.
- **القائمة: صفحتا فهرس.** كتاب مفتوح: جدول المحتويات بالأرقام وخطوط النقاط وعدد الأعمال، ولوحة السطر المحدّد. على الهاتف والجهاز اللوحي يظهر الاسم في البداية وكلمة «الفهرس» في النهاية.
- **البحث: الفهرس.** لوحة البحث صفحة فهرس بحقل مسطّر ونتائج في عمودين، وصفحة النتائج برأس فهرس وجدار المعرض.
- **السلة: الفاتورة.** درج السلة فاتورة بملء الشاشة، وصفحة السلة الفاتورة نفسها بعرض الصفحة: جدول الأعمال (الإصدار، المقاس والإطار، الكمية، السعر)، والملاحظات بجانب المجموع.
- **قائمة المجموعات** صفحتا فهرس مع لوحة كبيرة. **اليوميات** مقال رئيسي في الوسط وأوراق في أعمدة. **المقال** صفحة مخطوطة والصور والاقتباسات في الهامش. **التواصل** رسالة مع حواشٍ. **صفحة 404** جدار فيه مكان عمل مفقود. **التذييل** خاتمة كتاب والروابط كلها في فقرة واحدة. **كلمة المرور** ثلاثة إطارات فارغة وبطاقة.
- **الرئيسية:** الافتتاح جدار طويل وبطاقة العمل بجانبه، والفصول كعوب كتب على رف، والأعمال الجديدة صفحتا كتالوج لعملين، وعمل الأسبوع العمل ثم بطاقة من ثلاثة أجزاء، والنشرة جملة ختامية واحدة.
- **الأسئلة الشائعة** لها قالب خاص `page.faq`.

### طريقة التحديث

1. انسخ قالبك الحالي من المتجر الإلكتروني > القوالب كنسخة احتياطية.
2. ارفع الملف المضغوط الجديد، فيصل غير منشور.
3. في النسخة الجديدة اضبط **إعدادات القالب > السلة > التوصيل مجاني ابتداءً من** على مبلغ الشحن المجاني لديك (أو اتركه فارغًا)، و**البريد الإلكتروني للمتجر** إن أردت، وانقل إعداداتك وتعديلاتك الأخرى.
4. تغيّر تخطيط معظم الصفحات: إن عدّلت القوالب فراجع كل صفحة في المحرّر، واختر القالب **page.faq** لصفحة الأسئلة الشائعة.
5. راجع صفحة المنتج ودرج السلة وصفحة السلة ومجموعة قليلة المنتجات وصفحة التواصل بكل اللغات، ثم انشر القالب.
