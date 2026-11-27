import React from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  MapPin,
  ArrowRight,
  Scale,
  ShoppingBag,
  Radio,
  Sparkles,
  BookOpen,
  Briefcase,
  ChevronRight,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  FOUNDER_MESSAGE,
  PETITION_CAMPAIGN,
} from '../data/founderAndAdvocacyData';
import {
  BUSINESS_CATEGORIES,
  BUSINESS_LOCATIONS,
  BUSINESS_LISTINGS,
} from '../data/directoryData';
import { DR_FRESH_FEATURED } from '../data/marketplaceData';
import { ARTICLES, type Article } from '../data/articlesData';

export type TabId = 'home' | 'directory' | 'market' | 'justice' | 'more';

interface HomeViewProps {
  onNavigate: (tab: TabId) => void;
  onFilterDirectory: (opts: { city?: string; category?: string; query?: string }) => void;
  onOpenArticle: (article: Article) => void;
  onOpenFounder: () => void;
  onAddToCart: (item: { id: number; name: string; price: number; image: string }) => void;
  onPlayBroadcast: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onFilterDirectory,
  onOpenArticle,
  onOpenFounder,
  onAddToCart,
  onPlayBroadcast,
}) => {
  const [quickQuery, setQuickQuery] = React.useState('');

  const featuredCities = BUSINESS_LOCATIONS.filter((l) => l.image);
  const topCategories = BUSINESS_CATEGORIES.filter((c) => c.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);
  const featuredArticles = ARTICLES.slice(0, 6);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onFilterDirectory({ query: quickQuery });
  };

  return (
    <div className="space-y-6 pb-6">
      {/* Hero Card with Original US Map Artwork */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-3xl border border-[#D4A017]/30 bg-gradient-to-br from-[#161C26] via-[#11161F] to-[#0B0E14] p-5 shadow-2xl"
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#D4A017]/15 blur-3xl" />
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A017]/40 bg-[#D4A017]/10 px-3 py-1 font-label text-[10px] font-bold uppercase tracking-wider text-[#E8BA3C]">
            <Sparkles className="h-3 w-3" /> Est. 1974 • National Directory
          </span>
          <button
            onClick={onPlayBroadcast}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FC3C3C]/15 px-2.5 py-1 text-[11px] font-semibold text-[#FC3C3C] ring-1 ring-[#FC3C3C]/30 transition active:scale-95"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FC3C3C]" />
            DBA Broadcast
          </button>
        </div>

        <h1 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-white">
          Discover Black America Today
        </h1>
        <p className="mt-1 text-xs font-medium text-[#D4A017]">
          AmericanBlackDirectory.com • Powered by Dr. Fresh Limited LLC
        </p>
        <p className="mt-2 text-xs leading-relaxed text-slate-300">
          Find great Black-owned places to stay, eat, shop, or visit from locals across 23+ U.S. cities.
        </p>

        {/* Original Map Visual */}
        <div className="mt-3 overflow-hidden rounded-2xl border border-white/10 bg-black/40">
          <img
            src={BRAND_ASSETS.heroMap}
            alt="American Black Directory National Map"
            className="h-36 w-full object-cover object-center"
          />
        </div>

        {/* Quick Search */}
        <form onSubmit={handleQuickSearch} className="mt-3.5 flex gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder={`Search ${BUSINESS_LISTINGS.length} Black-owned businesses...`}
              className="w-full rounded-xl border border-white/15 bg-[#0B0E14]/90 py-2.5 pl-9 pr-3 text-sm text-white placeholder-slate-400 focus:border-[#D4A017] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-[#D4A017] px-4 py-2.5 font-label text-xs font-bold uppercase tracking-wide text-[#11161F] transition hover:bg-[#E8BA3C] active:scale-95"
          >
            Go
          </button>
        </form>

        {/* Quick City Chips */}
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
          {['Saint Louis', 'Memphis', 'Atlanta', 'Chicago', 'Nashville', 'New Orleans', 'Tulsa'].map((city) => (
            <button
              key={city}
              onClick={() => onFilterDirectory({ city })}
              className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 transition hover:border-[#D4A017]/60 hover:text-[#E8BA3C] active:scale-95"
            >
              {city}
            </button>
          ))}
        </div>
      </motion.section>

      {/* Quick Action Grid */}
      <section className="grid grid-cols-4 gap-2.5">
        {[
          { label: 'Directory', icon: Briefcase, color: 'text-[#D4A017]', bg: 'bg-[#D4A017]/15', action: () => onNavigate('directory') },
          { label: 'Petition', icon: Scale, color: 'text-[#FC3C3C]', bg: 'bg-[#FC3C3C]/15', action: () => onNavigate('justice') },
          { label: 'Dr. Fresh', icon: ShoppingBag, color: 'text-emerald-400', bg: 'bg-emerald-500/15', action: () => onNavigate('market') },
          { label: 'Broadcast', icon: Radio, color: 'text-sky-400', bg: 'bg-sky-500/15', action: onPlayBroadcast },
        ].map((item) => (
          <button
            key={item.label}
            onClick={item.action}
            className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-[#161C26] py-3 px-2 transition hover:border-[#D4A017]/40 active:scale-95"
          >
            <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.bg}`}>
              <item.icon className={`h-4 w-4 ${item.color}`} />
            </div>
            <span className="text-[11px] font-semibold text-slate-200">{item.label}</span>
          </button>
        ))}
      </section>

      {/* Advocacy & Petition Highlight */}
      <section
        onClick={() => onNavigate('justice')}
        className="cursor-pointer overflow-hidden rounded-3xl border border-[#FC3C3C]/30 bg-gradient-to-r from-[#1E1418] to-[#161C26] p-4 shadow-lg transition active:scale-[0.99]"
      >
        <div className="flex items-center gap-3.5">
          <img
            src={BRAND_ASSETS.mississippiPoster}
            alt="Mississippi Justice Advocacy"
            className="h-24 w-18 shrink-0 rounded-xl border border-white/10 object-cover"
          />
          <div className="min-w-0 flex-1">
            <span className="inline-block rounded-full bg-[#FC3C3C]/20 px-2 py-0.5 font-label text-[10px] font-bold uppercase tracking-wider text-[#FC3C3C]">
              National Petition
            </span>
            <h2 className="mt-1 font-display text-base font-bold leading-snug text-white">
              {PETITION_CAMPAIGN.title}
            </h2>
            <p className="mt-1 line-clamp-2 text-xs text-slate-300">
              Join Mr. Gatheright’s call for accountability & the Noland Wells FBI investigation.
            </p>
            <div className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#E8BA3C]">
              Sign & View Exhibits <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>
        </div>
      </section>

      {/* Browse Selected Cities */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-white">Browse Selected Cities</h2>
            <p className="text-xs text-slate-400">Explore featured Black business hubs</p>
          </div>
          <button
            onClick={() => onNavigate('directory')}
            className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#D4A017]"
          >
            All 23 <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
          {featuredCities.map((city) => (
            <button
              key={city.id}
              onClick={() => onFilterDirectory({ city: city.name })}
              className="group relative h-36 w-44 shrink-0 overflow-hidden rounded-2xl border border-white/10 text-left transition active:scale-95"
            >
              <img
                src={city.image!}
                alt={city.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-2.5 left-3 right-3">
                <div className="flex items-center gap-1 text-[#E8BA3C]">
                  <MapPin className="h-3 w-3" />
                  <span className="text-[11px] font-bold">{city.count} Listings</span>
                </div>
                <p className="font-display text-base font-bold text-white">{city.name}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Browse Selected Categories */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-white">Popular Categories</h2>
          <button
            onClick={() => onNavigate('directory')}
            className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#D4A017]"
          >
            View All <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {topCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onFilterDirectory({ category: cat.name })}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#161C26] p-3 text-left transition hover:border-[#D4A017]/50 active:scale-95"
            >
              <span className="line-clamp-1 text-xs font-semibold text-slate-100">{cat.name}</span>
              <span className="ml-2 shrink-0 rounded-full bg-[#D4A017]/15 px-2 py-0.5 text-[10px] font-bold text-[#E8BA3C]">
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Message from Founder Lesly Gatheright */}
      <section className="overflow-hidden rounded-3xl border border-[#D4A017]/30 bg-[#161C26] p-5">
        <div className="flex items-center gap-3.5">
          <img
            src={BRAND_ASSETS.founderPhoto}
            alt="Lesly Gatheright - Founder"
            className="h-16 w-16 shrink-0 rounded-2xl border-2 border-[#D4A017]/60 object-cover object-top"
          />
          <div>
            <span className="font-label text-[10px] font-bold uppercase tracking-widest text-[#D4A017]">
              A Message From Our Founder
            </span>
            <h2 className="font-display text-lg font-bold text-white">{FOUNDER_MESSAGE.name}</h2>
            <p className="text-xs text-slate-400">
              {FOUNDER_MESSAGE.title} • {FOUNDER_MESSAGE.est}
            </p>
          </div>
        </div>
        <blockquote className="mt-3.5 border-l-2 border-[#D4A017] pl-3 font-serif-editorial text-xs italic leading-relaxed text-slate-200">
          “{FOUNDER_MESSAGE.body[0].slice(0, 195)}...”
        </blockquote>
        <button
          onClick={onOpenFounder}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#D4A017]/40 bg-[#D4A017]/10 py-2.5 text-xs font-bold text-[#E8BA3C] transition hover:bg-[#D4A017]/20 active:scale-95"
        >
          Read Full Founder Message & Biography <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </section>

      {/* Dr. Fresh Foods Showcase */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-white">Dr. Fresh Foods, LLC</h2>
            <p className="text-xs text-slate-400">Saint Louis, Missouri • Marketplace</p>
          </div>
          <button
            onClick={() => onNavigate('market')}
            className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#D4A017]"
          >
            Shop All <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
          {DR_FRESH_FEATURED.map((item) => (
            <div
              key={item.id}
              className="flex w-52 shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#161C26]"
            >
              <div>
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="h-32 w-full object-cover"
                />
                <div className="p-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4A017]">
                    {item.packInfo}
                  </span>
                  <h3 className="mt-0.5 font-display text-sm font-bold text-white">{item.name}</h3>
                  <p className="mt-1 line-clamp-2 text-[11px] text-slate-400">{item.subtitle}</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-white/5 px-3 py-2.5">
                <span className="font-display text-sm font-bold text-white">
                  ${item.price.toFixed(2)}
                </span>
                <button
                  onClick={() =>
                    onAddToCart({
                      id: item.id === 'pecans' ? 3371 : item.id === 'butter-popcorn' ? 3343 : 3399,
                      name: item.name,
                      price: item.price,
                      image: item.images[0],
                    })
                  }
                  className="rounded-lg bg-[#D4A017] px-2.5 py-1 text-[11px] font-bold text-[#11161F] transition active:scale-95"
                >
                  + Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* News & Historic Black Figures */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-white">News & Historic Figures</h2>
            <p className="text-xs text-slate-400">22 archival essays & biographies</p>
          </div>
          <button
            onClick={() => onNavigate('more')}
            className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#D4A017]"
          >
            All 22 <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
          {featuredArticles.map((art) => (
            <button
              key={art.id}
              onClick={() => onOpenArticle(art)}
              className="w-56 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#161C26] text-left transition hover:border-[#D4A017]/50 active:scale-95"
            >
              <img src={art.image} alt={art.title} className="h-28 w-full object-cover" />
              <div className="p-3">
                <h3 className="line-clamp-1 font-display text-sm font-bold text-white">
                  {art.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-[11px] text-slate-400">{art.excerpt}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#D4A017]">
                  <BookOpen className="h-3 w-3" /> Read Article
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
