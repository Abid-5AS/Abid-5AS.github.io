import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Camera,
  Code2,
  Cpu,
  FileText,
  Github,
  Laptop,
  Smartphone,
} from 'lucide-react';
import { DESK_HOTSPOTS, PROFILE } from '../../data/portfolio';
import { useScene } from '../../context/SceneContext';
import { DeskObjectId } from '../../types/portfolio';

const QUICK_ITEMS: {
  id: DeskObjectId;
  icon: React.FC<{ className?: string; style?: React.CSSProperties }>;
}[] = [
  { id: 'smartphone', icon: Smartphone },
  { id: 'laptop', icon: Laptop },
  { id: 'pc', icon: Cpu },
  { id: 'camera', icon: Camera },
];

export const HeroSection: React.FC = () => {
  const { cameraSettings, triggerDeskObject, setHoveredDeskObject } = useScene();

  return (
    <section
      id="desk"
      className="relative min-h-screen flex items-end pb-10 pt-24 sm:pb-14 px-4 sm:px-6 pointer-events-none"
    >
      <div className="mx-auto w-full max-w-7xl flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        {/* Left-anchored smooth glass card leaving desk & wall plaque clear */}
        <motion.div
          initial={cameraSettings.focusMode ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="pointer-events-auto glass-panel max-w-md rounded-3xl bg-[#0d100e]/78 p-5 sm:p-6 backdrop-blur-md"
        >
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-sage-soft">
            <span className="inline-flex items-center gap-1.5">
              <Code2 className="h-3.5 w-3.5" />
              B.Sc. SWE · IUT (Batch &apos;21) · Ex-Intern @ CDBL
            </span>
          </div>

          <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-sand">
            {PROFILE.name}
          </h1>

          <p className="mt-2.5 text-sm leading-relaxed text-stone">
            {PROFILE.tagline}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-4 py-2 text-xs sm:text-sm font-semibold text-[#08110c] hover:bg-emerald-300 transition-colors"
            >
              Explore Work
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs sm:text-sm text-stone hover:text-sand hover:border-white/25 transition-colors"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>

            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2 text-xs sm:text-sm text-stone hover:text-sand hover:border-white/25 transition-colors"
            >
              <FileText className="h-4 w-4" />
              CV
            </a>
          </div>

          {/* Domain / Desk Shortcuts */}
          <div className="mt-5 border-t border-white/10 pt-3.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-stone/80 mb-2">
              <span className="md:hidden">Explore by domain:</span>
              <span className="hidden md:inline">
                Click any item on the desk (or below) to explore:
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_ITEMS.map(({ id, icon: Icon }) => {
                const spot = DESK_HOTSPOTS[id];
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => triggerDeskObject(id)}
                    onMouseEnter={() => setHoveredDeskObject(id)}
                    onMouseLeave={() => setHoveredDeskObject(null)}
                    onFocus={() => setHoveredDeskObject(id)}
                    onBlur={() => setHoveredDeskObject(null)}
                    title={spot.hint}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px] text-sand/90 hover:bg-white/[0.08] hover:border-white/25 transition-colors"
                  >
                    <Icon
                      className="h-3 w-3"
                      style={{ color: spot.accent }}
                    />
                    <span>{spot.shortLabel}</span>
                    <span className="text-stone/70">
                      -&gt; {spot.category.toUpperCase()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
