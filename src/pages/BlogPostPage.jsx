import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { BLOG_POSTS, SITE, WA } from "../config/site";
import { Button } from "../components/ui/button";

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((b) => b.slug === slug);

  if (!post)
    return (
      <div className="mx-auto max-w-2xl px-4 pt-40 pb-32 text-center">
        <h1 className="font-display text-3xl font-bold text-navy">
          That article has moved on.
        </h1>
        <Button
          asChild
          className="mt-8 rounded-full bg-navy hover:bg-navy-light h-12 px-7 text-white"
          data-testid="blog-back-link"
        >
          <Link to="/blog">Back to the journal</Link>
        </Button>
      </div>
    );

  const others = BLOG_POSTS.filter((b) => b.slug !== slug);

  return (
    <article className="pt-28 lg:pt-36 pb-20" data-testid="blog-post-page">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-teal-600"
          data-testid="blog-back-to-list"
        >
          <ArrowLeft className="h-4 w-4" /> All articles
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5 text-teal-600" />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-3.5 w-3.5 text-teal-600" />
            {post.readTime}
          </span>
        </div>
        <h1
          className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] text-navy"
          data-testid="blog-post-title"
        >
          {post.title}
        </h1>
        <Reveal>
          <img
            src={post.image}
            alt={post.title}
            className="mt-10 aspect-[16/9] w-full rounded-[2rem] object-cover shadow-water"
            data-testid="blog-post-image"
          />
        </Reveal>
        <div className="mt-10 space-y-6">
          {post.body.map((para, i) => (
            <Reveal key={i} delay={Math.min(i * 0.04, 0.2)}>
              <p className="text-base lg:text-lg leading-relaxed text-slate-700 first:font-medium first:text-navy">
                {para}
              </p>
            </Reveal>
          ))}
        </div>
        <div
          className="mt-14 rounded-3xl bg-secondary/70 p-8 text-center"
          data-testid="blog-post-cta"
        >
          <p className="font-display text-xl font-bold text-navy">
            Want this checked at your own tap?
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Book a free water test anywhere in {SITE.city} — we bring the TDS
            meter, you bring the questions.
          </p>
          <Button
            asChild
            className="mt-6 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 px-7 text-white"
            data-testid="blog-post-whatsapp"
          >
            <a href={WA.advice} target="_blank" rel="noopener noreferrer">
              Book free water test
            </a>
          </Button>
        </div>

        <div className="mt-16" data-testid="blog-more-posts">
          <h2 className="font-display text-xl font-bold text-navy">
            Keep reading
          </h2>
          <div className="mt-5 space-y-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                to={`/blog/${o.slug}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 transition-all duration-300 hover:border-teal-500/40 hover:shadow-card"
                data-testid={`blog-more-${o.slug}`}
              >
                <span className="font-display text-sm font-semibold text-navy group-hover:text-teal-700">
                  {o.title}
                </span>
                <ArrowLeft className="h-4 w-4 rotate-180 shrink-0 text-teal-600" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
