/**
 * ─────────────────────────────────────────────────────────────
 *  BABA JEWELLERS — SITE CONFIGURATION
 *  Every editable detail of the website lives in this file.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Baba Jewellers",
  tagline: "Where Trust Meets Tradition",
  url: "https://babajewellers.co.in",
  phoneDisplay: "+91 96071 76437",
  phoneE164: "+919607176437",
  whatsappNumber: "919607176437",
  whatsappMessage:
    "Hello Baba Jewellers, I would like to enquire about your jewellery collection.",
  establishedDate: "9 June 2008",
  establishedYear: 2008,
  founder: "Mr. Santosh Tiwari",
  businessHours: "8:30 AM – 9:00 PM, all days",
  /**
   * Formspree endpoint for the enquiry form.
   * Keep this in sync with the active form at https://formspree.io.
   */
  formEndpoint: "https://formspree.io/f/mpqveyvp",
  instagram:
    "https://www.instagram.com/babajewellersofficial?igsh=MW51dXJiaXZ0bXBkdg==",
  /**
   * WhatsApp channel where the day's gold rate is posted every morning.
   *
   * This is the one asset that earns a REPEAT visit. Nobody opens a
   * jeweller's website twice a year, but people check the gold rate daily
   * while they are saving towards a wedding purchase — and a channel
   * follower is reached without depending on Google ranking us that day.
   *
   * A channel, not a broadcast list: people subscribe themselves, there are
   * no numbers to collect or maintain, and nobody can reply into the shop's
   * inbox. That is why it sits alongside the 1:1 WhatsApp link rather than
   * replacing it — following is passive, messaging is a real enquiry.
   */
  whatsappChannel: "https://whatsapp.com/channel/0029VbEJ7wx3LdQXvkukU132",
};

export type Store = {
  id: string;
  label: string;
  line1: string;
  line2: string;
  city: string;
  note: string;
  callDisplay: string;
  callE164: string;
  whatsappDisplay: string;
  whatsappNumber: string;
  /** Schema.org display name for this specific branch. */
  schemaName: string;
  /** Exact coordinates from Google Maps. null until the owner supplies them. */
  geo: { lat: number; lng: number } | null;
  /** Google Business Profile URL. null until the profile is claimed. */
  gbpUrl: string | null;
  /** When this branch opened. null when only the year is known. */
  foundingDate: string | null;
};

export const stores: Store[] = [
  {
    id: "karanje",
    label: "The Original Store — Since 2008",
    line1: "Shop No. 13, Karanje Complex",
    line2: "Pune–Nagar Road, Shikrapur",
    city: "Pune, Maharashtra 412208",
    note: "Where our journey began on 9 June 2008.",
    callDisplay: "+91 73979 65958",
    callE164: "+917397965958",
    whatsappDisplay: "9096082163",
    whatsappNumber: "919096082163",
    schemaName: "Baba Jewellers — Karanje Complex, Shikrapur",
    /* Plus code M4WQ+3G Shikrapur (full: 7JCPM4WQ+3G), supplied by the owner
       9 Nov 2026 and decoded here. Lands 6 m from the Google Maps listing
       currently named "Baba Jwellers" at Chok, Shikrapur — which is how we
       confirmed that listing is this branch. */
    geo: { lat: 18.6951875, lng: 74.1388125 },
    /* ⚠ NEEDED: this branch's own Google Business Profile share link.
       Both branches are real and separately listed, so each needs its own
       `sameAs`. Without it Google has no way to connect this address to
       the site. */
    gbpUrl: null,
    foundingDate: "2008-06-09",
  },
  {
    id: "baba-complex",
    label: "Our New Chapter — Since 2023",
    line1: "Baba Complex",
    line2: "Shikrapur–Talegaon Dhamdhere Road, Shikrapur",
    city: "Pune, Maharashtra 412208",
    note: "Opened 22 October 2023 to serve you even better.",
    callDisplay: "+91 85301 75311",
    callE164: "+918530175311",
    whatsappDisplay: "8379985958",
    whatsappNumber: "918379985958",
    schemaName: "Baba Jewellers — Baba Complex, Shikrapur",
    /* Plus code M4PQ+XF Talegaon Dhamdhere (full: 7JCPM4PQ+XF), supplied by
       the owner 9 Nov 2026. Lands 6 m from the Maps listing that already
       carries the website link and the +91 96071 76437 number. */
    geo: { lat: 18.6874375, lng: 74.1386875 },
    /* Owner-supplied share link, 2 Sep 2026. Resolves to the Google
       listing titled "Baba jewellers Talegaon Dhamdhere" (kgmid
       /g/11wpzpkksr), which is this branch — Baba Complex sits on the
       Shikrapur–Talegaon Dhamdhere road. Emitted as `sameAs`, which is
       what tells Google the website and the Business Profile are one
       entity rather than two unrelated things mentioning the same name. */
    gbpUrl: "https://share.google/wOrhT7zmMp1OtpGG5",
    foundingDate: null,
  },
];

export const mapsLinkFor = (store: Store) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Baba Jewellers, ${store.line1}, ${store.line2}, ${store.city}`
  )}`;

export const telLinkFor = (store: Store) => `tel:${store.callE164}`;

export const whatsappLinkFor = (store: Store) =>
  `https://wa.me/${store.whatsappNumber}?text=${encodeURIComponent(
    site.whatsappMessage
  )}`;

export const whatsappLink = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  site.whatsappMessage
)}`;

export const telLink = `tel:${site.phoneE164}`;

/** Towns and villages the stores realistically serve — used for schema areaServed. */
export const areaServed = [
  "Shikrapur",
  "Shirur",
  "Ranjangaon",
  "Talegaon Dhamdhere",
  "Sanaswadi",
  "Wagholi",
  "Kendur",
  "Pune",
];

/** Product categories carried, used for schema hasOfferCatalog. */
export const offerCatalog = [
  "Bridal Jewellery Sets",
  "Gold Necklaces and Chokers",
  "Mangalsutra",
  "Bangles",
  "Earrings and Jhumkas",
  "Rings",
  "Silver Jewellery",
];

/* ── Running offers (the sliding banners under the hero) ──────
   NOT to be confused with `offerCatalog` above, which is the list of
   product categories used for schema hasOfferCatalog.

   Each entry is one of the shop's own printed ad creatives plus a plain
   text version of the same claim. The text is not decoration: the banner
   is an image with the offer baked into it, so without `headline` the
   offer is invisible to Google and to screen readers, and unreadable on a
   narrow phone where a 3:1 banner is only ~125px tall.

   `validTill` is an ISO date. Expired offers are dropped at BUILD time —
   which is fine here because the daily rates workflow commits to main
   every morning and that redeploys the site, so an expired banner
   disappears within a day. Set to null for an offer with no end date.  */
/** One banner pair: the 3:1 wide version and its 2:1 re-layout. */
export type OfferCreative = { image: string; imageMobile: string; alt: string };

export type Offer = {
  id: string;
  /** Banner creative, 3:1. Lives in public/offers/. */
  image: string;
  /** The same offer re-laid-out for narrow screens, 2:1. A 3:1 banner is
      only ~125px tall on a 375px phone, which leaves the text baked into
      the artwork unreadable; this is a separate creative, not a crop, so
      nothing is lost. Served below 640px. */
  imageMobile: string;
  /** Full description of the banner for screen readers. */
  alt: string;
  /** The offer in Marathi, as printed on the banner. */
  headlineMr: string;
  /** The same offer in English. */
  headline: string;
  /** ISO date, or null for no end date. */
  validTill: string | null;
  /**
   * Expire on `validTill`, but do not PRINT the date anywhere a visitor
   * reads it — not on /offers/, not in the page description.
   *
   * The offer still disappears on its own at build time on that date;
   * this only suppresses the countdown. Asked for 26 Dec 2026: the shop
   * would rather not advertise a deadline it might extend.
   *
   * The schema's `validThrough` KEEPS the real date. It is a factual
   * machine-readable claim about when the offer ends, it is true, and
   * removing it to match the visible copy would mean telling search
   * engines less than we know for no gain.
   */
  hideValidTill?: boolean;
  /**
   * Extra creatives for the SAME offer, shown alongside the primary one
   * rather than instead of it.
   *
   * Different from `seasonal`, which SWAPS the artwork for a festival.
   * This shows both: the homepage strip gets one slide per creative, and
   * /offers/ stacks them under the one offer. Still one Offer in the
   * schema and one entry in the list — two pictures of one deal, not two
   * deals. Each needs its own 3:1 and 2:1 pair for the same reason the
   * primary does.
   */
  alsoShow?: OfferCreative[];
  /**
   * Festival or occasion this offer belongs to — "Diwali", "Dussehra".
   *
   * Exists for search, not decoration. Festival demand is a three-week
   * spike that disappears, and an evergreen title like "Gold & Silver
   * Jewellery Offers" matches nobody typing "diwali offer jewellery
   * shikrapur". When an occasion offer is live, /offers/ puts its name in
   * the title, the h1 and the description; when it expires the page
   * reverts to evergreen on the next build with no one touching it.
   *
   * `occasionMr` is the Marathi form. Not optional in practice: the
   * Marathi rate query converts at 8.4% against 1.2% for its English
   * equivalent, which is the clearest signal in this site's Search
   * Console that local searches happen in Marathi.
   */
  occasion?: string;
  occasionMr?: string;
  /**
   * Last day the OCCASION is worth naming — which is not the last day the
   * offer runs.
   *
   * Measured 10 Nov 2026: the offers page title still read "Diwali Offers
   * on Gold Jewellery in Shikrapur" two days after Diwali, because the
   * occasion was driving the title until `validTill` (16 Nov). Nobody
   * searches "Diwali offers" on the 10th — the page was advertising a
   * finished festival while the actual hook, 6% making charges, sat
   * second in the description and past Google's character cut.
   *
   * Set this to the festival date. The offer keeps running; it just stops
   * being described by a festival that has passed.
   */
  occasionUntil?: string;
  /**
   * Making-charge percentage, when the offer is a making-charge discount.
   *
   * Exists so the rate pages' titles and the price calculator can state
   * the live figure without hardcoding "6%" in six places — the number is
   * read from here and disappears on its own when the offer expires.
   * Absent on offers that are not making-charge discounts (the Diwali
   * draw, for instance), which is also how `makingChargeOffer` below
   * picks the right one out of several running at once.
   */
  makingChargePercent?: number;
  /**
   * Body copy for /offers/. Optional: when absent the page falls back to
   * its making-charges explanation, which fits a straight discount.
   *
   * Needed the moment an offer is NOT a making-charges discount. The
   * Diwali draw proved it — the fallback would have rendered "Applies to
   * buy this Diwali and win a scooter… Making charges are the cost of the
   * craftsmanship, so this is a direct saving on the price you pay",
   * which describes a discount that offer does not give.
   */
  detail?: string;
  /**
   * Festival artwork that temporarily replaces the banner while the offer
   * itself carries on unchanged.
   *
   * This exists so a seasonal creative does NOT become a second offer.
   * Adding Dussehra as its own entry would have put two banners for the
   * same 6% discount in the carousel at once, emitted a duplicate `Offer`
   * into the schema, and listed it twice on /offers/. One offer, swappable
   * artwork, is the honest shape: the terms never changed, only the dress.
   */
  seasonal?: {
    image: string;
    imageMobile: string;
    alt: string;
    /** Last day the festival artwork shows. After this the standard
        banner returns, while `validTill` keeps governing the offer. */
    until: string;
  };
};

const allOffers: Offer[] = [
  {
    /* Diwali Suvarnotsav. Listed first: it is the headline campaign of the
       year and should lead the carousel.

       Its headline leads with the PRIZE DRAW, not the 6%, and that is
       deliberate. The shop confirmed (20 Oct) the making charge is a flat
       6% — the same terms as the offer below — so if both banners opened
       with "6% making charges" a customer would see two near-identical
       promises and reasonably ask which one applied to them. Leading with
       the draw makes the pair read as what they actually are: a discount,
       and a draw you enter by buying.

       The banner reads "६% पासून" (from 6%), which is looser than the real
       terms. Confirmed with the shop rather than assumed — the site says
       "flat 6%" because that is what is honoured at the counter. If the
       artwork is ever reprinted, "फक्त ६%" matches reality better. */
    id: "diwali-suvarnotsav-2026",
    image: "/offers/diwali-suvarnotsav.webp",
    imageMobile: "/offers/diwali-suvarnotsav-mobile.webp",
    alt: "Baba Jewellers Diwali Suvarnotsav — buy gold jewellery at a flat 6% making charge and enter a prize draw for a scooter, refrigerator, television, mobile phone or gold coin. Offer until 16 November 2026.",
    headlineMr: "दिवाळी सुवर्णोत्सव — खरेदी करा आणि जिंका बक्षिसे!",
    headline: "Buy this Diwali and win — scooter, TV, fridge, phone or a gold coin",
    validTill: "2026-11-16",
    occasion: "Diwali",
    occasionMr: "दिवाळी",
    /* Diwali 2026 fell on 8 November. The offer runs to the 16th, but the
       word stops earning clicks the moment the festival is over. */
    occasionUntil: "2026-11-08",
    /* Deliberately vague on the draw mechanics — how entries are counted,
       when it is drawn, how winners are told. We were not given those and
       they must not be invented: a prize draw is a promise, and guessing
       at its rules on the shop's own website is the kind of detail a
       customer later holds them to. Stated plainly, then pointed in
       store. Replace this the moment the real terms are known. */
    detail:
      "Buy gold jewellery at a flat 6% making charge this Diwali and your " +
      "purchase enters our Suvarnotsav draw — prizes include a scooter, a " +
      "refrigerator, a television, a mobile phone and a gold coin. Running " +
      "at both Baba Jewellers showrooms in Shikrapur until 16 November 2026. " +
      "Ask in store for the full draw terms before you buy.",
  },
  {
    id: "gold-making-charges-6-percent",
    image: "/offers/gold-making-charges-6-percent.webp",
    imageMobile: "/offers/gold-making-charges-6-percent-mobile.webp",
    alt: "Baba Jewellers offer — only 6% making charges on all gold jewellery, valid until 15 November 2026.",
    headlineMr: "सोन्याच्या दागिन्यांच्या घडणावळीवर फक्त ६%",
    headline: "Only 6% making charges on all gold jewellery",
    validTill: "2026-11-15",
    makingChargePercent: 6,
    /* Dussehra dress for the same 6% offer. Reverts to the standard
       banner on 22 Oct; the offer itself runs to 15 Nov regardless. */
    seasonal: {
      image: "/offers/dussehra-gold-6-percent.webp",
      imageMobile: "/offers/dussehra-gold-6-percent-mobile.webp",
      alt: "Baba Jewellers Dussehra offer — only 6% making charges on all gold jewellery.",
      until: "2026-10-21",
    },
  },
  {
    id: "silver-making-charges-flat-50",
    image: "/offers/silver-making-charges-flat-50.webp",
    imageMobile: "/offers/silver-making-charges-flat-50-mobile.webp",
    alt: "Baba Jewellers Ganeshotsav offer — flat 50% off making charges on silver jewellery.",
    headlineMr: "चांदीच्या दागिन्यांच्या मेकिंग चार्जेसवर फ्लॅट ५०% सूट",
    headline: "Flat 50% off making charges on silver jewellery",
    // Not printed on the banner; confirmed by the shop on 11 Sep 2026.
    validTill: "2026-09-27",
  },
  {
    id: "rajatdhan-silver-0-percent",
    image: "/offers/rajatdhan-silver-feet.webp",
    imageMobile: "/offers/rajatdhan-silver-feet-mobile.webp",
    alt:
      "Baba Jewellers Rajatdhan offer — 0% making charges on silver jewellery. " +
      "Silver anklets with coloured stones worn with a gold-bordered saree.",
    headlineMr: "चांदीच्या दागिन्यांवर ०% घडणावळ",
    headline: "0% making charges on silver jewellery",
    validTill: "2027-01-26",
    /* Runs out on its own on 26 Jan; the date is not printed. */
    hideValidTill: true,
    alsoShow: [
      {
        image: "/offers/rajatdhan-silver-velvet.webp",
        imageMobile: "/offers/rajatdhan-silver-velvet-mobile.webp",
        alt:
          "Baba Jewellers Rajatdhan offer — 0% making charges on silver " +
          "jewellery. Two stone-set silver anklets on burgundy velvet.",
      },
    ],

    /* NO makingChargePercent — deliberately.
       
       That field feeds the SIX GOLD rate pages' titles and the price
       calculator (see its doc comment above, and locationMetaCtrTest in
       LocationRatePage.tsx). This offer is silver only. Setting
       makingChargePercent: 0 would be picked up by `makingChargeOffer`
       below — typeof 0 === "number" — and would print "0% Off Making" in
       the title of every gold rate page and feed 0% into the gold price
       calculator. That is a false price claim on gold, not a formatting
       bug. The existing Ganeshotsav silver offer above omits it for the
       same reason.

       If a gold making-charge offer starts later, it gets its own entry
       with its own percentage, and `makingChargeOffer` finds that one. */

    /* `detail` rather than the fallback copy: the fallback explains a
       making-charges discount in the abstract, and this one needs to say
       "silver" out loud or a reader lands on it from a gold rate page and
       assumes it applies to gold. */
    detail:
      "Making charges are what you pay for the craftsmanship on top of the " +
      "metal. On silver jewellery, for this offer, there are none — you pay " +
      "the silver rate on the day plus GST, and nothing for the making. " +
      "Applies to silver only; gold is quoted at its usual making charges.",
  },
];

/* Build-time expiry. Compared date-only in IST so an offer lasts through
   the whole of its final day rather than expiring at midnight UTC.

   Do NOT compute this with Intl.DateTimeFormat("en-CA"). It reads as the
   obvious way to get YYYY-MM-DD, and it works on any Node with full ICU —
   including every machine we test on. On a small-icu build, which some CI
   and deploy images still ship, "en-CA" silently falls back to US format
   and returns "10/9/2026". The comparison below then runs
   "2026-09-27" >= "10/9/2026", which is TRUE because "2" sorts after "1",
   so every expired offer survives instead of being dropped.

   That is not hypothetical: the Ganeshotsav silver offer expired
   27 Sep 2026 and was still advertising 50% off on the live site on
   9 Oct, through twelve daily rebuilds, because of exactly this.

   Shifting the epoch and slicing the ISO string has no locale or ICU
   dependency and cannot return anything but YYYY-MM-DD. */
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const TODAY_IST = new Date(Date.now() + IST_OFFSET_MS).toISOString().slice(0, 10);

/* Expiry first, then artwork. Both resolved at build time against the same
   TODAY_IST, so the banner, the /offers/ page and the schema can never
   disagree about which creative is running.

   `seasonal` is dropped from the returned object once resolved — every
   consumer then sees a plain Offer with the correct artwork already
   chosen, and none of them needs to know festivals exist. */
export const offers: Offer[] = allOffers
  .filter((o) => o.validTill === null || o.validTill >= TODAY_IST)
  /* Drop the festival name once the festival is past, so a still-running
     offer stops being titled after a finished occasion. Done here rather
     than on the offers page so every consumer gets the same answer. */
  .map((o) =>
    o.occasionUntil && o.occasionUntil < TODAY_IST
      ? { ...o, occasion: undefined, occasionMr: undefined }
      : o
  )
  .map(({ seasonal, ...offer }) =>
    seasonal && seasonal.until >= TODAY_IST
      ? {
          ...offer,
          image: seasonal.image,
          imageMobile: seasonal.imageMobile,
          alt: seasonal.alt,
        }
      : offer
  );

/**
 * The live making-charge discount, if one is running.
 *
 * Several offers can run at once — the Diwali draw and the 6% discount
 * currently do — so the rate pages need to pick the one that is actually
 * a making-charge figure rather than assuming offers[0]. Returns null
 * when none is live, and every caller must handle that: on 16 Nov this
 * becomes null on its own and the hooks that mention a percentage have
 * to disappear with it rather than advertise a dead offer.
 */
export const makingChargeOffer =
  offers.find((o) => typeof o.makingChargePercent === "number") ?? null;

/* Every creative for one offer, primary first. One picture per entry —
   callers map this rather than reading `image`/`imageMobile` directly, so
   an offer with `alsoShow` renders all of its artwork and one without
   behaves exactly as before. */
export const creativesOf = (o: Offer): OfferCreative[] => [
  { image: o.image, imageMobile: o.imageMobile, alt: o.alt },
  ...(o.alsoShow ?? []),
];

/* ── The six Baba Jewellers promises ────────────────────────── */
export const promises = [
  {
    icon: "hallmark" as const,
    title: "100% BIS Hallmarked Gold",
    text: "Every gold jewellery piece is BIS Hallmarked for guaranteed purity and authenticity.",
  },
  {
    icon: "returns" as const,
    title: "15-Day Returns",
    text: "Easy and hassle-free returns within 15 days, as per our return policy.",
  },
  {
    icon: "pricing" as const,
    title: "Transparent Pricing",
    text: "Clear gold rates, making charges, GST and complete pricing with no hidden costs.",
  },
  {
    icon: "payment" as const,
    title: "Multiple Payment Options",
    text: "Pay conveniently using Cash, UPI, Credit/Debit Cards, EMI and Bank Transfer.",
  },
  {
    icon: "trust" as const,
    title: "Trusted Jewellery Store",
    text: "A trusted destination for premium jewellery, honest service and lasting relationships.",
  },
  {
    icon: "heart" as const,
    title: "Customer Satisfaction",
    text: "Committed to exceptional service and a memorable shopping experience every time.",
  },
];

export type PromiseIcon = (typeof promises)[number]["icon"];

/* ── Collection pieces (public/products/) ───────────────────── */
export type Piece = {
  id: string;
  title: string;
  category: "Necklaces" | "Earrings" | "Bangles" | "Rings" | "Bracelets";
  image: string;
  alt: string;
  tall?: boolean;
};

/* "Bracelets" is its own filter rather than being folded into Bangles.
   The three pieces under it are heavy men's chain bracelets, and a man
   looking for one does not filter by "Bangles" — in Indian retail that
   word means women's. Collapsing the two would hide the only men's
   jewellery on the site behind a label its buyer will never tap. */
export const collectionFilters = [
  "All",
  "Necklaces",
  "Earrings",
  "Bangles",
  "Bracelets",
  "Rings",
] as const;

export const pieces: Piece[] = [
  /* ── Men's bracelets, added 11 Oct 2026 ──────────────────────
     Shot on red satin inside a gold rule, unlike the older pieces which
     sit on maroon velvet. Deliberately listed first: they are the only
     men's jewellery on the site, and Dhanteras (6 Nov) is the one time of
     year men buy gold for themselves. */
  {
    id: "mens-woven-curb-bracelet",
    title: "Mens Bracelet",
    category: "Bracelets",
    image: "/products/12-mens-woven-curb-bracelet.webp",
    alt: "Men's gold bracelet of densely woven links with leaf-cut texturing, engraved tapered end caps and an S-hook clasp",
    tall: true,
  },
  {
    id: "mens-box-link-bracelet",
    title: "Mens Bracelet",
    category: "Bracelets",
    image: "/products/13-mens-box-link-bracelet.webp",
    alt: "Men's gold bracelet of rectangular ribbed panels with round centre studs, linked into a flat band with an S-hook clasp",
  },
  {
    id: "mens-curb-bracelet-faceted",
    title: "Mens Bracelet",
    category: "Bracelets",
    image: "/products/14-mens-curb-bracelet-faceted.webp",
    alt: "Heavy men's gold curb-link bracelet with diamond-cut faceted links, an engraved end cap and an S-hook clasp",
  },

  {
    id: "gold-choker",
    title: "Bridal Gold Choker",
    category: "Necklaces",
    image: "/products/11-gold-choker.webp",
    alt: "Intricately carved gold choker necklace displayed on a maroon velvet box",
    tall: true,
  },
  {
    id: "necklace-set",
    title: "Necklace & Earrings Set",
    category: "Necklaces",
    image: "/products/05-necklace-set.webp",
    alt: "Gold necklace with matching earrings set displayed on a maroon velvet bust",
  },
  {
    id: "chandbali-earrings",
    title: "Pearl Chandbali Earrings",
    category: "Earrings",
    image: "/products/01-earrings.webp",
    alt: "Gold chandbali earrings with pearl drops resting on an earthen bowl",
    tall: true,
  },
  {
    id: "long-necklace",
    title: "Temple Long Necklace",
    category: "Necklaces",
    image: "/products/03-long-necklace.webp",
    alt: "Long gold temple-style necklace arranged on maroon fabric",
  },
  {
    id: "peacock-bangles",
    title: "Peacock Bangles",
    category: "Bangles",
    image: "/products/07-peacock-bangles.webp",
    alt: "Pair of gold bangles with peacock motifs on a maroon backdrop",
  },
  {
    id: "ornate-earrings",
    title: "Ornate Jhumka Earrings",
    category: "Earrings",
    image: "/products/06-ornate-earrings.webp",
    alt: "Ornate gold jhumka earrings photographed on deep maroon velvet",
    tall: true,
  },
  {
    id: "classic-bangles",
    title: "Classic Gold Bangles",
    category: "Bangles",
    image: "/products/02-bangles.webp",
    alt: "Set of classic carved gold bangles stacked on a maroon surface",
  },
  {
    id: "pendant-necklace",
    title: "Pendant Necklace",
    category: "Necklaces",
    image: "/products/08-pendant-necklace.webp",
    alt: "Delicate gold pendant necklace displayed against maroon velvet",
  },
  {
    id: "stone-ring",
    title: "Statement Stone Ring",
    category: "Rings",
    image: "/products/09-square-stone-ring.webp",
    alt: "Gold ring with a square cut stone in a maroon presentation box",
  },
  {
    id: "jhumka-stand",
    title: "Heritage Jhumkas",
    category: "Earrings",
    image: "/products/04-jhumka-stand.webp",
    alt: "Traditional gold jhumka earrings hanging on a display stand",
  },
  {
    id: "jhumka-box",
    title: "Bridal Jhumkas",
    category: "Earrings",
    image: "/products/10-jhumka-box.webp",
    alt: "Bridal gold jhumka earrings presented in a maroon jewellery box",
  },
];

/* ── Reels (public/reels/) ──────────────────────────────────── */
export const reels = [
  {
    id: "reel-1",
    src: "/reels/reel-1.mp4",
    poster: "/reels/reel-1-poster.webp",
    label: "From our collection",
  },
  {
    id: "reel-2",
    src: "/reels/reel-2.mp4",
    poster: "/reels/reel-2-poster.webp",
    label: "Crafted to be worn",
  },
  {
    id: "reel-3",
    src: "/reels/reel-3.mp4",
    poster: "/reels/reel-3-poster.webp",
    label: "Moments in gold",
  },
];

/* ── Journey milestones ─────────────────────────────────────── */
export const milestones = [
  {
    year: "2008",
    title: "The First Store",
    text: "On 9 June 2008, Mr. Santosh Tiwari opened Baba Jewellers at Karanje Complex, Pune–Nagar Road, Shikrapur — with a simple vision: pure jewellery, honest pricing and personal service.",
  },
  {
    year: "2023",
    title: "A New Chapter",
    text: "On 22 October 2023, we began a proud new chapter at Baba Complex on the Shikrapur–Talegaon Dhamdhere Road — growing while staying true to the values we started with.",
  },
  {
    year: "Today",
    title: "Generations of Trust",
    text: "Families who visited us as newlyweds now bring their children. Every ornament we sell carries the same promise of purity, transparency and care.",
  },
];

/* ── FAQs (visible content; also used for FAQ schema) ───────── */
export const faqs = [
  {
    question: "Is all your gold jewellery BIS Hallmarked?",
    answer:
      "Yes. Every gold ornament at Baba Jewellers is 100% BIS Hallmarked, which certifies its purity and authenticity as per the Bureau of Indian Standards.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We offer easy returns within 15 days of purchase, as per our return policy. Visit either store with your ornament and invoice, and our team will assist you.",
  },
  {
    question: "Do you offer an exchange facility?",
    answer:
      "Yes. We provide a lifetime exchange facility on our jewellery, along with transparent valuation. Ask our team in-store for the details that apply to your ornament.",
  },
  {
    question: "How is your pricing calculated?",
    answer:
      "Our pricing is fully transparent — the day's gold rate, making charges and GST are shown clearly, with no hidden costs. You are welcome to ask for a complete breakup before you buy.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "Cash, UPI, credit and debit cards, EMI and bank transfer — choose whatever is most convenient for you.",
  },
  {
    question: "What kind of jewellery do you keep?",
    answer:
      "An exclusive collection of gold and silver jewellery for weddings, festivals, daily wear and every special occasion — necklaces, chokers, earrings, jhumkas, bangles, rings and more.",
  },
  {
    question: "Where are your stores located?",
    answer:
      "We have two stores in Shikrapur, Pune: the original store at Shop No. 13, Karanje Complex, Pune–Nagar Road (since 2008), and our newer store at Baba Complex, Shikrapur–Talegaon Dhamdhere Road (since 2023). Both are open 8:30 AM to 9:00 PM, all days.",
  },
];

/* ── बाबा सुवर्ण एलीट योजना — savings scheme ─────────────────
   Figures are transcribed from the scheme poster. Do not compute the
   bonus from a rate: it is not a fixed percentage (12 months = 6.25% of
   the deposit, 30 months at ₹5,000 = 15%), so every row is stated. */

export type SavingsPlan = { amount: number; months: number; bonus: number };

export const savingsPlans: SavingsPlan[] = [
  { amount: 5000, months: 12, bonus: 3750 },
  { amount: 5000, months: 18, bonus: 8500 },
  { amount: 5000, months: 24, bonus: 15000 },
  { amount: 5000, months: 30, bonus: 22500 },
  { amount: 10000, months: 24, bonus: 30000 },
  { amount: 20000, months: 30, bonus: 90000 },
  { amount: 30000, months: 30, bonus: 135000 },
];

/** Monthly amounts, in poster order. */
export const savingsAmounts = [...new Set(savingsPlans.map((p) => p.amount))];

/** Durations available for a given monthly amount. */
export const monthsFor = (amount: number) =>
  savingsPlans.filter((p) => p.amount === amount).map((p) => p.months);

export const findPlan = (amount: number, months: number) =>
  savingsPlans.find((p) => p.amount === amount && p.months === months);

/** ₹1,20,000 — Indian grouping, no decimals. */
export const inr = (n: number) =>
  `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n)}`;

/* ── Savings schemes (योजना) ─────────────────────────────────────
 * The six schemes from the shop's own posters, transcribed 24 Nov 2026.
 *
 * Marathi is the source of truth here, not a translation target: these
 * are the exact words on the posters customers have already seen in the
 * shop and on WhatsApp, and Marathi search on this site converts at 8.4%
 * against 1.2% for the English equivalent. The English line under each
 * is a plain-words gloss for anyone who cannot read Devanagari — it is
 * deliberately NOT a word-for-word translation of the terms, because the
 * Marathi rows above it are what the shop is actually promising.
 *
 * ⚠ These are financial commitments. Every figure here was read off an
 * image, so if any month count or percentage is wrong, this file is the
 * one place to correct it — nothing is computed from these numbers.
 *
 * The Elite Plan (/elite-plan/) is deliberately NOT in this list. It
 * still runs and keeps its own page and calculator; the owner does not
 * advertise it alongside these six.
 */
export type SchemeRow = { label: string; value: string };
export type Scheme = {
  /** Poster number, kept so the site and the printed set stay in step. */
  no: number;
  slug: string;
  /** Marathi name, as printed. */
  name: string;
  /** Roman spelling, for the English line and for search. */
  nameEn: string;
  rows: SchemeRow[];
  /** The poster's own closing paragraph, verbatim. */
  body: string;
  /** Plain-English gloss. Not a literal translation of `body`. */
  bodyEn: string;
};

export const schemes: Scheme[] = [
  {
    no: 1,
    slug: "samruddhi",
    name: "समृद्धी योजना",
    nameEn: "Samruddhi Yojana",
    rows: [
      { label: "हप्त्यांचा कालावधी", value: "१० महिने" },
      { label: "दुकानाचा बोनस", value: "११ वा हप्ता मोफत" },
      { label: "दागिने खरेदी", value: "१२ व्या महिन्यात" },
    ],
    body:
      "१० महिने नियमित हप्ते भरा आणि ११ वा हप्ता आमच्याकडून मोफत मिळवा. " +
      "१२ व्या महिन्यात आपल्या आवडीचे दागिने खरेदी करा.",
    bodyEn:
      "Pay ten monthly instalments and the eleventh is on us. Choose your jewellery in the twelfth month.",
  },
  {
    no: 2,
    slug: "suvarna-bachat",
    name: "सुवर्ण बचत योजना",
    nameEn: "Suvarna Bachat Yojana",
    rows: [
      { label: "मासिक बुकिंग", value: "१ ग्रॅम सोने (चालू दराने)" },
      { label: "कालावधी", value: "१० महिने" },
      { label: "विशेष लाभ", value: "११ व्या महिन्यात १ ग्रॅम सोने मोफत" },
    ],
    body:
      "दर महिन्याला १० महिने चालू दराने १ ग्रॅम सोने बुक करा. " +
      "११ व्या महिन्यात १ ग्रॅम सोने पूर्णपणे मोफत मिळवा.",
    bodyEn:
      "Book one gram of gold each month for ten months, at that day's rate. The eleventh gram is free.",
  },
  {
    no: 3,
    slug: "bhagyashri",
    name: "भाग्यश्री योजना",
    nameEn: "Bhagyashri Yojana",
    rows: [
      { label: "हप्त्यांचा कालावधी", value: "२२ महिने" },
      { label: "दुकानाचा बोनस", value: "३ हप्त्यांचा विशेष बोनस" },
      { label: "लाभाचा महिना", value: "२३ व्या महिन्यात" },
    ],
    body:
      "२२ महिने नियमित हप्ते भरा आणि २३ व्या महिन्यात आमच्याकडून " +
      "३ हप्त्यांचा विशेष बोनस मिळवा!",
    bodyEn:
      "Pay twenty-two monthly instalments; in the twenty-third month we add a bonus worth three instalments.",
  },
  {
    no: 4,
    slug: "shubhlabh",
    name: "शुभलाभ योजना",
    nameEn: "Shubhlabh Yojana",
    rows: [
      { label: "हप्त्यांचा कालावधी", value: "६ महिने" },
      { label: "बोनस (७ वा महिना)", value: "भरलेल्या रकमेवर ६% बोनस" },
      { label: "खरेदी कालावधी", value: "८ व्या महिन्यात" },
    ],
    body:
      "६ महिने नियमित हप्ते भरा. ७ व्या महिन्यात भरलेल्या रकमेवर ६% बोनस " +
      "मिळेल आणि ८ व्या महिन्यात सोने खरेदी करता येईल.",
    bodyEn:
      "Pay six monthly instalments. In the seventh month you receive a 6% bonus on what you have paid, and from the eighth you can buy gold.",
  },
  {
    no: 5,
    slug: "swarnadhara",
    name: "स्वर्णधारा गोल्ड स्कीम",
    nameEn: "Swarnadhara Gold Scheme",
    rows: [
      { label: "एकूण कालावधी", value: "१४ महिने (+१ महिना खरेदी)" },
      { label: "तुम्ही भरायचे हप्ते", value: "१२ हप्ते नियमित" },
      { label: "दुकानाचा लाभ", value: "१ ला आणि १४ वा हप्ता मोफत" },
    ],
    body:
      "१ ला आणि १४ वा हप्ता आमच्याकडून मोफत मिळवा. फक्त उर्वरित १२ हप्ते " +
      "नियमित भरा आणि १५ व्या महिन्यात आपल्या आवडीचे सुंदर दागिने खरेदी करा.",
    bodyEn:
      "We pay the first and fourteenth instalments. You pay only the remaining twelve, then choose your jewellery in the fifteenth month.",
  },
  {
    no: 6,
    slug: "sampada",
    name: "संपदा योजना",
    nameEn: "Sampada Yojana",
    rows: [
      { label: "हप्त्यांचा कालावधी", value: "१० महिने" },
      { label: "खरेदी कालावधी", value: "११ व्या महिन्यात" },
      { label: "विशेष वैशिष्ट्य", value: "जमा रकमेवर घडणावळ शुल्क नाही" },
    ],
    body:
      "१० महिने नियमित हप्ते भरा आणि ११ व्या महिन्यात दागिने खरेदी करा; " +
      "जमा केलेल्या रकमेवर घडणावळ शुल्क नाही.",
    bodyEn:
      "Pay ten monthly instalments and buy in the eleventh month, with no making charges on the amount you have deposited.",
  },
];

export const schemesCopy = {
  heading: "बचत योजना",
  headingEn: "Savings Schemes",
  intro:
    "थोडे थोडे साठवा आणि आपल्या आवडीचे दागिने घ्या. खालील कोणतीही योजना निवडा — " +
    "हप्ता किती ठेवायचा हे तुम्ही ठरवा.",
  introEn:
    "Save a little each month and take home the jewellery you want. Pick whichever scheme suits you — you decide the instalment amount.",
  /* No amounts anywhere on this page on purpose: the posters set the
     structure, not the monthly figure, and inventing one would be a
     promise nobody made. */
  disclaimer:
    "योजनेचे नियम व अटी लागू. हप्त्याची रक्कम व तपशीलासाठी दुकानात संपर्क साधा.",
  disclaimerEn:
    "Terms and conditions apply. Ask in store for instalment amounts and full details.",
};

export const savingsScheme = {
  /** Eyebrow above the heading — the poster's own strapline. */
  name: "आजची बचत, उद्याचे सुवर्ण भविष्य",
  heading: "बाबा ज्वेलर्स एलीट योजना",
  intro:
    "मासिक रक्कम आणि कालावधी निवडा. तुमची एकूण बचत व अतिरिक्त लाभ लगेच पाहा.",
  disclaimer:
    "ही योजना फक्त सुवर्ण दागिने खरेदीसाठी लागू आहे. नियम व अटी लागू.",
  /** Pre-filled WhatsApp text. The number itself is site.whatsappNumber. */
  enquiryMessage:
    "नमस्कार बाबा ज्वेलर्स, मला बाबा ज्वेलर्स एलीट योजनेबद्दल अधिक माहिती हवी आहे.",
};

/* ── Occasions for the enquiry form ─────────────────────────── */
export const occasions = [
  "Wedding / Bridal",
  "Engagement",
  "Festival",
  "Gift",
  "Daily Wear",
  "Investment",
  "Other",
];
