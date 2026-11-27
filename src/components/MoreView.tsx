import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Newspaper,
  Laptop,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  CheckCircle2,
  X,
  ExternalLink,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  CONTACT_INFO,
  FOUNDER_MESSAGE,
  FOUNDER_TIMELINE,
} from '../data/founderAndAdvocacyData';
import { ARTICLES, type Article } from '../data/articlesData';
import { DIGITAL_SERVICES, DIGITAL_SERVICES_FAQ } from '../data/marketplaceData';

interface MoreViewProps {
  initialSection?: 'founder' | 'articles' | 'services' | 'contact';
  onOpenArticle: (article: Article) => void;
}

export const MoreView: React.FC<MoreViewProps> = ({
  initialSection = 'founder',
  onOpenArticle,
}) => {
  const [section, setSection] = useState<'founder' | 'articles' | 'services' | 'contact'>(
    initialSection
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [articleQuery, setArticleQuery] = useState('');
  const [consultSent, setConsultSent] = useState(false);
  const [contactSent, setContactSent] = useState(false);

  const filteredArticles = ARTICLES.filter((a) =>
    a.title.toLowerCase().includes(articleQuery.trim().toLowerCase())
  );

  return (
    <div className="space-y-5 pb-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-white">Explore ABD</h1>
        <p className="text-xs text-slate-400">
          Founder Legacy, Historic Articles, Digital Services & Contact
        </p>
      </div>

      {/* Pill Navigation */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {[
          { id: 'founder', label: 'Founder', icon: User },
          { id: 'articles', label: 'Articles (22)', icon: Newspaper },
          { id: 'services', label: 'Digital Services', icon: Laptop },
          { id: 'contact', label: 'Contact', icon: Phone },
        ].map((tab) => {
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSection(tab.id as typeof section)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition ${
                active
                  ? 'bg-[#D4A017] text-[#11161F]'
                  : 'border border-white/10 bg-[#161C26] text-slate-300'
              }`}
            >
              <tab.icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 1. FOUNDER BIOGRAPHY */}
      {section === 'founder' && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="rounded-3xl border border-[#D4A017]/30 bg-[#161C26] p-5">
            <div className="flex items-center gap-4">
              <img
                src={BRAND_ASSETS.founderPhoto}
                alt="Lesly Gatheright"
                className="h-20 w-20 shrink-0 rounded-2xl border-2 border-[#D4A017] object-cover object-top"
              />
              <div>
                <span className="font-label text-[10px] font-bold uppercase tracking-widest text-[#D4A017]">
                  Est. 1974 • Founder
                </span>
                <h2 className="font-display text-xl font-extrabold text-white">
                  Lesly Gatheright
                </h2>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Biography Presented to U.S. Attorney General Eric Holder (Aug 30, 2010)
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2 rounded-2xl bg-[#11161F] p-4">
              <p className="font-label text-[11px] font-bold uppercase tracking-wider text-[#E8BA3C]">
                {FOUNDER_MESSAGE.headline}
              </p>
              {FOUNDER_MESSAGE.body.map((para, i) => (
                <p key={i} className="text-xs leading-relaxed text-slate-200">
                  {para}
                </p>
              ))}
              <p className="border-t border-white/10 pt-2 text-[11px] text-slate-400">
                {FOUNDER_MESSAGE.agentNote}
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-white">Historical Timeline</h3>
            {FOUNDER_TIMELINE.map((item) => (
              <div
                key={item.year}
                className="relative rounded-2xl border border-white/10 bg-[#161C26] p-4"
              >
                <span className="inline-block rounded-full bg-[#D4A017]/20 px-2.5 py-0.5 font-label text-[10px] font-bold text-[#E8BA3C]">
                  {item.year}
                </span>
                <h4 className="mt-1.5 font-display text-sm font-bold text-white">{item.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* 2. ARTICLES ON HISTORIC BLACK FIGURES */}
      {section === 'articles' && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <input
            type="text"
            value={articleQuery}
            onChange={(e) => setArticleQuery(e.target.value)}
            placeholder="Filter 22 historic articles..."
            className="w-full rounded-2xl border border-white/15 bg-[#161C26] px-4 py-2.5 text-xs text-white placeholder-slate-400 focus:border-[#D4A017] focus:outline-none"
          />
          <div className="space-y-2.5">
            {filteredArticles.map((art) => (
              <button
                key={art.id}
                onClick={() => onOpenArticle(art)}
                className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-[#161C26] p-3 text-left transition hover:border-[#D4A017]/40 active:scale-[0.99]"
              >
                <img
                  src={art.image}
                  alt={art.title}
                  className="h-16 w-16 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="line-clamp-1 font-display text-sm font-bold text-white">
                    {art.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-400">{art.excerpt}</p>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* 3. WEBSITE DIGITAL SERVICES */}
      {section === 'services' && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="rounded-3xl border border-[#D4A017]/30 bg-[#161C26] p-4">
            <span className="font-label text-[10px] font-bold uppercase tracking-widest text-[#D4A017]">
              Defining Your Brand In The Digital World
            </span>
            <h2 className="mt-1 font-display text-xl font-extrabold text-white">
              Website & Digital Services
            </h2>
            <p className="mt-1 text-xs text-slate-300">
              Web Design Consultation ($0) includes a complete consultation with American Black
              Directory web designers.
            </p>
          </div>

          {DIGITAL_SERVICES.map((srv) => (
            <div
              key={srv.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#161C26] p-4"
            >
              <div className="flex items-center gap-3">
                <img
                  src={srv.image}
                  alt={srv.title}
                  className="h-14 w-14 shrink-0 rounded-xl bg-black/30 object-contain p-1"
                />
                <div>
                  <h3 className="font-display text-base font-bold text-white">{srv.title}</h3>
                  <p className="text-[11px] font-semibold text-[#D4A017]">{srv.subtitle}</p>
                </div>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{srv.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {srv.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-medium text-slate-200"
                  >
                    ✓ {h}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* FAQ Accordion */}
          <div className="space-y-2 rounded-2xl border border-white/10 bg-[#161C26] p-4">
            <h3 className="font-display text-base font-bold text-white">
              Frequently Asked Questions
            </h3>
            {DIGITAL_SERVICES_FAQ.map((faq, idx) => (
              <div key={idx} className="border-b border-white/10 pb-2 last:border-none last:pb-0">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="flex w-full items-center justify-between py-2 text-left text-xs font-bold text-white"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition ${openFaq === idx ? 'rotate-180 text-[#D4A017]' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden text-[11px] leading-relaxed text-slate-400"
                    >
                      {faq.a}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Free Consultation Form */}
          {consultSent ? (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center">
              <CheckCircle2 className="mx-auto h-7 w-7 text-emerald-400" />
              <p className="mt-1.5 text-xs font-bold text-white">
                Free $0 Web Consultation Requested!
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setConsultSent(true);
              }}
              className="space-y-2.5 rounded-2xl border border-[#D4A017]/30 bg-[#161C26] p-4"
            >
              <h3 className="font-display text-sm font-bold text-white">
                Schedule Free $0 Web Design Consultation
              </h3>
              <input
                required
                placeholder="Full Name"
                className="w-full rounded-xl border border-white/10 bg-[#11161F] px-3 py-2 text-xs text-white placeholder-slate-400"
              />
              <input
                required
                type="email"
                placeholder="Work Email"
                className="w-full rounded-xl border border-white/10 bg-[#11161F] px-3 py-2 text-xs text-white placeholder-slate-400"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#D4A017] py-2.5 text-xs font-bold text-[#11161F]"
              >
                Book Free Consultation
              </button>
            </form>
          )}
        </motion.div>
      )}

      {/* 4. CONTACT INFORMATION */}
      {section === 'contact' && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="space-y-3 rounded-3xl border border-white/10 bg-[#161C26] p-5">
            <h2 className="font-display text-lg font-extrabold text-white">
              {CONTACT_INFO.organization}
            </h2>
            <p className="text-xs text-[#D4A017]">
              {CONTACT_INFO.poweredBy} • {CONTACT_INFO.founded}
            </p>
            <div className="space-y-2.5 pt-2 text-xs text-slate-200">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A017]" />
                <div>
                  <p>{CONTACT_INFO.address}</p>
                  <p className="text-slate-400">Mailing: {CONTACT_INFO.mailingAddress}</p>
                </div>
              </div>
              {CONTACT_INFO.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone}`}
                  className="flex items-center gap-2.5 text-emerald-300"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>{phone}</span>
                </a>
              ))}
              {CONTACT_INFO.emails.map((em) => (
                <a
                  key={em}
                  href={`mailto:${em}`}
                  className="flex items-center gap-2.5 text-sky-300"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>{em}</span>
                </a>
              ))}
              <a
                href={CONTACT_INFO.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold text-[#E8BA3C]"
              >
                Visit Official Website <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {contactSent ? (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center">
              <CheckCircle2 className="mx-auto h-7 w-7 text-emerald-400" />
              <p className="mt-1 text-xs font-bold text-white">Question Sent!</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setContactSent(true);
              }}
              className="space-y-2.5 rounded-3xl border border-white/10 bg-[#161C26] p-5"
            >
              <h3 className="font-display text-base font-bold text-white">
                Feel Free To Ask A Question
              </h3>
              <input
                required
                placeholder="Name"
                className="w-full rounded-xl border border-white/10 bg-[#11161F] px-3 py-2.5 text-xs text-white placeholder-slate-400"
              />
              <input
                required
                type="email"
                placeholder="Email"
                className="w-full rounded-xl border border-white/10 bg-[#11161F] px-3 py-2.5 text-xs text-white placeholder-slate-400"
              />
              <textarea
                required
                rows={3}
                placeholder="Your message..."
                className="w-full rounded-xl border border-white/10 bg-[#11161F] px-3 py-2.5 text-xs text-white placeholder-slate-400"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#D4A017] py-3 text-xs font-bold uppercase tracking-wide text-[#11161F]"
              >
                Submit Question
              </button>
            </form>
          )}
        </motion.div>
      )}
    </div>
  );
};

export const ArticleReaderModal: React.FC<{
  article: Article | null;
  onClose: () => void;
}> = ({ article, onClose }) => (
  <AnimatePresence>
    {article && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 backdrop-blur-sm sm:items-center sm:p-4"
      >
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-white/15 bg-[#11161F] p-5 sm:rounded-3xl"
        >
          <div className="flex items-start justify-between gap-3">
            <h2 className="font-display text-xl font-extrabold text-white">{article.title}</h2>
            <button
              onClick={onClose}
              className="rounded-full bg-white/10 p-2 text-slate-300"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <img
            src={article.image}
            alt={article.title}
            className="mt-3 h-48 w-full rounded-2xl object-cover"
          />
          <div className="mt-4 whitespace-pre-line font-serif-editorial text-xs leading-relaxed text-slate-200">
            {article.content}
          </div>
          <a
            href={article.link}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#D4A017] py-3 text-xs font-bold uppercase tracking-wide text-[#11161F]"
          >
            Read on Official Site <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);
