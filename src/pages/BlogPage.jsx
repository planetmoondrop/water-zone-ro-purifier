import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import CtaBanner from "../components/CtaBanner";
import { Reveal, MaskedLine } from "../components/Reveal";
import { BLOG_POSTS, IMAGES, WA } from "../config/site";

export default function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS;
  return (
    <>
      <section
        className="relative overflow-hidden bg-navy noise"
        data-testid="blog-hero"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-navy/75 via-navy-dark/85 to-navy-dark" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-32 lg:pt-40 pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-300">
            The Water Zone Journal
          </p>
          <h1
            className="mt-4 max-w-3xl font-display font-bold tracking-tight text-white text-3xl sm:text-5xl lg:text-6xl leading-[1.08]"
            data-testid="blog-headline"
          >
            <MaskedLine delay={0.15}>Water knowledge for</MaskedLine>
            <MaskedLine delay={0.27}>every Belgavi household</MaskedLine>
          </h1>
        </div>
      </section>

      <section className="py-16 lg:py-24" data-testid="blog-list">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <Link
              to={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-card transition-all duration-300 hover:shadow-water lg:grid-cols-2"
              data-testid="blog-featured"
            >
              <div className="relative overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  loading="lazy"
                  decoding="async"
                  className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] lg:h-full"
                />
                <span className="absolute top-4 left-4 rounded-full bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white">
                  Latest
                </span>
              </div>
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-teal-600" />
                    {featured.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 className="h-3.5 w-3.5 text-teal-600" />
                    {featured.readTime}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl lg:text-3xl font-bold leading-snug text-navy transition-colors group-hover:text-teal-700">
                  {featured.title}
                </h2>
                <p className="mt-4 text-sm lg:text-base leading-relaxed text-slate-600">
                  {featured.excerpt}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600">
                  Read the guide{" "}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.07} className="h-full">
                <Link
                  to={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-water"
                  data-testid={`blog-card-${post.slug}`}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5 text-teal-600" />
                        {post.date}
                      </span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="mt-3 flex-none font-display text-lg font-semibold leading-snug text-navy transition-colors group-hover:text-teal-700">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Still unsure which purifier fits your home?"
        sub="Skip the research — send us your water source and TDS on WhatsApp, and get a written recommendation within the hour."
        image={IMAGES.ctaBanner}
        waMessage="Hello Water Zone, I read your blog and would like a purifier recommendation for my home."
        testid="blog-cta-banner"
      />
    </>
  );
}
