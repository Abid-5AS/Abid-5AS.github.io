import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MousePointerClick } from 'lucide-react';
import { DESK_HOTSPOTS, PROFILE } from '../../data/portfolio';
import { useScene } from '../../context/SceneContext';

const NAV_ITEMS = [
  { id: 'desk', label: 'Desk' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const ViewfinderHUD: React.FC = () => {
  const { hoveredDeskObject } = useScene();
  const [activeSection, setActiveSection] = useState('desk');

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const hoveredHotspot = hoveredDeskObject
    ? DESK_HOTSPOTS[hoveredDeskObject]
    : null;

  return (
    <header className="fixed top-0 left-0 right-0 z-40 pointer-events-none px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-7xl">
        <div className="pointer-events-auto glass-panel rounded-3xl bg-[#0d100e]/86 px-3.5 py-2 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3">
            {/* Brand with circular portrait */}
            <div className="flex items-center gap-2.5 min-w-0">
              <a
                href="#desk"
                className="flex items-center gap-2.5 font-mono text-xs font-semibold tracking-wider text-sand hover:text-sage-soft transition-colors whitespace-nowrap"
              >
                <img
                  src={PROFILE.portraitSrc}
                  alt={PROFILE.name}
                  className="h-7 w-7 rounded-full border border-white/15 object-cover object-top"
                />
                <span>{PROFILE.monogram}</span>
              </a>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Open to Work
              </span>
            </div>

            {/* Desktop section links */}
            <nav
              aria-label="Primary sections"
              className="hidden md:flex items-center gap-1 font-mono text-xs text-stone"
            >
              {NAV_ITEMS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`relative rounded-xl px-2.5 py-1 transition-colors ${
                      active
                        ? 'text-sand bg-white/[0.06]'
                        : 'hover:bg-white/5 hover:text-sand'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute inset-x-2.5 -bottom-0.5 h-[1.5px] rounded-full bg-emerald-400" />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Mobile compact section navigation strip */}
          <nav
            aria-label="Mobile sections"
            className="mt-2 flex md:hidden items-center justify-between gap-1 border-t border-white/[0.08] pt-1.5 font-mono text-[11px] text-stone overflow-x-auto"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rounded-xl px-2 py-1 whitespace-nowrap transition-colors ${
                    active
                      ? 'text-emerald-200 bg-emerald-400/15'
                      : 'text-stone hover:text-sand'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Subtle context hint when hovering clickable 3D objects on desk */}
        <AnimatePresence>
          {hoveredHotspot && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="mt-2 flex justify-center"
            >
              <div
                className="inline-flex items-center gap-2 rounded-full border bg-[#0d100e]/90 px-3.5 py-1.5 font-mono text-[11px] text-sand backdrop-blur-md shadow-lg"
                style={{ borderColor: `${hoveredHotspot.accent}44` }}
              >
                <MousePointerClick
                  className="h-3.5 w-3.5"
                  style={{ color: hoveredHotspot.accent }}
                />
                <span>
                  {hoveredHotspot.label} -&gt; {hoveredHotspot.destination}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
