interface OrnamentProps {
  tone?: 'gold-light' | 'gold-dark';
  className?: string;
}

export function Ornament({ tone = 'gold-light', className = '' }: OrnamentProps) {
  const strokeColor = tone === 'gold-light' ? '#EBD397' : '#B58D3D';

  return (
    <div
      className={`flex items-center justify-center gap-3.5 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 sm:w-20 gold-hairline" />
      <svg
        width="26"
        height="16"
        viewBox="0 0 26 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 opacity-90"
      >
        <path
          d="M13 1L16.2 8L13 15L9.8 8L13 1Z"
          stroke={strokeColor}
          strokeWidth="1"
          fill={strokeColor}
          fillOpacity="0.2"
        />
        <path
          d="M1 8C4.5 5.2 7.5 5.2 9.8 8C7.5 10.8 4.5 10.8 1 8Z"
          stroke={strokeColor}
          strokeWidth="0.9"
        />
        <path
          d="M25 8C21.5 5.2 18.5 5.2 16.2 8C18.5 10.8 21.5 10.8 25 8Z"
          stroke={strokeColor}
          strokeWidth="0.9"
        />
      </svg>
      <span className="h-px w-12 sm:w-20 gold-hairline" />
    </div>
  );
}
