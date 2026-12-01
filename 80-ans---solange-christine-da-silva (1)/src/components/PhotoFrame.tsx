import { useEffect, useId, useRef, useState } from 'react';
import { ImagePlus, Maximize2, Minimize2, RefreshCw, X } from 'lucide-react';
import {
  loadStoredPhoto,
  processImageFile,
  saveStoredPhoto,
  type PhotoFitMode,
  type PhotoSlotId,
  type StoredPhoto,
} from '../utils/imageStorage';

interface PhotoFrameProps {
  slotId: PhotoSlotId;
  label: string;
  alt: string;
  variant: 'hero' | 'editorial-light' | 'editorial-dark' | 'dress-code';
  aspectClass?: string;
  className?: string;
}

export function PhotoFrame({
  slotId,
  label,
  alt,
  variant,
  aspectClass = 'aspect-[4/5]',
  className = '',
}: PhotoFrameProps) {
  const inputId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [photo, setPhoto] = useState<StoredPhoto | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const saved = loadStoredPhoto(slotId);
    if (saved) {
      setPhoto(saved);
    }
  }, [slotId]);

  const handleSelectClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setImageError(false);
    try {
      const processedSrc = await processImageFile(file);
      const nextPhoto: StoredPhoto = {
        src: processedSrc,
        fit: photo?.fit ?? 'portrait',
      };
      setPhoto(nextPhoto);
      saveStoredPhoto(slotId, nextPhoto);
    } finally {
      setIsLoading(false);
      event.target.value = '';
    }
  };

  const handleToggleFit = () => {
    if (!photo) return;
    const nextFit: PhotoFitMode = photo.fit === 'portrait' ? 'contain' : 'portrait';
    const updated: StoredPhoto = { ...photo, fit: nextFit };
    setPhoto(updated);
    saveStoredPhoto(slotId, updated);
  };

  const handleRemove = () => {
    setPhoto(null);
    setImageError(false);
    saveStoredPhoto(slotId, null);
  };

  const imageFitClass =
    photo?.fit === 'contain'
      ? 'object-contain object-center'
      : 'object-cover object-[50%_18%]';

  // Fullscreen cover background slot ([PHOTO 1])
  if (variant === 'hero') {
    return (
      <>
        <input
          id={inputId}
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="sr-only"
          aria-label={`Choisir ${label}`}
        />

        {photo && !imageError ? (
          <div className="absolute inset-0 bg-[#07132A]">
            <img
              src={photo.src}
              alt={alt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className={`h-full w-full ${imageFitClass} transition-opacity duration-500`}
            />
            {/* Gentle bottom-only gradient so the person's face remains completely clear and unaltered */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(7, 19, 43, 0) 0%, rgba(7, 19, 43, 0) 56%, rgba(8, 21, 46, 0.36) 74%, rgba(6, 16, 36, 0.84) 100%)',
              }}
              aria-hidden="true"
            />
          </div>
        ) : (
          <div className="absolute inset-0 bg-gradient-hero" aria-hidden="true">
            {/* Subtle decorative editorial frame lines inside hero placeholder */}
            <div className="absolute inset-4 sm:inset-8 rounded-2xl border border-[#EBD397]/20 pointer-events-none" />
          </div>
        )}

        {/* Top-right discreet controls for [PHOTO 1] */}
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center gap-2">
          {photo && !imageError ? (
            <>
              <button
                type="button"
                onClick={handleToggleFit}
                title={
                  photo.fit === 'portrait'
                    ? 'Afficher la photo en entier sans recadrage'
                    : 'Remplir le cadre (visage protégé)'
                }
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-[#08152E]/65 hover:bg-[#08152E]/85 text-[#FAF7F0] text-xs font-medium border border-[#EBD397]/30 backdrop-blur-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD397]"
              >
                {photo.fit === 'portrait' ? (
                  <Minimize2 className="w-3.5 h-3.5 text-[#EBD397]" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5 text-[#EBD397]" />
                )}
                <span className="hidden sm:inline">
                  {photo.fit === 'portrait' ? 'Photo entière' : 'Plein écran'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleSelectClick}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-[#08152E]/65 hover:bg-[#08152E]/85 text-[#FAF7F0] text-xs font-medium border border-[#EBD397]/30 backdrop-blur-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD397]"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#EBD397]" />
                <span>Changer</span>
              </button>
              <button
                type="button"
                onClick={handleRemove}
                aria-label={`Retirer ${label}`}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl bg-[#08152E]/65 hover:bg-[#08152E]/85 text-[#FAF7F0] border border-[#EBD397]/30 backdrop-blur-md transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD397]"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleSelectClick}
              disabled={isLoading}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl bg-white/10 hover:bg-white/18 text-[#FAF7F0] text-xs sm:text-sm font-medium border border-[#EBD397]/40 backdrop-blur-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD397]"
            >
              <ImagePlus className="w-4 h-4 text-[#EBD397]" />
              <span>{isLoading ? 'Chargement...' : `${label} · Ajouter`}</span>
            </button>
          )}
        </div>
      </>
    );
  }

  const isDarkSurface = variant === 'editorial-dark';
  const isDressCode = variant === 'dress-code';

  const outerFrameStyles = isDarkSurface
    ? 'p-2.5 sm:p-4 rounded-3xl bg-gradient-to-br from-[#EBD397]/35 via-[#2563EB]/25 to-[#C9A353]/30 shadow-2xl shadow-[#050C1C]/45'
    : isDressCode
      ? 'p-2 sm:p-2.5 rounded-2xl bg-gradient-to-br from-[#1D4ED8]/20 via-[#EBD397]/45 to-[#7CC0F5]/30 shadow-lg shadow-[#0B1F47]/8'
      : 'p-3 sm:p-5 rounded-3xl bg-gradient-to-br from-[#FAF7F0] via-[#F2E9D8] to-[#E6F0FC] border border-[#C9A353]/35 shadow-xl shadow-[#0C214D]/10';

  const innerFrameStyles = isDarkSurface
    ? 'rounded-[18px] bg-gradient-to-b from-[#0E2657] via-[#153B85] to-[#091836] border border-[#EBD397]/30'
    : isDressCode
      ? 'rounded-[14px] bg-gradient-to-br from-[#0F2A61] via-[#1B4A9E] to-[#3B79D4] border border-white/60'
      : 'rounded-[18px] bg-gradient-to-br from-[#0E2554] via-[#194599] to-[#2B66C2] border border-[#C9A353]/30';

  return (
    <div className={`${outerFrameStyles} ${className}`}>
      <input
        id={inputId}
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label={`Choisir ${label}`}
      />

      <div className={`relative w-full ${aspectClass} overflow-hidden ${innerFrameStyles}`}>
        {photo && !imageError ? (
          <>
            <img
              src={photo.src}
              alt={alt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className={`h-full w-full ${imageFitClass} transition-transform duration-500`}
            />

            {/* Subtle top-right action bar when photo is loaded */}
            <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleToggleFit}
                title={
                  photo.fit === 'portrait'
                    ? 'Afficher toute la photo sans recadrage'
                    : 'Recadrage portrait (visage protégé)'
                }
                className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] px-2.5 rounded-xl bg-[#08152E]/70 hover:bg-[#08152E]/90 text-[#FAF7F0] text-xs font-medium border border-[#EBD397]/35 backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD397]"
              >
                {photo.fit === 'portrait' ? (
                  <Minimize2 className="w-3.5 h-3.5 text-[#EBD397]" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5 text-[#EBD397]" />
                )}
              </button>
              <button
                type="button"
                onClick={handleSelectClick}
                aria-label={`Changer ${label}`}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl bg-[#08152E]/70 hover:bg-[#08152E]/90 text-[#FAF7F0] text-xs font-medium border border-[#EBD397]/35 backdrop-blur-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD397]"
              >
                <RefreshCw className="w-3.5 h-3.5 text-[#EBD397]" />
                <span>Changer</span>
              </button>
              <button
                type="button"
                onClick={handleRemove}
                aria-label={`Retirer ${label}`}
                className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-xl bg-[#08152E]/70 hover:bg-[#08152E]/90 text-[#FAF7F0] border border-[#EBD397]/35 backdrop-blur-md transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD397]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          <div className="relative h-full w-full flex flex-col items-center justify-center p-6 text-center">
            {/* Soft radial glow inside empty slot */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 35%, rgba(235, 211, 151, 0.16) 0%, transparent 60%), radial-gradient(circle at 50% 80%, rgba(124, 192, 245, 0.18) 0%, transparent 65%)',
              }}
              aria-hidden="true"
            />
            {/* Decorative hairline inset */}
            <div
              className="absolute inset-3 sm:inset-4 rounded-xl border border-dashed border-[#EBD397]/35 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col items-center max-w-xs">
              <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white/10 border border-[#EBD397]/40 text-[#EBD397] mb-4">
                <ImagePlus className="w-5 h-5" />
              </div>

              <p className="font-serif text-xl sm:text-2xl font-medium tracking-wide text-[#FAF7F0]">
                {label}
              </p>

              <p className="mt-1.5 text-xs sm:text-sm text-[#D6E6FA]/85 leading-relaxed">
                Emplacement réservé
              </p>

              <button
                type="button"
                onClick={handleSelectClick}
                disabled={isLoading}
                className="mt-5 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A353] via-[#E5C882] to-[#C9A353] hover:brightness-105 text-[#08152E] text-xs sm:text-sm font-semibold shadow-md shadow-[#061024]/25 transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F0]"
              >
                <ImagePlus className="w-4 h-4" />
                <span>{isLoading ? 'Chargement...' : 'Ajouter une image'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
