import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import { AudioControl } from './components/AudioControl';
import { DiagonalBotanicalHero } from './components/DiagonalBotanicalHero';
import { EnvelopeCover } from './components/EnvelopeCover';
import { FloralCorner, FloralCrest } from './components/FloralDecor';
import { GoldenConfetti } from './components/GoldenConfetti';
import { ModelShowcaseSection } from './components/ModelShowcaseSection';
import { PhotoFrame } from './components/PhotoFrame';
import { Reveal } from './components/Reveal';
import { RsvpEnvelopeSection } from './components/RsvpEnvelopeSection';
import { ambientAudio } from './utils/ambientAudio';

const PROGRAMME_STEPS = [
  {
    time: '11H00',
    description: "Messe d'action de grâce, en la paroisse Bon Pasteur de la Riviera 3",
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Paroisse+Bon+Pasteur+de+la+Riviera+3+Abidjan',
  },
  {
    time: '12H00',
    description:
      "Déjeuner à l'Espace Belavida Events, sis à la Riviera Faya, Génie 2000, Rue H26,29",
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Espace+Belavida+Events+Riviera+Faya+Genie+2000+Rue+H26+29+Abidjan',
  },
] as const;

const BLUE_SHADES = [
  {
    name: 'Bleu nuit',
    gradient: 'linear-gradient(145deg, #061024 0%, #0E234E 100%)',
  },
  {
    name: 'Bleu marine',
    gradient: 'linear-gradient(145deg, #0D2459 0%, #173C8C 100%)',
  },
  {
    name: 'Bleu roi',
    gradient: 'linear-gradient(145deg, #163EA0 0%, #2563EB 100%)',
  },
  {
    name: 'Bleu saphir',
    gradient: 'linear-gradient(145deg, #1E54C8 0%, #3B82F6 100%)',
  },
  {
    name: 'Bleu azur',
    gradient: 'linear-gradient(145deg, #3B82F6 0%, #60A5FA 100%)',
  },
  {
    name: 'Bleu ciel',
    gradient: 'linear-gradient(145deg, #7CC0F5 0%, #B3DAFC 100%)',
  },
  {
    name: 'Bleu glacier',
    gradient: 'linear-gradient(145deg, #CBE4FD 0%, #E7F2FE 100%)',
  },
] as const;

export default function App() {
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [confettiBurstKey, setConfettiBurstKey] = useState(0);
  const userPausedRef = useRef(false);

  const startAudioIfAllowed = useCallback(() => {
    if (userPausedRef.current) return;
    void ambientAudio.play().then((started) => {
      if (started) {
        setIsAudioPlaying(true);
      }
    });
  }, []);

  // Attempt automatic background audio playback on load, with clean unmount cleanup
  useEffect(() => {
    startAudioIfAllowed();
    return () => {
      ambientAudio.pause();
    };
  }, [startAudioIfAllowed]);

  const handleToggleAudio = useCallback(() => {
    if (ambientAudio.getPlayingState()) {
      userPausedRef.current = true;
      ambientAudio.pause();
      setIsAudioPlaying(false);
    } else {
      userPausedRef.current = false;
      void ambientAudio.play().then((started) => {
        setIsAudioPlaying(started);
      });
    }
  }, []);

  const handleEnvelopeStartOpen = useCallback(() => {
    startAudioIfAllowed();
    setConfettiBurstKey((prev) => prev + 1);
  }, [startAudioIfAllowed]);

  const handleEnvelopeOpen = useCallback(() => {
    setIsEnvelopeOpened(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <>
      <GoldenConfetti burstKey={confettiBurstKey} />
      <AudioControl isPlaying={isAudioPlaying} onToggle={handleToggleAudio} />

      {!isEnvelopeOpened ? (
        <EnvelopeCover
          onStartOpen={handleEnvelopeStartOpen}
          onOpen={handleEnvelopeOpen}
        />
      ) : (
        <main className="min-h-screen w-full text-[#0E2042]">
          {/* 1. COUVERTURE — Titre placé en bas avec un léger dégradé inférieur pour préserver le visage */}
          <section
            id="couverture"
            aria-label="Couverture"
            className="relative min-h-[100svh] w-full flex flex-col items-center justify-end overflow-hidden px-5 pt-24 pb-20 sm:px-10 sm:pb-24"
          >
            <PhotoFrame
              slotId="photo-1"
              label="PHOTO 1"
              alt="Solange Christine DA SILVA — Photo de couverture"
              variant="hero"
            />

            {/* Soft bottom-only atmospheric gradient so the person's face stays completely untouched */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] z-[4]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(6, 16, 36, 0) 0%, rgba(7, 19, 43, 0.34) 45%, rgba(6, 16, 36, 0.76) 100%)',
              }}
              aria-hidden="true"
            />

            {/* Discreet botanical florals tucked only into the bottom corners */}
            <FloralCorner
              position="bottom-left"
              palette="on-dark"
              className="z-[5] opacity-45 !w-28 !h-28 sm:!w-40 sm:!h-40"
            />
            <FloralCorner
              position="bottom-right"
              palette="on-dark"
              className="z-[5] opacity-45 !w-28 !h-28 sm:!w-40 sm:!h-40"
            />

            {/* Bottom-aligned title lockup */}
            <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
              <Reveal yOffset={14}>
                <FloralCrest palette="on-dark" className="mb-3 sm:mb-4 scale-90 sm:scale-100" />
              </Reveal>

              <Reveal delay={0.08} yOffset={16}>
                <p className="font-serif text-5xl sm:text-7xl lg:text-[5.5rem] font-medium tracking-tight leading-none text-gold-gradient drop-shadow-[0_4px_20px_rgba(6,16,36,0.55)]">
                  80 ans
                </p>
              </Reveal>

              <Reveal delay={0.16} yOffset={16}>
                <h1 className="mt-3 sm:mt-4 font-script text-[2.55rem] sm:text-6xl lg:text-[4.5rem] leading-[1.15] text-[#FAF7F0] drop-shadow-[0_4px_22px_rgba(6,16,36,0.65)] px-2">
                  Solange Christine DA SILVA
                </h1>
              </Reveal>

              <Reveal delay={0.24} yOffset={12}>
                <div className="mt-5 sm:mt-6 h-px w-24 sm:w-40 gold-hairline" />
              </Reveal>
            </div>

            {/* Scroll down cue */}
            <a
              href="#invitation"
              aria-label="Défiler vers la suite"
              className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-10 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full text-[#EBD397]/90 hover:text-[#FAF7F0] hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD397]"
            >
              <ChevronDown className="w-6 h-6 animate-bounce" />
            </a>
          </section>

          {/* 2. INVITATION — Modèle diagonal botanique inspiré de la référence */}
          <DiagonalBotanicalHero />

          {/* 3. BANDEAU 4 COLONNES + COMPTE À REBOURS + GRILLE TACTILE 2x3 (MODÈLE DE RÉFÉRENCE) */}
          <ModelShowcaseSection />

          {/* 4. DEUXIÈME PHOTO (AU MOINS 3/4 DE LA PAGE) */}
          <section
            id="photo-2"
            aria-label="Deuxième photo"
            className="relative overflow-hidden bg-gradient-photo-transition py-10 sm:py-16 lg:py-20 px-3 sm:px-6 lg:px-10"
          >
            <FloralCorner position="top-right" palette="on-dark" className="opacity-45" />
            <FloralCorner position="bottom-left" palette="on-light" className="opacity-50" />

            <div className="relative z-10 w-full max-w-[94vw] sm:max-w-[86vw] lg:max-w-[80vw] mx-auto">
              <Reveal>
                <PhotoFrame
                  slotId="photo-2"
                  label="PHOTO 2"
                  alt="Solange Christine DA SILVA — Deuxième photo"
                  variant="editorial-light"
                  aspectClass="h-[78svh] sm:h-[82svh] min-h-[540px] max-h-[960px]"
                />
              </Reveal>
            </div>
          </section>

          {/* 5. PROGRAMME (FRISE VERTICALE) */}
          <section
            id="programme"
            aria-label="Programme"
            className="relative overflow-hidden bg-gradient-programme py-20 sm:py-28 lg:py-32 px-5 sm:px-8"
          >
            <FloralCorner position="top-right" palette="on-light" className="opacity-50" />
            <FloralCorner position="bottom-left" palette="on-light" className="opacity-50" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <Reveal className="text-center">
                <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#0E2452]">
                  Programme
                </h2>
                <FloralCrest palette="on-light" className="mt-4 mb-12 sm:mb-16" />
              </Reveal>

              {/* Vertical timeline */}
              <div className="relative pl-9 sm:pl-12">
                {/* Golden to royal blue gradient spine */}
                <div
                  className="absolute left-[13px] sm:left-[17px] top-3 bottom-3 w-[2px] rounded-full"
                  style={{
                    background:
                      'linear-gradient(180deg, #C9A353 0%, #1D4ED8 50%, #C9A353 100%)',
                  }}
                  aria-hidden="true"
                />

                <ol className="space-y-10 sm:space-y-12">
                  {PROGRAMME_STEPS.map((step, index) => (
                    <li key={step.time} className="relative">
                      <Reveal delay={index * 0.12}>
                        {/* Timeline node */}
                        <span
                          className="absolute -left-9 sm:-left-12 top-6 flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#163D8C] to-[#0B1E46] border-2 border-[#EBD397] shadow-md shadow-[#0C214D]/20"
                          aria-hidden="true"
                        >
                          <span className="h-2 w-2 rounded-full bg-[#EBD397]" />
                        </span>

                        <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-white/95 via-[#FAF7F0]/90 to-[#EEF5FD]/90 border border-[#C9A353]/28 shadow-lg shadow-[#0D2454]/[0.06]">
                          <p className="font-serif text-2xl sm:text-3xl font-semibold tracking-wide text-gold-deep-gradient tabular-nums">
                            {step.time}
                          </p>

                          <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#10244A]">
                            {step.description}
                          </p>

                          <div className="mt-6">
                            <a
                              href={step.mapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0F2C6B] via-[#1B49B5] to-[#133682] hover:brightness-110 text-[#FAF7F0] text-sm font-medium shadow-md shadow-[#102B63]/20 transition-all active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B49B5]"
                            >
                              <MapPin className="w-4 h-4 text-[#EBD397] shrink-0" />
                              <span>Voir l&apos;itinéraire</span>
                            </a>
                          </div>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* 6. TROISIÈME PHOTO (AU MOINS 3/4 DE LA PAGE) */}
          <section
            id="photo-3"
            aria-label="Troisième photo"
            className="relative overflow-hidden bg-gradient-twilight-gallery py-10 sm:py-16 lg:py-20 px-3 sm:px-6 lg:px-10"
          >
            <FloralCorner position="top-left" palette="on-dark" className="opacity-50" />
            <FloralCorner position="bottom-right" palette="on-dark" className="opacity-50" />

            <div className="relative z-10 w-full max-w-[94vw] sm:max-w-[86vw] lg:max-w-[80vw] mx-auto">
              <Reveal>
                <PhotoFrame
                  slotId="photo-3"
                  label="PHOTO 3"
                  alt="Solange Christine DA SILVA — Troisième photo"
                  variant="editorial-dark"
                  aspectClass="h-[78svh] sm:h-[82svh] min-h-[540px] max-h-[960px]"
                />
              </Reveal>
            </div>
          </section>

          {/* 7. DRESS CODE & 2 IMAGES D'ILLUSTRATION */}
          <section
            id="dress-code"
            aria-label="Dress code"
            className="relative overflow-hidden bg-gradient-dresscode py-20 sm:py-28 lg:py-32 px-4 sm:px-8"
          >
            <FloralCorner position="top-right" palette="on-light" className="opacity-55" />
            <FloralCorner position="bottom-left" palette="on-light" className="opacity-55" />

            <div className="relative z-10 max-w-6xl mx-auto text-center">
              <Reveal>
                <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#0E2452]">
                  Dress code
                </h2>

                <FloralCrest palette="on-light" className="mt-4 mb-6" />

                <p className="font-serif text-2xl sm:text-3xl italic text-[#153A88] max-w-2xl mx-auto leading-snug">
                  « La couleur bleue dans toutes ses composantes »
                </p>
              </Reveal>

              {/* Palette of blue swatches */}
              <Reveal delay={0.1}>
                <div
                  className="mt-10 sm:mt-12 flex flex-wrap items-start justify-center gap-4 sm:gap-7"
                  role="list"
                  aria-label="Nuances de bleu"
                >
                  {BLUE_SHADES.map((shade) => (
                    <div
                      key={shade.name}
                      role="listitem"
                      className="flex flex-col items-center w-20 sm:w-24"
                    >
                      <span
                        className="h-14 w-14 sm:h-16 sm:w-16 rounded-full border-2 border-[#FAF7F0] ring-1 ring-[#C9A353]/50 shadow-md shadow-[#0C214D]/15"
                        style={{ background: shade.gradient }}
                        aria-hidden="true"
                      />
                      <span className="mt-2.5 text-xs sm:text-[13px] font-medium text-[#1D3664] leading-tight">
                        {shade.name}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* Two large image slots to illustrate the dress code */}
              <Reveal delay={0.18}>
                <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 w-full max-w-[94vw] sm:max-w-[88vw] lg:max-w-[82vw] mx-auto">
                  <PhotoFrame
                    slotId="dress-code-1"
                    label="DRESS CODE · IMAGE 1"
                    alt="Illustration du dress code bleu — Image 1"
                    variant="dress-code"
                    aspectClass="h-[74svh] md:h-[76svh] min-h-[480px] max-h-[860px]"
                  />
                  <PhotoFrame
                    slotId="dress-code-2"
                    label="DRESS CODE · IMAGE 2"
                    alt="Illustration du dress code bleu — Image 2"
                    variant="dress-code"
                    aspectClass="h-[74svh] md:h-[76svh] min-h-[480px] max-h-[860px]"
                  />
                </div>
              </Reveal>
            </div>
          </section>

          {/* 8. CONFIRMATION DE PRÉSENCE (ENVELOPPE GOOGLE FORM) */}
          <RsvpEnvelopeSection />

          {/* 9. MOT DE REMERCIEMENT & PHOTO FINALE */}
          <section
            id="remerciements"
            aria-label="Remerciements"
            className="relative overflow-hidden bg-gradient-royal-celestial py-20 sm:py-28 px-3 sm:px-6 lg:px-10 text-center text-[#FAF7F0]"
          >
            <FloralCorner position="top-left" palette="on-dark" className="opacity-65" />
            <FloralCorner position="top-right" palette="on-dark" className="opacity-65" />
            <FloralCorner position="bottom-left" palette="on-dark" className="opacity-55" />
            <FloralCorner position="bottom-right" palette="on-dark" className="opacity-55" />

            <div className="relative z-10 max-w-3xl mx-auto px-2 sm:px-4">
              <Reveal>
                <h2 className="font-serif text-3xl sm:text-5xl font-medium text-gold-gradient">
                  Remerciements
                </h2>

                <FloralCrest palette="on-dark" className="mt-4 mb-8" />

                <p className="font-serif text-[1.3rem] sm:text-[1.6rem] leading-[1.7] text-[#F5EFE3] max-w-2xl mx-auto">
                  Les Enfants et Petits-Enfants DA SILVA ainsi que Maman, Mamie Solange Christine
                  vous expriment toute leur profonde gratitude pour votre présence, votre affection
                  et vos prières à l&apos;occasion de ce 80e anniversaire. Merci du fond du cœur de
                  partager cette immense joie avec notre famille.
                </p>
              </Reveal>
            </div>

            {/* Grande photo souvenir (au moins 3/4 de la page) */}
            <div className="relative z-10 mt-12 sm:mt-16 w-full max-w-[94vw] sm:max-w-[86vw] lg:max-w-[80vw] mx-auto">
              <Reveal delay={0.14}>
                <PhotoFrame
                  slotId="photo-4"
                  label="PHOTO 4 · REMERCIEMENTS"
                  alt="Solange Christine DA SILVA — Photo de remerciements"
                  variant="editorial-dark"
                  aspectClass="h-[78svh] sm:h-[82svh] min-h-[540px] max-h-[960px]"
                />
              </Reveal>
            </div>
          </section>

          {/* SIGNATURE DE CLÔTURE */}
          <footer className="relative overflow-hidden bg-gradient-contacts py-12 px-5 sm:px-8 text-center text-[#FAF7F0] border-t border-[#EBD397]/20">
            <div className="relative z-10 max-w-3xl mx-auto">
              <p className="font-script text-3xl sm:text-4xl text-[#EBD397]">
                Solange Christine DA SILVA
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#C7DCF7]/80 tracking-wide">
                80 ans · Le samedi 19 décembre 2026
              </p>
            </div>
          </footer>
        </main>
      )}
    </>
  );
}
