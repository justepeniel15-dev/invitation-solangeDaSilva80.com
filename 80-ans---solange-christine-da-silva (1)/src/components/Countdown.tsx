import { useEffect, useState } from 'react';

// 19 décembre 2026 à 11h00, heure d'Abidjan (GMT / UTC+0)
const TARGET_TIMESTAMP = Date.parse('2026-12-19T11:00:00Z');

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function computeTimeLeft(): TimeLeft {
  const diff = TARGET_TIMESTAMP - Date.now();
  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isComplete: false,
  };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (timeLeft.isComplete) {
    return (
      <div className="mt-8 text-center">
        <p className="font-serif text-2xl sm:text-3xl italic text-[#F5E2AD]">
          19 décembre 2026 · 11H00
        </p>
      </div>
    );
  }

  const units = [
    {
      value: String(timeLeft.days),
      label: timeLeft.days > 1 ? 'Jours' : 'Jour',
    },
    {
      value: padTwo(timeLeft.hours),
      label: timeLeft.hours > 1 ? 'Heures' : 'Heure',
    },
    {
      value: padTwo(timeLeft.minutes),
      label: timeLeft.minutes > 1 ? 'Minutes' : 'Minute',
    },
    {
      value: padTwo(timeLeft.seconds),
      label: timeLeft.seconds > 1 ? 'Secondes' : 'Seconde',
    },
  ];

  return (
    <div
      className="mt-8 sm:mt-10 grid grid-cols-4 gap-2 sm:gap-5 max-w-xl mx-auto"
      role="timer"
      aria-live="off"
      aria-label="Compte à rebours jusqu'au 19 décembre 2026 à 11h00, heure d'Abidjan"
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className="flex flex-col items-center justify-center rounded-2xl px-2 py-4 sm:px-5 sm:py-6 bg-gradient-to-b from-white/[0.11] to-white/[0.04] border border-[#EBD397]/28 backdrop-blur-sm"
        >
          <span className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#FAF7F0] tabular-nums leading-none">
            {unit.value}
          </span>
          <span className="mt-2 h-px w-6 sm:w-8 bg-gradient-to-r from-transparent via-[#EBD397]/75 to-transparent" />
          <span className="mt-2 text-[11px] sm:text-xs font-medium tracking-[0.14em] text-[#D8E7FA]">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
