import { useEffect, useId, useState } from 'react';
import {
  Calendar,
  Church,
  ExternalLink,
  Flower2,
  MapPin,
  Phone,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { loadStoredPhoto } from '../utils/imageStorage';
import { Countdown } from './Countdown';
import { Reveal } from './Reveal';

const BLUE_SHADES = [
  { name: 'Bleu nuit', color: '#07142C' },
  { name: 'Bleu marine', color: '#102B63' },
  { name: 'Bleu roi', color: '#1B49B5' },
  { name: 'Bleu saphir', color: '#2563EB' },
  { name: 'Bleu azur', color: '#3B82F6' },
  { name: 'Bleu ciel', color: '#7CC0F5' },
  { name: 'Bleu glacier', color: '#CBE4FD' },
] as const;

const MAPS_CHURCH =
  'https://www.google.com/maps/search/?api=1&query=Paroisse+Bon+Pasteur+de+la+Riviera+3+Abidjan';
const MAPS_LUNCH =
  'https://www.google.com/maps/search/?api=1&query=Espace+Belavida+Events+Riviera+Faya+Genie+2000+Rue+H26+29+Abidjan';

/**
 * Tactile wave-rippled mid-band with the floating 4-column midnight-glass banner
 * and the iconic 2x3 staggered rounded-square color-blocked bento tiles overlapping
 * into the deep midnight-sapphire velvet band (adapted directly from the uploaded model).
 */
export function ModelShowcaseSection() {
  const uid = useId().replace(/:/g, '');
  const [photo2Preview, setPhoto2Preview] = useState<string | null>(null);

  useEffect(() => {
    const syncPreview = () => {
      const stored = loadStoredPhoto('photo-2');
      setPhoto2Preview(stored?.src ?? null);
    };
    syncPreview();
    window.addEventListener('storage', syncPreview);
    return () => window.removeEventListener('storage', syncPreview);
  }, []);

  return (
    <div className="relative w-full">
      {/* UPPER WAVE-TEXTURED SAPPHIRE SILK BAND (holds 4-icon floating banner + Countdown + overlaps top row of 3 bento cards) */}
      <section
        id="date"
        aria-label="Date, compte à rebours et aperçu du programme"
        className="relative bg-wave-sapphire pt-14 sm:pt-20 pb-36 sm:pb-44 px-4 sm:px-8 overflow-hidden"
      >
        {/* Subtle organic ripple wave contours echoing the textured band in the reference */}
        <svg
          viewBox="0 0 1440 520"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`wave-light-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A8CFF6" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#1B4799" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#08152E" stopOpacity="0.42" />
            </linearGradient>
          </defs>
          <path
            d="M0,120 C240,60 440,190 720,130 C980,74 1210,175 1440,110 L1440,520 L0,520 Z"
            fill={`url(#wave-light-${uid})`}
          />
          <path
            d="M0,260 C280,195 520,335 820,255 C1080,185 1260,295 1440,235 L1440,520 L0,520 Z"
            fill={`url(#wave-light-${uid})`}
            opacity="0.65"
          />
          <path
            d="M0,385 C310,330 600,445 910,370 C1150,312 1320,395 1440,355 L1440,520 L0,520 Z"
            fill="#07152E"
            fillOpacity="0.22"
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* FLOATING DARK-GLASS 4-COLUMN SHOWCASE BANNER (exact signature card from reference) */}
          <Reveal>
            <div className="relative overflow-hidden rounded-[28px] px-6 py-10 sm:px-10 sm:py-12 bg-gradient-to-br from-[#133369] via-[#0B224A] to-[#071633] border border-[#EBD397]/22 shadow-[0_26px_60px_-12px_rgba(4,11,26,0.62)] text-[#FAF7F0]">
              {/* Faint translucent oversized botanical leaf silhouettes etched inside the card */}
              <svg
                viewBox="0 0 1100 320"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
                aria-hidden="true"
              >
                <path
                  d="M-30,290 C90,110 240,40 390,90 C280,220 140,300 -30,290 Z"
                  fill="#7CC0F5"
                />
                <path
                  d="M420,-40 C560,70 610,190 540,330 C430,210 385,90 420,-40 Z"
                  fill="#EBD397"
                />
                <path
                  d="M840,330 C920,140 1020,40 1140,-10 C1110,150 1010,275 840,330 Z"
                  fill="#7CC0F5"
                />
              </svg>

              {/* 4 crisp outline-icon columns matching the reference */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-7 text-center">
                <div className="flex flex-col items-center">
                  <div className="h-14 w-14 rounded-full border border-[#EBD397]/45 bg-white/[0.05] flex items-center justify-center text-[#FAF7F0]">
                    <Calendar className="w-6 h-6 stroke-[1.5]" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#FAF7F0]">
                    Le samedi 19 déc. 2026
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#C9DDF7]">
                    11h00 · Heure d&apos;Abidjan (GMT)
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <div className="h-14 w-14 rounded-full border border-[#EBD397]/45 bg-white/[0.05] flex items-center justify-center text-[#FAF7F0]">
                    <Church className="w-6 h-6 stroke-[1.5]" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#FAF7F0]">
                    11H00 · Messe
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#C9DDF7]">
                    Messe d&apos;action de grâce, en la paroisse Bon Pasteur de la Riviera 3
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <div className="h-14 w-14 rounded-full border border-[#EBD397]/45 bg-white/[0.05] flex items-center justify-center text-[#FAF7F0]">
                    <Utensils className="w-6 h-6 stroke-[1.5]" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#FAF7F0]">
                    12H00 · Déjeuner
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#C9DDF7]">
                    Espace Belavida Events, sis à la Riviera Faya, Génie 2000, Rue H26,29
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <div className="h-14 w-14 rounded-full border border-[#EBD397]/45 bg-white/[0.05] flex items-center justify-center text-[#FAF7F0]">
                    <Sparkles className="w-6 h-6 stroke-[1.5]" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#FAF7F0]">
                    Dress code
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#C9DDF7]">
                    La couleur bleue dans toutes ses composantes
                  </p>
                </div>
              </div>

              {/* Integrated live Countdown inside the dark banner */}
              <div className="relative z-10 mt-10 pt-8 border-t border-[#EBD397]/20 text-center">
                <p className="font-serif text-2xl sm:text-3xl font-medium text-gold-gradient">
                  Le samedi 19 décembre 2026
                </p>
                <Countdown />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* LOWER DEEP MIDNIGHT VELVET BAND — with the 2x3 TACTILE COLOR-BLOCKED BENTO CARDS overlapping the seam */}
      <section
        id="apercu"
        aria-label="Essentiel de la célébration"
        className="relative bg-gradient-to-b from-[#081736] via-[#0A1D42] to-[#061229] pb-20 sm:pb-28 px-4 sm:px-8"
      >
        <div className="relative z-20 max-w-6xl mx-auto -mt-24 sm:-mt-28">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {/* CARD 1 — Soft Cerulean-Sky Satin (11H00 Messe + Google Maps) */}
            <Reveal delay={0.04}>
              <article
                className="h-full min-h-[290px] rounded-[24px] p-7 sm:p-8 flex flex-col items-center justify-between text-center text-[#FAF7F0] shadow-[0_22px_44px_-10px_rgba(3,9,24,0.58)] border border-white/18 transition-transform duration-300 hover:-translate-y-1"
                style={{
                  background:
                    'linear-gradient(145deg, #6EA5DF 0%, #3E77BC 54%, #26579B 100%)',
                }}
              >
                <div className="flex flex-col items-center">
                  <span className="h-14 w-14 rounded-full bg-[#1C4788]/55 border border-white/35 shadow-[6px_10px_20px_rgba(7,20,44,0.38)] flex items-center justify-center text-[#FAF7F0]">
                    <Church className="w-6 h-6" />
                  </span>
                  <h3 className="mt-5 font-serif text-2xl sm:text-[1.7rem] font-semibold tracking-wide text-[#FAF7F0] tabular-nums">
                    11H00
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#F2F7FE]">
                    Messe d&apos;action de grâce, en la paroisse Bon Pasteur de la Riviera 3
                  </p>
                </div>

                <a
                  href={MAPS_CHURCH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#0A1E45]/85 hover:bg-[#081633] text-[#FAF7F0] text-xs sm:text-sm font-medium border border-[#EBD397]/40 shadow-md transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F0]"
                >
                  <MapPin className="w-4 h-4 text-[#EBD397] shrink-0" />
                  <span>Voir l&apos;itinéraire</span>
                </a>
              </article>
            </Reveal>

            {/* CARD 2 — Deep Royal Bronze-Indigo (12H00 Déjeuner + Google Maps) */}
            <Reveal delay={0.1}>
              <article
                className="h-full min-h-[290px] rounded-[24px] p-7 sm:p-8 flex flex-col items-center justify-between text-center text-[#FAF7F0] shadow-[0_22px_44px_-10px_rgba(3,9,24,0.58)] border border-[#EBD397]/22 transition-transform duration-300 hover:-translate-y-1"
                style={{
                  background:
                    'linear-gradient(145deg, #2B457A 0%, #192E5C 52%, #0E1D40 100%)',
                }}
              >
                <div className="flex flex-col items-center">
                  <span className="h-14 w-14 rounded-full bg-[#09152E] border border-[#EBD397]/35 shadow-[6px_10px_20px_rgba(3,9,24,0.5)] flex items-center justify-center text-[#EBD397]">
                    <Utensils className="w-6 h-6" />
                  </span>
                  <h3 className="mt-5 font-serif text-2xl sm:text-[1.7rem] font-semibold tracking-wide text-[#FAF7F0] tabular-nums">
                    12H00
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#DAE7FA]">
                    Déjeuner à l&apos;Espace Belavida Events, sis à la Riviera Faya, Génie 2000,
                    Rue H26,29
                  </p>
                </div>

                <a
                  href={MAPS_LUNCH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AE60] via-[#EBD397] to-[#C69B49] hover:brightness-105 text-[#08152E] text-xs sm:text-sm font-semibold shadow-md transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F0]"
                >
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Voir l&apos;itinéraire</span>
                </a>
              </article>
            </Reveal>

            {/* CARD 3 — Warm Burnished Champagne-Gold (Dress code + pastilles de bleu) */}
            <Reveal delay={0.16}>
              <article
                className="h-full min-h-[290px] rounded-[24px] p-7 sm:p-8 flex flex-col items-center justify-between text-center text-[#FAF7F0] shadow-[0_22px_44px_-10px_rgba(3,9,24,0.58)] border border-[#F5E2AD]/30 transition-transform duration-300 hover:-translate-y-1"
                style={{
                  background:
                    'linear-gradient(145deg, #C7A064 0%, #9E7840 54%, #7A592A 100%)',
                }}
              >
                <div className="flex flex-col items-center">
                  <span className="h-14 w-14 rounded-full bg-gradient-to-br from-[#FFF1C4] to-[#C9A353] shadow-[6px_10px_20px_rgba(45,28,8,0.42)] flex items-center justify-center text-[#0B1E46]">
                    <Flower2 className="w-6 h-6" />
                  </span>
                  <h3 className="mt-5 font-serif text-2xl sm:text-[1.7rem] font-semibold text-[#FAF7F0]">
                    Dress code
                  </h3>
                  <p className="mt-2.5 font-serif text-lg italic text-[#FFF9EC] leading-snug">
                    « La couleur bleue dans toutes ses composantes »
                  </p>
                </div>

                {/* Compact blue shades palette */}
                <div className="mt-5 flex flex-col items-center gap-3">
                  <div className="flex items-center justify-center gap-1.5" aria-label="Nuances de bleu">
                    {BLUE_SHADES.map((shade) => (
                      <span
                        key={shade.name}
                        title={shade.name}
                        className="h-6 w-6 rounded-full border border-[#FAF7F0]/85 shadow-sm"
                        style={{ backgroundColor: shade.color }}
                      />
                    ))}
                  </div>
                  <a
                    href="#dress-code"
                    className="text-xs font-medium text-[#FFF6DE] underline underline-offset-4 hover:text-white transition-colors"
                  >
                    Voir les illustrations
                  </a>
                </div>
              </article>
            </Reveal>

            {/* CARD 4 — Full-Bleed Photo Tile (exact bottom-left media tile from reference, links to full 3/4-page PHOTO 2) */}
            <Reveal delay={0.08}>
              <a
                href="#photo-2"
                className="group relative block h-full min-h-[290px] rounded-[24px] overflow-hidden shadow-[0_22px_44px_-10px_rgba(3,9,24,0.62)] border border-[#EBD397]/30 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD397]"
              >
                {photo2Preview ? (
                  <img
                    src={photo2Preview}
                    alt="Aperçu PHOTO 2 — Solange Christine DA SILVA"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover object-[50%_18%] transition-transform duration-500 group-hover:scale-104"
                  />
                ) : (
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 28% 24%, rgba(246, 224, 165, 0.72) 0%, rgba(124, 192, 245, 0.42) 38%, rgba(22, 61, 140, 0.88) 76%, #08152E 100%)',
                    }}
                    aria-hidden="true"
                  />
                )}
                {/* Soft bottom-only caption gradient */}
                <div
                  className="absolute inset-x-0 bottom-0 h-[44%] pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(6,16,36,0) 0%, rgba(6,16,36,0.82) 100%)',
                  }}
                  aria-hidden="true"
                />
                <div className="relative z-10 h-full flex flex-col items-center justify-end p-6 text-center">
                  <p className="font-script text-3xl text-[#FAF7F0] drop-shadow">
                    80 ans en images
                  </p>
                  <span className="mt-1.5 text-xs font-medium tracking-wide text-[#EBD397]">
                    Voir les photos grand format
                  </span>
                </div>
              </a>
            </Reveal>

            {/* CARD 5 — Deep Midnight-Espresso Royal Velvet (Renseignements + Appeler) */}
            <Reveal delay={0.14}>
              <article
                id="renseignements"
                className="h-full min-h-[290px] rounded-[24px] p-7 sm:p-8 flex flex-col items-center justify-between text-center text-[#FAF7F0] shadow-[0_22px_44px_-10px_rgba(3,9,24,0.62)] border border-[#EBD397]/22 transition-transform duration-300 hover:-translate-y-1"
                style={{
                  background:
                    'linear-gradient(145deg, #162B54 0%, #0D1C3B 54%, #081229 100%)',
                }}
              >
                <div className="flex flex-col items-center w-full">
                  <span className="h-14 w-14 rounded-full bg-white/10 border border-[#EBD397]/40 shadow-[6px_10px_20px_rgba(3,9,24,0.48)] flex items-center justify-center text-[#EBD397]">
                    <Phone className="w-6 h-6" />
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#FAF7F0]">
                    Renseignements
                  </h3>

                  <div className="mt-4 w-full space-y-3">
                    <div className="flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 bg-white/[0.06] border border-[#EBD397]/18 text-left">
                      <div className="min-w-0">
                        <p className="font-serif text-base font-medium text-[#FAF7F0] truncate">
                          Antoine DA SILVA
                        </p>
                        <p className="text-xs text-[#C7DCF7] tabular-nums">07 87 04 73 75</p>
                      </div>
                      <a
                        href="tel:+2250787047375"
                        className="inline-flex items-center justify-center gap-1 min-h-[44px] px-3.5 rounded-lg bg-gradient-to-r from-[#D4AE60] to-[#EBD397] text-[#08152E] text-xs font-semibold whitespace-nowrap shrink-0 hover:brightness-105 transition-all"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Appeler</span>
                      </a>
                    </div>

                    <div className="flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 bg-white/[0.06] border border-[#EBD397]/18 text-left">
                      <div className="min-w-0">
                        <p className="font-serif text-base font-medium text-[#FAF7F0] truncate">
                          Cheick OUATTARA
                        </p>
                        <p className="text-xs text-[#C7DCF7] tabular-nums">07 88 94 43 63</p>
                      </div>
                      <a
                        href="tel:+2250788944363"
                        className="inline-flex items-center justify-center gap-1 min-h-[44px] px-3.5 rounded-lg bg-gradient-to-r from-[#D4AE60] to-[#EBD397] text-[#08152E] text-xs font-semibold whitespace-nowrap shrink-0 hover:brightness-105 transition-all"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Appeler</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* CARD 6 — Warm Pearlescent Ivory-Champagne (mirrors bottom-right sand card with hexagonal emblem -> Confirmation) */}
            <Reveal delay={0.2}>
              <article
                className="h-full min-h-[290px] rounded-[24px] p-7 sm:p-8 flex flex-col items-center justify-between text-center text-[#0E2042] shadow-[0_22px_44px_-10px_rgba(3,9,24,0.62)] border border-white/60 transition-transform duration-300 hover:-translate-y-1"
                style={{
                  background:
                    'linear-gradient(145deg, #FAF3E3 0%, #E8D5B2 54%, #D2B686 100%)',
                }}
              >
                <div className="flex flex-col items-center">
                  {/* Hexagonal royal-gold badge echoing the bottom-right hexagon in the reference */}
                  <div className="relative h-14 w-14 flex items-center justify-center drop-shadow-[6px_10px_14px_rgba(64,44,16,0.28)]">
                    <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
                      <polygon
                        points="32,2 58,17 58,47 32,62 6,47 6,17"
                        fill="#14357A"
                        stroke="#F6E4B0"
                        strokeWidth="2"
                      />
                    </svg>
                    <ExternalLink className="absolute w-5 h-5 text-[#F6E4B0]" />
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#0B1E46]">
                    Confirmation
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#253A63]">
                    Confirmez votre présence en cliquant sur l&apos;enveloppe dédiée en bas de
                    page.
                  </p>
                </div>

                <a
                  href="#confirmation"
                  className="mt-6 inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#0E2657] hover:bg-[#163D8C] text-[#FAF7F0] text-xs sm:text-sm font-medium shadow-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E2657]"
                >
                  <span>Confirmer ma présence</span>
                </a>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
