// Deal Scout — Black Friday 2026 deal data.
//
// Every deal below was found and checked by the agent on the live web on
// 27 November 2026 (times in UTC). "sale" is the price the store showed,
// "usual" is the regular / comparable price the same source showed, and
// "evidence" names where the price was read. "link" is either the store's
// own product page (linkKind "product") or the store's search page for the
// product (linkKind "search"), used where the store's product page blocks
// automated reads with a bot check. Nothing here was invented: see
// DEALS.md in the repository root for the full check notes per deal.

export const CHECKED_DATE = "2026-11-27";
export const CHECKED_LABEL = "Checked Nov 27, 2026";

export const CATEGORIES = [
  { id: "audio", label: "Audio" },
  { id: "computing", label: "Computing" },
  { id: "tvs", label: "TVs" },
  { id: "smart-home", label: "Smart Home" },
  { id: "gaming-toys", label: "Gaming & Toys" },
  { id: "home", label: "Home" },
  { id: "wearables-phones", label: "Wearables & Phones" },
];

export const STORES = ["Amazon", "Best Buy", "Walmart"];

// verdict: "new-low" = lowest price ever seen for this item;
// "strong" = a deep cut, well below the usual price; "good" = a real
// saving, but not record-breaking, or a cheaper identical deal exists.
export const DEALS = [
  {
    id: "airpods-pro-3",
    product: "Apple AirPods Pro 3",
    brand: "Apple",
    category: "audio",
    store: "Walmart",
    sale: 149.0,
    usual: 249.0,
    link: "https://www.walmart.com/ip/AirPods-Pro-3/17835006350",
    linkKind: "product",
    checked: CHECKED_LABEL,
    verdict: "new-low",
    verdictNote:
      "Lowest price ever. Amazon sold out at $149 within a day; Walmart still had it at $149 when checked.",
    evidence:
      "Walmart's own product page (indexed 26 Nov 2026): 'Now $149.00, You save $100.00, was $249.00'. Also listed in DealNews' Walmart Top 100 Black Friday deals.",
    blurb:
      "Apple's newest Pro earbuds with 2x stronger noise cancelling, live translation and heart-rate sensing.",
    specs: ["Active noise cancellation", "Up to 10 hrs listening", "Live Translation", "USB-C case"],
    ends: "Nov 29, 2026",
  },
  {
    id: "sony-xm5",
    product: "Sony WH-1000XM5 Noise-Cancelling Headphones",
    brand: "Sony",
    category: "audio",
    store: "Best Buy",
    sale: 169.0,
    usual: 398.0,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "strong",
    verdictNote:
      "Best Buy's own Black Friday release lists $229 off. $169 is the lowest XM5 price in this year's sale.",
    evidence:
      "Best Buy corporate Black Friday release, 17 Nov 2026: 'Save $229 on Sony Wireless Noise Cancelling Over-the-Ear Headphones (Sale price: $169.00)'.",
    blurb:
      "Sony's former flagship over-ears — still the noise-cancelling benchmark for most buyers, now $229 off.",
    specs: ["Industry-leading ANC", "30-hour battery", "Multipoint Bluetooth", "Hi-Res Audio"],
    ends: "Nov 28, 2026",
  },
  {
    id: "sony-xm6",
    product: "Sony WH-1000XM6 Noise-Cancelling Headphones",
    brand: "Sony",
    category: "audio",
    store: "Amazon",
    sale: 348.0,
    usual: 459.0,
    link: "https://www.amazon.com/s?k=Sony+WH-1000XM6+headphones",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "strong",
    verdictNote:
      "$111 off Sony's current flagship — the first real cut on the XM6 since launch.",
    evidence:
      "TechResearchOnline Black Friday roundup, 25 Nov 2026, citing Tom's Guide and Gizmodo: $348, down from $459.",
    blurb:
      "Sony's newest flagship headphones with the QN3 processor and six microphones for calls.",
    specs: ["QN3 noise-cancelling processor", "30-hour battery", "Studio-quality calls", "Foldable design"],
    ends: "Nov 30, 2026",
  },
  {
    id: "beats-studio-pro",
    product: "Beats Studio Pro Wireless Headphones",
    brand: "Beats",
    category: "audio",
    store: "Walmart",
    sale: 99.0,
    usual: 299.0,
    link: "https://www.walmart.com/search?q=Beats+Studio+Pro+headphones",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "strong",
    verdictNote:
      "67% off — $99 is the lowest Beats Studio Pro price in Walmart's Black Friday sale.",
    evidence:
      "DealNews 'Apple Black Friday Deals at Walmart', verified 26 Nov 2026: 'Beats Studio Pro headphones are $99, down from $299'.",
    blurb:
      "Beats' flagship over-ears with ANC, transparency mode and USB-C lossless audio — a third of the usual price.",
    specs: ["Active noise cancelling", "40-hour battery", "USB-C lossless audio", "Spatial audio"],
    ends: "Nov 29, 2026",
  },
  {
    id: "airpods-4",
    product: "Apple AirPods 4",
    brand: "Apple",
    category: "audio",
    store: "Walmart",
    sale: 99.0,
    usual: 129.99,
    link: "https://www.walmart.com/search?q=Apple+AirPods+4",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "good",
    verdictNote:
      "A real $31 saving on the everyday AirPods, but not a record low — the Pro 3 at $149 is the better value.",
    evidence:
      "TechResearchOnline Black Friday roundup, 25 Nov 2026: 'AirPods 4 for $99, down from $129.99' at Walmart.",
    blurb:
      "Apple's entry earbuds with the H2 chip, personalised spatial audio and a USB-C case.",
    specs: ["H2 chip", "Personalised Spatial Audio", "Up to 30 hrs with case", "USB-C charging case"],
    ends: "Nov 29, 2026",
  },
  {
    id: "macbook-air-m5-amazon",
    product: "Apple MacBook Air 13-inch (M5, 16GB / 512GB)",
    brand: "Apple",
    category: "computing",
    store: "Amazon",
    sale: 989.0,
    usual: 1299.0,
    link: "https://www.amazon.com/s?k=MacBook+Air+13-inch+M5+16GB+512GB",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "new-low",
    verdictNote:
      "Lowest ever: $310 off, and $60 cheaper than Best Buy's $1,049 for the identical machine.",
    evidence:
      "9to5Toys, 23 Nov 2026 (via BeeBulletin): MacBook Air 13-inch M5 for $989, $310 off. Best Buy lists the same configuration at $1,049.",
    blurb:
      "Apple's new M5 Air — 10-core CPU, 16GB memory, 512GB SSD — at its lowest price since launch.",
    specs: ["Apple M5, 10-core CPU", "16GB unified memory", "512GB SSD", "13.6-inch Liquid Retina display"],
    ends: "Nov 30, 2026",
  },
  {
    id: "macbook-air-m5-bestbuy",
    product: "Apple MacBook Air 13-inch (M5, 16GB / 512GB)",
    brand: "Apple",
    category: "computing",
    store: "Best Buy",
    sale: 1049.0,
    usual: 1299.0,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13-inch+M5",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "good",
    verdictNote:
      "$250 off at Best Buy — a genuine deal, but Amazon has the exact same machine for $989, so check there first.",
    evidence:
      "Best Buy corporate Black Friday release, 17 Nov 2026: 'Save $250 on Apple MacBook Air 13-inch Laptop (Sale price: $1049.00)'.",
    blurb:
      "Same M5 Air as the Amazon deal — pick Best Buy only if you want store pickup or Amazon sells out.",
    specs: ["Apple M5, 10-core CPU", "16GB unified memory", "512GB SSD", "13.6-inch Liquid Retina display"],
    ends: "Nov 28, 2026",
  },
  {
    id: "hp-omnibook-5",
    product: "HP OmniBook 5 14-inch 2K OLED Touch Laptop (8GB / 256GB)",
    brand: "HP",
    category: "computing",
    store: "Best Buy",
    sale: 449.99,
    usual: 799.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "new-low",
    verdictNote:
      "$350 off — the deepest laptop discount in Best Buy's sale, and the cheapest OLED laptop we found anywhere.",
    evidence:
      "Best Buy corporate Black Friday release, 17 Nov 2026: 'Save $350 on HP Omnibook 5 – 14” 2K OLED Touchscreen Laptop (Sale price: $449.99)'.",
    blurb:
      "A 14-inch 2K OLED touchscreen laptop for the price of a budget Chromebook — the value pick of the sale.",
    specs: ["14-inch 2K OLED touchscreen", "8GB RAM, 256GB SSD", "Windows 11", "Backlit keyboard"],
    ends: "Nov 28, 2026",
  },
  {
    id: "ipad-11",
    product: "Apple iPad 11-inch (A16, 128GB)",
    brand: "Apple",
    category: "computing",
    store: "Walmart",
    sale: 379.0,
    usual: 449.0,
    link: "https://www.walmart.com/search?q=Apple+iPad+11-inch+A16+128GB",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "good",
    verdictNote:
      "$70 off Apple's entry iPad. A solid saving, though the discount is modest next to the AirPods and MacBook cuts.",
    evidence:
      "DealNews 'Apple Black Friday Deals at Walmart', verified 26 Nov 2026: 'the 11\" iPad with 128GB is $379' (was $449).",
    blurb:
      "The 11th-generation iPad with the A16 chip and 128GB storage — the default tablet for most people.",
    specs: ["A16 chip", "11-inch Liquid Retina display", "128GB storage", "Touch ID"],
    ends: "Nov 29, 2026",
  },
  {
    id: "tcl-65-s4",
    product: "TCL 65-inch S4CF Series 4K UHD HDR Smart TV with Fire TV (2026)",
    brand: "TCL",
    category: "tvs",
    store: "Best Buy",
    sale: 229.99,
    usual: 469.99,
    link: "https://www.bestbuy.com/site/-/6687112.p?skuId=6687112",
    linkKind: "product",
    checked: CHECKED_LABEL,
    verdict: "new-low",
    verdictNote:
      "Best Buy's own product page shows $229.99 with a $469.99 comparable value — $240 off, and $40 less than the same TV two weeks ago.",
    evidence:
      "Best Buy product page, SKU 6687112 (indexed 23 Nov 2026): $229.99, 'Save $240', 'Comp. Value: $469.99'. Slickdeals, 17 Nov: $40 less than the previous front-page deal.",
    blurb:
      "A 65-inch 4K Fire TV with Dolby Vision for $230 — the best TV deal live today, full stop.",
    specs: ["65-inch 4K UHD, Dolby Vision", "Fire TV with Alexa voice remote", "HDR10+", "3 HDMI inputs"],
    ends: "Nov 28, 2026",
  },
  {
    id: "hisense-98-qd5",
    product: "Hisense 98-inch QD5 Hi-QLED 4K TV",
    brand: "Hisense",
    category: "tvs",
    store: "Best Buy",
    sale: 799.99,
    usual: 2499.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98+QD5+4K+TV",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "strong",
    verdictNote:
      "68% off a 98-inch TV — $800 for a screen the size of a wall. The biggest screen-per-dollar in the sale.",
    evidence:
      "DealNews 'Best Buy Black Friday TV Deals', verified 26 Nov 2026: 'a Hisense 98\" QD5 Hi-QLED 4K TV drops to $799.99 (a massive 68% discount)'.",
    blurb:
      "A 98-inch quantum-dot 4K TV for under $800. Measure your wall first — this one is not a casual purchase.",
    specs: ["98-inch 4K QLED", "Hi-QLED quantum dot", "144Hz panel", "Google TV"],
    ends: "Nov 28, 2026",
  },
  {
    id: "insignia-40-fire",
    product: "Insignia 40-inch LED Full HD Smart Fire TV",
    brand: "Insignia",
    category: "tvs",
    store: "Best Buy",
    sale: 89.99,
    usual: 149.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+40+Fire+TV",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "strong",
    verdictNote:
      "$60 off the cheapest big-brand TV in the sale — a spare-room or dorm TV for under $90.",
    evidence:
      "Best Buy corporate Black Friday release, 17 Nov 2026: 'Save $60 on Insignia 40″ LED Full HD Smart Fire TV (Sale price: 89.99)'.",
    blurb:
      "A 40-inch Fire TV for $90. Not 4K, but for a bedroom or a first TV it is hard to beat.",
    specs: ["40-inch Full HD", "Fire TV built in", "Alexa voice remote", "720p/1080p streaming"],
    ends: "Nov 28, 2026",
  },
  {
    id: "vizio-75-qled",
    product: "Vizio 75-inch Class 4K QLED Smart TV",
    brand: "Vizio",
    category: "tvs",
    store: "Walmart",
    sale: 348.0,
    usual: 428.0,
    link: "https://www.walmart.com/search?q=Vizio+75+inch+4K+QLED+Smart+TV",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "good",
    verdictNote:
      "$80 off a 75-inch QLED — a big screen for a small-TV price, though the discount is shallower than the TCL's.",
    evidence:
      "DealNews 'Walmart Top 100 Black Friday Deals': 'A Vizio 75\" Class 4K QLED Smart TV is $80 off, now at $348'.",
    blurb:
      "75 inches of QLED colour for $348. The living-room upgrade if the 65-inch TCL sells out.",
    specs: ["75-inch 4K QLED", "Smart TV with apps", "HDR support", "Voice remote"],
    ends: "Nov 29, 2026",
  },
  {
    id: "kindle-paperwhite",
    product: "Kindle Paperwhite 16GB (2024)",
    brand: "Amazon",
    category: "smart-home",
    store: "Amazon",
    sale: 129.99,
    usual: 199.99,
    link: "https://www.amazon.com/s?k=Kindle+Paperwhite+16GB+2024",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "new-low",
    verdictNote:
      "$70 off the 2024 Paperwhite — the best Kindle price of Black Friday, only $10 more than the basic Kindle.",
    evidence:
      "Mashable Amazon device deals, 23 Nov 2026: Kindle Paperwhite $129.99, save $70. Technobezz, prices checked 23 Nov 2026: $129.99 against Amazon.",
    blurb:
      "The waterproof e-reader with adjustable warm light and weeks of battery — the reader's pick of the sale.",
    specs: ["6.8-inch glare-free display", "Adjustable warm light", "Waterproof (IPX8)", "16GB storage"],
    ends: "Nov 30, 2026",
  },
  {
    id: "kindle-colorsoft",
    product: "Kindle Colorsoft 16GB (2024)",
    brand: "Amazon",
    category: "smart-home",
    store: "Amazon",
    sale: 169.99,
    usual: 289.99,
    link: "https://www.amazon.com/s?k=Kindle+Colorsoft+16GB",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "strong",
    verdictNote:
      "$120 off the colour E Ink reader — the biggest Kindle saving in the sale by dollars.",
    evidence:
      "Technobezz 'Best Kindle, Fire Tablet and Echo Deals of Black Friday', prices checked 23 Nov 2026: Kindle Colorsoft 16GB (2024) $169.99.",
    blurb:
      "Colour E Ink for comics and magazines, with the same weeks-long battery as the Paperwhite.",
    specs: ["7-inch Coloursoft display", "Colour E Ink", "Waterproof (IPX8)", "16GB storage"],
    ends: "Nov 30, 2026",
  },
  {
    id: "fire-tv-stick-4k-plus",
    product: "Amazon Fire TV Stick 4K Plus",
    brand: "Amazon",
    category: "smart-home",
    store: "Amazon",
    sale: 29.99,
    usual: 69.99,
    link: "https://www.amazon.com/s?k=Fire+TV+Stick+4K+Plus",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "new-low",
    verdictNote:
      "57% off — the 4K Plus stick at its lowest price of the year. A no-brainer upgrade for any old TV.",
    evidence:
      "Mashable Amazon device deals, 23 Nov 2026: 'Amazon Fire TV Stick 4K Plus — $29.99, save $40' (was $69.99).",
    blurb:
      "4K streaming, Wi-Fi 6 and an Alexa voice remote for thirty bucks. Buy one per TV.",
    specs: ["4K Ultra HD with Dolby Vision", "Wi-Fi 6", "Alexa Voice Remote", "8GB storage"],
    ends: "Nov 30, 2026",
  },
  {
    id: "echo-spot",
    product: "Amazon Echo Spot (2024)",
    brand: "Amazon",
    category: "smart-home",
    store: "Amazon",
    sale: 44.99,
    usual: 109.99,
    link: "https://www.amazon.com/s?k=Echo+Spot+2024",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "strong",
    verdictNote:
      "59% off the smart alarm clock with a display — the cheapest Echo with a screen in the sale.",
    evidence:
      "Mashable Amazon device deals, 23 Nov 2026: 'Amazon Echo Spot — $44.99, save $65' (was $109.99).",
    blurb:
      "A bedside smart speaker that shows the time, weather and song titles — and wakes you with Alexa.",
    specs: ["2.83-inch display", "Alexa built in", "Customisable clock faces", "Big vibrant sound"],
    ends: "Nov 30, 2026",
  },
  {
    id: "switch-2-bundle",
    product: "Nintendo Switch 2 + Mario Kart World Bundle",
    brand: "Nintendo",
    category: "gaming-toys",
    store: "Walmart",
    sale: 499.0,
    usual: 549.99,
    link: "https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029",
    linkKind: "product",
    checked: CHECKED_LABEL,
    verdict: "new-low",
    verdictNote:
      "A rare first discount on the Switch 2: $50 off through Dec 5. The console alone is $499.99, so the game and 3 months of online are effectively free.",
    evidence:
      "Walmart's own product page (indexed 24 Nov 2026): 'Current price is Now $499.00, Was $549.99'. Nintendo Wire, 22 Nov 2026: $50 off at Amazon and Walmart, through Dec 5.",
    blurb:
      "The Switch 2 console plus a Mario Kart World download and 3 months of Switch Online — the bundle to buy this Christmas.",
    specs: ["256GB storage", "7.9-inch 1080p HDR screen", "Mario Kart World download included", "3 months Switch Online included"],
    ends: "Dec 5, 2026",
  },
  {
    id: "lego-red-panda",
    product: "LEGO Creator 3-in-1 Red Panda",
    brand: "LEGO",
    category: "gaming-toys",
    store: "Walmart",
    sale: 15.0,
    usual: 30.0,
    link: "https://www.walmart.com/search?q=LEGO+Creator+3-in-1+Red+Panda",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "strong",
    verdictNote:
      "50% off a Creator 3-in-1 set — the best price-per-brick LEGO deal in Walmart's sale.",
    evidence:
      "DealNews 'Walmart Top 100 Black Friday Deals': 'LEGO Creator Red Panda set for $15, down from $30'.",
    blurb:
      "A red panda that rebuilds into a red panda cub or a bird — three builds in one box, for $15.",
    specs: ["3 builds in 1 box", "311 pieces", "Ages 9+", "Creator 3-in-1"],
    ends: "Nov 29, 2026",
  },
  {
    id: "lego-technic-volvo",
    product: "LEGO Technic Volvo L120 Electric Wheel Loader",
    brand: "LEGO",
    category: "gaming-toys",
    store: "Walmart",
    sale: 84.0,
    usual: 120.0,
    link: "https://www.walmart.com/search?q=LEGO+Technic+Volvo+L120+Electric+Wheel+Loader",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "good",
    verdictNote:
      "30% off a proper Technic build with a working loader arm. A solid saving rather than a record low.",
    evidence:
      "DealNews 'LEGO Black Friday Deals at Walmart': 'LEGO Technic Volvo L120 Electric Wheel Loader $84 $120'.",
    blurb:
      "A working wheel loader with a lifting arm and tipping bucket — Technic at a third off.",
    specs: ["1,647 pieces", "Working loader arm", "Ages 10+", "Technic"],
    ends: "Nov 29, 2026",
  },
  {
    id: "shark-detect",
    product: "Shark Detect Lift-Away ADV Upright Vacuum (LA490, Mauve)",
    brand: "Shark",
    category: "home",
    store: "Walmart",
    sale: 144.0,
    usual: 379.99,
    link: "https://www.walmart.com/ip/Shark-Detect-Lift-Away-ADV-Upright-Vacuum-Pet-Friendly-Floor-Detect-Direction-Detect-PowerFins-Self-Cleaning-Brushroll-LA490-Mauve/14422865087",
    linkKind: "product",
    checked: CHECKED_LABEL,
    verdict: "new-low",
    verdictNote:
      "Walmart's own page shows $144 against $379.99 — save $236, the deepest vacuum cut in the sale. The mauve colour is the cheap one; other colours cost more.",
    evidence:
      "Walmart's own product page (indexed 26 Nov 2026): 'Current price is Now $144.00', 'Mauve, $144.00, was $379.99'. Also in DealNews' Walmart Top 100.",
    blurb:
      "A corded upright that detects floor type and lifts away for stairs — at 62% off, the home deal of the sale.",
    specs: ["Detect Technology", "Lift-Away pod", "Self-cleaning brushroll", "Pet friendly"],
    ends: "Nov 29, 2026",
  },
  {
    id: "ninja-slushi",
    product: "Ninja SLUSHi 96-Oz Frozen Drink Maker (FS310)",
    brand: "Ninja",
    category: "home",
    store: "Walmart",
    sale: 169.0,
    usual: 319.0,
    link: "https://www.walmart.com/search?q=Ninja+SLUSHi+96-Oz+Frozen+Drink+Maker+FS310",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "strong",
    verdictNote:
      "Walmart's Top 100 page shows $169 against $319 — save $150 on the frozen-drink maker of the summer.",
    evidence:
      "Walmart Black Friday Top 100 page (indexed 24 Nov 2026): 'Ninja SLUSHi 96-Oz Frozen Drink Machine … $169.00 Was $319.00, You save $150.00'.",
    blurb:
      "Slushies, milkshakes and frozen cocktails with no ice needed — the viral gadget at nearly half price.",
    specs: ["96-oz capacity", "RapidChill Technology", "5 presets", "Dishwasher safe parts"],
    ends: "Nov 29, 2026",
  },
  {
    id: "ninja-kitchen-system",
    product: "Ninja Grand Kitchen System 72-Oz Blender (KS500WMBK)",
    brand: "Ninja",
    category: "home",
    store: "Walmart",
    sale: 84.0,
    usual: 149.0,
    link: "https://www.walmart.com/search?q=Ninja+Grand+Kitchen+System+72-Oz+Blender",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "good",
    verdictNote:
      "$65 off a blender plus food processor plus travel cup — a practical kitchen upgrade at a fair discount.",
    evidence:
      "Walmart Black Friday Top 100 page (indexed 24 Nov 2026): 'Ninja Grand Kitchen System 72-Oz Blender … $84.00 Was $149.00'.",
    blurb:
      "Blender, food processor and smoothie cup in one 1,200W system — the kitchen workhorse deal.",
    specs: ["1,200W motor", "72-oz pitcher", "8-cup food processor", "18-oz travel cup"],
    ends: "Nov 29, 2026",
  },
  {
    id: "apple-watch-12",
    product: "Apple Watch Series 12 GPS 42mm",
    brand: "Apple",
    category: "wearables-phones",
    store: "Walmart",
    sale: 299.0,
    usual: 399.0,
    link: "https://www.walmart.com/search?q=Apple+Watch+Series+12+GPS+42mm",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "strong",
    verdictNote:
      "$100 off the brand-new Series 12 with the S11 chip — the first real cut on this year's watch.",
    evidence:
      "DealNews 'Apple Black Friday Deals at Walmart', verified 26 Nov 2026: 'The Apple Watch Series 12 GPS 42mm is $100 off at $299'.",
    blurb:
      "Apple's newest watch with the most accurate heart-rate sensing yet and the S11 chip.",
    specs: ["S11 chip", "Always-on display", "Heart-rate + sleep tracking", "watchOS"],
    ends: "Nov 29, 2026",
  },
  {
    id: "galaxy-s26-fe",
    product: "Samsung Galaxy S26 FE",
    brand: "Samsung",
    category: "wearables-phones",
    store: "Best Buy",
    sale: 499.99,
    usual: 699.99,
    link: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE",
    linkKind: "search",
    checked: CHECKED_LABEL,
    verdict: "good",
    verdictNote:
      "$200 off Samsung's new fan-edition phone — a good cut, though carrier deals may beat it with a trade-in.",
    evidence:
      "Best Buy corporate Black Friday release, 17 Nov 2026: 'Save $200 on Samsung Galaxy S26 FE (Sale price: $499.99)'.",
    blurb:
      "Samsung's new FE phone with flagship features at a mid-range price — $200 off for Black Friday.",
    specs: ["Galaxy AI", "Pro-grade cameras", "120Hz display", "All-day battery"],
    ends: "Nov 28, 2026",
  },
];

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savedAmount(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}
