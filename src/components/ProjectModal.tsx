import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { CoreProject } from '../data/wrappedData';

interface ProjectModalProps {
  project: CoreProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (project) {
      if (!el.open) el.showModal();
    } else if (el.open) {
      el.close();
    }
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="detail-dialog"
      aria-labelledby="detail-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {project && (
        <div className="rounded-2xl bg-[#111111] p-6 text-white sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono-num text-xs text-white/60">
                {project.rank} · {project.month}
                {project.badge ? ` · ${project.badge}` : ''}
              </p>
              <h2
                id="detail-title"
                className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl"
              >
                {project.name}
              </h2>
              <p className="mt-1 text-sm text-white/70">{project.role}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="press-btn inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-white/85 sm:text-base">
            {project.summary}
          </p>

          <ul className="mt-5 space-y-2.5 text-sm text-white/80">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1DB954]"
                  aria-hidden="true"
                />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-white"
              >
                {item}
              </span>
            ))}
          </div>

          <p className="font-mono-num mt-6 text-xs text-white/45">
            {project.source}
          </p>
          {project.note && (
            <p className="mt-1 text-xs text-white/60">{project.note}</p>
          )}
        </div>
      )}
    </dialog>
  );
}
