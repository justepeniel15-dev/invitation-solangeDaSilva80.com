import { useId } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface LuxuryEnvelopeProps {
  theme: 'royal' | 'ivory';
  isOpening?: boolean;
  cardKicker: string;
  cardTitle: string;
  cardSubtitle?: string;
  sealText?: string;
  interactiveHoverLift?: boolean;
  className?: string;
}

/**
 * Artisanal luxury stationery envelope with cotton paper grain, sculpted European flap,
 * realistic fold shadows, silk ribbon band, patterned inner liner, and organic wax seal.
 */
export function LuxuryEnvelope({
  theme,
  isOpening = false,
  cardKicker,
  cardTitle,
  cardSubtitle,
  sealText = '80',
  interactiveHoverLift = false,
  className = '',
}: LuxuryEnvelopeProps) {
  const uid = useId().replace(/:/g, '');
  const prefersReducedMotion = useReducedMotion();

  const isRoyal = theme === 'royal';

  // Unique SVG gradient & filter IDs per instance to avoid DOM collisions
  const grainId = `paper-grain-${uid}`;
  const linerPatternId = `liner-pattern-${uid}`;
  const flapShadowId = `flap-shadow-${uid}`;
  const bodyGradId = `body-grad-${uid}`;
  const leftFoldId = `left-fold-${uid}`;
  const rightFoldId = `right-fold-${uid}`;
  const bottomFoldId = `bottom-fold-${uid}`;
  const topFlapId = `top-flap-${uid}`;
  const goldFoilId = `gold-foil-${uid}`;
  const ribbonGradId = `ribbon-grad-${uid}`;
  const sealOuterId = `seal-outer-${uid}`;
  const sealInnerId = `seal-inner-${uid}`;

  return (
    <div
      className={`relative w-full aspect-[1.52/1] envelope-scene select-none ${className}`}
    >
      {/* Soft ambient pedestal shadow beneath the physical envelope */}
      <div
        className="absolute -bottom-5 inset-x-6 h-10 rounded-full blur-2xl transition-all duration-500 group-hover:scale-105 group-hover:opacity-90 pointer-events-none"
        style={{
          background: isRoyal
            ? 'radial-gradient(ellipse at center, rgba(3, 9, 24, 0.78) 0%, rgba(201, 163, 83, 0.16) 58%, transparent 80%)'
            : 'radial-gradient(ellipse at center, rgba(12, 33, 77, 0.34) 0%, rgba(201, 163, 83, 0.22) 55%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      {/* Luminous gold halo behind envelope on hover */}
      <div
        className="absolute -inset-4 rounded-[28px] opacity-45 group-hover:opacity-85 transition-opacity duration-500 blur-2xl pointer-events-none"
        style={{
          background: isRoyal
            ? 'radial-gradient(ellipse at 50% 45%, rgba(235, 211, 151, 0.34) 0%, rgba(37, 99, 235, 0.28) 55%, transparent 78%)'
            : 'radial-gradient(ellipse at 50% 45%, rgba(201, 163, 83, 0.32) 0%, rgba(29, 78, 216, 0.2) 58%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      {/* Main Envelope Body */}
      <div
        className={`relative h-full w-full rounded-[20px] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 ${
          isRoyal
            ? 'shadow-[0_24px_55px_-12px_rgba(3,9,24,0.82)]'
            : 'shadow-[0_22px_48px_-12px_rgba(11,30,70,0.28)]'
        }`}
      >
        {/* Back wall & luxurious inner silk liner */}
        <svg
          viewBox="0 0 460 302"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full rounded-[20px] overflow-hidden"
          aria-hidden="true"
        >
          <defs>
            {/* Subtle tactile cotton paper texture */}
            <filter id={grainId} x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves="3"
                stitchTiles="stitch"
                result="noise"
              />
              <feColorMatrix
                type="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0"
              />
            </filter>

            {/* Diamond filigree pattern for inner silk envelope liner */}
            <pattern
              id={linerPatternId}
              width="22"
              height="22"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M11 0L22 11L11 22L0 11Z"
                fill="none"
                stroke={isRoyal ? '#EBD397' : '#C9A353'}
                strokeOpacity={isRoyal ? '0.18' : '0.22'}
                strokeWidth="0.7"
              />
              <circle
                cx="11"
                cy="11"
                r="1.3"
                fill={isRoyal ? '#F5E2AD' : '#EBD397'}
                fillOpacity={isRoyal ? '0.28' : '0.35'}
              />
            </pattern>

            {/* Inner chamber gradient */}
            <linearGradient id={bodyGradId} x1="50%" y1="0%" x2="50%" y2="100%">
              {isRoyal ? (
                <>
                  <stop offset="0%" stopColor="#1B469E" />
                  <stop offset="48%" stopColor="#102B66" />
                  <stop offset="100%" stopColor="#081633" />
                </>
              ) : (
                <>
                  <stop offset="0%" stopColor="#123275" />
                  <stop offset="55%" stopColor="#1B4AA8" />
                  <stop offset="100%" stopColor="#0C214D" />
                </>
              )}
            </linearGradient>

            {/* Brushed metallic champagne gold foil */}
            <linearGradient id={goldFoilId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88E3B" />
              <stop offset="32%" stopColor="#F6E4B0" />
              <stop offset="58%" stopColor="#D3AC58" />
              <stop offset="85%" stopColor="#F2DA96" />
              <stop offset="100%" stopColor="#9B7429" />
            </linearGradient>
          </defs>

          <rect width="460" height="302" rx="20" fill={`url(#${bodyGradId})`} />
          <rect width="460" height="302" rx="20" fill={`url(#${linerPatternId})`} />
          <rect
            width="460"
            height="302"
            rx="20"
            filter={`url(#${grainId})`}
            opacity="0.75"
          />
        </svg>

        {/* Nested Ivory-Gold Letter Card sliding gracefully ABOVE the envelope */}
        <motion.div
          animate={
            isOpening
              ? {
                  y: prefersReducedMotion ? -36 : -178,
                  scale: 1.05,
                }
              : { y: 0, scale: 1 }
          }
          transition={{
            duration: 0.78,
            delay: isOpening ? 0.24 : 0,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={`absolute inset-x-4 sm:inset-x-5 top-3 bottom-4 rounded-xl bg-gradient-to-b from-[#FFFDF9] via-[#FAF5E9] to-[#EEF4FC] border border-[#C9A353]/75 shadow-[0_18px_42px_rgba(4,10,24,0.42)] flex flex-col items-center justify-center py-5 px-4 text-center transition-[z-index] ${
            isOpening ? 'z-[35]' : 'z-[5]'
          } ${
            interactiveHoverLift
              ? 'transition-transform duration-500 ease-out group-hover:-translate-y-6'
              : ''
          }`}
        >
          {/* Inner double gold hairline frame on the card */}
          <div
            className="absolute inset-2 rounded-lg border border-[#C9A353]/40 pointer-events-none"
            aria-hidden="true"
          />
          <span className="font-serif text-[11px] sm:text-xs tracking-[0.26em] text-[#96722B] uppercase">
            {cardKicker}
          </span>
          <span className="mt-1.5 font-script text-[1.85rem] sm:text-[2.35rem] text-[#0E275C] leading-tight">
            {cardTitle}
          </span>
          {cardSubtitle && (
            <span className="mt-1.5 font-serif text-xs sm:text-sm italic text-[#1B479E]">
              {cardSubtitle}
            </span>
          )}
          <span className="mt-3 h-px w-24 gold-hairline" />
        </motion.div>

        {/* Front Envelope Pocket (Left, Right, Bottom sculpted folds + Silk Ribbon) */}
        <svg
          viewBox="0 0 460 302"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full rounded-[20px] pointer-events-none z-10 overflow-hidden"
          aria-hidden="true"
        >
          <defs>
            <filter id={`${grainId}-front`} x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves="3"
                stitchTiles="stitch"
                result="noise"
              />
              <feColorMatrix
                type="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0"
              />
            </filter>

            <linearGradient id={`${goldFoilId}-front`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B88E3B" />
              <stop offset="32%" stopColor="#F6E4B0" />
              <stop offset="58%" stopColor="#D3AC58" />
              <stop offset="85%" stopColor="#F2DA96" />
              <stop offset="100%" stopColor="#9B7429" />
            </linearGradient>

            <linearGradient id={leftFoldId} x1="0%" y1="0%" x2="100%" y2="90%">
              {isRoyal ? (
                <>
                  <stop offset="0%" stopColor="#163E91" />
                  <stop offset="55%" stopColor="#0F2C6B" />
                  <stop offset="100%" stopColor="#091A3E" />
                </>
              ) : (
                <>
                  <stop offset="0%" stopColor="#FDFBF6" />
                  <stop offset="60%" stopColor="#F4ECE0" />
                  <stop offset="100%" stopColor="#E6DCCB" />
                </>
              )}
            </linearGradient>

            <linearGradient id={rightFoldId} x1="100%" y1="0%" x2="0%" y2="90%">
              {isRoyal ? (
                <>
                  <stop offset="0%" stopColor="#1B48A6" />
                  <stop offset="55%" stopColor="#113175" />
                  <stop offset="100%" stopColor="#08183B" />
                </>
              ) : (
                <>
                  <stop offset="0%" stopColor="#FFFDF9" />
                  <stop offset="55%" stopColor="#F5EEE2" />
                  <stop offset="100%" stopColor="#E5DBCA" />
                </>
              )}
            </linearGradient>

            <linearGradient id={bottomFoldId} x1="50%" y1="0%" x2="50%" y2="100%">
              {isRoyal ? (
                <>
                  <stop offset="0%" stopColor="#18439E" />
                  <stop offset="35%" stopColor="#112E6E" />
                  <stop offset="100%" stopColor="#081736" />
                </>
              ) : (
                <>
                  <stop offset="0%" stopColor="#FFFDF9" />
                  <stop offset="45%" stopColor="#F6EFE2" />
                  <stop offset="100%" stopColor="#EAE0CF" />
                </>
              )}
            </linearGradient>

            {/* Horizontal silk satin ribbon behind the wax seal */}
            <linearGradient id={ribbonGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              {isRoyal ? (
                <>
                  <stop offset="0%" stopColor="#A37C2E" stopOpacity="0.88" />
                  <stop offset="28%" stopColor="#EBD397" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#FFF0C4" stopOpacity="1" />
                  <stop offset="72%" stopColor="#D4AE5A" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#946D24" stopOpacity="0.88" />
                </>
              ) : (
                <>
                  <stop offset="0%" stopColor="#0C214D" stopOpacity="0.92" />
                  <stop offset="30%" stopColor="#1B4AA8" stopOpacity="0.98" />
                  <stop offset="50%" stopColor="#2A63CE" stopOpacity="1" />
                  <stop offset="70%" stopColor="#163C8C" stopOpacity="0.98" />
                  <stop offset="100%" stopColor="#0A1B3F" stopOpacity="0.92" />
                </>
              )}
            </linearGradient>
          </defs>

          {/* Left fold */}
          <path d="M0,18 L216,158 L0,302 Z" fill={`url(#${leftFoldId})`} />
          {/* Right fold */}
          <path d="M460,18 L244,158 L460,302 Z" fill={`url(#${rightFoldId})`} />

          {/* Soft crease shadows under bottom fold */}
          <path
            d="M0,302 L205,152 Q230,136 255,152 L460,302 Z"
            fill="#040B1A"
            fillOpacity={isRoyal ? '0.32' : '0.1'}
            transform="translate(0, -4)"
          />

          {/* Sculpted rounded-peak bottom pocket */}
          <path
            d="M0,302 L206,153 Q230,137 254,153 L460,302 Z"
            fill={`url(#${bottomFoldId})`}
          />

          {/* Gold foil inner bevel along bottom pocket seams */}
          <path
            d="M4,300 L206,154 Q230,138 254,154 L456,300"
            fill="none"
            stroke={`url(#${goldFoilId}-front)`}
            strokeWidth="1.25"
            strokeOpacity={isRoyal ? '0.68' : '0.72'}
          />

          {/* Horizontal luxury satin ribbon band */}
          <rect
            x="0"
            y="163"
            width="460"
            height="17"
            fill={`url(#${ribbonGradId})`}
          />
          {/* Fine metallic edge stitching on ribbon */}
          <line
            x1="0"
            y1="165"
            x2="460"
            y2="165"
            stroke={isRoyal ? '#FFF7DF' : '#EBD397'}
            strokeOpacity="0.65"
            strokeWidth="0.7"
          />
          <line
            x1="0"
            y1="178"
            x2="460"
            y2="178"
            stroke={isRoyal ? '#7A591B' : '#EBD397'}
            strokeOpacity="0.6"
            strokeWidth="0.7"
          />

          {/* Subtle cotton paper grain across front folds */}
          <rect
            width="460"
            height="302"
            rx="20"
            filter={`url(#${grainId}-front)`}
            opacity="0.7"
          />

          {/* Outer hairline gold frame around entire envelope perimeter */}
          <rect
            x="1.25"
            y="1.25"
            width="457.5"
            height="299.5"
            rx="19"
            fill="none"
            stroke={`url(#${goldFoilId}-front)`}
            strokeWidth="1.6"
            strokeOpacity={isRoyal ? '0.78' : '0.82'}
          />
          <rect
            x="7"
            y="7"
            width="446"
            height="288"
            rx="14"
            fill="none"
            stroke={`url(#${goldFoilId}-front)`}
            strokeWidth="0.7"
            strokeOpacity={isRoyal ? '0.32' : '0.4'}
          />
        </svg>

        {/* Animated Sculpted European Top Flap */}
        <motion.div
          animate={{
            rotateX: isOpening && !prefersReducedMotion ? 176 : 0,
          }}
          transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'top center' }}
          className={`absolute inset-x-0 top-0 h-[62%] z-20 pointer-events-none envelope-flap ${
            interactiveHoverLift && !prefersReducedMotion
              ? 'transition-transform duration-500 ease-out group-hover:[transform:rotateX(22deg)]'
              : ''
          }`}
        >
          <svg
            viewBox="0 0 460 188"
            preserveAspectRatio="none"
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <filter id={flapShadowId} x="-10%" y="-10%" width="120%" height="135%">
                <feDropShadow
                  dx="0"
                  dy="8"
                  stdDeviation="6.5"
                  floodColor={isRoyal ? '#030917' : '#0B1E46'}
                  floodOpacity={isRoyal ? '0.52' : '0.22'}
                />
              </filter>

              <linearGradient id={`${goldFoilId}-flap`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#B88E3B" />
                <stop offset="32%" stopColor="#F6E4B0" />
                <stop offset="58%" stopColor="#D3AC58" />
                <stop offset="85%" stopColor="#F2DA96" />
                <stop offset="100%" stopColor="#9B7429" />
              </linearGradient>

              <linearGradient id={topFlapId} x1="50%" y1="0%" x2="50%" y2="100%">
                {isRoyal ? (
                  <>
                    <stop offset="0%" stopColor="#2255BD" />
                    <stop offset="48%" stopColor="#153B8B" />
                    <stop offset="100%" stopColor="#0C2354" />
                  </>
                ) : (
                  <>
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="52%" stopColor="#F9F4E8" />
                    <stop offset="100%" stopColor="#EDE4D4" />
                  </>
                )}
              </linearGradient>
            </defs>

            {/* Curved European pointed flap */}
            <path
              d="M0,18 Q0,0 19,0 L441,0 Q460,0 460,18 L460,22 L254,162 Q230,178 206,162 L0,22 Z"
              fill={`url(#${topFlapId})`}
              filter={`url(#${flapShadowId})`}
            />

            {/* Outer gold foil edge on flap */}
            <path
              d="M2,21 L206,161 Q230,177 254,161 L458,21"
              fill="none"
              stroke={`url(#${goldFoilId}-flap)`}
              strokeWidth="1.65"
              strokeOpacity={isRoyal ? '0.88' : '0.9'}
            />

            {/* Secondary inner delicate gold inset tracing the V flap */}
            <path
              d="M15,18 L209,150 Q230,164 251,150 L445,18"
              fill="none"
              stroke={`url(#${goldFoilId}-flap)`}
              strokeWidth="0.8"
              strokeOpacity={isRoyal ? '0.45' : '0.52'}
            />
          </svg>
        </motion.div>

        {/* Hand-Poured Organic Embossed Wax Seal */}
        <motion.div
          animate={
            isOpening
              ? { opacity: 0, scale: 0.72, y: -18 }
              : { opacity: 1, scale: 1, y: 0 }
          }
          transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-1/2 top-[56.5%] -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
          aria-hidden="true"
        >
          <div className="relative h-[74px] w-[74px] sm:h-[86px] sm:w-[86px] transition-transform duration-300 ease-out group-hover:scale-106">
            <svg
              viewBox="0 0 100 100"
              className="h-full w-full drop-shadow-[0_10px_18px_rgba(4,10,24,0.52)]"
            >
              <defs>
                <radialGradient id={sealOuterId} cx="34%" cy="28%" r="72%">
                  {isRoyal ? (
                    <>
                      <stop offset="0%" stopColor="#FFF4CC" />
                      <stop offset="32%" stopColor="#DFBB69" />
                      <stop offset="70%" stopColor="#B88E38" />
                      <stop offset="100%" stopColor="#7C5A18" />
                    </>
                  ) : (
                    <>
                      <stop offset="0%" stopColor="#3B78E7" />
                      <stop offset="35%" stopColor="#1A459E" />
                      <stop offset="72%" stopColor="#0E2861" />
                      <stop offset="100%" stopColor="#061433" />
                    </>
                  )}
                </radialGradient>

                <radialGradient id={sealInnerId} cx="62%" cy="68%" r="65%">
                  {isRoyal ? (
                    <>
                      <stop offset="0%" stopColor="#F8E7B2" />
                      <stop offset="55%" stopColor="#CFA750" />
                      <stop offset="100%" stopColor="#9B7526" />
                    </>
                  ) : (
                    <>
                      <stop offset="0%" stopColor="#2659BE" />
                      <stop offset="55%" stopColor="#13337A" />
                      <stop offset="100%" stopColor="#08193D" />
                    </>
                  )}
                </radialGradient>
              </defs>

              {/* Organic irregular poured-wax rim */}
              <path
                d="M50,4 C59,3 67,8 74,11 C82,15 89,22 92,31 C96,40 97,49 94,58 C92,67 88,76 80,82 C73,89 64,95 54,96 C44,97 34,94 25,89 C17,84 10,76 7,66 C4,56 4,46 7,36 C10,26 15,17 24,11 C32,6 41,5 50,4 Z"
                fill={`url(#${sealOuterId})`}
              />

              {/* Raised wax outer rim highlight */}
              <circle
                cx="50"
                cy="50"
                r="37"
                fill={`url(#${sealInnerId})`}
                stroke={isRoyal ? '#FFF3CC' : '#EBD397'}
                strokeOpacity={isRoyal ? '0.65' : '0.78'}
                strokeWidth="1.4"
              />

              {/* Subtle recessed stamp ring */}
              <circle
                cx="50"
                cy="50"
                r="31.5"
                fill="none"
                stroke={isRoyal ? '#6F4E12' : '#EBD397'}
                strokeOpacity={isRoyal ? '0.45' : '0.48'}
                strokeWidth="0.9"
                strokeDasharray="2 2.4"
              />

              {/* Tiny decorative diamond crown accent at top & bottom of seal */}
              <polygon
                points="50,19 52.2,22 50,25 47.8,22"
                fill={isRoyal ? '#5E420E' : '#F2DA96'}
                fillOpacity="0.82"
              />
              <polygon
                points="50,75 52.2,78 50,81 47.8,78"
                fill={isRoyal ? '#5E420E' : '#F2DA96'}
                fillOpacity="0.82"
              />
            </svg>

            {/* Embossed typography centered in the wax seal */}
            <span
              className={`absolute inset-0 flex items-center justify-center font-serif font-semibold tracking-tight ${
                sealText.length > 2
                  ? 'text-[15px] sm:text-[17px] tracking-[0.06em]'
                  : 'text-2xl sm:text-[1.7rem]'
              } ${
                isRoyal
                  ? 'text-[#3F2B07] drop-shadow-[0_1px_0_rgba(255,244,204,0.65)]'
                  : 'text-[#F5E2AD] drop-shadow-[0_1px_2px_rgba(3,9,24,0.85)]'
              }`}
            >
              {sealText}
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
