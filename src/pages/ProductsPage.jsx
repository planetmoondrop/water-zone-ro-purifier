import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  PackageSearch,
  SlidersHorizontal,
  X,
} from "lucide-react";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import ProductCard from "../components/ProductCard";
import CtaBanner from "../components/CtaBanner";
import { MaskedLine, Reveal } from "../components/Reveal";
import { fetchProducts } from "../lib/api";
import { CATEGORIES, IMAGES, SITE, TDS_BANDS, WA } from "../config/site";
import Seo from "../components/Seo";
import { Button } from "../components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "../components/ui/sheet";
import { Skeleton } from "../components/ui/skeleton";

const PAGE_SIZE = 9;
const SORTS = [
  { value: "popular", label: "Most Popular" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "capacity", label: "Largest Capacity" },
];

function CardSkeleton({ view = "grid" }) {
  return (
    <div
      className={`rounded-3xl border border-slate-200/80 bg-white overflow-hidden shadow-card ${view === "list" ? "flex flex-row" : ""}`}
    >
      <Skeleton
        className={
          view === "list"
            ? "h-36 w-44 sm:w-56 rounded-none"
            : "aspect-[4/3] rounded-none"
        }
      />
      <div className="flex-1 space-y-3 p-5">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-6 w-24" />
        <div className="flex gap-2 pt-2">
          <Skeleton className="h-10 flex-1 rounded-full" />
          <Skeleton className="h-10 flex-1 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState({ items: [], total: 0, pages: 1, page: 1 });
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("grid");

  const filters = useMemo(
    () => ({
      category: (searchParams.get("category") || "").split(",").filter(Boolean),
      source: (searchParams.get("source") || "").split(",").filter(Boolean),
      suitable: (searchParams.get("suitable") || "").split(",").filter(Boolean),
      tds: searchParams.get("tds") || "",
      trending: searchParams.get("trending") === "true",
      q: searchParams.get("q") || "",
      sort: searchParams.get("sort") || "popular",
      page: parseInt(searchParams.get("page") || "1", 10),
    }),
    [searchParams],
  );

  useEffect(() => {
    let active = true;
    setLoading(true);
    const t = setTimeout(() => {
      fetchProducts({
        category: filters.category.join(","),
        source: filters.source.join(","),
        suitable_for: filters.suitable.join(","),
        tds: filters.tds,
        trending: filters.trending ? "true" : "",
        q: filters.q,
        sort: filters.sort,
        page: filters.page,
        limit: PAGE_SIZE,
      })
        .then((r) => active && setData(r.data))
        .catch(() => {})
        .finally(() => active && setLoading(false));
    }, 250);
    return () => {
      active = false;
      clearTimeout(t);
    };
  }, [searchParams]); // eslint-disable-line react-hooks/exhaustive-deps

  const setFilter = (key, val) => {
    const next = new URLSearchParams(searchParams);
    const str = Array.isArray(val) ? val.join(",") : val;
    if (str) next.set(key, str);
    else next.delete(key);
    next.delete("page");
    setSearchParams(next);
  };

  const clearAll = () => {
    const next = new URLSearchParams();
    if (filters.sort !== "popular") next.set("sort", filters.sort);
    setSearchParams(next);
  };

  const activeChips = [
    ...filters.category.map((c) => ({ key: "category", value: c, label: c })),
    ...filters.suitable.map((s) => ({
      key: "suitable",
      value: s,
      label: `For ${s}`,
    })),
    ...filters.source.map((s) => ({ key: "source", value: s, label: s })),
    ...(filters.tds
      ? [
          {
            key: "tds",
            value: filters.tds,
            label:
              TDS_BANDS.find((b) => b.value === filters.tds)?.label ||
              filters.tds,
          },
        ]
      : []),
    ...(filters.trending
      ? [{ key: "trending", value: "true", label: "Trending" }]
      : []),
    ...(filters.q
      ? [{ key: "q", value: filters.q, label: `"${filters.q}"` }]
      : []),
  ];

  const filterValue = {
    category: filters.category,
    source: filters.source,
    suitable: filters.suitable,
    tds: filters.tds,
    trending: filters.trending,
  };

  const gotoPage = (n) => {
    const next = new URLSearchParams(searchParams);
    if (n <= 1) next.delete("page");
    else next.set("page", String(n));
    setSearchParams(next);
    window.__lenis
      ? window.__lenis.scrollTo(0, { immediate: true })
      : window.scrollTo(0, 0);
  };

  return (
    <>
      <Seo
        title={`Water Purifiers in ${SITE.city}`}
        description={`Browse genuine RO, UV, UF, alkaline & water softener systems in ${SITE.city}. Free installation and same-day service across Karnataka.`}
        path="/products"
      />
      <section
        className="relative overflow-hidden bg-navy noise"
        data-testid="products-hero"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy-dark/85 to-navy-dark" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-32 lg:pt-40 pb-14">
          <p
            className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-300"
            data-testid="products-eyebrow"
          >
            Products · {SITE.city}, Karnataka
          </p>
          <h1
            className="mt-4 max-w-3xl font-display font-bold tracking-tight text-white text-3xl sm:text-5xl lg:text-6xl leading-[1.08]"
            data-testid="products-headline"
          >
            <MaskedLine delay={0.15}>
              Water purifiers in {SITE.city} —
            </MaskedLine>
            <MaskedLine delay={0.27}>RO, UV, UF & commercial plants</MaskedLine>
          </h1>
          <p
            className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-white/70"
            data-testid="products-seo-intro"
          >
            Browse genuine, certified water purifiers for every Belgavi water
            source — borewell, municipal and tanker. From 7-litre kitchen ROs to
            250 LPH industrial plants and original spares, all with free
            installation and same-day service across {SITE.city}.
          </p>
          <div className="mt-9 max-w-3xl">
            <SearchBar
              initial={{
                category: filters.category[0] || "",
                source: filters.source[0] || "",
                q: filters.q,
              }}
            />
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex gap-10">
          <aside className="hidden lg:block w-72 shrink-0">
            <div
              className="sticky top-28 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card"
              data-testid="products-sidebar"
            >
              <h3 className="font-display text-lg font-bold text-navy flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-teal-600" /> Filters
              </h3>
              <FilterPanel value={filterValue} onChange={setFilter} />
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    className="lg:hidden rounded-full h-11 border-slate-300 text-navy"
                    data-testid="products-mobile-filter-trigger"
                  >
                    <SlidersHorizontal className="h-4 w-4" /> Filters
                    {activeChips.length > 0 && (
                      <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-teal-600 text-[10px] font-bold text-white">
                        {activeChips.length}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="bottom"
                  className="max-h-[85vh] overflow-y-auto rounded-t-3xl"
                >
                  <SheetTitle className="sr-only">Filters</SheetTitle>
                  <h3 className="font-display text-lg font-bold text-navy">
                    Filters
                  </h3>
                  <FilterPanel value={filterValue} onChange={setFilter} />
                </SheetContent>
              </Sheet>

              <p
                className="text-sm text-slate-600"
                data-testid="products-result-count"
              >
                Showing{" "}
                <span className="font-semibold text-navy">
                  {data.items.length}
                </span>{" "}
                of <span className="font-semibold text-navy">{data.total}</span>{" "}
                products
              </p>

              <div className="ml-auto flex items-center gap-2.5">
                <Select
                  value={filters.sort}
                  onValueChange={(v) =>
                    setFilter("sort", v === "popular" ? "" : v)
                  }
                >
                  <SelectTrigger
                    className="h-11 w-[170px] rounded-full border-slate-300 text-sm"
                    data-testid="products-sort-select"
                  >
                    <SelectValue placeholder="Sort" />
                  </SelectTrigger>
                  <SelectContent>
                    {SORTS.map((s) => (
                      <SelectItem key={s.value} value={s.value}>
                        {s.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div
                  className="flex rounded-full border border-slate-300 p-1"
                  data-testid="products-view-toggle"
                >
                  <button
                    onClick={() => setView("grid")}
                    aria-label="Grid view"
                    data-testid="products-view-grid"
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${view === "grid" ? "bg-navy text-white" : "text-slate-500 hover:text-navy"}`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setView("list")}
                    aria-label="List view"
                    data-testid="products-view-list"
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${view === "list" ? "bg-navy text-white" : "text-slate-500 hover:text-navy"}`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {activeChips.length > 0 && (
              <div
                className="mt-5 flex flex-wrap items-center gap-2"
                data-testid="products-active-chips"
              >
                {activeChips.map((c) => (
                  <span
                    key={`${c.key}-${c.value}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-teal-800"
                  >
                    {c.label}
                    <button
                      onClick={() =>
                        setFilter(c.key, c.key === "trending" ? "" : c.value)
                      }
                      aria-label={`Remove ${c.label} filter`}
                      data-testid={`chip-remove-${c.key}-${c.value}`}
                      className="transition-colors hover:text-navy"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))}
                <button
                  onClick={clearAll}
                  className="rounded-full px-3 py-1.5 text-xs font-semibold text-slate-500 underline underline-offset-2 transition-colors hover:text-navy"
                  data-testid="products-clear-all"
                >
                  Clear all
                </button>
              </div>
            )}

            <div
              className={`mt-8 gap-6 ${view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" : "grid grid-cols-1"}`}
              data-testid="products-grid"
            >
              {loading
                ? [...Array(PAGE_SIZE)].map((_, i) => (
                    <CardSkeleton key={i} view={view} />
                  ))
                : data.items.map((p, i) => (
                    <ProductCard key={p.slug} p={p} view={view} index={i} />
                  ))}
            </div>

            {!loading && data.items.length === 0 && (
              <div
                className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-14 text-center"
                data-testid="products-empty-state"
              >
                <PackageSearch className="mx-auto h-10 w-10 text-slate-300" />
                <p className="mt-4 font-display text-lg font-semibold text-navy">
                  No purifiers match those filters
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Try widening the TDS range or clearing a category.
                </p>
                <Button
                  variant="outline"
                  className="mt-6 rounded-full border-slate-300 text-navy"
                  onClick={clearAll}
                  data-testid="products-empty-clear"
                >
                  Clear all filters
                </Button>
              </div>
            )}

            {!loading && data.pages > 1 && (
              <nav
                className="mt-12 flex items-center justify-center gap-2"
                data-testid="products-pagination"
              >
                <Button
                  variant="outline"
                  size="icon"
                  disabled={data.page <= 1}
                  onClick={() => gotoPage(data.page - 1)}
                  className="rounded-full border-slate-300"
                  data-testid="pagination-prev"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                {[...Array(data.pages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => gotoPage(i + 1)}
                    data-testid={`pagination-page-${i + 1}`}
                    className={`h-10 w-10 rounded-full text-sm font-semibold transition-colors ${data.page === i + 1 ? "bg-navy text-white" : "border border-slate-300 text-slate-600 hover:border-teal-500 hover:text-teal-700"}`}
                  >
                    {i + 1}
                  </button>
                ))}
                <Button
                  variant="outline"
                  size="icon"
                  disabled={data.page >= data.pages}
                  onClick={() => gotoPage(data.page + 1)}
                  className="rounded-full border-slate-300"
                  data-testid="pagination-next"
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </nav>
            )}
          </div>
        </div>
      </section>

      <section className="pb-16" data-testid="products-category-links">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-navy">
              Browse by category
            </h2>
          </Reveal>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c} delay={i * 0.05} className="h-full">
                <Link
                  to={`/products?category=${encodeURIComponent(c)}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/50 hover:shadow-water"
                  data-testid={`category-link-${c.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <span className="font-display text-lg font-bold text-navy">
                    {c}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-teal-600">
                    Explore{" "}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Can't find what you need? Tell us your water source — we'll recommend the right purifier."
        sub="Send us your TDS reading, locality and family size on WhatsApp. You'll get a written recommendation with honest pricing within the hour."
        image={IMAGES.ctaBanner}
        waMessage="Hello Water Zone, I can't find the right purifier. My water source is ______ and my TDS is around ______. Please recommend a model."
        testid="products-cta-banner"
      />
    </>
  );
}
