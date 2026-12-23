import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  ChevronRight,
  Droplets,
  Flame,
  Gauge,
  Layers,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import { Reveal } from "../components/Reveal";
import { fetchProduct, fetchProducts } from "../lib/api";
import { SITE, WA } from "../config/site";
import Seo from "../components/Seo";
import { Button } from "../components/ui/button";
import { Skeleton } from "../components/ui/skeleton";
import ProductGallery from "@/components/ProductGallery";

const inr = (n) => `₹${n.toLocaleString("en-IN")}`;

function SpecRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-6 border-b border-slate-100 py-3 last:border-0">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="text-right text-sm font-semibold text-navy">{value}</dd>
    </div>
  );
}

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    setLoading(true);
    setMissing(false);
    fetchProduct(slug)
      .then((r) => {
        setP(r.data);
        return fetchProducts({ category: r.data.category, limit: 4 });
      })
      .then((r) =>
        setRelated(r.data.items.filter((x) => x.slug !== slug).slice(0, 3)),
      )
      .catch(() => setMissing(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading)
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-32 pb-20 grid gap-10 lg:grid-cols-2">
        <Skeleton className="aspect-[4/3] rounded-[2rem]" />
        <div className="space-y-4">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-12 w-3/4" />
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-12 w-full rounded-full" />
        </div>
      </div>
    );

  if (missing || !p)
    return (
      <div className="mx-auto max-w-2xl px-4 pt-40 pb-32 text-center">
        <Seo
          title="Product not found"
          description="This purifier may have been renamed or retired from our catalogue."
          path={`/products/${slug}`}
          noindex
        />
        <h1 className="font-display text-3xl font-bold text-navy">
          We couldn't find that purifier.
        </h1>
        <p className="mt-3 text-slate-600">
          It may have been renamed or retired from our catalogue.
        </p>
        <Button
          asChild
          className="mt-8 rounded-full bg-navy hover:bg-navy-light h-12 px-7 text-white"
        >
          <Link to="/products">Browse all products</Link>
        </Button>
      </div>
    );

  return (
    <>
      <Seo
        title={`${p.name} in ${SITE.city}`}
        description={
          p.description?.slice(0, 155) ||
          `${p.name} — ${p.category} water purifier available from Water Zone in ${SITE.city}. Enquire for price and free installation.`
        }
        path={`/products/${p.slug}`}
        image={p.image}
        type="product"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          description: p.description,
          image: p.image,
          brand: { "@type": "Brand", name: SITE.name },
          category: p.category,
          offers: {
            "@type": "Offer",
            url: `${SITE.url}/products/${p.slug}`,
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            seller: { "@type": "Organization", name: SITE.name },
          },
        }}
      />
      <section
        className="pt-28 lg:pt-36 pb-16"
        data-testid="product-detail-page"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav
            className="flex items-center gap-1.5 text-xs text-slate-500"
            data-testid="product-breadcrumb"
          >
            <Link to="/" className="hover:text-teal-600">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link to="/products" className="hover:text-teal-600">
              Products
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link
              to={`/products?category=${p.category}`}
              className="hover:text-teal-600"
            >
              {p.category}
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="truncate font-medium text-navy">{p.name}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-[2rem] shadow-water"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="aspect-[4/3] w-full object-cover"
                  data-testid="product-detail-image"
                />
                {/* <ProductGallery images={[p.image]} /> */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 flex flex-col gap-2 items-start">
                  <span className="rounded-full bg-navy/85 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur">
                    {p.category}
                  </span>
                  {p.trending && (
                    <span className="flex items-center gap-1.5 rounded-full bg-amber-400 px-3.5 py-1.5 text-xs font-semibold text-navy">
                      <Flame className="h-3.5 w-3.5" /> Trending
                    </span>
                  )}
                </div>
                <span className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white">
                  <BadgeCheck className="h-4 w-4" /> Genuine Certified
                </span>
              </motion.div>
              <div className="pointer-events-none absolute -inset-3 -z-10 rounded-[2.5rem] border-2 border-teal-500/25" />
            </div>

            <div>
              <Reveal>
                {p.badge && (
                  <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-teal-700">
                    {p.badge}
                  </span>
                )}
                <h1
                  className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy"
                  data-testid="product-detail-name"
                >
                  {p.name}
                </h1>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span
                    className="font-display text-2xl sm:text-3xl text-slate-400 line-through"
                    data-testid="product-detail-price"
                  >
                    {inr(p.mrp_inr || p.price_inr)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Final quote confirmed on enquiry — no hidden charges.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p
                  className="mt-6 text-base leading-relaxed text-slate-600"
                  data-testid="product-detail-description"
                >
                  {p.description}
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <dl
                  className="mt-7 rounded-3xl border border-slate-200/80 bg-white px-6 py-2 shadow-card"
                  data-testid="product-detail-specs"
                >
                  <SpecRow label="Capacity" value={p.capacity} />
                  <SpecRow label="Purification" value={p.stages} />
                  <SpecRow
                    label="Input TDS"
                    value={`Up to ${p.tds_max.toLocaleString("en-IN")} ppm`}
                  />
                  <SpecRow
                    label="Water source"
                    value={p.water_source.join(", ")}
                  />
                  <SpecRow
                    label="Suitable for"
                    value={p.suitable_for.join(", ")}
                  />
                  <SpecRow label="Warranty" value={p.warranty} />
                </dl>
              </Reveal>

              <Reveal delay={0.22}>
                <div
                  className="mt-6 flex flex-wrap gap-2"
                  data-testid="product-detail-features"
                >
                  {p.features.map((f) => (
                    <span
                      key={f}
                      className="rounded-full border border-teal-500/30 bg-teal-50 px-3 py-1.5 text-xs font-medium text-teal-800"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.26}>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Button
                    asChild
                    className="h-12 flex-1 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white"
                    data-testid="product-detail-whatsapp-enquiry"
                  >
                    <a
                      href={WA.product(p.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-5 w-5" /> Enquire on WhatsApp
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-12 flex-1 rounded-full border-slate-300 text-navy hover:bg-slate-50"
                    data-testid="product-detail-call-button"
                  >
                    <a href={SITE.phoneHref}>
                      <Phone className="h-4 w-4" /> Call {SITE.phone}
                    </a>
                  </Button>
                </div>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Wrench className="h-3.5 w-3.5 text-teal-600" /> Free
                    installation in {SITE.city}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-teal-600" />{" "}
                    Genuine product warranty
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Droplets className="h-3.5 w-3.5 text-teal-600" /> Free
                    water test included
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="pb-20 lg:pb-28" data-testid="related-products">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
                More {p.category} purifiers
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {related.map((rp, i) => (
                <ProductCard key={rp.slug} p={rp} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
