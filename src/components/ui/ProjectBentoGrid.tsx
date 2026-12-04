import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Camera,
  ExternalLink,
  Github,
  Layers,
  Lock,
  X,
} from 'lucide-react';
import { PHOTOS, PROJECTS } from '../../data/portfolio';
import { useScene } from '../../context/SceneContext';
import {
  PhotoItem,
  ProjectCategory,
  ProjectItem,
} from '../../types/portfolio';
import { PhotoPlate } from './PhotoPlate';
import { ProjectShowcaseStage } from './ProjectShowcaseStage';

const FILTERS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'kmp', label: 'KMP & Apple' },
  { id: 'web', label: 'Full-Stack Web' },
  { id: 'ml', label: 'Local AI' },
  { id: 'photo', label: 'Photo' },
];

export const ProjectBentoGrid: React.FC = () => {
  const {
    setHoveredProject,
    hoveredProjectId,
    cameraSettings,
    activeProjectFilter,
    setActiveProjectFilter,
    returnToDesk,
  } = useScene();

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);

  useEffect(() => {
    if (!selectedProject && !selectedPhoto) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setSelectedPhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject, selectedPhoto]);

  const filteredProjects =
    activeProjectFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeProjectFilter);

  const handleCardPointerMove = (e: React.MouseEvent<HTMLElement>) => {
    if (cameraSettings.focusMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 py-20 sm:py-28 px-4 sm:px-6 pointer-events-none"
    >
      <div className="mx-auto max-w-7xl pointer-events-auto">
        {/* Section Header + ADHD-friendly category filter */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs uppercase tracking-widest text-sage-soft">
                02 // Selected Engineering Work
              </span>
              {activeProjectFilter !== 'all' && (
                <button
                  type="button"
                  onClick={returnToDesk}
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-stone hover:text-sand hover:border-white/25 transition-colors"
                >
                  <ArrowUp className="h-3 w-3" />
                  <span>Desk</span>
                </button>
              )}
            </div>
            <h2 className="mt-2 text-2xl sm:text-4xl font-semibold tracking-tight text-sand">
              Apps, Enterprise Systems & Local AI
            </h2>
            <p className="mt-2 max-w-xl text-sm text-stone">
              Real product captures across mobile, full-stack enterprise &amp;
              client web, and fine-tuned LLMs. Click any card for architecture
              details or source repositories.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl glass-panel bg-[#101412]/80 p-1.5 backdrop-blur-md self-start"
          >
            {FILTERS.map((item) => {
              const active = activeProjectFilter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveProjectFilter(item.id)}
                  className={`rounded-xl px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? 'bg-emerald-400/20 text-emerald-200 border border-emerald-400/40'
                      : 'text-stone hover:text-sand border border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modular Asymmetric 12-Column Bento Grid */}
        <div className="grid grid-cols-12 gap-4 sm:gap-5">
          {filteredProjects.map((project) => {
            const isHovered = hoveredProjectId === project.id;
            const span =
              activeProjectFilter === 'all'
                ? project.spanClass
                : 'col-span-12 md:col-span-6';

            return (
              <motion.article
                key={project.id}
                layout={!cameraSettings.focusMode}
                onMouseEnter={() => setHoveredProject(project)}
                onMouseLeave={() => setHoveredProject(null)}
                onFocus={() => setHoveredProject(project)}
                onBlur={() => setHoveredProject(null)}
                onMouseMove={handleCardPointerMove}
                onClick={() => setSelectedProject(project)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className={`${span} group relative cursor-pointer overflow-hidden rounded-3xl glass-panel bg-[#101412]/84 p-5 sm:p-6 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60`}
              >
                {!cameraSettings.focusMode && (
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(110, 231, 183, 0.08), transparent 60%)',
                    }}
                  />
                )}

                <div className="relative z-10 flex h-full flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-stone">
                        <span
                          className="h-2 w-2 rounded-full transition-transform duration-200 group-hover:scale-125"
                          style={{ backgroundColor: project.accentHex }}
                        />
                        {project.index} · {project.categoryLabel}
                      </span>

                      <div className="flex items-center gap-1.5">
                        {project.isPrivateRepo ? (
                          <span className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-stone">
                            <Lock className="h-3 w-3" />
                            <span>Private Repo</span>
                          </span>
                        ) : project.badgeLabel ? (
                          <span className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-stone">
                            <span>{project.badgeLabel}</span>
                          </span>
                        ) : (
                            project.links.slice(0, 1).map((link) => (
                              <a
                                key={link.label}
                                href={link.url}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-stone hover:text-sand hover:border-white/25 transition-colors"
                              >
                                {link.kind === 'github' ? (
                                  <Github className="h-3 w-3" />
                                ) : (
                                  <ExternalLink className="h-3 w-3" />
                                )}
                                <span>{link.label}</span>
                              </a>
                            ))
                          )}

                        <span
                          className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 font-mono text-[10px] transition-colors ${
                            isHovered
                              ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200'
                              : 'border-white/10 bg-white/[0.03] text-stone'
                          }`}
                        >
                          Inspect
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>

                    {project.featured ? (
                      <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        <div className="lg:col-span-6">
                          <ProjectShowcaseStage
                            screens={project.screens}
                            variant={project.showcaseVariant}
                            accentHex={project.accentHex}
                            chromeLabel={project.chromeLabel}
                            compact
                          />
                        </div>
                        <div className="lg:col-span-6">
                          <h3 className="text-xl sm:text-2xl font-semibold text-sand group-hover:text-white transition-colors">
                            {project.title}
                          </h3>

                          <p className="mt-2 text-sm leading-relaxed text-stone">
                            {project.tagline}
                          </p>

                          <div
                            className="mt-3.5 rounded-2xl border bg-black/25 px-3.5 py-2.5"
                            style={{ borderColor: `${project.accentHex}30` }}
                          >
                            <div
                              className="font-mono text-[10px] uppercase tracking-wider"
                              style={{ color: project.accentHex }}
                            >
                              Engineering Contribution
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-sand/85">
                              {project.contribution}
                            </p>
                          </div>

                          <div className="mt-3.5 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-black/25 p-3">
                            {project.metrics.map((m) => (
                              <div key={m.label}>
                                <div className="font-mono text-[10px] uppercase text-stone/80">
                                  {m.label}
                                </div>
                                <div
                                  className="mt-0.5 font-mono text-xs font-medium"
                                  style={{ color: project.accentHex }}
                                >
                                  {m.value}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <h3 className="mt-3 text-lg sm:text-xl font-semibold text-sand group-hover:text-white transition-colors">
                          {project.title}
                        </h3>

                        <p className="mt-1.5 text-sm leading-relaxed text-stone">
                          {project.tagline}
                        </p>

                        {project.screens.length > 0 && (
                          <div className="mt-3.5">
                            <ProjectShowcaseStage
                              screens={project.screens}
                              variant={project.showcaseVariant}
                              accentHex={project.accentHex}
                              chromeLabel={project.chromeLabel}
                              compact
                            />
                          </div>
                        )}

                        <div
                          className="mt-3.5 rounded-2xl border bg-black/25 px-3.5 py-2.5"
                          style={{ borderColor: `${project.accentHex}30` }}
                        >
                          <div
                            className="font-mono text-[10px] uppercase tracking-wider"
                            style={{ color: project.accentHex }}
                          >
                            Engineering Contribution
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-sand/85">
                            {project.contribution}
                          </p>
                        </div>

                        {project.category === 'ml' && (
                          <div className="mt-3.5 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-black/25 p-3">
                            {project.metrics.map((m) => (
                              <div key={m.label}>
                                <div className="font-mono text-[10px] uppercase text-stone/80">
                                  {m.label}
                                </div>
                                <div
                                  className="mt-0.5 font-mono text-xs font-medium"
                                  style={{ color: project.accentHex }}
                                >
                                  {m.value}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    )}

                    {project.id === 'different-angle' && (
                      <div
                        id="lens"
                        className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5"
                      >
                        {PHOTOS.map((photo) => (
                          <button
                            key={photo.id}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedPhoto(photo);
                            }}
                            className="group/photo relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                          >
                            <PhotoPlate
                              photo={photo}
                              className="h-full w-full transition-transform duration-300 group-hover/photo:scale-105"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2">
                              <div className="font-mono text-[10px] text-sand truncate">
                                {photo.title}
                              </div>
                              <div className="font-mono text-[9px] text-amber-300/90">
                                {photo.lens.split(' ')[0]} · {photo.aperture}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-stone group-hover:text-sand/90 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Portal modals to document.body so they sit strictly above ViewfinderHUD (z-40) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <>
            {/* Focused Project Detail Dialog */}
            <AnimatePresence>
              {selectedProject && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedProject(null)}
                  role="dialog"
                  aria-modal="true"
                  aria-label={selectedProject.title}
                  className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-3 sm:p-4 backdrop-blur-sm pointer-events-auto"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.98 }}
                    onClick={(e) => e.stopPropagation()}
                    className="flex flex-col w-full max-w-2xl max-h-[85dvh] overflow-hidden rounded-3xl glass-panel bg-[#111614]"
                  >
                    <div className="shrink-0 flex items-start justify-between gap-4 border-b border-white/10 px-5 sm:px-7 py-4 sm:py-5">
                      <div>
                        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sage-soft">
                          <Layers className="h-3.5 w-3.5" />
                          {selectedProject.index} · {selectedProject.categoryLabel}
                        </span>
                        <h3 className="mt-2 text-xl sm:text-2xl font-semibold text-sand">
                          {selectedProject.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(null)}
                        aria-label="Close project details"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-sand hover:border-white/30"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-7 py-5 sm:py-6">
              {selectedProject.screens.length > 0 && (
                <div>
                  <ProjectShowcaseStage
                    screens={selectedProject.screens}
                    variant={selectedProject.showcaseVariant}
                    accentHex={selectedProject.accentHex}
                    chromeLabel={selectedProject.chromeLabel}
                    compact={false}
                  />
                </div>
              )}

              <p
                className={`${
                  selectedProject.screens.length > 0 ? 'mt-4' : ''
                } text-sm sm:text-base leading-relaxed text-stone`}
              >
                {selectedProject.summary}
              </p>

              <div
                className="mt-4 rounded-2xl border bg-black/30 p-3.5"
                style={{ borderColor: `${selectedProject.accentHex}35` }}
              >
                <div
                  className="font-mono text-[10px] uppercase tracking-wider"
                  style={{ color: selectedProject.accentHex }}
                >
                  Engineering Contribution
                </div>
                <p className="mt-1 text-sm text-sand/90">
                  {selectedProject.contribution}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-black/30 p-3.5">
                {selectedProject.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-mono text-[10px] uppercase text-stone">
                      {m.label}
                    </div>
                    <div className="mt-0.5 font-mono text-xs sm:text-sm font-medium text-sand">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <ul className="mt-5 space-y-2 text-sm text-sand/90">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: selectedProject.accentHex }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-stone"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {selectedProject.isPrivateRepo && (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-xs text-stone">
                      <Lock className="h-3.5 w-3.5" />
                      Private Repository · Internal
                    </span>
                  )}
                  {selectedProject.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target={link.url.startsWith('http') ? '_blank' : undefined}
                      rel={
                        link.url.startsWith('http') ? 'noreferrer' : undefined
                      }
                      onClick={() => {
                        if (!link.url.startsWith('http')) {
                          setSelectedProject(null);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-3.5 py-2 text-xs font-semibold text-[#08110c] hover:bg-emerald-300 transition-colors"
                    >
                      {link.kind === 'github' ? (
                        <Github className="h-3.5 w-3.5" />
                      ) : (
                        <ExternalLink className="h-3.5 w-3.5" />
                      )}
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Darkroom EXIF Photography Lightbox */}
            <AnimatePresence>
              {selectedPhoto && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedPhoto(null)}
                  role="dialog"
                  aria-modal="true"
                  aria-label={selectedPhoto.title}
                  className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-3 sm:p-4 backdrop-blur-md pointer-events-auto"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-2xl max-h-[85dvh] overflow-y-auto overscroll-contain rounded-3xl glass-panel bg-[#101412]"
                  >
                    <div className="relative aspect-[16/10] w-full">
                      <PhotoPlate
                        photo={selectedPhoto}
                        className="h-full w-full"
                      />
                      <button
                        type="button"
                        onClick={() => setSelectedPhoto(null)}
                        aria-label="Close photo lightbox"
                        className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-black/65 text-sand backdrop-blur-md hover:bg-black/85"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-semibold text-sand">
                            {selectedPhoto.title}
                          </h3>
                          <p className="font-mono text-xs text-stone">
                            {selectedPhoto.location}
                          </p>
                        </div>
                        <div className="inline-flex items-center gap-2 rounded-xl border border-amber-400/25 bg-amber-400/10 px-3 py-1.5 font-mono text-[11px] text-amber-200">
                          <Camera className="h-3.5 w-3.5" />
                          {selectedPhoto.lens} · {selectedPhoto.aperture} ·{' '}
                          {selectedPhoto.shutter} · {selectedPhoto.iso}
                        </div>
                      </div>
                      <p className="mt-3 text-sm text-stone">
                        {selectedPhoto.note}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </>,
          document.body
        )}
    </section>
  );
};
