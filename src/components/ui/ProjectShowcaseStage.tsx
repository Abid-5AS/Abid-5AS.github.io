import React, { useState } from 'react';
import { ProjectScreen } from '../../types/portfolio';

interface ProjectShowcaseStageProps {
  screens: ProjectScreen[];
  variant: 'mobile' | 'browser';
  accentHex: string;
  chromeLabel?: string;
  compact?: boolean;
}

export const ProjectShowcaseStage: React.FC<ProjectShowcaseStageProps> = ({
  screens,
  variant,
  accentHex,
  chromeLabel,
  compact = true,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!screens.length) return null;

  const activeScreen = screens[activeIndex] ?? screens[0];
  const secondaryScreen =
    screens.length > 1 ? screens[(activeIndex + 1) % screens.length] : null;
  const secondaryIndex = (activeIndex + 1) % screens.length;

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0d0c]"
      style={{
        backgroundImage: `radial-gradient(circle at 50% 0%, ${accentHex}22, transparent 68%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 24px 24px, 24px 24px',
      }}
    >
      {variant === 'mobile' ? (
        <div
          className={`flex items-center justify-center gap-4 sm:gap-6 px-4 ${
            compact ? 'pt-5 pb-3' : 'pt-6 pb-4'
          }`}
        >
          {/* Active upright smartphone frame */}
          <div
            className={`${
              compact ? 'w-[155px] sm:w-[175px]' : 'w-[195px]'
            } shrink-0 rounded-[26px] border-[3px] border-white/15 bg-[#080a09] p-1.5 shadow-[0_24px_50px_rgba(0,0,0,0.7)]`}
          >
            <div className="mx-auto mb-1.5 h-1.5 w-10 rounded-full bg-white/15" />
            <div className="overflow-hidden rounded-[19px] bg-black aspect-[9/19.5]">
              <img
                src={activeScreen.src}
                alt={activeScreen.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Recessed secondary smartphone preview (clickable to promote) */}
          {secondaryScreen && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(secondaryIndex);
              }}
              title={`Switch to ${secondaryScreen.label}`}
              className="hidden sm:block w-[125px] sm:w-[140px] shrink-0 scale-[0.94] opacity-75 hover:opacity-100 hover:scale-[0.97] transition-all duration-200 rounded-[24px] border-[3px] border-white/12 bg-[#080a09] p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
            >
              <div className="mx-auto mb-1 h-1.5 w-8 rounded-full bg-white/12" />
              <div className="overflow-hidden rounded-[17px] bg-black aspect-[9/19.5]">
                <img
                  src={secondaryScreen.src}
                  alt={secondaryScreen.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </button>
          )}
        </div>
      ) : (
        <div className="overflow-hidden">
          {/* Matte-dark window chrome */}
          <div className="flex h-7 items-center justify-between border-b border-white/10 bg-[#111513] px-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
            </div>
            {chromeLabel && (
              <span className="rounded-md bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-stone/85 truncate max-w-[65%]">
                {chromeLabel}
              </span>
            )}
            <div className="w-8" />
          </div>

          {/* Crisp 16:10 real screenshot */}
          <div className="aspect-[16/10] w-full overflow-hidden bg-[#080a09]">
            <img
              src={activeScreen.src}
              alt={activeScreen.alt}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </div>
      )}

      {/* Interactive screen switcher */}
      {screens.length > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-1.5 border-t border-white/[0.07] bg-black/40 px-3 py-2 backdrop-blur-sm">
          {screens.map((screen, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={screen.label}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(idx);
                }}
                className={`rounded-lg border px-3 py-1 font-mono text-[11px] transition-colors ${
                  active
                    ? 'text-sand bg-white/[0.1]'
                    : 'border-white/10 bg-white/[0.02] text-stone/80 hover:text-sand hover:border-white/25'
                }`}
                style={
                  active
                    ? {
                        borderColor: `${accentHex}70`,
                        boxShadow: `0 0 12px ${accentHex}22`,
                      }
                    : undefined
                }
              >
                {screen.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
