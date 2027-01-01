import { PROFILE, TOP_LANGUAGES, TOP_PROJECTS } from '../data/wrappedData';

export interface PosterTheme {
  id: string;
  name: string;
  bg: string;
  ink: string;
  muted: string;
  line: string;
  accent: string;
  chipBg: string;
}

export const POSTER_THEMES: PosterTheme[] = [
  {
    id: 'acid',
    name: 'Green',
    bg: '#1DB954',
    ink: '#0B0B0B',
    muted: 'rgba(11,11,11,0.68)',
    line: 'rgba(11,11,11,0.16)',
    accent: '#0B0B0B',
    chipBg: 'rgba(11,11,11,0.10)',
  },
  {
    id: 'coral',
    name: 'Coral',
    bg: '#E11D48',
    ink: '#FFFFFF',
    muted: 'rgba(255,255,255,0.76)',
    line: 'rgba(255,255,255,0.20)',
    accent: '#FFFFFF',
    chipBg: 'rgba(255,255,255,0.14)',
  },
  {
    id: 'cobalt',
    name: 'Cobalt',
    bg: '#1D4ED8',
    ink: '#FFFFFF',
    muted: 'rgba(255,255,255,0.76)',
    line: 'rgba(255,255,255,0.20)',
    accent: '#FFD600',
    chipBg: 'rgba(255,255,255,0.14)',
  },
  {
    id: 'canary',
    name: 'Yellow',
    bg: '#FFD600',
    ink: '#0B0B0B',
    muted: 'rgba(11,11,11,0.68)',
    line: 'rgba(11,11,11,0.16)',
    accent: '#0B0B0B',
    chipBg: 'rgba(11,11,11,0.10)',
  },
];

/** Flat Spotify Wrapped / YouTube Recap style 1080×1350 PNG poster export. */
export async function downloadWrappedCardPNG(theme: PosterTheme): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable');

  // Solid color-blocked poster canvas
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, W, H);

  // Flat concentric poster rings in top right
  ctx.save();
  ctx.fillStyle = theme.chipBg;
  ctx.beginPath();
  ctx.arc(980, 120, 260, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(980, 120, 145, 0, Math.PI * 2);
  ctx.strokeStyle = theme.line;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();

  // Header metadata
  ctx.fillStyle = theme.muted;
  ctx.font = '500 24px "IBM Plex Mono", monospace';
  ctx.fillText('2026 Developer Wrapped', 84, 118);

  // Name & first company milestone
  ctx.fillStyle = theme.ink;
  ctx.font = '600 84px "Bricolage Grotesque", sans-serif';
  ctx.fillText('Prasad', 84, 236);
  ctx.fillText('Gaikawada', 84, 324);

  ctx.fillStyle = theme.muted;
  ctx.font = '500 25px "Bricolage Grotesque", sans-serif';
  ctx.fillText(`Joined ${PROFILE.company} (4 projects)  ·  ${PROFILE.archetype}`, 84, 382);

  // Hairline
  ctx.strokeStyle = theme.line;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(84, 428);
  ctx.lineTo(W - 84, 428);
  ctx.stroke();

  // Top Builds
  ctx.fillStyle = theme.muted;
  ctx.font = '500 20px "IBM Plex Mono", monospace';
  ctx.fillText('Top builds', 84, 484);

  TOP_PROJECTS.slice(0, 5).forEach((proj, idx) => {
    const y = 540 + idx * 58;
    ctx.fillStyle = theme.accent;
    ctx.font = '500 26px "IBM Plex Mono", monospace';
    ctx.fillText(String(idx + 1), 84, y);
    ctx.fillStyle = theme.ink;
    ctx.font = '600 32px "Bricolage Grotesque", sans-serif';
    ctx.fillText(proj.name, 130, y);
  });

  // Client work callout
  ctx.fillStyle = theme.muted;
  ctx.font = '500 20px "IBM Plex Mono", monospace';
  ctx.fillText('Client projects', 84, 846);
  ctx.fillStyle = theme.ink;
  ctx.font = '500 28px "Bricolage Grotesque", sans-serif';
  ctx.fillText(PROFILE.clientSummary, 84, 892);

  // Top languages
  ctx.fillStyle = theme.muted;
  ctx.font = '500 20px "IBM Plex Mono", monospace';
  ctx.fillText('Top languages', 84, 962);

  TOP_LANGUAGES.slice(0, 4).forEach((lang, idx) => {
    const y = 1016 + idx * 48;
    ctx.fillStyle = theme.ink;
    ctx.font = '500 26px "Bricolage Grotesque", sans-serif';
    ctx.fillText(lang.name.startsWith('TypeScript') ? 'TS / JS' : lang.name, 84, y);

    const barX = 480;
    const barW = 516;
    ctx.fillStyle = theme.chipBg;
    ctx.beginPath();
    ctx.roundRect(barX, y - 18, barW, 16, 8);
    ctx.fill();

    ctx.fillStyle = theme.accent;
    ctx.beginPath();
    ctx.roundRect(barX, y - 18, Math.round((lang.pct / 100) * barW), 16, 8);
    ctx.fill();
  });

  // Footer
  ctx.strokeStyle = theme.line;
  ctx.beginPath();
  ctx.moveTo(84, 1218);
  ctx.lineTo(W - 84, 1218);
  ctx.stroke();

  ctx.fillStyle = theme.ink;
  ctx.font = '600 24px "Bricolage Grotesque", sans-serif';
  ctx.fillText('2026 was the build-up. 2027 is the execution.', 84, 1270);

  ctx.fillStyle = theme.muted;
  ctx.font = '500 20px "IBM Plex Mono", monospace';
  ctx.fillText(PROFILE.education, W - 84 - ctx.measureText(PROFILE.education).width, 1270);

  const link = document.createElement('a');
  link.download = `prasad-2026-wrapped-${theme.id}.png`;
  link.href = canvas.toDataURL('image/png', 1.0);
  link.click();
}
