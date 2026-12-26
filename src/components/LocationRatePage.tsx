import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileActions from "@/components/MobileActions";
import type { PublishedRates } from "@/data/rates-config";
import { ratesCopy } from "@/data/rates-config";
import { inr, makingChargeOffer, mapsLinkFor, site, stores } from "@/data/site";

/**
 * Shared shell for the per-town gold rate pages.
 *
 * ── WHY THIS EXISTS ───────────────────────────────────────────────
 *
 * Five towns were about to mean five copies of ~330 lines. Beyond the
 * obvious maintenance cost, that shape actively encourages the failure
 * mode these pages must avoid: when the whole page is copy-pasted, the
 * tempting edit is to swap the town name and move on, which is precisely
 * the doorway page Google penalises.
 *
 * Splitting it the other way makes the risk visible. Everything identical
 * between towns — the rate table, the schema, the CTA — lives here once.
 * Everything a page must justify on its own lives in `children`. If a new
 * town's `children` is thin, that is obvious at a glance rather than
 * buried in 300 lines of boilerplate.
 *
 * ── THE HONESTY RULE ──────────────────────────────────────────────
 *
 * Baba Jewellers has exactly two showrooms, both in Shikrapur. None of
 * these pages may imply a branch anywhere else. `intro` is required and
 * every caller states the real distance in it. A page that reads as
 * though the shop is in that town is a correctness bug.
 */

export type LocationRatePageProps = {
  /** Town as a reader would write it: "Shirur", "Ranjangaon". */
  town: string;
  /** H1. Usually `Gold Rate Today for ${town}`. */
  heading: string;
  /** Marathi line under the h1 — local search here happens in Marathi. */
  headingMr: string;
  /**
   * The town's name in Devanagari, e.g. "शिरूर".
   *
   * Required, not optional, because the Marathi block below is the point
   * of having it: Marathi queries convert at 8.4% against 1.2% for the
   * English equivalent — the clearest signal in this site's Search
   * Console — and a Marathi searcher cannot match a page that spells the
   * town only in Latin script.
   *
   * Spellings verified against Marathi-language sources on 10 Nov 2026.
   * Note शिरूर (Shirur, Pune district) is NOT शिरपूर (Shirpur, Dhule) —
   * a different town entirely and not our area.
   */
  townMr: string;
  /**
   * The honest paragraph directly under the heading. MUST state that the
   * showrooms are in Shikrapur and how far away that is. Required, not
   * optional, so it cannot be quietly dropped.
   */
  intro: ReactNode;
  /** Town-specific body. This is what earns the page its place. */
  children: ReactNode;
  /** Closing band heading, e.g. "Worth the drive from Shirur". */
  ctaHeading: string;
  ctaBody: string;
  /** Which showroom to push. Index into `stores`. */
  storeIndex?: 0 | 1;
};

export function readRates(): PublishedRates | null {
  try {
    const raw = readFileSync(join(process.cwd(), "public", "rates.json"), "utf8");
    const data = JSON.parse(raw) as PublishedRates;
    if (!(data?.gold?.["24k"] > 0) || !(data?.silver?.["999"] > 0)) return null;
    return data;
  } catch {
    return null;
  }
}

export const IST_TODAY = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(new Date());

/**
 * How far the shop is from each town it has a page for.
 *
 * This is the only fact in the metadata that a national rate aggregator
 * cannot reproduce, so it carries the description. Distances are the ones
 * already stated in each page's own intro copy — keep the two in step.
 */
const TOWN_DISTANCE: Record<string, string> = {
  Shikrapur: "in Shikrapur itself",
  "Talegaon Dhamdhere": "4 km from Talegaon Dhamdhere",
  Sanaswadi: "5 km from Sanaswadi",
  Ranjangaon: "14 km from Ranjangaon",
  Wagholi: "20 km from Wagholi",
  Shirur: "35 km from Shirur",
};

/* Falls back to a plain "in <town>" so a new town page still renders a
   sensible description on the day it is added, before anyone remembers
   to measure the road distance. */
const townDistance = (town: string) =>
  TOWN_DISTANCE[town] ?? `serving ${town}`;

const TOWN_MR: Record<string, string> = {
  "Talegaon Dhamdhere": "तळेगाव ढमढेरे",
  Sanaswadi: "सणसवाडी",
  Ranjangaon: "रांजणगाव",
  Wagholi: "वाघोली",
  Shirur: "शिरूर",
};

/** Build-time title/description for a town page, price front-loaded. */
export function locationMeta(town: string, slug: string) {
  const r = readRates();
  const fresh = r?.goldStatus === "fresh";
  /* Per 10 grams throughout, matching the rate card and the on-page
     table. This path is now only the fallback for when rates are not
     fresh — every town page uses locationMetaCtrTest — but a snippet in
     one unit and a page in another is the kind of mismatch that reads as
     a mistake, so it moved too. */
  const title = fresh
    ? `Gold Rate Today ${town}: 22K ${inr(r!.gold["22k"] * 10)}/10g | Baba Jewellers`
    : `Gold Rate Today in ${town} (${IST_TODAY}) — 24K, 22K, 18K | Baba Jewellers`;
  const description = fresh
    ? `24K ${inr(r!.gold["24k"] * 10)} · 22K ${inr(r!.gold["22k"] * 10)} · ` +
      `18K ${inr(r!.gold["18k"] * 10)} per 10 grams — ${town}, ${IST_TODAY}. ` +
      `Updated daily. BIS Hallmarked. आजचा सोन्याचा भाव.`
    : `Gold rate today for ${town} — ${IST_TODAY}. Live 24K, 22K and 18K gold rates ` +
      `per 10 grams, and silver, from Baba Jewellers, Shikrapur. Updated every morning.`;
  return { title, description, slug, fresh };
}

/**
 * Metadata for every town page. This began as a CTR test against
 * `locationMeta` on Shikrapur and Shirur only; the variant won and was
 * rolled out to all six, so there is no longer a control group and
 * `locationMeta` survives only as the not-fresh fallback.
 *
 * ── WHY IT DIFFERS ────────────────────────────────────────────────
 *
 * The control version lists all four rates in the description. Search
 * Console, 18–24 Oct: 877 impressions, 17 clicks, 1.9% CTR at average
 * position 6.1 — and 0 clicks on 85 impressions for "gold rate today
 * shirur". Showing every rate answers the question inside the SERP, so
 * there is nothing left to click for.
 *
 * This version keeps ONE rate (22K — what Indian jewellery is made in, so
 * the one a buyer actually wants) for relevance, and spends the remaining
 * characters on things a snippet cannot deliver: the live making-charge
 * offer and a 7-day trend.
 *
 * Every figure is read from live data. The offer clause disappears on its
 * own when `makingChargeOffer` goes null, which is why the fallbacks
 * below exist rather than being dead code.
 */
export function locationMetaCtrTest(town: string, slug: string) {
  const r = readRates();
  const fresh = r?.goldStatus === "fresh";
  const pct = makingChargeOffer?.makingChargePercent;

  if (!fresh) {
    /* No trustworthy rate: fall back to the plain form rather than
       advertise a stale number in the one place a searcher reads it. */
    return locationMeta(town, slug);
  }

  /* Per 10 grams, matching the shop's rate card and the on-page table.
     A six-digit figure costs ~3 more characters than the per-gram form,
     so the length ladder below matters more than it used to. */
  const k22 = inr(r!.gold["22k"] * 10);

  /* Built long, then trimmed. At today's rates the full form is exactly
     60 for Shikrapur — no headroom — and a six-digit gold rate would
     silently push it over. Degrade by dropping " Charges" first, then
     the offer clause, rather than letting Google truncate mid-figure. */
  const withOffer = pct
    ? `Gold Rate Today ${town}: 22K ${k22}/10g · ${pct}% Making Charges`
    : null;
  /* "6% Off Making" and not "6% Making": the old short form cut the phrase
     mid-way and shipped titles reading "...· 6% Making", which a searcher
     reads as a bug, not an offer. Caught on Ranjangaon, 10 Nov 2026 — the
     town name is just long enough to trip the 60-char ladder.

     Every rung must now be a COMPLETE phrase. A dangling word costs more
     trust than dropping the offer from the title entirely. */
  const withOfferShort = pct
    ? `Gold Rate Today ${town}: 22K ${k22}/10g · ${pct}% Off Making`
    : null;
  const plain = `Gold Rate Today ${town}: 22K ${k22}/10g | Baba Jewellers`;

  const title =
    withOffer && withOffer.length <= 60
      ? withOffer
      : withOfferShort && withOfferShort.length <= 60
        ? withOfferShort
        : plain.length <= 60
          ? plain
          : `Gold Rate Today ${town}: 22K ${k22}/10g`;

  /* ── The description must NOT repeat the rate in the title ──────
     Measured 4 Dec 2026. The making-charge offer expired, and with it
     the only clause that was not already in the title. What was left —
     "22K gold ₹X/10g in Town today. See how it has moved over the last
     7 days." — put the rate in front of the searcher twice and gave
     them nothing to click for. Search Console over that period:

       Ranjangaon   135 impressions,   1 click  (0.7%)  at position 3
       Talegaon     252 impressions,   0 clicks
       Sanaswadi     54 impressions,   0 clicks

     Ranjangaon was ranking THIRD and still taking one click in 135.
     That is not a ranking problem, and no amount of position fixes it.
     Google had also started rewriting the snippet — the live SERP showed
     "Gold rates per 10 grams and. Rates are indicative…", a sentence cut
     mid-clause, which is what Google does when the supplied description
     is too thin to use.

     So the rate is gone from here and the space goes to the one thing
     the national aggregators above us (Kalyan, HDFC, PolicyBazaar, 5paisa)
     structurally cannot say: we are a shop at a known distance from the
     searcher, and this is the rate at our own counter rather than a
     notional "Pune" average. Marathi stays last but inside the ~155
     Google renders — the Marathi rate query converts at 8.4% against
     1.2% for its English twin. */
  const offerClause = pct
    ? ` ${pct}% making charges${
        makingChargeOffer?.validTill
          ? ` till ${new Date(makingChargeOffer.validTill).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}`
          : ""
      }.`
    : "";
  /* Built long, then trimmed — the same ladder the title uses, and for
     the same reason: an offer clause plus the longest town name runs to
     174 characters, and Google cuts at roughly 155. Every rung is a
     complete sentence; the Marathi always survives, because it is the
     clause that earns the click. */
  const lead = `Our counter rate, ${townDistance(town)} — not a city average.`;
  const tail = `See the 7-day trend. आजचा सोन्याचा भाव.`;
  const rungs = [
    `${lead}${offerClause} BIS Hallmarked, open 8:30 AM–9 PM. ${tail}`,
    `${lead}${offerClause} BIS Hallmarked. ${tail}`,
    `${lead}${offerClause} ${tail}`,
    `${lead} ${tail}`,
  ];
  /* The five outlying towns, rewritten 26 Dec 2026. The rungs above did not
     lift them: Ranjangaon went from 1.4% CTR (13 Nov - 3 Dec) to 0.9%
     (4 - 24 Dec). They never say "gold rate" or "सोन्याचा दर", so Google
     ignored them and quoted body text instead. These use the words people
     type, including the town in Marathi. Shikrapur is at 12% CTR and keeps
     its own. */
  const mr = TOWN_MR[town];
  const outlying = [
    `Gold rate today for ${town}: 24K, 22K, 18K and silver at our Shikrapur counter, ` +
      `${townDistance(town).split(" from")[0]} away.${offerClause} 7-day trend. आजचा सोन्याचा दर, ${mr}.`,
    `Gold rate today for ${town}: 24K, 22K, 18K and silver, ` +
      `${townDistance(town).split(" from")[0]} away.${offerClause} आजचा सोन्याचा दर, ${mr}.`,
  ];
  const description =
    (mr ? outlying : rungs).find((d) => d.length <= 155) ?? rungs[rungs.length - 1];

  return { title, description, slug, fresh };
}

/* The shop's units: gold by carat per 10 grams, silver per kilogram. */
const RATE_ROWS = [
  { key: "24k", label: "24 Carat", note: "Coins and bars", unit: "/10g" },
  { key: "22k", label: "22 Carat", note: "Most jewellery", unit: "/10g" },
  { key: "18k", label: "18 Carat", note: "Stone-set designs", unit: "/10g" },
  { key: "999", label: "Silver 999", note: "Fine silver", unit: "/kg" },
] as const;

function formatUpdated(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(d);
}

export default function LocationRatePage({
  town,
  heading,
  headingMr,
  townMr,
  intro,
  children,
  ctaHeading,
  ctaBody,
  storeIndex = 0,
}: LocationRatePageProps) {
  const data = readRates();
  const updated = data ? formatUpdated(data.quotedAt ?? data.updatedAt) : null;
  const store = stores[storeIndex];

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <section className="bg-ivory-warm py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="stamp-label text-center text-xs font-semibold uppercase tracking-caps text-maroon">
              {ratesCopy.label}
            </p>

            <h1 className="mx-auto mt-4 max-w-3xl text-center font-display text-[clamp(2rem,5vw,3.25rem)] font-bold leading-tight text-maroon-deep">
              {heading}
            </h1>

            <p
              lang="mr"
              className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-ink/70"
            >
              {headingMr}
            </p>

            <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-ink/80">
              {intro}
            </p>

            {data ? (
              <div className="mt-10 overflow-hidden rounded-sm border border-maroon/15 bg-ivory">
                <table className="w-full">
                  <caption className="sr-only">
                    Gold rates per 10 grams and the silver rate per kilogram for{" "}
                    {town}, {IST_TODAY}
                  </caption>
                  <tbody>
                    {RATE_ROWS.map((row) => (
                      <tr
                        key={row.key}
                        className="border-b border-maroon/10 last:border-0"
                      >
                        <th
                          scope="row"
                          className="px-5 py-5 text-left font-display text-lg font-bold text-maroon-deep"
                        >
                          {row.label}
                          <span className="mt-0.5 block text-xs font-normal uppercase tracking-caps text-ink/50">
                            {row.note}
                          </span>
                        </th>
                        <td className="px-5 py-5 text-right font-display text-xl font-bold text-maroon-deep">
                          {inr(
                            row.key === "999"
                              ? data.silver["999"] * 1000
                              : data.gold[row.key as "24k" | "22k" | "18k"] * 10
                          )}
                          <span className="text-sm font-normal text-ink/60">
                            {row.unit}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="border-t border-maroon/10 px-5 py-4 text-center text-xs leading-relaxed text-ink/60">
                  {updated ? `Updated ${updated}. ` : ""}
                  {ratesCopy.disclaimer}
                </p>
              </div>
            ) : (
              <p className="mt-10 text-center text-base text-ink/70">
                {ratesCopy.unavailable}
              </p>
            )}
          </div>
        </section>

        {/* Marathi block. Not a translation of the English above — a
            Marathi searcher asking "आजचा सोन्याचा भाव" wants the same two
            facts every town page leads with: the rate does not change by
            town, and the showrooms are in Shikrapur. Said once, plainly,
            in the language the query was typed in. */}
        <section className="bg-ivory-warm py-14 md:py-16" lang="mr">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="font-display text-3xl font-bold text-maroon-deep">
              {townMr} — आजचा सोन्याचा दर
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/80">
              {townMr === "शिक्रापूर" ? (
                <>
                  सोन्याचा दर रोज बदलतो. वरील दर
                  दररोज सकाळी अद्ययावत केला जातो. आमची दोन्ही दुकाने
                  शिक्रापूरमध्ये आहेत.
                </>
              ) : (
                <>
                  {townMr} येथील ग्राहकांसाठी वेगळा दर नाही — आमच्या
                  शिक्रापूरच्या दुकानातील दरच वर दिला आहे. तो दररोज सकाळी
                  अद्ययावत केला जातो. आमची दोन्ही दुकाने शिक्रापूरमध्ये
                  आहेत.
                </>
              )}
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink/80">
              १००% BIS हॉलमार्क असलेले सोने. पारदर्शक दर, घडणावळ आधीच
              सांगितली जाते. दुकान दररोज {site.businessHours} उघडे असते.
            </p>
          </div>
        </section>

        <section className="bg-ivory py-16 md:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            {children}
            {/* Each town page had exactly one internal link, from
                /gold-rate-shikrapur/. Bare town names as anchors, for the
                cannibalisation reason documented on that page. */}
            <p className="mt-12 text-base leading-relaxed text-ink/80">
              Coming from somewhere else?{" "}
              {Object.keys(TOWN_DISTANCE)
                .filter((t) => t !== town)
                .map((t, i) => (
                  <span key={t}>
                    {i > 0 ? " · " : ""}
                    <a
                      href={`/gold-rate-${t.toLowerCase().replace(/\s+/g, "-")}/`}
                      className="inline-block py-1 font-semibold text-maroon underline underline-offset-4 hover:text-maroon-soft"
                    >
                      {t}
                    </a>
                  </span>
                ))}
            </p>
          </div>
        </section>

        <section className="bg-maroon-deep py-16 md:py-20">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h2 className="font-display text-3xl font-bold text-ivory">
              {ctaHeading}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ivory/80">
              {ctaBody}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <a
                href={`tel:${store.callE164}`}
                className="inline-flex items-center justify-center rounded-sm bg-gold px-8 py-4 text-base font-semibold text-maroon-deep transition-colors hover:bg-gold-light"
              >
                Call {store.callDisplay}
              </a>
              <a
                href={mapsLinkFor(store)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-sm border border-gold/50 px-8 py-4 text-base font-semibold text-gold-light transition-colors hover:border-gold hover:bg-gold/10"
              >
                Get Directions
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileActions />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": `${site.url}/gold-rate-${town.toLowerCase().replace(/\s+/g, "-")}/#webpage`,
                url: `${site.url}/gold-rate-${town.toLowerCase().replace(/\s+/g, "-")}/`,
                name: heading,
                inLanguage: "en-IN",
                isPartOf: { "@id": `${site.url}/#website` },
                about: { "@id": `${site.url}/#organization` },
                ...(data?.quotedAt || data?.updatedAt
                  ? { dateModified: data.quotedAt ?? data.updatedAt }
                  : {}),
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: `Gold Rate for ${town}`,
                    item: `${site.url}/gold-rate-${town.toLowerCase().replace(/\s+/g, "-")}/`,
                  },
                ],
              },
            ],
          }),
        }}
      />
    </>
  );
}
