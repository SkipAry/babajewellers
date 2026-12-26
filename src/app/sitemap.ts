import type { MetadataRoute } from "next";
import rates from "../../public/rates.json";
import { site } from "@/data/site";

export const dynamic = "force-static";

/* `lastModified` only where it is true. It used to be the build time on every
   URL, so /terms/ claimed to change daily, and Google ignores lastmod for a
   site once it stops matching reality. Pages that print the rate carry the
   time the rate was published; the rest carry nothing. */
export default function sitemap(): MetadataRoute.Sitemap {
  const withRates = [
    "/",
    "/gold-rate-shikrapur/",
    "/gold-rate-shirur/",
    "/gold-rate-talegaon-dhamdhere/",
    "/gold-rate-sanaswadi/",
    "/gold-rate-ranjangaon/",
    "/gold-rate-wagholi/",
  ];
  const others = [
    "/offers/",
    "/bridal-jewellery/",
    "/schemes/",
    "/elite-plan/",
    "/privacy/",
    "/terms/",
  ];
  return [
    ...withRates.map((p) => ({ url: site.url + p, lastModified: rates.updatedAt })),
    ...others.map((p) => ({ url: site.url + p })),
  ];
}
