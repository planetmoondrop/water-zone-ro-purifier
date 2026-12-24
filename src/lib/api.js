import catalog from "@/data/products.json";

/** Unique catalogue images used to pad single-image products into a multi-view gallery. */
const IMAGE_POOL = [
  ...new Set(catalog.products.map((p) => p.image).filter(Boolean)),
];

function withGallery(p) {
  if (Array.isArray(p.images) && p.images.length) {
    return { ...p, images: p.images };
  }
  const extras = IMAGE_POOL.filter((u) => u !== p.image).slice(0, 3);
  return { ...p, images: [p.image, ...extras].filter(Boolean) };
}

const PRODUCTS = catalog.products.map(withGallery);

const TDS_RANGES = {
  low: [0, 300],
  mid: [301, 1000],
  high: [1001, 2500],
  very_high: [2500, 99999],
};

const splitCsv = (value) =>
  String(value || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

const overlaps = (aMin, aMax, bMin, bMax) => aMin <= bMax && bMin <= aMax;

const ok = (data) => Promise.resolve({ data });

function filterProducts(params = {}) {
  const categories = splitCsv(params.category);
  const sources = splitCsv(params.source);
  const suitable = splitCsv(params.suitable_for || params.suitable);
  const q = String(params.q || "")
    .trim()
    .toLowerCase();
  const trending = String(params.trending || "") === "true";
  const tds = params.tds || "";
  const sort = params.sort || "popular";
  const page = Math.max(1, parseInt(params.page || 1, 10) || 1);
  const limit = Math.max(1, parseInt(params.limit || 24, 10) || 24);

  let items = PRODUCTS.slice();

  if (categories.length) {
    items = items.filter((p) => {
      const productCategories = Array.isArray(p.category)
        ? p.category
        : splitCsv(p.category);

      return categories.some((category) =>
        productCategories.some(
          (productCategory) =>
            productCategory.trim().toLowerCase() ===
            category.trim().toLowerCase(),
        ),
      );
    });
  }
  if (sources.length) {
    items = items.filter((p) =>
      sources.some((s) => p.water_source.includes(s)),
    );
  }
  if (suitable.length) {
    items = items.filter((p) =>
      suitable.some((s) => p.suitable_for.includes(s)),
    );
  }
  if (trending) {
    items = items.filter((p) => p.trending);
  }
  if (tds && TDS_RANGES[tds]) {
    const [lo, hi] = TDS_RANGES[tds];
    items = items.filter((p) => overlaps(p.tds_min, p.tds_max, lo, hi));
  }
  if (q) {
    items = items.filter((p) => {
      const hay = [
        p.name,
        p.category,
        p.description,
        p.badge,
        ...(p.features || []),
        ...(p.suitable_for || []),
        ...(p.water_source || []),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }

  items.sort((a, b) => {
    if (sort === "price_asc") return a.price_inr - b.price_inr;
    if (sort === "price_desc") return b.price_inr - a.price_inr;
    if (sort === "capacity") return b.capacity_l - a.capacity_l;
    return b.popularity - a.popularity;
  });

  const total = items.length;
  const pages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  const pageItems = items.slice(start, start + limit);

  return { items: pageItems, total, pages, page };
}

export const fetchProducts = (params) => ok(filterProducts(params));

export const fetchProduct = (slug) => {
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    return Promise.reject(new Error(`Product not found: ${slug}`));
  }
  return ok(product);
};

/** Local-only success stub — no backend required. */
export const fetchEnquiryPost = async (payload) => {
  await new Promise((r) => setTimeout(r, 400));
  console.info("[enquiry]", payload);
  return ok({ ok: true });
};

export const API = "local://products";
