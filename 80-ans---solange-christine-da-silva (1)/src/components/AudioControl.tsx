import { Pause, Play } from 'lucide-react';

interface AudioControlProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function AudioControl({ isPlaying, onToggle }: AudioControlProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Mettre la musique en pause' : 'Lancer la musique'}
      aria-pressed={isPlaying}
      title={isPlaying ? 'Mettre en pause' : 'Lecture audio'}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center justify-center h-12 w-12 sm:h-13 sm:w-13 rounded-full bg-gradient-to-br from-[#0B1E46]/92 via-[#153A88]/92 to-[#08152E]/95 text-[#EBD397] border border-[#EBD397]/55 shadow-xl shadow-[#050C1C]/45 backdrop-blur-md transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBD397]"
    >
      {isPlaying ? (
        <Pause className="w-5 h-5 fill-[#EBD397]/20" />
      ) : (
        <Play className="w-5 h-5 translate-x-[1px] fill-[#EBD397]/20" />
      )}
    </button>
  );
}
