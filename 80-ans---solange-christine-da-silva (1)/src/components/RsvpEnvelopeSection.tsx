import { useCallback, useEffect, useState } from 'react';
import { Check, ExternalLink, Link2 } from 'lucide-react';
import { FloralCorner, FloralCrest } from './FloralDecor';
import { LuxuryEnvelope } from './LuxuryEnvelope';
import { Reveal } from './Reveal';
import { WorkspaceOrganizerPanel } from './WorkspaceOrganizerPanel';

const FORM_URL_STORAGE_KEY = 'solange_80ans_google_form_url_v1';
const FORM_TITLE_STORAGE_KEY = 'solange_80ans_google_form_title_v1';
const DEFAULT_GOOGLE_FORM_URL = 'https://docs.google.com/forms/';

function isSafeHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function RsvpEnvelopeSection() {
  const [formUrl, setFormUrl] = useState<string>(DEFAULT_GOOGLE_FORM_URL);
  const [connectedFormTitle, setConnectedFormTitle] = useState<string | null>(null);
  const [isEditingLink, setIsEditingLink] = useState(false);
  const [draftUrl, setDraftUrl] = useState('');
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(FORM_URL_STORAGE_KEY);
      if (saved && isSafeHttpUrl(saved)) {
        setFormUrl(saved);
      }
      const savedTitle = window.localStorage.getItem(FORM_TITLE_STORAGE_KEY);
      if (savedTitle) {
        setConnectedFormTitle(savedTitle);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleWorkspaceFormConnected = useCallback(
    (responderUri: string, formTitle: string) => {
      if (!isSafeHttpUrl(responderUri)) return;
      setFormUrl(responderUri);
      setConnectedFormTitle(formTitle);
      setSavedFeedback(true);
      try {
        window.localStorage.setItem(FORM_URL_STORAGE_KEY, responderUri);
        window.localStorage.setItem(FORM_TITLE_STORAGE_KEY, formTitle);
      } catch {
        // Ignore storage quota errors
      }
    },
    []
  );

  const handleOpenEditor = () => {
    setDraftUrl(formUrl === DEFAULT_GOOGLE_FORM_URL ? '' : formUrl);
    setSavedFeedback(false);
    setIsEditingLink((prev) => !prev);
  };

  const handleSaveLink = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = draftUrl.trim();
    const nextUrl = trimmed === '' ? DEFAULT_GOOGLE_FORM_URL : trimmed;

    if (!isSafeHttpUrl(nextUrl)) return;

    setFormUrl(nextUrl);
    setConnectedFormTitle(null);
    try {
      window.localStorage.setItem(FORM_URL_STORAGE_KEY, nextUrl);
      window.localStorage.removeItem(FORM_TITLE_STORAGE_KEY);
    } catch {
      // Ignore storage quota errors
    }
    setSavedFeedback(true);
    setIsEditingLink(false);
  };

  return (
    <section
      id="confirmation"
      aria-label="Confirmation de présence"
      className="relative overflow-hidden bg-gradient-ivory-sky py-20 sm:py-28 px-5 sm:px-8 text-center"
    >
      <FloralCorner position="top-left" palette="on-light" className="opacity-55" />
      <FloralCorner position="bottom-right" palette="on-light" className="opacity-55" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <Reveal>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#0E2452]">
            Confirmation de présence
          </h2>

          <FloralCrest palette="on-light" className="mt-4 mb-6" />

          <p className="text-base sm:text-lg text-[#1A3360] max-w-lg mx-auto leading-relaxed">
            Cliquez sur l&apos;enveloppe ci-dessous pour confirmer votre présence.
          </p>

          {connectedFormTitle && (
            <p className="mt-2 text-xs sm:text-sm text-[#355387]">
              Formulaire relié : {connectedFormTitle}
            </p>
          )}
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-10 sm:mt-12 flex flex-col items-center">
            {/* Artisan Pearlescent Ivory & Royal Sapphire Confirmation Envelope */}
            <a
              href={formUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cliquer sur l'enveloppe pour confirmer votre présence sur Google Forms"
              className="group relative block w-full max-w-[330px] sm:max-w-[400px] rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#163D8C]"
            >
              <LuxuryEnvelope
                theme="ivory"
                cardKicker="Réponse souhaitée"
                cardTitle="Confirmer ma présence"
                cardSubtitle="80 ans · 19 décembre 2026"
                sealText="RSVP"
                interactiveHoverLift
              />
            </a>

            {/* Direct CTA button below envelope */}
            <a
              href={formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#0F2C6B] via-[#1B49B5] to-[#133682] hover:brightness-110 text-[#FAF7F0] text-sm font-medium shadow-md shadow-[#102B63]/20 transition-all active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B49B5]"
            >
              <span>Confirmer ma présence</span>
              <ExternalLink className="w-4 h-4 text-[#EBD397] shrink-0" />
            </a>

            {/* Discreet manual URL override */}
            <div className="mt-5">
              <button
                type="button"
                onClick={handleOpenEditor}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 text-xs text-[#38558A] hover:text-[#0E2452] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163D8C]"
              >
                <Link2 className="w-3.5 h-3.5" />
                <span>
                  {savedFeedback
                    ? 'Lien Google Form enregistré · Modifier manuellement'
                    : 'Définir un lien Google Form manuellement'}
                </span>
              </button>

              {isEditingLink && (
                <form
                  onSubmit={handleSaveLink}
                  className="mt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-md mx-auto"
                >
                  <input
                    type="url"
                    value={draftUrl}
                    onChange={(e) => setDraftUrl(e.target.value)}
                    placeholder="https://docs.google.com/forms/d/e/..."
                    aria-label="Adresse URL du Google Form"
                    className="flex-1 min-h-[44px] px-3.5 rounded-xl bg-white border border-[#C9A353]/50 text-sm text-[#0E2042] placeholder:text-[#6B7FA3] focus:outline-none focus:border-[#1B49B5]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#0F2C6B] hover:bg-[#163D8C] text-[#FAF7F0] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5 text-[#EBD397]" />
                    <span>Enregistrer</span>
                  </button>
                </form>
              )}
            </div>

            {/* Integrated Google Forms & Google Sheets organizer panel */}
            <WorkspaceOrganizerPanel onFormConnected={handleWorkspaceFormConnected} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
