import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { SLIDES, type CoreProject } from './data/wrappedData';
import { StoryChrome } from './components/StoryChrome';
import { ProjectModal } from './components/ProjectModal';
import {
  ComparisonSlide,
  HeadlineStatSlide,
  IdentitySlide,
  IntroSlide,
  LanguagesSlide,
  MoreProjectsSlide,
  NextYearSlide,
  ProjectsSlide,
  RhythmSlide,
  ShareCardSlide,
  StackSlide,
} from './components/WrappedSlides';

const AUTO_MS = 7000;
const EASE = [0.32, 0.72, 0, 1] as const;

export function App() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [selectedProject, setSelectedProject] = useState<CoreProject | null>(null);

  const touchX = useRef<number | null>(null);
  const touchY = useRef<number | null>(null);

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, next));
      if (clamped === index) return;
      setDir(clamped > index ? 1 : -1);
      setIndex(clamped);
      setProgress(0);
    },
    [index],
  );

  const goNext = useCallback(() => {
    if (index < SLIDES.length - 1) goTo(index + 1);
  }, [index, goTo]);

  const goPrev = useCallback(() => {
    if (index > 0) goTo(index - 1);
  }, [index, goTo]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (selectedProject) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev, selectedProject]);

  // Story auto-advance timer (pauses cleanly when viewing a project modal)
  useEffect(() => {
    if (!playing || selectedProject) return;
    if (index >= SLIDES.length - 1) {
      setPlaying(false);
      setProgress(1);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const pct = Math.min((now - start) / AUTO_MS, 1);
      setProgress(pct);
      if (pct >= 1) goNext();
      else rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, index, goNext, selectedProject]);

  // Spotify/Instagram-style edge tap on empty canvas areas
  const handleCanvasClick = (e: React.MouseEvent<HTMLElement>) => {
    if (selectedProject) return;
    const target = e.target as HTMLElement;
    if (target.closest('button, a, dialog, [role="tooltip"]')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    if (xPct < 0.22) goPrev();
    else if (xPct > 0.78) goNext();
  };

  // Horizontal swipe gesture for mobile
  const onTouchStart = (e: React.TouchEvent) => {
    if (selectedProject) return;
    touchX.current = e.touches[0].clientX;
    touchY.current = e.touches[0].clientY;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null || touchY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    const dy = e.changedTouches[0].clientY - touchY.current;
    touchX.current = null;
    touchY.current = null;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const slide = SLIDES[index];

  const renderSlide = () => {
    switch (slide.id) {
      case 'intro':
        return <IntroSlide slide={slide} onNext={goNext} />;
      case 'headline-stat':
        return <HeadlineStatSlide slide={slide} />;
      case 'comparison':
        return <ComparisonSlide slide={slide} />;
      case 'rhythm':
        return <RhythmSlide slide={slide} />;
      case 'languages':
        return <LanguagesSlide slide={slide} />;
      case 'projects':
        return <ProjectsSlide slide={slide} onSelectProject={setSelectedProject} />;
      case 'more-projects':
        return <MoreProjectsSlide slide={slide} onSelectProject={setSelectedProject} />;
      case 'stack':
        return <StackSlide slide={slide} />;
      case 'identity':
        return <IdentitySlide slide={slide} />;
      case 'next-year':
        return <NextYearSlide slide={slide} />;
      case 'card':
        return <ShareCardSlide slide={slide} onRestart={() => goTo(0)} />;
      default:
        return null;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative flex h-[100dvh] w-full flex-col overflow-hidden transition-colors duration-300"
        style={{ backgroundColor: slide.bg, color: slide.ink }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <StoryChrome
          index={index}
          slide={slide}
          playing={playing}
          progress={progress}
          onSelect={goTo}
          onPrev={goPrev}
          onNext={goNext}
          onTogglePlay={() => {
            setProgress(0);
            setPlaying((p) => !p);
          }}
        />

        <div className="sr-only-focusable" aria-live="polite" aria-atomic="true">
          Slide {index + 1} of {SLIDES.length}: {slide.label}
        </div>

        <main
          className="slide-scroll relative z-10 order-2 min-h-0 flex-1 overflow-y-auto px-5 py-2 sm:px-8"
          onClick={handleCanvasClick}
        >
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, x: dir * 24 }}
              animate={{
                opacity: 1,
                x: 0,
                transition: { duration: 0.28, ease: EASE },
              }}
              exit={{
                opacity: 0,
                x: dir * -24,
                transition: { duration: 0.16, ease: EASE },
              }}
              className="flex min-h-full flex-col"
            >
              {renderSlide()}
            </motion.div>
          </AnimatePresence>
        </main>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
