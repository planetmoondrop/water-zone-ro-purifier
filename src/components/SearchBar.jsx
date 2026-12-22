import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { CATEGORIES, SOURCES } from "../config/site";

/**
 * variant="light" → your original white bar (use on light pages)
 * variant="dark"  → slim glass bar for the dark hero
 */
export default function SearchBar({
  initial = {},
  className = "",
  variant = "light",
  compact = false, // true → search box on its own row, filters + button below
}) {
  const navigate = useNavigate();
  const [category, setCategory] = useState(initial.category || "all");
  const [source, setSource] = useState(initial.source || "all");
  const [q, setQ] = useState(initial.q || "");
  const dark = variant === "dark";

  const submit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (category && category !== "all") params.set("category", category);
    if (source && source !== "all") params.set("source", source);
    if (q.trim()) params.set("q", q.trim());
    navigate(`/products${params.toString() ? `?${params.toString()}` : ""}`);
  };

  /* ───────────── DARK (hero) ───────────── */
  if (dark) {
    const trigger =
      "h-11 w-full justify-between gap-2 rounded-2xl border-0 bg-white/[0.05] px-4 text-sm text-white/85 shadow-none transition-colors hover:bg-white/10 focus:ring-1 focus:ring-sky-300/50 data-[placeholder]:text-white/50 [&_svg]:text-white/60 [&_svg]:opacity-100";
    const content = "border-white/10 bg-[#0a1d3f] text-white";
    const item =
      "text-white/80 focus:bg-white/10 focus:text-white data-[highlighted]:bg-white/10 data-[highlighted]:text-white";

    return (
      <form
        onSubmit={submit}
        className={`w-full rounded-3xl border border-white/15 bg-white/[0.06] p-2 backdrop-blur-xl ${className}`}
        data-testid="hero-search-bar"
      >
        {/* Row 1: search + button (button stays inside the bar) */}
        <div className="flex items-center gap-2">
          <div className="flex h-12 min-w-0 flex-1 items-center gap-3 px-4">
            <Search className="h-4 w-4 shrink-0 text-white/50" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search purifiers, membranes, plants…"
              className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-white/40"
              data-testid="hero-search-input"
            />
          </div>
          <Button
            type="submit"
            className="h-12 shrink-0 rounded-2xl bg-sky-400 px-6 font-medium text-[#061631] hover:bg-sky-300"
            data-testid="hero-search-submit-button"
          >
            Find Purifiers
          </Button>
        </div>

        {/* Row 2: filters */}
        <div className="mt-2 grid grid-cols-1 gap-2 border-t border-white/10 pt-2 sm:grid-cols-2">
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger
              className={trigger}
              data-testid="hero-search-category-select"
            >
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent className={content}>
              <SelectItem className={item} value="all">
                All Categories
              </SelectItem>
              {CATEGORIES.map((c) => (
                <SelectItem className={item} key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={source} onValueChange={setSource}>
            <SelectTrigger
              className={trigger}
              data-testid="hero-search-source-select"
            >
              <SelectValue placeholder="Water source / Use" />
            </SelectTrigger>
            <SelectContent className={content}>
              <SelectItem className={item} value="all">
                Any Water Source
              </SelectItem>
              {SOURCES.map((s) => (
                <SelectItem className={item} key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </form>
    );
  }

  /* ───────────── LIGHT (original look, always readable) ───────────── */
  // Explicit text colours: the bar no longer inherits "text-white" from a dark hero.
  const triggerCls = compact
    ? "h-12 min-w-[9.5rem] flex-1 justify-between gap-2 rounded-full border-slate-200 bg-slate-50 px-4 text-left text-sm text-slate-800 hover:bg-slate-100 data-[placeholder]:text-slate-500 [&_svg]:text-slate-500 [&_svg]:opacity-100"
    : "w-full lg:w-auto h-12 justify-between gap-2 rounded-full border-slate-200 bg-slate-50 px-4 text-left text-sm text-slate-800 hover:bg-slate-100 data-[placeholder]:text-slate-500 [&_svg]:text-slate-500 [&_svg]:opacity-100";

  const formCls = compact
    ? "flex flex-wrap items-center gap-2 rounded-3xl bg-white p-2.5 text-slate-800 [text-shadow:none] shadow-water border border-slate-200/80"
    : "flex flex-col lg:flex-row items-stretch lg:items-center gap-2 lg:gap-3 rounded-3xl lg:rounded-full bg-white p-2.5 text-slate-800 [text-shadow:none] shadow-water border border-slate-200/80";

  const inputWrapCls = compact
    ? "flex h-12 w-full min-w-0 items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 px-4 transition-colors focus-within:bg-white"
    : "flex min-w-0 flex-1 items-center gap-2.5 rounded-full bg-slate-50 border border-slate-200 px-4 h-12 lg:border-0 focus-within:bg-white transition-colors";

  return (
    <form
      onSubmit={submit}
      className={`${formCls} ${className}`}
      data-testid="hero-search-bar"
    >
      <div className={inputWrapCls}>
        <Search className="h-4 w-4 shrink-0 text-slate-500" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search purifiers, membranes, plants…"
          className="w-full min-w-0 bg-transparent text-sm text-slate-800 placeholder:text-slate-500 outline-none"
          data-testid="hero-search-input"
        />
      </div>

      <Select value={category} onValueChange={setCategory}>
        <SelectTrigger
          className={triggerCls}
          data-testid="hero-search-category-select"
        >
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          {CATEGORIES.map((c) => (
            <SelectItem key={c} value={c}>
              {c}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={source} onValueChange={setSource}>
        <SelectTrigger
          className={triggerCls}
          data-testid="hero-search-source-select"
        >
          <SelectValue placeholder="Water source / Use" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Any Water Source</SelectItem>
          {SOURCES.map((s) => (
            <SelectItem key={s} value={s}>
              {s}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        type="submit"
        className={`h-12 shrink-0 rounded-full bg-teal-600 px-7 font-medium text-white hover:bg-teal-700 ${compact ? "w-full sm:w-auto" : ""}`}
        data-testid="hero-search-submit-button"
      >
        Find Purifiers
      </Button>
    </form>
  );
}
