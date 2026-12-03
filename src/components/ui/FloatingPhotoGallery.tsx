import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PhotoItem } from '../../types/portfolio';
import { PhotoPlate } from './PhotoPlate';

interface FloatingPhotoGalleryProps {
  photos: PhotoItem[];
  activeIndex: number | null;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
  reducedMotion?: boolean;
}

export const FloatingPhotoGallery: React.FC<FloatingPhotoGalleryProps> = ({
  photos,
  activeIndex,
  onSelectIndex,
  onClose,
  reducedMotion = false,
}) => {
  const isOpen = activeIndex !== null && photos.length > 0;
  const safeIndex = isOpen
    ? ((activeIndex % photos.length) + photos.length) % photos.length
    : 0;
  const activePhoto = isOpen ? photos[safeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onSelectIndex((safeIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onSelectIndex((safeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, safeIndex, photos.length, onSelectIndex, onClose]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelectIndex((safeIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelectIndex((safeIndex + 1) % photos.length);
  };

  return (
    <AnimatePresence>
      {activePhoto && (
        <motion.div
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Floating Photography Gallery: ${activePhoto.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md pointer-events-auto"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden rounded-3xl glass-panel bg-[#0e1210]/95 border border-[#e2dcce]/15 shadow-2xl"
          >
            {/* Compact Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 sm:px-5 py-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-amber-300 shrink-0">
                  {String(safeIndex + 1).padStart(2, '0')} /{' '}
                  {String(photos.length).padStart(2, '0')}
                </span>
                <h3 className="text-sm sm:text-base font-semibold text-sand truncate">
                  {activePhoto.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close floating gallery"
                className="rounded-xl border border-white/10 bg-white/[0.04] p-1.5 text-stone hover:text-sand hover:border-white/25 transition-colors shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Main Floating Stage (respects both landscape & portrait without cropping) */}
            <div className="relative flex items-center justify-center h-[46vh] sm:h-[54vh] w-full overflow-hidden bg-[#080a09] px-10 sm:px-14 py-3">
              <PhotoPlate
                photo={activePhoto}
                fit="contain"
                className="max-h-full max-w-full rounded-lg"
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 rounded-xl border border-white/15 bg-black/60 p-2 text-sand backdrop-blur-md hover:bg-black/80 hover:border-white/30 transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 rounded-xl border border-white/15 bg-black/60 p-2 text-sand backdrop-blur-md hover:bg-black/80 hover:border-white/30 transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* EXIF & Note Strip */}
            <div className="border-t border-white/10 px-4 sm:px-5 py-3 space-y-2.5 bg-[#0e1210]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-sage-soft">
                    {activePhoto.location}
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm text-stone">
                    {activePhoto.note}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 rounded-xl border border-amber-400/25 bg-amber-400/10 px-3 py-1.5 font-mono text-[11px] text-amber-200 shrink-0">
                  <Camera className="h-3.5 w-3.5" />
                  <span>
                    {activePhoto.camera} · {activePhoto.lens} ·{' '}
                    {activePhoto.aperture} · {activePhoto.shutter} ·{' '}
                    {activePhoto.iso}
                  </span>
                </div>
              </div>

              {/* Compact Bottom Contact-Sheet Strip */}
              <div
                role="listbox"
                aria-label="Contact sheet frames"
                className="flex gap-2 overflow-x-auto pb-1 pt-1"
              >
                {photos.map((photo, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => onSelectIndex(idx)}
                      title={photo.title}
                      className={`relative h-12 sm:h-14 aspect-[4/3] shrink-0 overflow-hidden rounded-lg border transition-all focus:outline-none ${
                        isActive
                          ? 'border-amber-400 ring-1 ring-amber-400/50 opacity-100'
                          : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/30'
                      }`}
                    >
                      <PhotoPlate photo={photo} fit="cover" />
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
