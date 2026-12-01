import React from 'react';

export function PlaceholderArt({ variant = 'horizon', label = 'M1 Visual Placeholder' }) {
  if (variant === 'chart') {
    return (
      <svg viewBox="0 0 640 360" width="100%" height="100%" role="img" aria-label={label}>
        <defs>
          <linearGradient id="bg-chart" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0b1528" />
            <stop offset="100%" stopColor="#16294a" />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#bg-chart)" />
        <g stroke="#38bdf8" strokeOpacity="0.16" strokeWidth="1">
          <line x1="60" y1="90" x2="580" y2="90" />
          <line x1="60" y1="150" x2="580" y2="150" />
          <line x1="60" y1="210" x2="580" y2="210" />
          <line x1="60" y1="270" x2="580" y2="270" />
        </g>
        <path
          d="M80 250 C160 220, 210 140, 290 165 C370 190, 440 105, 560 95"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="290" cy="165" r="6" fill="#f8fafc" />
        <circle cx="560" cy="95" r="6" fill="#38bdf8" />
        <rect x="60" y="38" width="160" height="24" rx="12" fill="#38bdf8" fillOpacity="0.16" />
        <text x="80" y="54" fill="#bae6fd" fontSize="12" fontFamily="sans-serif" fontWeight="600">
          DATA SLOT · M2 / M3
        </text>
      </svg>
    );
  }

  if (variant === 'editorial') {
    return (
      <svg viewBox="0 0 640 360" width="100%" height="100%" role="img" aria-label={label}>
        <rect width="640" height="360" fill="#0d1b33" />
        <rect x="88" y="54" width="210" height="252" rx="14" fill="#172b4d" stroke="#38bdf8" strokeOpacity="0.3" />
        <rect x="114" y="88" width="120" height="14" rx="7" fill="#38bdf8" fillOpacity="0.7" />
        <rect x="114" y="118" width="156" height="8" rx="4" fill="#e2e8f0" fillOpacity="0.35" />
        <rect x="114" y="138" width="142" height="8" rx="4" fill="#e2e8f0" fillOpacity="0.25" />
        <rect x="114" y="158" width="128" height="8" rx="4" fill="#e2e8f0" fillOpacity="0.25" />
        <rect x="334" y="54" width="218" height="114" rx="14" fill="#132544" stroke="#94a3b8" strokeOpacity="0.25" />
        <rect x="334" y="192" width="218" height="114" rx="14" fill="#132544" stroke="#38bdf8" strokeOpacity="0.3" />
        <circle cx="443" cy="249" r="28" stroke="#38bdf8" strokeWidth="2.5" fill="none" />
      </svg>
    );
  }

  if (variant === 'prism') {
    return (
      <svg viewBox="0 0 640 360" width="100%" height="100%" role="img" aria-label={label}>
        <defs>
          <linearGradient id="bg-prism" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#08101f" />
            <stop offset="100%" stopColor="#1b3158" />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#bg-prism)" />
        <polygon points="320,64 470,280 170,280" fill="#38bdf8" fillOpacity="0.14" stroke="#7dd3fc" strokeWidth="2" />
        <polygon points="320,104 426,258 214,258" fill="none" stroke="#f8fafc" strokeOpacity="0.55" strokeWidth="1.5" />
        <circle cx="320" cy="196" r="46" stroke="#22d3ee" strokeOpacity="0.65" strokeWidth="1.5" fill="none" />
      </svg>
    );
  }

  if (variant === 'book') {
    return (
      <svg viewBox="0 0 640 360" width="100%" height="100%" role="img" aria-label={label}>
        <rect width="640" height="360" fill="#0b1528" />
        <rect x="110" y="58" width="206" height="244" rx="10" fill="#162746" stroke="#94a3b8" strokeOpacity="0.3" />
        <rect x="324" y="58" width="206" height="244" rx="10" fill="#1a2f54" stroke="#38bdf8" strokeOpacity="0.45" />
        <line x1="320" y1="54" x2="320" y2="306" stroke="#38bdf8" strokeWidth="2" strokeOpacity="0.6" />
        <circle cx="427" cy="155" r="34" fill="#38bdf8" fillOpacity="0.18" stroke="#38bdf8" strokeWidth="2" />
        <rect x="142" y="100" width="128" height="12" rx="6" fill="#f8fafc" fillOpacity="0.65" />
        <rect x="142" y="130" width="142" height="8" rx="4" fill="#cbd5e1" fillOpacity="0.35" />
        <rect x="142" y="150" width="118" height="8" rx="4" fill="#cbd5e1" fillOpacity="0.3" />
      </svg>
    );
  }

  if (variant === 'orbit') {
    return (
      <svg viewBox="0 0 640 360" width="100%" height="100%" role="img" aria-label={label}>
        <rect width="640" height="360" fill="#091326" />
        <circle cx="320" cy="180" r="118" stroke="#38bdf8" strokeOpacity="0.24" strokeWidth="1.5" fill="none" />
        <circle cx="320" cy="180" r="78" stroke="#7dd3fc" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="6 6" fill="none" />
        <circle cx="320" cy="180" r="22" fill="#38bdf8" fillOpacity="0.9" />
        <circle cx="438" cy="180" r="9" fill="#f8fafc" />
        <circle cx="242" cy="180" r="6" fill="#22d3ee" />
      </svg>
    );
  }

  // Default: horizon
  return (
    <svg viewBox="0 0 640 360" width="100%" height="100%" role="img" aria-label={label}>
      <defs>
        <linearGradient id="bg-horizon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#081121" />
          <stop offset="65%" stopColor="#12284a" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#bg-horizon)" />
      <circle cx="450" cy="115" r="52" fill="#38bdf8" fillOpacity="0.22" />
      <circle cx="450" cy="115" r="24" fill="#bae6fd" fillOpacity="0.7" />
      <path d="M0 245 Q180 205 340 240 T640 220 L640 360 L0 360 Z" fill="#0b1528" fillOpacity="0.88" />
      <line x1="56" y1="286" x2="260" y2="286" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="2" />
    </svg>
  );
}
