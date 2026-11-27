import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Home,
  Search,
  ShoppingBag,
  Scale,
  Compass,
  Pause,
  Play,
  X,
  Radio,
} from 'lucide-react';
import { BRAND_ASSETS } from './data/founderAndAdvocacyData';
import { BROADCAST_EPISODES, type BroadcastEpisode } from './data/marketplaceData';
import { type Article } from './data/articlesData';
import { HomeView, type TabId } from './components/HomeView';
import { DirectoryView } from './components/DirectoryView';
import { MarketView } from './components/MarketView';
import { JusticeView } from './components/JusticeView';
import { MoreView, ArticleReaderModal } from './components/MoreView';
import { CartDrawer, type CartItem } from './components/CartDrawer';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [dirFilter, setDirFilter] = useState<{
    city?: string;
    category?: string;
    query?: string;
  }>({});
  const [marketInitial, setMarketInitial] = useState<'dr-fresh' | 'books' | 'broadcast-travel'>(
    'dr-fresh'
  );
  const [moreInitial, setMoreInitial] = useState<'founder' | 'articles' | 'services' | 'contact'>(
    'founder'
  );
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  // Cart State
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('abd_cart') || '[]');
    } catch {
      return [];
    }
  });
  const [toast, setToast] = useState<string | null>(null);

  // Global Audio Broadcast State
  const mainRef = useRef<HTMLElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [activeEpisode, setActiveEpisode] = useState<BroadcastEpisode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeTab]);

  useEffect(() => {
    localStorage.setItem('abd_cart', JSON.stringify(cart));
  }, [cart]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const handleAddToCart = (item: { id: number; name: string; price: number; image: string }) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    showToast(`Added "${item.name}" to bag`);
  };

  const handleSelectEpisode = (ep: BroadcastEpisode) => {
    if (activeEpisode?.id === ep.id && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
      return;
    }
    setActiveEpisode(ep);
    setIsPlaying(true);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.src = ep.audioUrl;
        audioRef.current.play().catch(() => {});
      }
    }, 50);
  };

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-[#07090D] text-white sm:flex sm:items-center sm:justify-center sm:py-6">
      {/* Mobile App Shell */}
      <div className="relative mx-auto flex min-h-screen w-full max-w-[440px] flex-col bg-[#0B0E14] shadow-[0_0_80px_rgba(0,0,0,0.9)] sm:min-h-[844px] sm:max-h-[860px] sm:overflow-hidden sm:rounded-[38px] sm:border sm:border-white/15">
        {/* Top App Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#11161F]/95 px-4 py-3 backdrop-blur-md">
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <img
              src={BRAND_ASSETS.logoPrimary}
              alt="American Black Directory"
              className="h-9 w-auto rounded-lg bg-white/95 px-1.5 py-0.5 object-contain"
            />
            <div>
              <p className="font-display text-sm font-extrabold leading-none text-white">
                American Black Directory
              </p>
              <p className="mt-0.5 font-label text-[9px] font-bold uppercase tracking-widest text-[#D4A017]">
                Est. 1974 • Mobile
              </p>
            </div>
          </button>

          <button
            onClick={() => setCartOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-[#161C26] text-white transition active:scale-95"
            aria-label="Open Cart"
          >
            <ShoppingBag className="h-4.5 w-4.5 text-[#E8BA3C]" />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#FC3C3C] text-[10px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </button>
        </header>

        {/* Scrollable Screen Body */}
        <main ref={mainRef} className="flex-1 overflow-y-auto px-4 pt-4 pb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {activeTab === 'home' && (
                <HomeView
                  onNavigate={(tab) => setActiveTab(tab)}
                  onFilterDirectory={(opts) => {
                    setDirFilter(opts);
                    setActiveTab('directory');
                  }}
                  onOpenArticle={(art) => setActiveArticle(art)}
                  onOpenFounder={() => {
                    setMoreInitial('founder');
                    setActiveTab('more');
                  }}
                  onAddToCart={handleAddToCart}
                  onPlayBroadcast={() => {
                    setMarketInitial('broadcast-travel');
                    setActiveTab('market');
                    if (!activeEpisode) handleSelectEpisode(BROADCAST_EPISODES[0]);
                  }}
                />
              )}

              {activeTab === 'directory' && (
                <DirectoryView
                  key={`${dirFilter.city}-${dirFilter.category}-${dirFilter.query}`}
                  initialCity={dirFilter.city || 'All'}
                  initialCategory={dirFilter.category || 'All'}
                  initialQuery={dirFilter.query || ''}
                  onAddToCart={handleAddToCart}
                />
              )}

              {activeTab === 'market' && (
                <MarketView
                  key={marketInitial}
                  initialSection={marketInitial}
                  onAddToCart={handleAddToCart}
                  activeEpisode={activeEpisode}
                  isPlaying={isPlaying}
                  onSelectEpisode={handleSelectEpisode}
                />
              )}

              {activeTab === 'justice' && <JusticeView />}

              {activeTab === 'more' && (
                <MoreView
                  key={moreInitial}
                  initialSection={moreInitial}
                  onOpenArticle={(art) => setActiveArticle(art)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Mini Broadcast Audio Bar */}
        <audio
          ref={audioRef}
          onEnded={() => setIsPlaying(false)}
          onPause={() => setIsPlaying(false)}
          onPlay={() => setIsPlaying(true)}
        />
        <AnimatePresence>
          {activeEpisode && (
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              className="absolute bottom-[68px] left-3 right-3 z-30 flex items-center gap-3 rounded-2xl border border-[#D4A017]/40 bg-[#161C26]/95 px-3 py-2 shadow-xl backdrop-blur-md"
            >
              <button
                onClick={() => handleSelectEpisode(activeEpisode)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#D4A017] text-[#11161F]"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 text-[10px] font-bold uppercase text-[#FC3C3C]">
                  <Radio className="h-3 w-3" /> {isPlaying ? 'Playing Now' : 'Paused'}
                </p>
                <p className="truncate text-xs font-bold text-white">{activeEpisode.title}</p>
              </div>
              <button
                onClick={() => {
                  audioRef.current?.pause();
                  setIsPlaying(false);
                  setActiveEpisode(null);
                }}
                className="rounded-lg p-1 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="pointer-events-none absolute bottom-24 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#D4A017] px-4 py-2 text-xs font-bold text-[#11161F] shadow-xl"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Tab Navigation */}
        <nav className="sticky bottom-0 z-30 grid grid-cols-5 border-t border-white/10 bg-[#11161F]/95 px-1 py-2 backdrop-blur-md">
          {[
            { id: 'home', label: 'Home', icon: Home },
            { id: 'directory', label: 'Directory', icon: Search },
            { id: 'market', label: 'Market', icon: ShoppingBag },
            { id: 'justice', label: 'Justice', icon: Scale },
            { id: 'more', label: 'Explore', icon: Compass },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabId)}
                className="relative flex flex-col items-center justify-center gap-1 py-1 transition active:scale-90"
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute -top-2 h-0.5 w-8 rounded-full bg-[#D4A017]"
                  />
                )}
                <tab.icon
                  className={`h-5 w-5 ${active ? 'text-[#D4A017]' : 'text-slate-400'}`}
                />
                <span
                  className={`text-[10px] font-bold ${
                    active ? 'text-[#E8BA3C]' : 'text-slate-400'
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Modals */}
        <CartDrawer
          open={cartOpen}
          items={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={(id, delta) =>
            setCart((prev) =>
              prev
                .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
                .filter((i) => i.qty > 0)
            )
          }
          onRemove={(id) => setCart((prev) => prev.filter((i) => i.id !== id))}
          onClear={() => setCart([])}
        />

        <ArticleReaderModal article={activeArticle} onClose={() => setActiveArticle(null)} />
      </div>
    </div>
  );
}

export default App;
