import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FloralCorner } from './FloralDecor';
import { LuxuryEnvelope } from './LuxuryEnvelope';
import { Ornament } from './Ornament';

interface EnvelopeCoverProps {
  onStartOpen?: () => void;
  onOpen: () => void;
}

export function EnvelopeCover({ onStartOpen, onOpen }: EnvelopeCoverProps) {
  const [isOpening, setIsOpening] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    onStartOpen?.();
    const delayMs = prefersReducedMotion ? 220 : 1750;
    window.setTimeout(() => {
      onOpen();
    }, delayMs);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isOpening ? 0 : 1 }}
      transition={{
        duration: prefersReducedMotion ? 0.2 : 0.52,
        delay: isOpening && !prefersReducedMotion ? 1.24 : 0,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="fixed inset-0 z-40 min-h-[100svh] w-full bg-gradient-hero flex flex-col items-center justify-center px-5 py-10 overflow-y-auto overflow-x-hidden"
    >
      {/* Decorative botanical floral corners */}
      <FloralCorner position="top-left" palette="on-dark" className="opacity-70" />
      <FloralCorner position="top-right" palette="on-dark" className="opacity-70" />
      <FloralCorner position="bottom-left" palette="on-dark" className="opacity-60" />
      <FloralCorner position="bottom-right" palette="on-dark" className="opacity-60" />

      {/* Delicate double hairline perimeter frame */}
      <div
        className="pointer-events-none fixed inset-3.5 sm:inset-7 rounded-2xl border border-[#EBD397]/22"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-5 sm:inset-9 rounded-xl border border-[#EBD397]/10"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center text-center">
        {/* Invitation heading above the envelope (softly clears space as the invitation card rises above the envelope) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{
            opacity: isOpening ? 0.12 : 1,
            y: isOpening ? -18 : 0,
          }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <p className="font-serif text-base sm:text-lg tracking-[0.26em] text-[#EBD397] uppercase">
            Invitation
          </p>

          <Ornament tone="gold-light" className="my-4 sm:my-5" />

          <p className="font-serif text-5xl sm:text-7xl font-medium tracking-tight leading-none text-gold-gradient drop-shadow-[0_4px_20px_rgba(6,16,36,0.45)]">
            80 ans
          </p>

          <h1 className="mt-3 sm:mt-4 font-script text-[2.5rem] sm:text-6xl leading-[1.18] text-[#FAF7F0] drop-shadow-[0_4px_20px_rgba(6,16,36,0.5)] px-2">
            Solange Christine DA SILVA
          </h1>

          <p className="mt-2.5 text-sm sm:text-base text-[#D6E6FA] tracking-wide">
            Le samedi 19 décembre 2026
          </p>
        </motion.div>

        {/* Artisan Royal Sapphire & Champagne Gold Opening Envelope */}
        <motion.button
          type="button"
          onClick={handleOpenClick}
          disabled={isOpening}
          aria-label="Ouvrir l'enveloppe de l'invitation"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{
            opacity: 1,
            y: isOpening && !prefersReducedMotion ? 36 : 0,
          }}
          transition={{ duration: 0.72, delay: isOpening ? 0.08 : 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="group relative mt-9 sm:mt-11 w-full max-w-[340px] sm:max-w-[430px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#EBD397] rounded-[20px]"
        >
          <LuxuryEnvelope
            theme="royal"
            isOpening={isOpening}
            cardKicker="Invitation · 80 ans"
            cardTitle="Solange Christine DA SILVA"
            cardSubtitle="Le samedi 19 décembre 2026"
            sealText="80"
          />
        </motion.button>

        {/* Clear touch cue */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-9 sm:mt-11"
        >
          <button
            type="button"
            onClick={handleOpenClick}
            disabled={isOpening}
            className="inline-flex items-center justify-center min-h-[46px] px-7 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A353]/18 via-[#EBD397]/24 to-[#C9A353]/18 hover:from-[#C9A353]/30 hover:via-[#EBD397]/36 hover:to-[#C9A353]/30 text-[#FAF7F0] text-sm font-medium tracking-wide border border-[#EBD397]/45 backdrop-blur-sm transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD397]"
          >
            Ouvrir l&apos;invitation
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
