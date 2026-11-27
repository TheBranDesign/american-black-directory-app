import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Scale,
  FileText,
  ExternalLink,
  HeartHandshake,
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';
import { BRAND_ASSETS, PETITION_CAMPAIGN } from '../data/founderAndAdvocacyData';

export const JusticeView: React.FC = () => {
  const [signed, setSigned] = useState(() => localStorage.getItem('abd_petition_signed') === '1');
  const [sigCount, setSigCount] = useState(() => {
    const extra = localStorage.getItem('abd_petition_signed') === '1' ? 1 : 0;
    return PETITION_CAMPAIGN.currentSignatures + extra;
  });
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [supportChoice, setSupportChoice] = useState<'yes' | 'no'>('yes');

  const [donationAmt, setDonationAmt] = useState<number>(25);
  const [donated, setDonated] = useState(false);

  const progressPct = Math.min(100, Math.max(0.5, (sigCount / PETITION_CAMPAIGN.goal) * 100));

  const handleSign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signed) {
      setSigCount((c) => c + 1);
      localStorage.setItem('abd_petition_signed', '1');
    }
    setSigned(true);
  };

  return (
    <div className="space-y-6 pb-6">
      {/* Hero Banner */}
      <div className="overflow-hidden rounded-3xl border border-[#FC3C3C]/35 bg-gradient-to-br from-[#231217] via-[#161C26] to-[#11161F] p-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FC3C3C]/20 px-3 py-1 font-label text-[10px] font-bold uppercase tracking-wider text-[#FC3C3C]">
          <Scale className="h-3 w-3" /> National Petition Campaign
        </span>
        <h1 className="mt-3 font-display text-2xl font-extrabold leading-tight text-white">
          {PETITION_CAMPAIGN.title}
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-slate-300">
          {PETITION_CAMPAIGN.summary}
        </p>

        {/* Progress Bar */}
        <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-3.5">
          <div className="flex items-end justify-between text-xs">
            <div>
              <span className="font-display text-xl font-extrabold text-[#E8BA3C]">
                {sigCount.toLocaleString()}
              </span>
              <span className="ml-1 text-slate-400">signed</span>
            </div>
            <span className="font-semibold text-slate-300">
              Goal: {PETITION_CAMPAIGN.goal.toLocaleString()}
            </span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              className="h-full rounded-full bg-gradient-to-r from-[#FC3C3C] to-[#D4A017]"
            />
          </div>
        </div>
      </div>

      {/* Original Posters / Flyers */}
      <div className="grid grid-cols-2 gap-3">
        <a
          href={BRAND_ASSETS.mississippiPoster}
          target="_blank"
          rel="noreferrer"
          className="overflow-hidden rounded-2xl border border-white/10 bg-[#161C26]"
        >
          <img
            src={BRAND_ASSETS.mississippiPoster}
            alt="Mississippi Justice Advocacy Poster"
            className="h-44 w-full object-cover"
          />
          <p className="p-2 text-center text-[11px] font-semibold text-slate-200">
            Justice Advocacy Poster
          </p>
        </a>
        <a
          href={BRAND_ASSETS.mississippiFlyer}
          target="_blank"
          rel="noreferrer"
          className="overflow-hidden rounded-2xl border border-white/10 bg-[#161C26]"
        >
          <img
            src={BRAND_ASSETS.mississippiFlyer}
            alt="Mississippi Courtroom Flyer"
            className="h-44 w-full object-cover"
          />
          <p className="p-2 text-center text-[11px] font-semibold text-slate-200">
            Courtroom Flyer
          </p>
        </a>
      </div>

      {/* Interactive Sign Petition Form */}
      <section className="rounded-3xl border border-white/10 bg-[#161C26] p-5">
        <h2 className="font-display text-lg font-extrabold text-white">
          Take A Stand. Make Your Voice Count.
        </h2>
        <p className="mt-1 text-xs text-slate-400">{PETITION_CAMPAIGN.subtitle}</p>

        {signed ? (
          <div className="mt-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center">
            <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-400" />
            <h3 className="mt-2 font-display text-base font-bold text-white">
              Thank You for Standing for Accountability
            </h3>
            <p className="mt-1 text-xs text-slate-300">
              Your petition response has been recorded. Your petition remains anonymous.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSign} className="mt-4 space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <input
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First Name"
                className="rounded-xl border border-white/10 bg-[#11161F] px-3 py-2.5 text-xs text-white placeholder-slate-400 focus:border-[#D4A017] focus:outline-none"
              />
              <input
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last Name"
                className="rounded-xl border border-white/10 bg-[#11161F] px-3 py-2.5 text-xs text-white placeholder-slate-400 focus:border-[#D4A017] focus:outline-none"
              />
            </div>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email"
              className="w-full rounded-xl border border-white/10 bg-[#11161F] px-3 py-2.5 text-xs text-white placeholder-slate-400 focus:border-[#D4A017] focus:outline-none"
            />
            <div className="flex gap-2">
              {(['yes', 'no'] as const).map((choice) => (
                <button
                  type="button"
                  key={choice}
                  onClick={() => setSupportChoice(choice)}
                  className={`flex-1 rounded-xl border py-2 text-xs font-bold uppercase ${
                    supportChoice === choice
                      ? 'border-[#D4A017] bg-[#D4A017]/20 text-[#E8BA3C]'
                      : 'border-white/10 bg-[#11161F] text-slate-400'
                  }`}
                >
                  {choice === 'yes' ? 'Yes — For Petition' : 'No'}
                </button>
              ))}
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#FC3C3C] py-3 font-label text-xs font-bold uppercase tracking-wide text-white shadow-lg transition active:scale-95"
            >
              Sign This Petition
            </button>
            <p className="text-center text-[10px] text-slate-400">
              * Your Petition Remains Anonymous.
            </p>
          </form>
        )}
      </section>

      {/* Noland Wells FBI Investigation */}
      <section className="rounded-3xl border border-white/10 bg-[#161C26] p-5">
        <div className="flex items-center gap-2 text-[#E8BA3C]">
          <ShieldAlert className="h-5 w-5" />
          <h2 className="font-display text-lg font-extrabold text-white">
            {PETITION_CAMPAIGN.nolandWellsHeadline}
          </h2>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-300">
          {PETITION_CAMPAIGN.nolandWellsPrompt}
        </p>
        <div className="mt-3.5 grid grid-cols-3 gap-2">
          <img
            src={BRAND_ASSETS.presidentObama}
            alt="Former President Barack Obama"
            className="h-24 w-full rounded-xl object-cover object-top"
          />
          <img
            src={BRAND_ASSETS.presidentTrump}
            alt="President Donald Trump"
            className="h-24 w-full rounded-xl object-cover object-top"
          />
          <img
            src={BRAND_ASSETS.governorReeves}
            alt="Governor Tate Reeves"
            className="h-24 w-full rounded-xl object-cover object-top"
          />
        </div>
      </section>

      {/* Official Exhibits & Signed Letter */}
      <section className="rounded-3xl border border-white/10 bg-[#161C26] p-5">
        <h2 className="font-display text-lg font-extrabold text-white">
          Official Exhibits & Documents
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          Review the signed letter to Governor Tate Reeves and Exhibits 1–7.
        </p>
        <div className="mt-3 space-y-2">
          {PETITION_CAMPAIGN.exhibits.map((doc) => (
            <a
              key={doc.id}
              href={doc.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#11161F] px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#D4A017]/50"
            >
              <span className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#D4A017]" />
                {doc.title}
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
            </a>
          ))}
        </div>
      </section>

      {/* Voluntary Donation Section */}
      <section className="rounded-3xl border border-[#D4A017]/35 bg-gradient-to-br from-[#1C180F] to-[#161C26] p-5">
        <div className="flex items-center gap-2">
          <HeartHandshake className="h-5 w-5 text-[#D4A017]" />
          <h2 className="font-display text-lg font-extrabold text-white">
            {PETITION_CAMPAIGN.donationHeadline}
          </h2>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
          {PETITION_CAMPAIGN.donationBody}
        </p>

        {donated ? (
          <div className="mt-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center">
            <CheckCircle2 className="mx-auto h-7 w-7 text-emerald-400" />
            <p className="mt-1.5 text-xs font-bold text-white">
              Thank you for your ${donationAmt} pledge to support the movement!
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <div className="grid grid-cols-4 gap-2">
              {[10, 25, 50, 100].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setDonationAmt(amt)}
                  className={`rounded-xl border py-2 font-display text-sm font-bold transition ${
                    donationAmt === amt
                      ? 'border-[#D4A017] bg-[#D4A017] text-[#11161F]'
                      : 'border-white/10 bg-[#11161F] text-white'
                  }`}
                >
                  ${amt}
                </button>
              ))}
            </div>
            <button
              onClick={() => setDonated(true)}
              className="w-full rounded-xl bg-[#D4A017] py-3 font-label text-xs font-bold uppercase tracking-wide text-[#11161F] transition active:scale-95"
            >
              Donate ${donationAmt} Now
            </button>
            <p className="text-center text-[10px] text-slate-400">
              * Your Donation Remains Anonymous.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
