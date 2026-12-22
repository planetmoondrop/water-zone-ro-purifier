import { useEffect } from "react";
import { SITE, SEO } from "../config/site";

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function upsertJsonLd(id, data) {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

/**
 * Per-route SEO: title, description, canonical, Open Graph, Twitter, robots.
 * Renders nothing — updates document.head.
 */
export default function Seo({
  title,
  description = SEO.defaultDescription,
  path = "/",
  image,
  noindex = false,
  type = "website",
  jsonLd,
}) {
  const jsonLdKey = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    const fullTitle = title
      ? SEO.titleTemplate.replace("%s", title)
      : SEO.defaultTitle;
    const desc = description || SEO.defaultDescription;
    const canonical = `${SITE.url.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
    const ogImage = (image || SITE.ogImage).startsWith("http")
      ? image || SITE.ogImage
      : `${SITE.url.replace(/\/$/, "")}${image || SITE.ogImage}`;

    document.title = fullTitle;

    upsertMeta("name", "description", desc);
    upsertMeta("name", "keywords", SEO.keywords);
    upsertMeta(
      "name",
      "robots",
      noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large",
    );
    upsertMeta("name", "author", SITE.name);
    upsertMeta("name", "geo.region", "IN-KA");
    upsertMeta("name", "geo.placename", SITE.city);

    upsertLink("canonical", canonical);

    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:site_name", SITE.name);
    upsertMeta("property", "og:locale", "en_IN");
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", desc);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:image", ogImage);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", desc);
    upsertMeta("name", "twitter:image", ogImage);

    if (jsonLd) {
      upsertJsonLd("seo-jsonld-page", jsonLd);
    }

    return () => {
      const pageLd = document.getElementById("seo-jsonld-page");
      if (pageLd) pageLd.remove();
    };
    // jsonLdKey stabilises object identity for Product schema
  }, [title, description, path, image, noindex, type, jsonLdKey]); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}

/** LocalBusiness schema — mount once on the home page. */
export function LocalBusinessJsonLd() {
  useEffect(() => {
    upsertJsonLd("seo-jsonld-local", {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${SITE.url}/#business`,
      name: SITE.name,
      description: SEO.defaultDescription,
      url: SITE.url,
      telephone: SITE.phoneHref.replace("tel:", ""),
      email: SITE.email,
      image: `${SITE.url}${SITE.ogImage}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.address,
        addressLocality: SITE.city,
        addressRegion: "Karnataka",
        postalCode: "590001",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 15.8497,
        longitude: 74.4977,
      },
      openingHours: "Mo-Su 08:30-21:00",
      priceRange: "₹₹",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: SITE.rating.score,
        reviewCount: SITE.rating.count,
      },
      sameAs: [SITE.instagram],
      areaServed: {
        "@type": "City",
        name: SITE.city,
      },
    });
  }, []);

  return null;
}
