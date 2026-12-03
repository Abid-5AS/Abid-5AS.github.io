import React from 'react';
import { PhotoItem } from '../../types/portfolio';

interface PhotoPlateProps {
  photo: PhotoItem;
  fit?: 'cover' | 'contain';
  className?: string;
}

const MOOD_PALETTES: Record<
  PhotoItem['mood'],
  { bg: string; glow: string; accent: string; horizon: string }
> = {
  dawn: {
    bg: 'from-[#0d1821] via-[#152834] to-[#1e3531]',
    glow: 'radial-gradient(circle at 68% 34%, rgba(110, 231, 183, 0.28), transparent 55%)',
    accent: '#6ee7b7',
    horizon: '#091117',
  },
  canopy: {
    bg: 'from-[#0b1812] via-[#142a1e] to-[#1d3929]',
    glow: 'radial-gradient(circle at 35% 28%, rgba(52, 211, 153, 0.25), transparent 58%)',
    accent: '#34d399',
    horizon: '#08120d',
  },
  dusk: {
    bg: 'from-[#1a130c] via-[#2b1d11] to-[#161310]',
    glow: 'radial-gradient(circle at 75% 32%, rgba(245, 158, 11, 0.34), transparent 58%)',
    accent: '#f59e0b',
    horizon: '#0f0b08',
  },
  rain: {
    bg: 'from-[#0d1014] via-[#171c22] to-[#1e1812]',
    glow: 'radial-gradient(circle at 52% 42%, rgba(251, 146, 60, 0.28), transparent 52%)',
    accent: '#fb923c',
    horizon: '#090b0d',
  },
};

export const PhotoPlate: React.FC<PhotoPlateProps> = ({
  photo,
  fit = 'cover',
  className = '',
}) => {
  if (photo.imageSrc) {
    return (
      <img
        src={photo.imageSrc}
        alt={photo.title}
        loading="lazy"
        className={`h-full w-full ${
          fit === 'contain' ? 'object-contain' : 'object-cover'
        } ${className}`}
      />
    );
  }

  const palette = MOOD_PALETTES[photo.mood];

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${palette.bg} ${className}`}
    >
      <div
        className="absolute inset-0"
        style={{ backgroundImage: palette.glow }}
      />
      <svg
        viewBox="0 0 400 260"
        className="absolute inset-0 h-full w-full opacity-75"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {photo.mood === 'dawn' && (
          <>
            <circle cx="272" cy="88" r="24" fill={palette.accent} opacity="0.24" />
            <path
              d="M0 175 Q110 152 210 172 T400 165 L400 260 L0 260 Z"
              fill={palette.horizon}
            />
            <line
              x1="40"
              y1="205"
              x2="360"
              y2="205"
              stroke={palette.accent}
              strokeOpacity="0.22"
              strokeWidth="1"
            />
          </>
        )}
        {photo.mood === 'canopy' && (
          <>
            <path
              d="M-10 260 C40 160 110 135 160 260 Z"
              fill={palette.horizon}
              opacity="0.88"
            />
            <path
              d="M110 260 C175 118 255 110 310 260 Z"
              fill={palette.horizon}
              opacity="0.92"
            />
            <path
              d="M245 260 C300 148 360 150 410 260 Z"
              fill={palette.horizon}
              opacity="0.85"
            />
          </>
        )}
        {photo.mood === 'dusk' && (
          <>
            <polygon
              points="0,260 0,145 165,105 165,260"
              fill={palette.horizon}
              opacity="0.86"
            />
            <polygon
              points="165,105 320,170 320,260 165,260"
              fill={palette.accent}
              opacity="0.14"
            />
            <line
              x1="165"
              y1="105"
              x2="400"
              y2="205"
              stroke={palette.accent}
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
          </>
        )}
        {photo.mood === 'rain' && (
          <>
            <circle cx="208" cy="110" r="18" fill={palette.accent} opacity="0.45" />
            <circle cx="208" cy="110" r="46" fill={palette.accent} opacity="0.12" />
            <ellipse
              cx="208"
              cy="208"
              rx="68"
              ry="10"
              fill={palette.accent}
              opacity="0.2"
            />
            <path d="M0 190 L400 190 L400 260 L0 260 Z" fill={palette.horizon} opacity="0.72" />
          </>
        )}
      </svg>

      {/* Subtle viewfinder center reticle */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25">
        <div className="h-5 w-5 border border-sand/50" />
      </div>
    </div>
  );
};
