import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingBag,
  BookOpen,
  Plane,
  Radio,
  Play,
  Pause,
  ExternalLink,
  CheckCircle2,
  Calendar,
  Plus,
} from 'lucide-react';
import {
  MARKETPLACE_PRODUCTS,
  BROADCAST_EPISODES,
  TRAVEL_CLUB_2026_TOURS,
  type BroadcastEpisode,
} from '../data/marketplaceData';

interface MarketViewProps {
  initialSection?: 'dr-fresh' | 'books' | 'broadcast-travel';
  onAddToCart: (item: { id: number; name: string; price: number; image: string }) => void;
  activeEpisode: BroadcastEpisode | null;
  isPlaying: boolean;
  onSelectEpisode: (ep: BroadcastEpisode) => void;
}

export const MarketView: React.FC<MarketViewProps> = ({
  initialSection = 'dr-fresh',
  onAddToCart,
  activeEpisode,
  isPlaying,
  onSelectEpisode,
}) => {
  const [section, setSection] = useState<'dr-fresh' | 'books' | 'broadcast-travel'>(
    initialSection
  );
  const [tourSubmitted, setTourSubmitted] = useState(false);

  const drFreshItems = MARKETPLACE_PRODUCTS.filter((p) => p.category === 'dr-fresh');
  const books = MARKETPLACE_PRODUCTS.filter((p) => p.category === 'book');
  const travelMembership = MARKETPLACE_PRODUCTS.find((p) => p.category === 'membership');

  return (
    <div className="space-y-5 pb-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-white">ABD Marketplace</h1>
        <p className="text-xs text-slate-400">
          Dr. Fresh Foods, Digital Library, Broadcasts & Travel Club
        </p>
      </div>

      {/* Segmented Control */}
      <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-white/10 bg-[#161C26] p-1">
        {[
          { id: 'dr-fresh', label: 'Dr. Fresh', icon: ShoppingBag },
          { id: 'books', label: 'Books', icon: BookOpen },
          { id: 'broadcast-travel', label: 'Media & Travel', icon: Plane },
        ].map((tab) => {
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSection(tab.id as typeof section)}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                active
                  ? 'bg-[#D4A017] text-[#11161F] shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <tab.icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SECTION 1: DR. FRESH FOODS */}
      {section === 'dr-fresh' && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="rounded-3xl border border-[#D4A017]/30 bg-gradient-to-br from-[#1B1710] to-[#161C26] p-4">
            <span className="font-label text-[10px] font-bold uppercase tracking-widest text-[#D4A017]">
              Saint Louis, Missouri
            </span>
            <h2 className="mt-1 font-display text-xl font-extrabold text-white">
              Visit Dr. Fresh Foods, LLC
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Signature A1 Grade Out-of-Shell Pecans, Gourmet Butter & Caramel Popcorn, Chicken
              Cracklins, and Almonds.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3.5">
            {drFreshItems.map((prod) => (
              <div
                key={prod.id}
                className="flex gap-3.5 overflow-hidden rounded-2xl border border-white/10 bg-[#161C26] p-3"
              >
                <img
                  src={prod.images[0]}
                  alt={prod.name}
                  className="h-28 w-28 shrink-0 rounded-xl object-cover"
                />
                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#D4A017]/15 px-2 py-0.5 text-[10px] font-bold text-[#E8BA3C]">
                        {prod.badge}
                      </span>
                      <span className="font-display text-base font-extrabold text-white">
                        {prod.priceLabel}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-sm font-bold leading-snug text-white">
                      {prod.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[11px] text-slate-400">
                      {prod.description}
                    </p>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2">
                    <button
                      onClick={() =>
                        onAddToCart({
                          id: prod.id,
                          name: prod.name,
                          price: prod.price,
                          image: prod.images[0],
                        })
                      }
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-[#D4A017] py-2 text-xs font-bold text-[#11161F] transition active:scale-95"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add to Cart
                    </button>
                    <a
                      href={prod.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300"
                      aria-label="Open on website"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* SECTION 2: BOOKS & DIGITAL LIBRARY */}
      {section === 'books' && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="rounded-3xl border border-white/10 bg-[#161C26] p-4">
            <span className="font-label text-[10px] font-bold uppercase tracking-widest text-[#D4A017]">
              Books That Inform, Inspire & Empower
            </span>
            <h2 className="mt-1 font-display text-xl font-extrabold text-white">
              Lesly Gatheright Digital Library
            </h2>
            <p className="mt-1 text-xs text-slate-300">
              Instant $9.99 PDF editions or order print copies via Amazon & ABD Bookshelf.
            </p>
          </div>

          <div className="space-y-3.5">
            {books.map((book) => (
              <div
                key={book.id}
                className="flex gap-3.5 rounded-2xl border border-white/10 bg-[#161C26] p-3"
              >
                <img
                  src={book.images[0]}
                  alt={book.name}
                  className="h-36 w-24 shrink-0 rounded-xl border border-white/10 object-cover"
                />
                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[#E8BA3C]">
                      {book.badge}
                    </span>
                    <h3 className="mt-1.5 font-display text-sm font-bold text-white">
                      {book.name}
                    </h3>
                    <p className="mt-1 line-clamp-3 text-[11px] leading-relaxed text-slate-400">
                      {book.description}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={() =>
                        onAddToCart({
                          id: book.id,
                          name: `${book.name} (PDF)`,
                          price: book.price,
                          image: book.images[0],
                        })
                      }
                      className="flex-1 rounded-xl bg-[#D4A017] py-2 text-xs font-bold text-[#11161F] transition active:scale-95"
                    >
                      Buy PDF • ${book.price.toFixed(2)}
                    </button>
                    <a
                      href={book.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-[11px] font-semibold text-slate-200"
                    >
                      Site
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* SECTION 3: BROADCAST & TRAVEL CLUB */}
      {section === 'broadcast-travel' && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* DBA Broadcast Player */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Radio className="h-5 w-5 text-[#FC3C3C]" />
              <h2 className="font-display text-lg font-extrabold text-white">
                Discover Black America Broadcast
              </h2>
            </div>
            <div className="space-y-2.5">
              {BROADCAST_EPISODES.map((ep) => {
                const isCurrent = activeEpisode?.id === ep.id;
                return (
                  <button
                    key={ep.id}
                    onClick={() => onSelectEpisode(ep)}
                    className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition ${
                      isCurrent
                        ? 'border-[#D4A017] bg-[#D4A017]/15'
                        : 'border-white/10 bg-[#161C26] hover:border-white/25'
                    }`}
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D4A017] text-[#11161F]">
                      {isCurrent && isPlaying ? (
                        <Pause className="h-5 w-5" />
                      ) : (
                        <Play className="h-5 w-5 translate-x-0.5" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-sm font-bold text-white">{ep.title}</p>
                      <p className="text-[11px] text-[#E8BA3C]">
                        {ep.day} • {ep.date}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-400">
                        {ep.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Travel Club */}
          <div className="space-y-3 rounded-3xl border border-[#D4A017]/30 bg-[#161C26] p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-label text-[10px] font-bold uppercase tracking-widest text-[#D4A017]">
                  Travel With Purpose
                </span>
                <h2 className="mt-1 font-display text-lg font-extrabold text-white">
                  Discover Black America Travel Club
                </h2>
              </div>
              {travelMembership && (
                <button
                  onClick={() =>
                    onAddToCart({
                      id: travelMembership.id,
                      name: travelMembership.name,
                      price: travelMembership.price,
                      image: travelMembership.images[0],
                    })
                  }
                  className="shrink-0 rounded-xl bg-[#D4A017] px-3 py-2 text-xs font-bold text-[#11161F]"
                >
                  Join $50/yr
                </button>
              )}
            </div>
            <p className="text-xs leading-relaxed text-slate-300">
              Curated cultural tours exploring historic landmarks, dining at Black-owned restaurants,
              and uplifting local Black entrepreneurs.
            </p>

            {/* 2026 Tour Dates */}
            <div className="space-y-2 pt-2">
              <p className="font-label text-[11px] font-bold uppercase tracking-wider text-[#E8BA3C]">
                2026 Tour Schedule
              </p>
              <div className="grid grid-cols-1 gap-2">
                {TRAVEL_CLUB_2026_TOURS.map((tour) => (
                  <div
                    key={tour.city}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#11161F] px-3 py-2.5"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-white">{tour.city}</p>
                      <p className="text-[11px] text-slate-400">{tour.highlight}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#D4A017]/15 px-2 py-1 text-[10px] font-bold text-[#E8BA3C]">
                      <Calendar className="h-3 w-3" /> {tour.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tour Inquiry Form */}
            {tourSubmitted ? (
              <div className="mt-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-center">
                <CheckCircle2 className="mx-auto h-6 w-6 text-emerald-400" />
                <p className="mt-1 text-xs font-bold text-white">
                  Tour inquiry received! We’ll reach out with itinerary details.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setTourSubmitted(true);
                }}
                className="mt-3 space-y-2 border-t border-white/10 pt-3"
              >
                <p className="text-xs font-bold text-white">Join Us on the Next Tour</p>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    required
                    type="email"
                    placeholder="Email"
                    className="rounded-xl border border-white/10 bg-[#11161F] px-3 py-2 text-xs text-white placeholder-slate-400"
                  />
                  <input
                    required
                    placeholder="Contact Number"
                    className="rounded-xl border border-white/10 bg-[#11161F] px-3 py-2 text-xs text-white placeholder-slate-400"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-white py-2.5 text-xs font-bold text-[#11161F]"
                >
                  Request Tour Info
                </button>
              </form>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};
