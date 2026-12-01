import React, { useState } from 'react';

interface ClinicalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel: string;
}

export function ClinicalImage({ src, alt, className = '', fallbackLabel }: ClinicalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 ${className}`}
        role="img"
        aria-label={alt}
      >
        <ToothEmblem className="mb-2 h-9 w-9 text-teal-700 dark:text-teal-400" />
        <span className="px-4 text-center text-xs font-medium">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function ToothEmblem({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M11.2 4.5C8.1 4.5 5.5 7 5.5 10.4C5.5 14.2 7.4 16.9 8.2 21.5C8.7 24.4 9.5 27.5 11.4 27.5C13.1 27.5 13.7 21.8 16 21.8C18.3 21.8 18.9 27.5 20.6 27.5C22.5 27.5 23.3 24.4 23.8 21.5C24.6 16.9 26.5 14.2 26.5 10.4C26.5 7 23.9 4.5 20.8 4.5C18.9 4.5 17.3 5.5 16 5.5C14.7 5.5 13.1 4.5 11.2 4.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 9.5C12.3 8.8 13.4 8.5 14.5 8.7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TreatmentSchematic({ type }: { type: 'whitening' | 'rct' | 'pediatric' }) {
  if (type === 'whitening') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-slate-100 p-6 dark:bg-slate-800/80">
        <svg viewBox="0 0 280 160" className="h-full w-full max-w-[260px]" aria-hidden="true">
          <rect
            x="16"
            y="18"
            width="248"
            height="124"
            rx="14"
            className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          <g transform="translate(46, 44)">
            {[0, 1, 2, 3, 4].map((idx) => (
              <rect
                key={idx}
                x={idx * 38}
                y={idx === 2 ? 0 : 6}
                width="30"
                height={idx === 2 ? 56 : 48}
                rx="10"
                className={
                  idx >= 3
                    ? 'fill-teal-50 stroke-teal-600 dark:fill-teal-950/60 dark:stroke-teal-400'
                    : 'fill-slate-50 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600'
                }
                strokeWidth="1.5"
              />
            ))}
          </g>
          <path
            d="M46 118 H234"
            className="stroke-slate-200 dark:stroke-slate-700"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <text
            x="46"
            y="132"
            className="fill-slate-500 text-[10px] font-medium dark:fill-slate-400"
          >
            Shade A3
          </text>
          <text
            x="194"
            y="132"
            className="fill-teal-700 text-[10px] font-semibold dark:fill-teal-400"
          >
            Vita B1
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'rct') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-slate-100 p-6 dark:bg-slate-800/80">
        <svg viewBox="0 0 280 160" className="h-full w-full max-w-[260px]" aria-hidden="true">
          <rect
            x="16"
            y="18"
            width="248"
            height="124"
            rx="14"
            className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          <path
            d="M114 38C98 38 88 50 88 66C88 83 98 94 102 115C105 129 109 134 114 134C120 134 123 108 134 108C145 108 148 134 154 134C159 134 163 129 166 115C170 94 180 83 180 66C180 50 170 38 154 38C146 38 140 42 134 42C128 42 122 38 114 38Z"
            className="fill-slate-50 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-500"
            strokeWidth="1.8"
          />
          <path
            d="M116 64 C116 86 114 106 114 126 M152 64 C152 86 154 106 154 126"
            className="stroke-teal-600 dark:stroke-teal-400"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <rect
            x="112"
            y="47"
            width="44"
            height="16"
            rx="6"
            className="fill-teal-600/15 stroke-teal-700 dark:fill-teal-400/20 dark:stroke-teal-400"
            strokeWidth="1.4"
          />
          <circle cx="218" cy="64" r="14" className="fill-teal-600/10 dark:fill-teal-400/15" />
          <path
            d="M212 64 L216 68 L225 59"
            className="stroke-teal-700 dark:stroke-teal-400"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-slate-100 p-6 dark:bg-slate-800/80">
      <svg viewBox="0 0 280 160" className="h-full w-full max-w-[260px]" aria-hidden="true">
        <rect
          x="16"
          y="18"
          width="248"
          height="124"
          rx="14"
          className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700"
          strokeWidth="1.5"
        />
        <path
          d="M52 82 C85 44, 195 44, 228 82"
          fill="none"
          className="stroke-slate-300 dark:stroke-slate-600"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {[72, 102, 140, 178, 208].map((cx, i) => (
          <circle
            key={cx}
            cx={cx}
            cy={i === 2 ? 56 : i === 1 || i === 3 ? 62 : 76}
            r={i === 0 || i === 4 ? 11 : 9}
            className={
              i === 0 || i === 4
                ? 'fill-teal-50 stroke-teal-600 dark:fill-teal-950/60 dark:stroke-teal-400'
                : 'fill-slate-50 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-500'
            }
            strokeWidth="1.6"
          />
        ))}
        <text
          x="140"
          y="118"
          textAnchor="middle"
          className="fill-slate-600 text-[11px] font-medium dark:fill-slate-300"
        >
          Gentle Molar & Pediatric Care
        </text>
      </svg>
    </div>
  );
}
