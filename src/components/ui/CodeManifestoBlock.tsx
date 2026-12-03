import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Aperture, ChevronDown, Leaf, Sparkles } from 'lucide-react';
import { CodeStatement } from '../../types/portfolio';
import { useScene } from '../../context/SceneContext';

interface CodeManifestoBlockProps {
  statement: CodeStatement;
}

export const CodeManifestoBlock: React.FC<CodeManifestoBlockProps> = ({
  statement,
}) => {
  const { cameraSettings } = useScene();
  const [expanded, setExpanded] = useState(false);

  const MotifIcon =
    statement.motif === 'star'
      ? Sparkles
      : statement.motif === 'aperture'
      ? Aperture
      : Leaf;

  return (
    <article
      className="group rounded-3xl glass-panel bg-[#101412]/86 backdrop-blur-md overflow-hidden transition-colors hover:border-white/20"
    >
      {/* Code header bar */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
      >
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.02] px-4 py-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: statement.accentHex }}
            />
            <span className="font-mono text-xs font-medium text-sand shrink-0">
              {statement.filename}
            </span>
            <span className="hidden sm:inline font-mono text-[10px] text-stone/80 truncate">
              // {statement.themeTag}
            </span>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-sage-soft whitespace-nowrap">
            {expanded ? 'Collapse' : 'Expand statement'}
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                expanded ? 'rotate-180' : ''
              }`}
            />
          </span>
        </div>

        {/* Minimalist code lines */}
        <div className="px-4 py-4 font-mono text-xs leading-relaxed">
          {statement.codeLines.map((line, i) => (
            <div key={i} className="flex gap-4">
              <span className="select-none text-stone/35 w-4 text-right">
                {i + 1}
              </span>
              <span className="text-sand/90 whitespace-pre-wrap">{line}</span>
            </div>
          ))}
        </div>
      </button>

      {/* Expandable artistic statement */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={
              cameraSettings.focusMode
                ? { opacity: 1 }
                : { height: 0, opacity: 0 }
            }
            animate={{ height: 'auto', opacity: 1 }}
            exit={
              cameraSettings.focusMode
                ? { opacity: 0 }
                : { height: 0, opacity: 0 }
            }
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="overflow-hidden border-t border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent"
          >
            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-stone">
                <MotifIcon
                  className="h-3.5 w-3.5"
                  style={{ color: statement.accentHex }}
                />
                <span>Artistic Statement</span>
              </div>

              <h3 className="mt-2 font-serif text-2xl sm:text-3xl italic tracking-normal text-sand">
                “{statement.statementTitle}”
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-stone">
                {statement.statementBody}
              </p>

              <p
                className="mt-3 font-mono text-[11px]"
                style={{ color: statement.accentHex }}
              >
                — {statement.reflectionNote}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};
