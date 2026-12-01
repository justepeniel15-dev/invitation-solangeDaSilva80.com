import { useId } from 'react';
import { Reveal } from './Reveal';

/**
 * Tactile diagonal-cut botanical hero section inspired by the uploaded reference model,
 * adapted to the royal blue, sky blue, warm ivory, and burnished champagne-gold palette.
 */
export function DiagonalBotanicalHero() {
  const uid = useId().replace(/:/g, '');

  return (
    <section
      id="invitation"
      aria-label="Invitation"
      className="relative overflow-hidden bg-gradient-to-br from-[#5B4530] via-[#1C2C52] to-[#08152E]"
    >
      {/* Subtle cotton paper grain across the warm bronze-midnight backing */}
      <div className="absolute inset-0 bg-paper-grain opacity-50 pointer-events-none" aria-hidden="true" />

      {/* Diagonal-cut matte sapphire-sky paper sheet casting a physical shadow (left & top) */}
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`diag-sheet-${uid}`} x1="0%" y1="0%" x2="95%" y2="100%">
            <stop offset="0%" stopColor="#3B72B8" />
            <stop offset="46%" stopColor="#1D4B94" />
            <stop offset="100%" stopColor="#102C63" />
          </linearGradient>
          <filter id={`diag-shadow-${uid}`} x="-10%" y="-10%" width="125%" height="125%">
            <feDropShadow
              dx="0"
              dy="22"
              stdDeviation="22"
              floodColor="#040B1A"
              floodOpacity="0.58"
            />
          </filter>
        </defs>

        {/* Sculpted angled paper sheet mirroring the reference hero cut */}
        <polygon
          points="0,0 1010,0 790,760 280,760 0,585"
          fill={`url(#diag-sheet-${uid})`}
          filter={`url(#diag-shadow-${uid})`}
        />
        {/* Subtle champagne-gold bevel along the cut edge */}
        <polyline
          points="1010,0 790,760"
          fill="none"
          stroke="#EBD397"
          strokeOpacity="0.32"
          strokeWidth="1.5"
        />
        <polyline
          points="0,585 280,760"
          fill="none"
          stroke="#EBD397"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
      </svg>

      {/* Cascading 3D-shaded sculpted botanical leaves along the right diagonal edge */}
      <svg
        viewBox="0 0 640 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none select-none absolute top-0 right-0 h-full w-[58%] sm:w-[50%] lg:w-[46%] max-w-[680px] opacity-90 sm:opacity-100"
        aria-hidden="true"
      >
        <defs>
          <filter id={`leaf-shadow-${uid}`} x="-20%" y="-20%" width="145%" height="145%">
            <feDropShadow dx="-8" dy="14" stdDeviation="12" floodColor="#040B1A" floodOpacity="0.48" />
          </filter>

          <linearGradient id={`leaf-sapphire-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6EA8E8" />
            <stop offset="48%" stopColor="#265AB0" />
            <stop offset="100%" stopColor="#0E2758" />
          </linearGradient>

          <linearGradient id={`leaf-sky-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B8DCFB" />
            <stop offset="52%" stopColor="#538CD4" />
            <stop offset="100%" stopColor="#1B4691" />
          </linearGradient>

          <linearGradient id={`leaf-gold-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0C4" />
            <stop offset="45%" stopColor="#DBB369" />
            <stop offset="100%" stopColor="#8E6728" />
          </linearGradient>

          <linearGradient id={`leaf-bronze-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6CBA0" />
            <stop offset="48%" stopColor="#A67E4D" />
            <stop offset="100%" stopColor="#4F3720" />
          </linearGradient>

          <linearGradient id={`leaf-midnight-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A589E" />
            <stop offset="55%" stopColor="#122B5C" />
            <stop offset="100%" stopColor="#07132B" />
          </linearGradient>
        </defs>

        {/* Top-left bright sapphire leaf */}
        <g transform="translate(80 42) rotate(24)" filter={`url(#leaf-shadow-${uid})`}>
          <path
            d="M0,45 C45,-8 135,-12 188,36 C132,76 48,80 0,45 Z"
            fill={`url(#leaf-sky-${uid})`}
          />
          <path d="M4,45 Q96,35 184,36" stroke="#E8F3FE" strokeOpacity="0.7" strokeWidth="1.5" />
          <path
            d="M46,40 L74,18 M82,38 L112,16 M120,37 L146,20 M52,43 L80,62 M92,40 L122,58"
            stroke="#E8F3FE"
            strokeOpacity="0.32"
            strokeWidth="1"
          />
        </g>

        {/* Upper-center vertical royal leaf */}
        <g transform="translate(275 -30) rotate(12)" filter={`url(#leaf-shadow-${uid})`}>
          <path
            d="M46,0 C98,58 100,152 46,216 C-8,154 -6,60 46,0 Z"
            fill={`url(#leaf-sapphire-${uid})`}
          />
          <path d="M46,4 L46,214" stroke="#EBD397" strokeOpacity="0.65" strokeWidth="1.4" />
          <path
            d="M46,52 L22,78 M46,88 L16,118 M46,128 L20,158 M46,52 L70,78 M46,88 L76,118 M46,128 L72,158"
            stroke="#DCEBFC"
            strokeOpacity="0.34"
            strokeWidth="1"
          />
        </g>

        {/* Upper-right large deep midnight leaf */}
        <g transform="translate(465 -20) rotate(-6)" filter={`url(#leaf-shadow-${uid})`}>
          <path
            d="M74,0 C142,74 146,192 74,274 C2,196 4,78 74,0 Z"
            fill={`url(#leaf-midnight-${uid})`}
          />
          <path d="M74,6 L74,270" stroke="#EBD397" strokeOpacity="0.72" strokeWidth="1.6" />
          <path
            d="M74,64 L32,108 M74,114 L26,162 M74,168 L34,212 M74,64 L116,108 M74,114 L122,162 M74,168 L114,212"
            stroke="#EBD397"
            strokeOpacity="0.3"
            strokeWidth="1.1"
          />
        </g>

        {/* Mid-right sculpted blue-sky leaf */}
        <g transform="translate(335 155) rotate(-5)" filter={`url(#leaf-shadow-${uid})`}>
          <path
            d="M64,0 C128,74 128,194 64,276 C0,198 0,78 64,0 Z"
            fill={`url(#leaf-sapphire-${uid})`}
          />
          <path d="M64,8 L64,272" stroke="#FAF7F0" strokeOpacity="0.72" strokeWidth="1.6" />
          <path
            d="M64,62 L24,104 M64,112 L18,158 M64,164 L26,208 M64,62 L104,104 M64,112 L110,158 M64,164 L102,208"
            stroke="#FAF7F0"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
        </g>

        {/* Mid-left peeking frosted blue leaf */}
        <g transform="translate(210 240) rotate(-18)" filter={`url(#leaf-shadow-${uid})`}>
          <path
            d="M44,0 C90,54 92,140 44,198 C-4,142 -2,56 44,0 Z"
            fill={`url(#leaf-sky-${uid})`}
          />
          <path d="M44,6 L44,196" stroke="#FAF7F0" strokeOpacity="0.75" strokeWidth="1.3" />
          <path
            d="M44,48 L18,76 M44,88 L14,118 M44,48 L70,76 M44,88 L74,118"
            stroke="#FAF7F0"
            strokeOpacity="0.32"
            strokeWidth="0.95"
          />
        </g>

        {/* Centerpiece luminous champagne-gold leaf (mirrors the warm gold leaf in the reference) */}
        <g transform="translate(158 380) rotate(-4)" filter={`url(#leaf-shadow-${uid})`}>
          <path
            d="M52,0 C106,66 106,174 52,248 C-2,178 -2,70 52,0 Z"
            fill={`url(#leaf-gold-${uid})`}
          />
          <path d="M52,6 L52,244" stroke="#FFF9E6" strokeOpacity="0.88" strokeWidth="1.7" />
          <path
            d="M52,58 L20,94 M52,104 L16,144 M52,152 L22,190 M52,58 L84,94 M52,104 L88,144 M52,152 L82,190"
            stroke="#7A561A"
            strokeOpacity="0.35"
            strokeWidth="1.1"
          />
        </g>

        {/* Dramatic textured bronze-gold diagonal leaf (hero foreground leaf from reference) */}
        <g transform="translate(260 545) rotate(-40)" filter={`url(#leaf-shadow-${uid})`}>
          <path
            d="M0,78 C84,-16 236,-22 336,68 C236,154 88,162 0,78 Z"
            fill={`url(#leaf-bronze-${uid})`}
          />
          <path d="M8,78 Q170,64 330,68" stroke="#FFF1CE" strokeOpacity="0.82" strokeWidth="2.1" />
          <path
            d="M58,74 L106,24 M114,70 L166,18 M174,69 L224,22 M234,68 L274,34 M64,79 L114,128 M124,76 L176,128 M184,73 L236,118 M242,72 L280,102"
            stroke="#3B2714"
            strokeOpacity="0.45"
            strokeWidth="1.3"
          />
        </g>

        {/* Bottom-right deep sapphire backing leaves */}
        <g transform="translate(495 450) rotate(14)" filter={`url(#leaf-shadow-${uid})`}>
          <path
            d="M58,0 C116,66 116,168 58,236 C0,170 0,68 58,0 Z"
            fill={`url(#leaf-midnight-${uid})`}
          />
          <path d="M58,8 L58,232" stroke="#EBD397" strokeOpacity="0.55" strokeWidth="1.4" />
        </g>
      </svg>

      {/* Left-aligned editorial invitation block matching reference geometry */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-14 py-20 sm:py-28 lg:py-32">
        <div className="max-w-xl text-left">
          <Reveal>
            <p className="font-serif text-sm sm:text-base tracking-[0.26em] text-[#EBD397] uppercase">
              Invitation
            </p>

            <h2 className="mt-3 font-serif text-5xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-tight leading-[1.04] text-[#FAF7F0] drop-shadow-[0_4px_18px_rgba(6,16,36,0.35)]">
              80 ans
            </h2>

            <p className="mt-3 font-script text-[2.45rem] sm:text-5xl lg:text-[3.5rem] leading-[1.15] text-[#F5E2AD] drop-shadow-[0_3px_14px_rgba(6,16,36,0.4)]">
              Solange Christine DA SILVA
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-[15px] sm:text-lg leading-[1.75] text-[#E6EFFC] max-w-lg">
              Les Enfants et Petits-Enfants DA SILVA ont l&apos;immense joie de vous convier à
              la célébration du 80e anniversaire de naissance de leur Maman, Mamie :{' '}
              <span className="font-semibold text-[#FAF7F0]">Solange Christine DA SILVA.</span>
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#programme"
                className="inline-flex items-center justify-center min-h-[48px] px-8 py-3 rounded-full text-sm font-semibold text-[#0B1B3B] shadow-[0_12px_28px_rgba(6,16,36,0.4)] transition-all duration-200 hover:brightness-105 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F0]"
                style={{
                  background:
                    'linear-gradient(135deg, #F6E2B3 0%, #DFB774 52%, #C1914B 100%)',
                }}
              >
                Le samedi 19 décembre 2026
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
