import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D10]/55 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[30px] border border-white/80 bg-white/95 p-6 shadow-2xl backdrop-blur-xl dark:border-[#2A2E35] dark:bg-[#15171A]/95 sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#68707A] dark:text-[#9CA3AF]">
              {project.category} · {project.subtitle}
            </p>
            <h2
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F1114] dark:text-white sm:text-3xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="glass-btn-light inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-[#E9ECEF] dark:bg-[#1E2126]">
          {imageError ? (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#ECEFF2] to-[#DCE1E7] p-6 text-center dark:from-[#23262C] dark:to-[#181A1F]">
              <span className="font-display text-lg font-semibold text-[#5C646E] dark:text-[#9CA3AF]">
                {project.title}
              </span>
            </div>
          ) : (
            <img
              src={project.image}
              alt={`${project.title} visual preview`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <p className="mt-6 text-[15px] leading-relaxed text-[#454C55] dark:text-[#C5CBD3]">
          {project.summary}
        </p>

        <div className="mt-6">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#68707A] dark:text-[#9CA3AF]">
            Key contributions
          </h3>
          <ul className="mt-3 space-y-2.5 text-[14px] leading-relaxed text-[#2C3138] dark:text-[#D9DEE4]">
            {project.highlights.map((bullet, index) => (
              <li key={index} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F1114] dark:bg-[#E5E7EB]"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#68707A] dark:text-[#9CA3AF]">
            Technologies
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-[#E4E8EC] bg-white/85 px-3 py-1 font-mono text-[11px] text-[#3A414A] dark:border-[#2C3037] dark:bg-[#1E2126] dark:text-[#D1D5DB]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECEFF2] pt-5 dark:border-[#26292E]">
          <button
            type="button"
            onClick={onClose}
            className="glass-btn-light rounded-full px-5 py-2.5 text-[13px] font-semibold"
          >
            <span>Close</span>
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="glass-btn-dark inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold"
            >
              <span>{project.liveLabel ?? 'Visit live site'}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
