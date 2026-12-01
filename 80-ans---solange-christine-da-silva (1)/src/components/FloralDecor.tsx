import { useId } from 'react';

interface FloralCornerProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  palette?: 'on-dark' | 'on-light';
  className?: string;
}

const POSITION_CLASSES: Record<FloralCornerProps['position'], string> = {
  'top-left': 'top-0 left-0',
  'top-right': 'top-0 right-0 -scale-x-100',
  'bottom-left': 'bottom-0 left-0 -scale-y-100',
  'bottom-right': 'bottom-0 right-0 -scale-x-100 -scale-y-100',
};

/**
 * Fine-art botanical corner floral cluster (layered ivory/sky-blue roses,
 * sapphire hydrangeas, and gilded eucalyptus stems) crafted in inline SVG.
 */
export function FloralCorner({
  position,
  palette = 'on-light',
  className = '',
}: FloralCornerProps) {
  const uid = useId().replace(/:/g, '');
  const isDark = palette === 'on-dark';

  const petalMain = isDark ? '#DCEBFC' : '#1E4FA8';
  const petalLight = isDark ? '#FAF7F0' : '#7EB9F2';
  const petalDeep = isDark ? '#69A4E8' : '#102B63';
  const leafFill = isDark ? '#4E86D8' : '#2D63B8';
  const goldStroke = isDark ? '#EBD397' : '#C49B47';

  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none absolute w-40 h-40 sm:w-56 sm:h-56 lg:w-64 lg:h-64 ${POSITION_CLASSES[position]} ${className}`}
    >
      <defs>
        <radialGradient id={`rose-${uid}`} cx="38%" cy="35%" r="68%">
          <stop offset="0%" stopColor={petalLight} stopOpacity={isDark ? '0.92' : '0.88'} />
          <stop offset="58%" stopColor={petalMain} stopOpacity={isDark ? '0.68' : '0.58'} />
          <stop offset="100%" stopColor={petalDeep} stopOpacity={isDark ? '0.35' : '0.42'} />
        </radialGradient>

        <linearGradient id={`leaf-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={leafFill} stopOpacity={isDark ? '0.55' : '0.36'} />
          <stop offset="100%" stopColor={petalDeep} stopOpacity={isDark ? '0.2' : '0.18'} />
        </linearGradient>

        <linearGradient id={`gold-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={goldStroke} stopOpacity="0.9" />
          <stop offset="50%" stopColor="#F6E3AF" stopOpacity="0.95" />
          <stop offset="100%" stopColor={goldStroke} stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* Flowing gilded botanical stems */}
      <path
        d="M12 18 C65 32, 128 24, 212 14"
        stroke={`url(#gold-${uid})`}
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M18 12 C30 72, 22 135, 14 218"
        stroke={`url(#gold-${uid})`}
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M28 28 C82 54, 126 78, 168 118"
        stroke={`url(#gold-${uid})`}
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.52"
      />

      {/* Sculpted foliage leaves */}
      <path
        d="M108 26 C126 10, 152 10, 166 22 C148 34, 126 36, 108 26 Z"
        fill={`url(#leaf-${uid})`}
        stroke={goldStroke}
        strokeOpacity="0.4"
        strokeWidth="0.7"
      />
      <path
        d="M148 32 C168 24, 190 28, 204 42 C184 48, 162 46, 148 32 Z"
        fill={`url(#leaf-${uid})`}
        stroke={goldStroke}
        strokeOpacity="0.35"
        strokeWidth="0.7"
      />
      <path
        d="M24 106 C10 124, 10 150, 22 166 C34 148, 36 126, 24 106 Z"
        fill={`url(#leaf-${uid})`}
        stroke={goldStroke}
        strokeOpacity="0.4"
        strokeWidth="0.7"
      />
      <path
        d="M32 148 C24 168, 28 190, 42 204 C48 184, 46 162, 32 148 Z"
        fill={`url(#leaf-${uid})`}
        stroke={goldStroke}
        strokeOpacity="0.35"
        strokeWidth="0.7"
      />
      <path
        d="M84 78 C108 70, 128 82, 138 102 C116 106, 94 98, 84 78 Z"
        fill={`url(#leaf-${uid})`}
        stroke={goldStroke}
        strokeOpacity="0.42"
        strokeWidth="0.7"
      />

      {/* Gilded fine-line leaves */}
      <path
        d="M174 18 C190 6, 210 8, 224 18 C208 26, 190 26, 174 18 Z"
        stroke={`url(#gold-${uid})`}
        strokeWidth="0.85"
        fill="none"
        opacity="0.7"
      />
      <path
        d="M18 176 C6 192, 8 212, 18 226 C26 210, 26 192, 18 176 Z"
        stroke={`url(#gold-${uid})`}
        strokeWidth="0.85"
        fill="none"
        opacity="0.7"
      />

      {/* Primary layered corner blossom (garden rose) */}
      <g transform="translate(52 52)">
        {/* Outer petals */}
        <ellipse
          cx="0"
          cy="-22"
          rx="16"
          ry="21"
          fill={`url(#rose-${uid})`}
          transform="rotate(-8)"
        />
        <ellipse
          cx="21"
          cy="-7"
          rx="16"
          ry="20"
          fill={`url(#rose-${uid})`}
          transform="rotate(64 21 -7)"
        />
        <ellipse
          cx="14"
          cy="19"
          rx="16"
          ry="20"
          fill={`url(#rose-${uid})`}
          transform="rotate(132 14 19)"
        />
        <ellipse
          cx="-15"
          cy="18"
          rx="16"
          ry="20"
          fill={`url(#rose-${uid})`}
          transform="rotate(-134 -15 18)"
        />
        <ellipse
          cx="-22"
          cy="-8"
          rx="16"
          ry="20"
          fill={`url(#rose-${uid})`}
          transform="rotate(-64 -22 -8)"
        />

        {/* Mid petals with gold contour */}
        <circle
          cx="0"
          cy="0"
          r="15"
          fill={`url(#rose-${uid})`}
          stroke={goldStroke}
          strokeOpacity="0.5"
          strokeWidth="0.75"
        />
        <path
          d="M-8 -4 C-4 -11, 6 -10, 9 -2 C11 6, 2 11, -5 8 C-11 5, -9 -2, -3 -5 C2 -7, 6 -2, 3 3 C0 6, -4 4, -3 0"
          stroke={goldStroke}
          strokeOpacity="0.72"
          strokeWidth="0.9"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="0" cy="0" r="3" fill={goldStroke} fillOpacity="0.85" />
      </g>

      {/* Secondary blossom along top edge */}
      <g transform="translate(116 42) scale(0.62)">
        <ellipse cx="0" cy="-18" rx="13" ry="17" fill={`url(#rose-${uid})`} />
        <ellipse
          cx="17"
          cy="-5"
          rx="13"
          ry="17"
          fill={`url(#rose-${uid})`}
          transform="rotate(72 17 -5)"
        />
        <ellipse
          cx="11"
          cy="15"
          rx="13"
          ry="17"
          fill={`url(#rose-${uid})`}
          transform="rotate(144 11 15)"
        />
        <ellipse
          cx="-11"
          cy="15"
          rx="13"
          ry="17"
          fill={`url(#rose-${uid})`}
          transform="rotate(-144 -11 15)"
        />
        <ellipse
          cx="-17"
          cy="-5"
          rx="13"
          ry="17"
          fill={`url(#rose-${uid})`}
          transform="rotate(-72 -17 -5)"
        />
        <circle
          cx="0"
          cy="0"
          r="9"
          fill={petalLight}
          fillOpacity="0.6"
          stroke={goldStroke}
          strokeWidth="0.8"
        />
        <circle cx="0" cy="0" r="3" fill={goldStroke} fillOpacity="0.9" />
      </g>

      {/* Secondary blossom along left edge */}
      <g transform="translate(42 116) scale(0.62)">
        <ellipse cx="0" cy="-18" rx="13" ry="17" fill={`url(#rose-${uid})`} />
        <ellipse
          cx="17"
          cy="-5"
          rx="13"
          ry="17"
          fill={`url(#rose-${uid})`}
          transform="rotate(72 17 -5)"
        />
        <ellipse
          cx="11"
          cy="15"
          rx="13"
          ry="17"
          fill={`url(#rose-${uid})`}
          transform="rotate(144 11 15)"
        />
        <ellipse
          cx="-11"
          cy="15"
          rx="13"
          ry="17"
          fill={`url(#rose-${uid})`}
          transform="rotate(-144 -11 15)"
        />
        <ellipse
          cx="-17"
          cy="-5"
          rx="13"
          ry="17"
          fill={`url(#rose-${uid})`}
          transform="rotate(-72 -17 -5)"
        />
        <circle
          cx="0"
          cy="0"
          r="9"
          fill={petalLight}
          fillOpacity="0.6"
          stroke={goldStroke}
          strokeWidth="0.8"
        />
        <circle cx="0" cy="0" r="3" fill={goldStroke} fillOpacity="0.9" />
      </g>

      {/* Delicate hydrangea florets & gilded buds */}
      <g fill={petalLight} fillOpacity={isDark ? '0.62' : '0.52'}>
        <circle cx="88" cy="18" r="3.2" />
        <circle cx="94" cy="14" r="2.5" />
        <circle cx="92" cy="22" r="2.4" />

        <circle cx="18" cy="88" r="3.2" />
        <circle cx="14" cy="94" r="2.5" />
        <circle cx="22" cy="92" r="2.4" />
      </g>

      {/* Tiny golden pollen accents */}
      <g fill={goldStroke} fillOpacity="0.8">
        <circle cx="152" cy="64" r="2.2" />
        <circle cx="164" cy="76" r="1.7" />
        <circle cx="70" cy="150" r="2.2" />
        <circle cx="82" cy="162" r="1.6" />
        <circle cx="192" cy="24" r="1.8" />
        <circle cx="24" cy="192" r="1.8" />
      </g>
    </svg>
  );
}

interface FloralCrestProps {
  palette?: 'on-dark' | 'on-light';
  className?: string;
}

/**
 * Centered horizontal botanical floral garland crest for section headings and thank-you finale.
 */
export function FloralCrest({
  palette = 'on-light',
  className = '',
}: FloralCrestProps) {
  const uid = useId().replace(/:/g, '');
  const isDark = palette === 'on-dark';

  const petalColor = isDark ? '#DCEBFC' : '#1E4FA8';
  const petalHighlight = isDark ? '#FAF7F0' : '#85C1F7';
  const gold = isDark ? '#EBD397' : '#C49B47';

  return (
    <div
      className={`flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 280 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-52 sm:w-64 h-auto"
      >
        <defs>
          <radialGradient id={`crest-flower-${uid}`} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor={petalHighlight} stopOpacity="0.95" />
            <stop offset="100%" stopColor={petalColor} stopOpacity={isDark ? '0.65' : '0.6'} />
          </radialGradient>
        </defs>

        {/* Symmetrical gilded branches */}
        <path
          d="M140 27 C112 25, 76 26, 22 27"
          stroke={gold}
          strokeOpacity="0.72"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
        <path
          d="M140 27 C168 25, 204 26, 258 27"
          stroke={gold}
          strokeOpacity="0.72"
          strokeWidth="1.05"
          strokeLinecap="round"
        />

        {/* Left leaves */}
        <path
          d="M104 26 C94 14, 78 13, 68 21 C78 27, 92 28, 104 26 Z"
          fill={petalColor}
          fillOpacity={isDark ? '0.35' : '0.24'}
          stroke={gold}
          strokeOpacity="0.55"
          strokeWidth="0.75"
        />
        <path
          d="M96 28 C84 38, 68 40, 56 32 C68 26, 82 25, 96 28 Z"
          fill={petalColor}
          fillOpacity={isDark ? '0.28' : '0.2'}
          stroke={gold}
          strokeOpacity="0.5"
          strokeWidth="0.75"
        />
        <path
          d="M54 27 C46 19, 34 19, 26 26 C35 31, 46 31, 54 27 Z"
          stroke={gold}
          strokeOpacity="0.75"
          strokeWidth="0.8"
          fill="none"
        />

        {/* Right leaves */}
        <path
          d="M176 26 C186 14, 202 13, 212 21 C202 27, 188 28, 176 26 Z"
          fill={petalColor}
          fillOpacity={isDark ? '0.35' : '0.24'}
          stroke={gold}
          strokeOpacity="0.55"
          strokeWidth="0.75"
        />
        <path
          d="M184 28 C196 38, 212 40, 224 32 C212 26, 198 25, 184 28 Z"
          fill={petalColor}
          fillOpacity={isDark ? '0.28' : '0.2'}
          stroke={gold}
          strokeOpacity="0.5"
          strokeWidth="0.75"
        />
        <path
          d="M226 27 C234 19, 246 19, 254 26 C245 31, 234 31, 226 27 Z"
          stroke={gold}
          strokeOpacity="0.75"
          strokeWidth="0.8"
          fill="none"
        />

        {/* Small flanking buds */}
        <circle cx="114" cy="27" r="4.8" fill={`url(#crest-flower-${uid})`} />
        <circle cx="114" cy="27" r="1.5" fill={gold} />
        <circle cx="166" cy="27" r="4.8" fill={`url(#crest-flower-${uid})`} />
        <circle cx="166" cy="27" r="1.5" fill={gold} />

        {/* Central 5-petal rose blossom */}
        <g transform="translate(140 27)">
          <ellipse cx="0" cy="-11" rx="7.5" ry="10" fill={`url(#crest-flower-${uid})`} />
          <ellipse
            cx="10.5"
            cy="-3.5"
            rx="7.5"
            ry="10"
            fill={`url(#crest-flower-${uid})`}
            transform="rotate(72 10.5 -3.5)"
          />
          <ellipse
            cx="6.5"
            cy="9"
            rx="7.5"
            ry="10"
            fill={`url(#crest-flower-${uid})`}
            transform="rotate(144 6.5 9)"
          />
          <ellipse
            cx="-6.5"
            cy="9"
            rx="7.5"
            ry="10"
            fill={`url(#crest-flower-${uid})`}
            transform="rotate(-144 -6.5 9)"
          />
          <ellipse
            cx="-10.5"
            cy="-3.5"
            rx="7.5"
            ry="10"
            fill={`url(#crest-flower-${uid})`}
            transform="rotate(-72 -10.5 -3.5)"
          />
          <circle
            cx="0"
            cy="0"
            r="6.2"
            fill={petalHighlight}
            fillOpacity="0.85"
            stroke={gold}
            strokeWidth="0.9"
          />
          <circle cx="0" cy="0" r="2.2" fill={gold} />
        </g>

        {/* Gold seed accents */}
        <circle cx="14" cy="27" r="1.7" fill={gold} fillOpacity="0.8" />
        <circle cx="266" cy="27" r="1.7" fill={gold} fillOpacity="0.8" />
      </svg>
    </div>
  );
}
