import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  MapPin,
  Phone,
  Globe,
  Mail,
  Bookmark,
  X,
  PlusCircle,
  ExternalLink,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import {
  BUSINESS_CATEGORIES,
  BUSINESS_LOCATIONS,
  BUSINESS_LISTINGS,
  type BusinessListing,
} from '../data/directoryData';
import { MARKETPLACE_PRODUCTS } from '../data/marketplaceData';

interface DirectoryViewProps {
  initialCity?: string;
  initialCategory?: string;
  initialQuery?: string;
  onAddToCart: (item: { id: number; name: string; price: number; image: string }) => void;
}

export const DirectoryView: React.FC<DirectoryViewProps> = ({
  initialCity = 'All',
  initialCategory = 'All',
  initialQuery = '',
  onAddToCart,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedIds, setSavedIds] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('abd_saved_biz') || '[]');
    } catch {
      return [];
    }
  });
  const [activeListing, setActiveListing] = useState<BusinessListing | null>(null);
  const [showListModal, setShowListModal] = useState(false);
  const [submittedBiz, setSubmittedBiz] = useState(false);

  const toggleSave = (id: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const next = savedIds.includes(id)
      ? savedIds.filter((x) => x !== id)
      : [...savedIds, id];
    setSavedIds(next);
    localStorage.setItem('abd_saved_biz', JSON.stringify(next));
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BUSINESS_LISTINGS.filter((b) => {
      if (savedOnly && !savedIds.includes(b.id)) return false;
      if (selectedCity !== 'All' && !b.locations.includes(selectedCity) && b.city !== selectedCity)
        return false;
      if (selectedCategory !== 'All' && !b.categories.includes(selectedCategory)) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q) ||
        b.categories.some((c) => c.toLowerCase().includes(q)) ||
        b.description.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCity, selectedCategory, savedOnly, savedIds]);

  const listingPlans = MARKETPLACE_PRODUCTS.filter((p) => p.category === 'listing-plan');

  return (
    <div className="space-y-4 pb-6">
      {/* Header & List Business CTA */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-white">Business Directory</h1>
          <p className="text-xs text-slate-400">
            {filtered.length} of {BUSINESS_LISTINGS.length} Black-owned businesses
          </p>
        </div>
        <button
          onClick={() => setShowListModal(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#D4A017] px-3 py-2 font-label text-[11px] font-bold uppercase tracking-wide text-[#11161F] shadow-md transition active:scale-95"
        >
          <PlusCircle className="h-3.5 w-3.5" /> List Business
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, city, restaurant, barbershop..."
          className="w-full rounded-2xl border border-white/15 bg-[#161C26] py-3 pl-10 pr-9 text-sm text-white placeholder-slate-400 focus:border-[#D4A017] focus:outline-none"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Filter Selectors */}
      <div className="flex gap-2">
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="flex-1 rounded-xl border border-white/10 bg-[#161C26] px-3 py-2 text-xs font-semibold text-white focus:border-[#D4A017] focus:outline-none"
        >
          <option value="All">All Cities ({BUSINESS_LOCATIONS.length})</option>
          {BUSINESS_LOCATIONS.filter((l) => l.count > 0).map((loc) => (
            <option key={loc.id} value={loc.name}>
              {loc.name} ({loc.count})
            </option>
          ))}
        </select>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="flex-1 rounded-xl border border-white/10 bg-[#161C26] px-3 py-2 text-xs font-semibold text-white focus:border-[#D4A017] focus:outline-none"
        >
          <option value="All">All Categories</option>
          {BUSINESS_CATEGORIES.filter((c) => c.count > 0).map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name} ({cat.count})
            </option>
          ))}
        </select>

        <button
          onClick={() => setSavedOnly(!savedOnly)}
          className={`flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
            savedOnly
              ? 'border-[#D4A017] bg-[#D4A017]/20 text-[#E8BA3C]'
              : 'border-white/10 bg-[#161C26] text-slate-300'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" />
          {savedIds.length}
        </button>
      </div>

      {/* Active Filter Clear */}
      {(selectedCity !== 'All' || selectedCategory !== 'All' || query || savedOnly) && (
        <div className="flex items-center justify-between rounded-xl bg-[#D4A017]/10 px-3 py-2 text-xs text-[#E8BA3C]">
          <span>
            Showing {filtered.length} results
            {selectedCity !== 'All' ? ` in ${selectedCity}` : ''}
            {selectedCategory !== 'All' ? ` • ${selectedCategory}` : ''}
          </span>
          <button
            onClick={() => {
              setSelectedCity('All');
              setSelectedCategory('All');
              setQuery('');
              setSavedOnly(false);
            }}
            className="font-bold underline"
          >
            Reset
          </button>
        </div>
      )}

      {/* Business Cards List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#161C26] p-8 text-center">
            <Building2 className="mx-auto h-10 w-10 text-slate-500" />
            <p className="mt-2 font-display text-base font-bold text-white">No listings match</p>
            <p className="mt-1 text-xs text-slate-400">Try clearing filters or searching another city.</p>
          </div>
        ) : (
          filtered.map((biz) => {
            const isSaved = savedIds.includes(biz.id);
            return (
              <motion.div
                key={biz.id}
                layout
                onClick={() => setActiveListing(biz)}
                className="cursor-pointer rounded-2xl border border-white/10 bg-[#161C26] p-4 transition hover:border-[#D4A017]/40 active:scale-[0.99]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#D4A017]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#E8BA3C]">
                        <MapPin className="h-2.5 w-2.5" /> {biz.city}
                      </span>
                      {biz.categories.slice(0, 2).map((cat) => (
                        <span
                          key={cat}
                          className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-medium text-slate-300"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-white">
                      {biz.name}
                    </h3>
                    {biz.description && (
                      <p className="mt-1 line-clamp-2 text-xs text-slate-400">{biz.description}</p>
                    )}
                  </div>
                  <button
                    onClick={(e) => toggleSave(biz.id, e)}
                    aria-label="Save business"
                    className={`rounded-xl p-2 transition ${
                      isSaved ? 'bg-[#D4A017]/20 text-[#E8BA3C]' : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                  </button>
                </div>

                {/* Quick Contact Bar */}
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/5 pt-2.5">
                  {biz.phone && (
                    <a
                      href={`tel:${biz.phone}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300"
                    >
                      <Phone className="h-3 w-3" /> {biz.phone}
                    </a>
                  )}
                  {biz.website && (
                    <a
                      href={biz.website}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-lg bg-sky-500/15 px-2.5 py-1 text-[11px] font-semibold text-sky-300"
                    >
                      <Globe className="h-3 w-3" /> Website
                    </a>
                  )}
                  <span className="ml-auto text-[11px] font-semibold text-[#D4A017]">
                    Details →
                  </span>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Business Detail Bottom Sheet */}
      <AnimatePresence>
        {activeListing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveListing(null)}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-white/15 bg-[#11161F] p-5 sm:rounded-3xl"
            >
              <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-white/20 sm:hidden" />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#D4A017]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#E8BA3C]">
                    <MapPin className="h-3 w-3" /> {activeListing.city}
                  </span>
                  <h2 className="mt-2 font-display text-xl font-extrabold text-white">
                    {activeListing.name}
                  </h2>
                </div>
                <button
                  onClick={() => setActiveListing(null)}
                  className="rounded-full bg-white/10 p-2 text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {activeListing.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-200"
                  >
                    {cat}
                  </span>
                ))}
              </div>

              {activeListing.description && (
                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-300">
                  {activeListing.description}
                </p>
              )}

              <div className="mt-5 space-y-2.5 rounded-2xl border border-white/10 bg-[#161C26] p-4 text-xs">
                {activeListing.address && (
                  <div className="flex items-start gap-2.5 text-slate-200">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A017]" />
                    <span>{activeListing.address}</span>
                  </div>
                )}
                {activeListing.phone && (
                  <a
                    href={`tel:${activeListing.phone}`}
                    className="flex items-center gap-2.5 text-emerald-300"
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    <span>{activeListing.phone}</span>
                  </a>
                )}
                {activeListing.email && (
                  <a
                    href={`mailto:${activeListing.email}`}
                    className="flex items-center gap-2.5 text-sky-300"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    <span>{activeListing.email}</span>
                  </a>
                )}
              </div>

              <div className="mt-5 flex gap-2.5">
                <a
                  href={activeListing.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#D4A017] py-3 font-label text-xs font-bold uppercase tracking-wide text-[#11161F]"
                >
                  View Official Listing <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  onClick={() => toggleSave(activeListing.id)}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-bold text-white"
                >
                  {savedIds.includes(activeListing.id) ? 'Saved' : 'Save'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* List Your Business Modal */}
      <AnimatePresence>
        {showListModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowListModal(false)}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-4"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-white/15 bg-[#11161F] p-5 sm:rounded-3xl"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-extrabold text-white">
                  List Your Business
                </h2>
                <button
                  onClick={() => setShowListModal(false)}
                  className="rounded-full bg-white/10 p-2 text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Increase your reach, build verified trust, and connect with supporters nationwide.
              </p>

              {/* Listing Packages */}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {listingPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#161C26] p-3"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase text-[#D4A017]">
                        {plan.badge}
                      </span>
                      <h3 className="mt-0.5 font-display text-sm font-bold text-white">
                        {plan.name.replace('Business Listing – ', '')}
                      </h3>
                      <p className="mt-1 text-[11px] text-slate-400">{plan.description}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-display text-base font-extrabold text-white">
                        ${plan.price}
                      </span>
                      <button
                        onClick={() => {
                          onAddToCart({
                            id: plan.id,
                            name: plan.name,
                            price: plan.price,
                            image: plan.images[0],
                          });
                          setShowListModal(false);
                        }}
                        className="rounded-lg bg-[#D4A017] px-2.5 py-1 text-[11px] font-bold text-[#11161F]"
                      >
                        Select
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Submission Form */}
              {submittedBiz ? (
                <div className="mt-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-400" />
                  <p className="mt-2 font-display text-base font-bold text-white">
                    Application Received!
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    American Black Directory will review your business details shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmittedBiz(true);
                  }}
                  className="mt-5 space-y-2.5 border-t border-white/10 pt-4"
                >
                  <p className="font-label text-xs font-bold uppercase tracking-wider text-[#D4A017]">
                    Quick Business Inquiry
                  </p>
                  <input
                    required
                    placeholder="Business Name"
                    className="w-full rounded-xl border border-white/10 bg-[#161C26] px-3 py-2.5 text-xs text-white placeholder-slate-400"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      required
                      placeholder="City & State"
                      className="w-full rounded-xl border border-white/10 bg-[#161C26] px-3 py-2.5 text-xs text-white placeholder-slate-400"
                    />
                    <input
                      required
                      placeholder="Phone Number"
                      className="w-full rounded-xl border border-white/10 bg-[#161C26] px-3 py-2.5 text-xs text-white placeholder-slate-400"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-white py-2.5 font-label text-xs font-bold uppercase tracking-wide text-[#11161F]"
                  >
                    Submit Business Info
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
