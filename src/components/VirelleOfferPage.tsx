import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight, Check, Copy, Sparkles, Instagram } from "lucide-react";
import AmbientBackground from "./AmbientBackground";
import { useLanguage } from "../context/LanguageContext";

interface VirelleOfferPageProps {
  onBookWithOffer: (presetTitle?: string) => void;
  onGoToMainSite: () => void;
}

export default function VirelleOfferPage({
  onBookWithOffer,
  onGoToMainSite,
}: VirelleOfferPageProps) {
  const { language, setLanguage, t } = useLanguage();
  const offerSectionRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    try {
      navigator.clipboard?.writeText("VIRELLE10");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const scrollToOffer = () => {
    offerSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const tiers = [
    {
      id: "01",
      title: t("virelleTier1Title"),
      originalPrice: "500 €",
      specialPrice: "450 €",
      presetKey: "PRIVATE",
    },
    {
      id: "02",
      title: t("virelleTier2Title"),
      originalPrice: "800 €",
      specialPrice: "720 €",
      presetKey: "PRIVATE",
    },
    {
      id: "03",
      title: t("virelleTier3Title"),
      originalPrice: "1 000 €",
      specialPrice: "900 €",
      presetKey: "CORPORATE",
    },
  ];

  const terms = [
    t("virelleTerm1"),
    t("virelleTerm2"),
    t("virelleTerm3"),
    t("virelleTerm4"),
    t("virelleTerm5"),
  ];

  return (
    <div className="relative min-h-screen selection:bg-blue-600/30 selection:text-white flex flex-col">
      <AmbientBackground />

      {/* MINIMAL HEADER (No Main Nav Links) */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed top-0 inset-x-0 h-20 border-b border-white/5 bg-zinc-950/50 backdrop-blur-md z-40"
      >
        <div className="max-w-7xl mx-auto h-full px-5 sm:px-6 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            onClick={onGoToMainSite}
            className="flex items-center gap-2.5 cursor-pointer group text-left"
          >
            <span className="font-display text-lg md:text-xl font-extrabold tracking-[5px] sm:tracking-[6px] text-white group-hover:text-blue-400 transition-colors select-none">
              GLEB TS
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
          </button>

          {/* Language Switcher (Mobile + Desktop) & Subtle Main Site Exit */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded border border-white/5 text-[10px] font-mono tracking-widest font-bold">
              {(["EN", "LT", "RU"] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-2 py-0.5 rounded transition-colors cursor-pointer text-[10px] font-bold font-mono ${
                    language === lang
                      ? "text-[#60A5FA] bg-blue-500/10"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <button
              onClick={onGoToMainSite}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 border border-white/10 hover:border-blue-500/40 bg-black/40 hover:bg-white/5 text-zinc-300 hover:text-white font-mono text-[10px] uppercase tracking-widest rounded transition-all cursor-pointer"
            >
              <span>{t("virelleBackToSite")}</span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* SECTION 01 — HERO (MAGIC CARD REVEAL) */}
      <section className="relative min-h-[100dvh] flex flex-col justify-center items-center px-5 pt-24 pb-16 overflow-hidden">
        <div className="absolute top-16 w-full max-w-3xl h-[420px] radial-glow opacity-65 pointer-events-none" />

        <div className="w-full max-w-3xl mx-auto text-center z-10 flex flex-col items-center">
          {/* Collaboration Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded border border-white/10 bg-white/[0.03] backdrop-blur-md mb-6"
          >
            <span className="text-blue-400 text-xs leading-none select-none">♠</span>
            <span className="font-mono text-[11px] sm:text-xs tracking-[4px] uppercase text-zinc-200 font-bold">
              {t("virelleCollab")}
            </span>
          </motion.div>

          {/* Main Display Title */}
          <motion.h1
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ delay: 0.25, duration: 1, ease: "easeOut" }}
            className="font-display text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-[4px] sm:tracking-[8px] uppercase text-white leading-[0.95] mb-4 select-none"
          >
            {t("virelleHeroTitle")}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="font-mono text-xs sm:text-sm md:text-base text-glow text-[#60A5FA] uppercase tracking-[3px] sm:tracking-[5px] mb-8 sm:mb-10"
          >
            {t("virelleHeroSubtitle")}
          </motion.p>

          {/* Luxury Card Highlight Container */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl relative rounded-2xl card-blur border border-blue-500/20 p-6 sm:p-8 md:p-10 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.2)] overflow-hidden"
          >
            {/* Playing Card Corner Indices */}
            <span className="absolute top-3.5 left-4 font-mono text-[10px] tracking-widest text-zinc-600 select-none">
              ♠ 10%
            </span>
            <span className="absolute bottom-3.5 right-4 font-mono text-[10px] tracking-widest text-zinc-600 select-none rotate-180">
              ♠ 10%
            </span>

            {/* Subtle top highlight line */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-blue-400/50 to-transparent pointer-events-none" />

            <div className="space-y-4">
              <div className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-[4px] text-white text-glow leading-none">
                {t("virelleDiscountBadge")}
              </div>

              <p className="font-display text-xl sm:text-2xl uppercase tracking-wider text-zinc-200 font-semibold">
                {t("virelleDiscountTitle")}
              </p>

              <p className="text-zinc-400 text-xs sm:text-sm font-sans leading-relaxed max-w-md mx-auto">
                {t("virelleDiscountShare")}
              </p>

              {/* Promo Code Pill */}
              <div className="pt-3 flex justify-center">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="group inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-black/70 border border-blue-500/35 hover:border-blue-400/70 transition-all duration-300 cursor-pointer shadow-[0_0_25px_rgba(37,99,235,0.18)]"
                >
                  <span className="font-mono text-[10px] sm:text-xs tracking-[3px] text-zinc-400 uppercase">
                    {t("virellePromoLabel")}:
                  </span>
                  <span className="font-mono text-sm sm:text-base font-bold tracking-[3px] text-[#60A5FA]">
                    VIRELLE10
                  </span>
                  <span className="text-zinc-500 group-hover:text-white transition-colors pl-1 border-l border-white/10">
                    {copied ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 uppercase tracking-wider">
                        <Check className="w-3.5 h-3.5" />
                        <span className="hidden xs:inline">{t("virelleCopied")}</span>
                      </span>
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Explore Offer Button */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-8 sm:mt-10 w-full sm:w-auto"
          >
            <button
              onClick={scrollToOffer}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 bg-white hover:bg-neutral-200 text-black font-semibold tracking-[3px] sm:tracking-[4px] uppercase text-xs rounded shadow-2xl transition-all duration-300 hover:scale-[1.02] cursor-pointer"
            >
              <span>{t("virelleExploreBtn")}</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* SECTION 02 — SPECIAL OFFER & ANIMATED PRICING */}
      <section
        ref={offerSectionRef}
        className="relative py-20 sm:py-28 border-t border-white/5 px-5 sm:px-6 bg-black/30"
      >
        <div className="absolute right-0 top-1/4 w-96 h-96 radial-glow opacity-35 pointer-events-none" />

        <div className="max-w-5xl mx-auto">
          {/* Section Heading */}
          <div className="text-center mb-12 sm:mb-16 space-y-3">
            <span className="font-mono text-[10px] sm:text-xs tracking-[4px] text-[#60A5FA] uppercase font-bold block">
              {t("virelleOfferTag")}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white uppercase tracking-wider font-bold">
              {t("virelleOfferTitle")}
            </h2>
          </div>

          {/* 3 Experience Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {tiers.map((tier, idx) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onBookWithOffer(tier.presetKey)}
                className="group relative cursor-pointer rounded-2xl border border-white/10 bg-zinc-950/60 hover:bg-zinc-950/90 hover:border-blue-500/35 p-6 sm:p-7 flex flex-col justify-between transition-all duration-500 overflow-hidden"
              >
                {/* Ambient glow */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/5 blur-2xl rounded-full group-hover:bg-blue-500/15 transition-colors duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
                    <span className="font-mono text-[10px] tracking-[3px] text-zinc-500 uppercase font-bold">
                      {tier.id} / VIRELLE10
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-blue-400/70 group-hover:text-blue-400 transition-colors" />
                  </div>

                  <h3 className="font-display text-2xl sm:text-[26px] text-white uppercase tracking-wide leading-tight mb-6 group-hover:text-[#60A5FA] transition-colors">
                    {tier.title}
                  </h3>
                </div>

                {/* Animated Prices Block */}
                <div className="pt-4 border-t border-white/5 space-y-2.5">
                  {/* Original Price with animated strikethrough */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                      {t("virelleOriginalPrice")}
                    </span>
                    <span className="relative inline-block font-mono text-sm sm:text-base text-zinc-400 font-medium px-1">
                      {tier.originalPrice}
                      <motion.span
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          delay: 0.35 + idx * 0.14,
                          duration: 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute left-0 right-0 top-1/2 h-[1.5px] bg-blue-400/90 origin-left -translate-y-1/2"
                      />
                    </span>
                  </div>

                  {/* Discounted Price appearing smoothly */}
                  <motion.div
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      delay: 0.55 + idx * 0.14,
                      duration: 0.5,
                      ease: "easeOut",
                    }}
                    className="flex items-baseline justify-between gap-3 pt-1"
                  >
                    <span className="font-mono text-[10px] tracking-widest text-[#60A5FA] uppercase font-bold">
                      {t("virelleSpecialPrice")}
                    </span>
                    <span className="font-display text-3xl sm:text-4xl text-white text-glow tracking-wider font-extrabold leading-none">
                      {tier.specialPrice}
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Offer Terms */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10 sm:mt-12 rounded-2xl border border-white/5 bg-zinc-950/50 backdrop-blur-md p-6 sm:p-8"
          >
            <h3 className="font-mono text-xs tracking-[3px] text-[#60A5FA] uppercase font-bold mb-4">
              {t("virelleTermsTitle")}
            </h3>
            <ul className="space-y-2.5 text-zinc-300 text-xs sm:text-sm font-sans leading-relaxed">
              {terms.map((term, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-blue-400 font-mono mt-0.5 select-none">•</span>
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Primary Booking CTA */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-10 sm:mt-12 flex flex-col items-center gap-4"
          >
            <button
              id="virelle-book-btn"
              onClick={() => onBookWithOffer()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 sm:px-12 py-4 bg-white hover:bg-neutral-200 text-black font-semibold tracking-[3px] sm:tracking-[4px] uppercase text-xs rounded shadow-2xl transition-all duration-300 hover:scale-[1.02] cursor-pointer"
            >
              <span>{t("virelleBookBtn")}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>

            <span className="font-mono text-[10px] tracking-[2px] text-zinc-500 uppercase text-center">
              {t("virellePromoLabel")}: VIRELLE10
            </span>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-auto border-t border-white/5 bg-zinc-950/80 py-12 px-6 relative">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex flex-col space-y-1.5">
            <span className="font-display font-black tracking-[6px] text-zinc-300 text-sm">
              GLEB TS × VIRELLE
            </span>
            <span className="text-zinc-500 text-[10px] font-mono tracking-widest uppercase">
              {t("footerMantra")}
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs tracking-wider font-mono">
            <a
              href="https://instagram.com/gleb_tsarev"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 text-zinc-400 transition-colors flex items-center gap-1.5"
            >
              <Instagram className="w-4 h-4 text-zinc-500" />
              <span>@gleb_tsarev</span>
            </a>
            <button
              onClick={onGoToMainSite}
              className="text-zinc-400 hover:text-white underline underline-offset-4 transition-colors cursor-pointer uppercase text-[10px] tracking-widest"
            >
              {t("virelleBackToSite")}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
