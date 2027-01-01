import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts';
import { ArrowRight, ArrowUpRight, Check, Copy, Download, RotateCcw } from 'lucide-react';
import {
  CORE_STACK,
  GOALS_2027,
  ITERATION_PAIRS,
  MONTHLY_BUILDS,
  MORE_PROJECTS,
  PROFILE,
  TOP_LANGUAGES,
  TOP_PROJECTS,
  YEAR_COMPARE,
  type CoreProject,
  type SlideConfig,
} from '../data/wrappedData';
import { CounterNumber } from './CounterNumber';
import {
  downloadWrappedCardPNG,
  POSTER_THEMES,
  type PosterTheme,
} from '../utils/exportWrappedCard';

const EASE = [0.32, 0.72, 0, 1] as const;

interface SlideProps {
  slide: SlideConfig;
  onNext: () => void;
  onRestart: () => void;
  onSelectProject: (p: CoreProject) => void;
}

export function IntroSlide({ slide, onNext }: Pick<SlideProps, 'slide' | 'onNext'>) {
  return (
    <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col justify-between py-4 sm:py-8">
      <svg
        viewBox="0 0 420 420"
        className="pointer-events-none absolute -right-24 top-1/2 h-[320px] w-[320px] -translate-y-1/2 select-none sm:h-[460px] sm:w-[460px]"
        aria-hidden="true"
      >
        <circle cx="240" cy="210" r="185" fill="#1DB954" />
        <circle cx="240" cy="210" r="118" fill="#111111" />
        <circle cx="240" cy="210" r="46" fill="#1DB954" />
      </svg>

      <div className="relative z-10 max-w-2xl pt-4 sm:pt-10">
        <p className="font-mono-num text-sm" style={{ color: slide.muted }}>
          {PROFILE.name}
        </p>
        <h1
          id="slide-title"
          tabIndex={-1}
          className="mt-4 text-[clamp(3.1rem,9.5vw,6.8rem)] leading-[0.94] font-semibold tracking-[-0.035em] outline-none"
          style={{ color: slide.ink }}
        >
          Your 2026
          <br />
          Developer
          <br />
          Wrapped
        </h1>
      </div>

      <div className="relative z-10 flex flex-col items-start gap-6 pb-2 sm:flex-row sm:items-end sm:justify-between">
        <p className="max-w-sm text-base leading-relaxed sm:text-lg" style={{ color: slide.muted }}>
          One year of shipping real code, client apps, and starting at {PROFILE.company}.
        </p>

        <button
          type="button"
          onClick={onNext}
          className="press-btn inline-flex h-12 items-center gap-2 rounded-full px-7 text-base font-medium"
          style={{ backgroundColor: slide.accent, color: slide.accentInk }}
        >
          <span>Start</span>
          <ArrowRight className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}

export function HeadlineStatSlide({ slide }: Pick<SlideProps, 'slide'>) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-5 py-4">
      <p className="text-base font-medium sm:text-xl" style={{ color: slide.muted }}>
        In 2026, you shipped
      </p>

      <div className="flex flex-col items-start gap-2">
        <h1
          id="slide-title"
          tabIndex={-1}
          className="text-[clamp(6rem,20vw,12rem)] leading-[0.88] font-semibold tracking-[-0.04em] outline-none"
          style={{ color: slide.ink }}
        >
          <CounterNumber value={12} />
        </h1>
        <p
          className="max-w-2xl text-[clamp(1.65rem,4.2vw,2.8rem)] leading-[1.08] font-medium tracking-[-0.02em]"
          style={{ color: slide.ink }}
        >
          defining projects across enterprise, client work, AI, and IoT
        </p>
      </div>

      <div
        className="mt-1 grid max-w-2xl gap-3 border-t border-black/15 pt-4 sm:grid-cols-2"
        style={{ color: slide.ink }}
      >
        <div>
          <p className="font-mono-num text-xs" style={{ color: slide.muted }}>
            First company
          </p>
          <p className="mt-0.5 text-lg font-semibold">Joined {PROFILE.company} · 4 projects</p>
        </div>
        <div>
          <p className="font-mono-num text-xs" style={{ color: slide.muted }}>
            Degree finished
          </p>
          <p className="mt-0.5 text-lg font-semibold">{PROFILE.education}</p>
        </div>
      </div>
    </div>
  );
}

export function ComparisonSlide({ slide }: Pick<SlideProps, 'slide'>) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-5 py-2">
      <div>
        <p className="text-xs sm:text-sm" style={{ color: slide.muted }}>
          Year over year
        </p>
        <h1
          id="slide-title"
          tabIndex={-1}
          className="mt-1 text-[clamp(2.2rem,5.4vw,4rem)] leading-[1.02] font-semibold tracking-[-0.03em] outline-none"
          style={{ color: slide.ink }}
        >
          2025 vs 2026
        </h1>
      </div>

      <div className="overflow-hidden border-t border-black/15">
        <div
          className="font-mono-num hidden grid-cols-12 gap-4 border-b border-black/12 py-2.5 text-xs sm:grid"
          style={{ color: slide.muted }}
        >
          <span className="col-span-2">Area</span>
          <span className="col-span-5">2025</span>
          <span className="col-span-5 text-[#111111]">2026</span>
        </div>

        <ul className="divide-y divide-black/12" role="list">
          {YEAR_COMPARE.map((row, idx) => (
            <motion.li
              key={row.topic}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.04, ease: EASE }}
              className="grid gap-1 py-3 sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:py-3.5"
            >
              <span
                className="font-mono-num text-xs font-medium sm:col-span-2"
                style={{ color: slide.muted }}
              >
                {row.topic}
              </span>
              <span
                className="text-sm sm:col-span-5 sm:text-base"
                style={{ color: 'rgba(17,17,17,0.58)' }}
              >
                <span className="font-mono-num mr-1.5 text-[11px] sm:hidden">2025</span>
                {row.y2025}
              </span>
              <span
                className="text-sm font-semibold sm:col-span-5 sm:text-base"
                style={{ color: slide.ink }}
              >
                <span className="font-mono-num mr-1.5 text-[11px] text-[#15803D] sm:hidden">2026</span>
                {row.y2026}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>

      <p className="font-mono-num text-xs" style={{ color: slide.muted }}>
        Based on verified local project folders from 2025 and 2026
      </p>
    </div>
  );
}

export function RhythmSlide({ slide }: Pick<SlideProps, 'slide'>) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-6 py-4">
      <div>
        <p className="text-sm sm:text-base" style={{ color: slide.muted }}>
          When you worked hardest
        </p>
        <h1
          id="slide-title"
          tabIndex={-1}
          className="mt-2 text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.03em] outline-none"
          style={{ color: slide.ink }}
        >
          November was your{' '}
          <span style={{ color: slide.accent }}>peak month</span>
        </h1>
        <p className="mt-3 max-w-xl text-sm sm:text-base" style={{ color: slide.muted }}>
          Active every single month of the year — peaking at 13 project folders
          in November, from GymBook to ThinkSearch AI and NovaOS.
        </p>
      </div>

      <div className="h-56 w-full sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={MONTHLY_BUILDS}
            margin={{ top: 12, right: 0, left: 0, bottom: 0 }}
          >
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'rgba(245,245,242,0.58)', fontSize: 12, fontFamily: 'IBM Plex Mono' }}
            />
            <Tooltip
              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
              formatter={(value) => [`${value} active projects`, '2026']}
              contentStyle={{
                backgroundColor: '#1E1E1E',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '10px',
                color: '#FFFFFF',
                fontSize: '12px',
                fontFamily: 'IBM Plex Mono',
              }}
            />
            <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={44}>
              {MONTHLY_BUILDS.map((row) => (
                <Cell
                  key={row.month}
                  fill={row.month === 'Nov' ? '#FF5C00' : 'rgba(255,255,255,0.18)'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p className="font-mono-num text-xs" style={{ color: 'rgba(245,245,242,0.45)' }}>
        Counted from deduplicated project folders with modified files in each month of 2026
      </p>
    </div>
  );
}

export function LanguagesSlide({ slide }: Pick<SlideProps, 'slide'>) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-8 py-4">
      <div>
        <p className="text-sm sm:text-base" style={{ color: slide.muted }}>
          Your top languages
        </p>
        <h1
          id="slide-title"
          tabIndex={-1}
          className="mt-2 text-[clamp(2.4rem,6vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.03em] outline-none"
          style={{ color: slide.ink }}
        >
          TypeScript led the year
        </h1>
      </div>

      <ol className="flex flex-col gap-5" role="list">
        {TOP_LANGUAGES.map((lang, idx) => (
          <motion.li
            key={lang.name}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE }}
            className="flex flex-col gap-2"
          >
            <div className="flex items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-4">
                <span
                  className="font-mono-num w-5 text-lg font-medium"
                  style={{ color: idx === 0 ? slide.accent : slide.muted }}
                >
                  {lang.rank}
                </span>
                <div>
                  <span className="text-lg font-semibold sm:text-2xl" style={{ color: slide.ink }}>
                    {lang.name}
                  </span>
                  <span className="ml-3 hidden text-sm sm:inline" style={{ color: slide.muted }}>
                    {lang.use}
                  </span>
                </div>
              </div>
            </div>

            <div className="ml-9 h-2.5 overflow-hidden rounded-full bg-white/16">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, delay: 0.08 + idx * 0.06, ease: EASE }}
                style={{
                  width: `${lang.pct}%`,
                  transformOrigin: 'left',
                  backgroundColor: idx === 0 ? slide.accent : '#FFFFFF',
                }}
                className="h-full rounded-full"
              />
            </div>
            <p className="ml-9 text-xs sm:hidden" style={{ color: slide.muted }}>
              {lang.use}
            </p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

function ProjectListSlide({
  eyebrow,
  heading,
  footnote,
  projects,
  slide,
  onSelectProject,
}: {
  eyebrow: string;
  heading: string;
  footnote: string;
  projects: CoreProject[];
  slide: SlideConfig;
  onSelectProject: (p: CoreProject) => void;
}) {
  const dividerClass = slide.isDark ? 'border-white/12 hover:bg-white/[0.05]' : 'border-black/10 hover:bg-black/[0.04]';

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-4 py-2">
      <div>
        <p className="text-xs sm:text-sm" style={{ color: slide.muted }}>
          {eyebrow}
        </p>
        <h1
          id="slide-title"
          tabIndex={-1}
          className="mt-1 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.03em] outline-none"
          style={{ color: slide.ink }}
        >
          {heading}
        </h1>
      </div>

      <ol className="flex flex-col" role="list">
        {projects.map((proj, idx) => (
          <motion.li
            key={proj.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: idx * 0.04, ease: EASE }}
          >
            <button
              type="button"
              onClick={() => onSelectProject(proj)}
              className={`press-btn group flex w-full items-center gap-3 border-b py-2.5 text-left sm:gap-5 sm:px-2 sm:py-3 ${dividerClass}`}
            >
              <span
                className="font-mono-num w-6 shrink-0 text-sm font-medium sm:text-base"
                style={{ color: slide.muted }}
              >
                {proj.rank}
              </span>

              <div className="min-w-0 flex-1">
                <p
                  className="truncate text-base font-semibold sm:text-xl"
                  style={{ color: slide.ink }}
                >
                  {proj.name}
                </p>
                <p className="truncate text-xs" style={{ color: slide.muted }}>
                  {proj.role}
                </p>
              </div>

              {proj.badge && (
                <span
                  className="font-mono-num shrink-0 text-[11px] font-medium sm:text-xs"
                  style={{
                    color:
                      proj.badge === 'Client'
                        ? slide.isDark
                          ? '#1DB954'
                          : '#15803D'
                        : slide.muted,
                  }}
                >
                  {proj.badge}
                </span>
              )}

              <span
                className="font-mono-num hidden w-16 shrink-0 text-right text-xs sm:inline"
                style={{ color: slide.muted }}
              >
                {proj.month.replace(' 2026', '')}
              </span>

              <ArrowUpRight
                className="h-4 w-4 shrink-0 opacity-50 transition-opacity group-hover:opacity-100"
                strokeWidth={1.75}
                style={{ color: slide.ink }}
              />
            </button>
          </motion.li>
        ))}
      </ol>

      <p className="text-xs" style={{ color: slide.muted }}>
        {footnote}
      </p>
    </div>
  );
}

export function ProjectsSlide({
  slide,
  onSelectProject,
}: Pick<SlideProps, 'slide' | 'onSelectProject'>) {
  return (
    <ProjectListSlide
      eyebrow="Part 1 of 2"
      heading="Your top 6 builds"
      footnote="Final year project, 4 client builds, and flagship AI — plus 4 projects at VPD Technologies."
      projects={TOP_PROJECTS}
      slide={slide}
      onSelectProject={onSelectProject}
    />
  );
}

export function MoreProjectsSlide({
  slide,
  onSelectProject,
}: Pick<SlideProps, 'slide' | 'onSelectProject'>) {
  return (
    <ProjectListSlide
      eyebrow="Part 2 of 2"
      heading="More builds"
      footnote="Personal real-time, mapping, AI, and 3D work built outside client and company projects."
      projects={MORE_PROJECTS}
      slide={slide}
      onSelectProject={onSelectProject}
    />
  );
}

export function StackSlide({ slide }: Pick<SlideProps, 'slide'>) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8 py-4">
      <div>
        <p className="text-sm sm:text-base" style={{ color: slide.muted }}>
          Core stack
        </p>
        <h1
          id="slide-title"
          tabIndex={-1}
          className="mt-2 text-[clamp(2.4rem,6vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.03em] outline-none"
          style={{ color: slide.ink }}
        >
          What you actually reach for
        </h1>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {CORE_STACK.map((col, idx) => (
          <motion.div
            key={col.group}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: idx * 0.05, ease: EASE }}
            className="flex flex-col gap-3 border-t border-white/25 pt-4"
          >
            <h2 className="font-mono-num text-xs font-medium" style={{ color: slide.muted }}>
              {col.group}
            </h2>
            <ul className="space-y-2 text-xl font-medium sm:text-2xl" role="list">
              {col.items.map((item) => (
                <li key={item} style={{ color: slide.ink }}>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function IdentitySlide({ slide }: Pick<SlideProps, 'slide'>) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8 py-4">
      <div>
        <p className="text-sm font-medium sm:text-base" style={{ color: slide.muted }}>
          Your builder pattern
        </p>
        <h1
          id="slide-title"
          tabIndex={-1}
          className="mt-2 text-[clamp(2.6rem,7vw,5.2rem)] leading-[0.96] font-semibold tracking-[-0.035em] outline-none"
          style={{ color: slide.ink }}
        >
          You don’t stop at v1
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: slide.muted }}>
          Across the year you repeatedly took a working draft and rebuilt it with
          harder architecture. That makes you a <strong className="font-semibold text-[#0B0B0B]">{PROFILE.archetype}</strong>.
        </p>
      </div>

      <ol className="grid gap-3 sm:grid-cols-2" role="list">
        {ITERATION_PAIRS.map((pair, idx) => (
          <motion.li
            key={pair.from}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05, ease: EASE }}
            className="flex flex-col justify-between gap-2 rounded-xl bg-[#0B0B0B]/8 p-5"
          >
            <span className="font-mono-num text-xs line-through opacity-60">
              {pair.from}
            </span>
            <span className="text-lg font-semibold leading-snug sm:text-xl" style={{ color: slide.ink }}>
              {pair.to}
            </span>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export function NextYearSlide({ slide }: Pick<SlideProps, 'slide'>) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8 py-4">
      <div>
        <p className="text-sm sm:text-base" style={{ color: slide.muted }}>
          Next year
        </p>
        <h1
          id="slide-title"
          tabIndex={-1}
          className="mt-2 max-w-4xl text-[clamp(2.4rem,6.4vw,4.8rem)] leading-[0.98] font-semibold tracking-[-0.035em] outline-none"
          style={{ color: slide.ink }}
        >
          2026 was the build-up.
          <br />
          <span style={{ color: slide.accent }}>2027 is the execution.</span>
        </h1>
      </div>

      <ol className="grid gap-6 sm:grid-cols-3" role="list">
        {GOALS_2027.map((goal, idx) => (
          <motion.li
            key={goal.num}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: idx * 0.06, ease: EASE }}
            className="flex flex-col gap-2 border-t border-white/15 pt-4"
          >
            <span className="font-mono-num text-xs" style={{ color: slide.accent }}>
              {goal.num}
            </span>
            <h2 className="text-xl font-semibold text-white">{goal.title}</h2>
            <p className="text-sm leading-relaxed" style={{ color: slide.muted }}>
              {goal.detail}
            </p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export function ShareCardSlide({
  slide,
  onRestart,
}: Pick<SlideProps, 'slide' | 'onRestart'>) {
  const [theme, setTheme] = useState<PosterTheme>(POSTER_THEMES[0]);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const summary = [
    `2026 Developer Wrapped — ${PROFILE.name}`,
    `Joined ${PROFILE.company} (4 projects) · ${PROFILE.education}`,
    `Top builds: ${TOP_PROJECTS.slice(0, 6).map((p) => p.name).join(', ')}`,
    `Client projects: ${PROFILE.clientSummary}`,
    `2026 was the build-up. 2027 is the execution.`,
  ].join('\n');

  const handleDownload = async () => {
    try {
      setSaving(true);
      setFeedback(null);
      await downloadWrappedCardPNG(theme);
      setFeedback('Saved 1080×1350 PNG');
    } catch {
      setFeedback('Download failed — try copying the text instead');
    } finally {
      setSaving(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setFeedback('Summary copied');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setFeedback('Clipboard access blocked');
    }
  };

  return (
    <div className="mx-auto grid w-full max-w-5xl flex-1 items-center gap-8 py-2 lg:grid-cols-12">
      <div className="mx-auto w-full max-w-[340px] lg:col-span-6 lg:max-w-[380px]">
        <div
          className="relative overflow-hidden rounded-2xl p-6 transition-colors duration-200 sm:p-7"
          style={{ backgroundColor: theme.bg, color: theme.ink }}
        >
          <svg
            viewBox="0 0 180 180"
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 select-none"
            aria-hidden="true"
          >
            <circle cx="110" cy="70" r="82" fill={theme.chipBg} />
            <circle cx="110" cy="70" r="46" fill="none" stroke={theme.line} strokeWidth="2" />
          </svg>

          <p className="font-mono-num relative z-10 text-[11px]" style={{ color: theme.muted }}>
            2026 Developer Wrapped
          </p>

          <h2 className="relative z-10 mt-4 text-3xl leading-[0.98] font-semibold tracking-[-0.03em] sm:text-4xl">
            Prasad
            <br />
            Gaikawada
          </h2>
          <p className="relative z-10 mt-2 text-xs" style={{ color: theme.muted }}>
            Joined {PROFILE.company} (4 projects) · {PROFILE.archetype}
          </p>

          <div className="relative z-10 my-4 h-px" style={{ backgroundColor: theme.line }} />

          <p className="font-mono-num relative z-10 text-[10px]" style={{ color: theme.muted }}>
            Top builds
          </p>
          <ol className="relative z-10 mt-2 space-y-1 text-sm font-medium" role="list">
            {TOP_PROJECTS.slice(0, 5).map((p, i) => (
              <li key={p.id} className="flex items-center gap-2.5">
                <span className="font-mono-num w-4 text-xs" style={{ color: theme.accent }}>
                  {i + 1}
                </span>
                <span>{p.name}</span>
              </li>
            ))}
          </ol>

          <p className="font-mono-num relative z-10 mt-4 text-[10px]" style={{ color: theme.muted }}>
            Client projects
          </p>
          <p className="relative z-10 mt-1 text-xs font-medium">
            {PROFILE.clientSummary}
          </p>

          <p className="font-mono-num relative z-10 mt-4 text-[10px]" style={{ color: theme.muted }}>
            Top languages
          </p>
          <div className="relative z-10 mt-2 space-y-1.5">
            {TOP_LANGUAGES.slice(0, 4).map((lang) => (
              <div key={lang.name} className="flex items-center gap-3 text-xs">
                <span className="w-24 shrink-0 font-medium">
                  {lang.name.startsWith('TypeScript') ? 'TS / JS' : lang.name}
                </span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: theme.chipBg }}>
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${lang.pct}%`, backgroundColor: theme.accent }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="relative z-10 mt-5 text-xs font-medium">
            2026 was the build-up. 2027 is the execution.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-5 lg:col-span-6">
        <div>
          <h1
            id="slide-title"
            tabIndex={-1}
            className="text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02] font-semibold tracking-[-0.03em] outline-none"
            style={{ color: slide.ink }}
          >
            Save your poster
          </h1>
          <p className="mt-2 max-w-md text-sm sm:text-base" style={{ color: slide.muted }}>
            Exports as a 1080×1350 PNG sized for Instagram and LinkedIn.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Poster color">
          {POSTER_THEMES.map((t) => {
            const active = t.id === theme.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTheme(t)}
                className={`press-btn inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-sm ${
                  active
                    ? 'bg-white text-[#111111] font-medium'
                    : 'bg-white/10 text-white/80 hover:bg-white/16'
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/15"
                  style={{ backgroundColor: t.bg }}
                  aria-hidden="true"
                />
                <span>{t.name}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleDownload}
            disabled={saving}
            className="press-btn inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-medium disabled:opacity-60"
            style={{ backgroundColor: '#1DB954', color: '#0B0B0B' }}
          >
            <Download className="h-4 w-4" strokeWidth={2} />
            <span>{saving ? 'Saving…' : 'Download PNG'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="press-btn inline-flex h-12 items-center gap-2 rounded-full bg-white/10 px-5 text-sm font-medium text-white hover:bg-white/18"
          >
            {copied ? (
              <Check className="h-4 w-4" strokeWidth={2} />
            ) : (
              <Copy className="h-4 w-4" strokeWidth={1.75} />
            )}
            <span>{copied ? 'Copied' : 'Copy text'}</span>
          </button>
        </div>

        <div className="min-h-5">
          {feedback && (
            <p role="status" aria-live="polite" className="font-mono-num text-xs text-white/75">
              {feedback}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="press-btn inline-flex w-fit items-center gap-2 text-sm text-white/60 hover:text-white"
        >
          <RotateCcw className="h-4 w-4" strokeWidth={1.75} />
          <span>Replay</span>
        </button>
      </div>
    </div>
  );
}
