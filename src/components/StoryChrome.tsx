import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, List, Pause, Play, X } from 'lucide-react';
import { SLIDES, type SlideConfig } from '../data/wrappedData';

interface StoryChromeProps {
  index: number;
  slide: SlideConfig;
  playing: boolean;
  progress: number;
  onSelect: (idx: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
}

export function StoryChrome({
  index,
  slide,
  playing,
  progress,
  onSelect,
  onPrev,
  onNext,
  onTogglePlay,
}: StoryChromeProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const trackBg = slide.isDark ? 'rgba(255,255,255,0.24)' : 'rgba(11,11,11,0.18)';
  const fillBg = slide.ink;

  return (
    <>
      {/* Minimal Story Progress Bar floating cleanly at top edge */}
      <header className="relative z-30 order-1 shrink-0 px-4 pt-3 pb-1 sm:px-6 sm:pt-4">
        <a href="#slide-title" className="skip-link sr-only-focusable">
          Skip to slide content
        </a>
        <div className="mx-auto flex max-w-5xl flex-col gap-3">
          <nav aria-label="Story progress">
            <ol className="flex items-center gap-1.5" role="list">
              {SLIDES.map((s, i) => {
                const done = i < index;
                const active = i === index;
                return (
                  <li key={s.id} className="flex-1">
                    <button
                      type="button"
                      onClick={() => onSelect(i)}
                      aria-label={`Slide ${i + 1}: ${s.label}`}
                      aria-current={active ? 'step' : undefined}
                      className="flex h-6 w-full items-center"
                    >
                      <span
                        className="relative h-[3px] w-full overflow-hidden rounded-full"
                        style={{ backgroundColor: trackBg }}
                      >
                        {(done || active) && (
                          <span
                            className="absolute inset-y-0 left-0 rounded-full"
                            style={{
                              backgroundColor: fillBg,
                              width: done
                                ? '100%'
                                : playing
                                  ? `${Math.max(4, progress * 100)}%`
                                  : '100%',
                            }}
                          />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="flex items-center justify-between gap-2">
            <span
              className="font-mono-num text-xs font-medium"
              style={{ color: slide.muted }}
            >
              2026 Wrapped · {index + 1}/{SLIDES.length}
            </span>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onTogglePlay}
                aria-pressed={playing}
                aria-label={playing ? 'Pause story' : 'Play story'}
                className="press-btn inline-flex h-10 w-10 items-center justify-center rounded-full"
                style={{ color: slide.ink, backgroundColor: slide.surface }}
              >
                {playing ? (
                  <Pause className="h-4 w-4" strokeWidth={1.75} />
                ) : (
                  <Play className="h-4 w-4 translate-x-[1px]" strokeWidth={1.75} />
                )}
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-expanded={menuOpen}
                aria-label="Open slide index"
                className="press-btn inline-flex h-10 w-10 items-center justify-center rounded-full"
                style={{ color: slide.ink, backgroundColor: slide.surface }}
              >
                <List className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Quiet bottom corner arrows (tap-left/tap-right also works across the canvas) */}
      <footer className="relative z-30 order-3 shrink-0 px-4 pt-1 pb-4 sm:px-6 sm:pb-5">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <button
            type="button"
            onClick={onPrev}
            disabled={index === 0}
            aria-label="Previous slide"
            className="press-btn inline-flex h-11 min-w-11 items-center gap-1 rounded-full px-3 text-sm font-medium disabled:pointer-events-none disabled:opacity-25"
            style={{ color: slide.ink, backgroundColor: slide.surface }}
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            <span className="hidden sm:inline">Back</span>
          </button>

          <span
            className="font-mono-num hidden text-xs sm:inline"
            style={{ color: slide.muted }}
          >
            {index === 0 ? 'Tap sides or press →' : slide.label}
          </span>

          <button
            type="button"
            onClick={onNext}
            disabled={index === SLIDES.length - 1}
            aria-label="Next slide"
            className="press-btn inline-flex h-11 min-w-11 items-center gap-1 rounded-full px-4 text-sm font-medium disabled:pointer-events-none disabled:opacity-25"
            style={{
              backgroundColor: index === SLIDES.length - 1 ? slide.surface : slide.ink,
              color: index === SLIDES.length - 1 ? slide.muted : slide.bg,
            }}
          >
            <span>{index === SLIDES.length - 1 ? 'Done' : 'Next'}</span>
            <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </footer>

      {/* Slide index drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/65"
            onClick={() => setMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Slide index"
              className="flex h-full w-full max-w-xs flex-col bg-[#111111] p-6 text-white"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-base font-semibold">Slides</h2>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close slide index"
                  className="press-btn inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
              <ol className="flex flex-1 flex-col gap-1 overflow-y-auto" role="list">
                {SLIDES.map((s, i) => {
                  const active = i === index;
                  return (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelect(i);
                          setMenuOpen(false);
                        }}
                        className={`press-btn flex h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm ${
                          active
                            ? 'bg-white/14 font-medium text-white'
                            : 'text-white/70 hover:bg-white/8 hover:text-white'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/25"
                          style={{ backgroundColor: s.bg }}
                          aria-hidden="true"
                        />
                        <span className="flex-1">{s.label}</span>
                        <span className="font-mono-num text-xs text-white/45">
                          {i + 1}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
