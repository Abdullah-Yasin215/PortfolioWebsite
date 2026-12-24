import { useState } from 'react';
import type { ProjectCategory, ProjectItem } from '../data';
import { RevealCard } from './RevealCard';

interface PortfolioSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

type FilterValue = 'All' | ProjectCategory;

const FILTERS: FilterValue[] = ['All', 'Full-Stack', 'Backend & APIs', 'AI & ML'];

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="bubble-tile group flex h-full w-full flex-col text-left focus-visible:rounded-[22px]"
      aria-label={`View details for ${project.title}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-[#E8EBEE] ring-1 ring-black/5 shadow-[0_12px_28px_-20px_rgba(15,17,20,0.28)] dark:bg-[#1E2126] dark:ring-white/10">
        {failed ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#ECEFF2] to-[#DCE1E7] p-6 text-center dark:from-[#23262C] dark:to-[#181A1F]">
            <span className="font-display text-lg font-semibold text-[#5C646E] dark:text-[#9CA3AF]">
              {project.title}
            </span>
          </div>
        ) : (
          <img
            src={project.image}
            alt={`${project.title} editorial visual`}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.045]"
          />
        )}

        <span className="absolute left-3.5 top-3.5 rounded-full border border-white/80 bg-white/78 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.09em] text-[#0F1114] shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-[#0F1114]/75 dark:text-[#F3F4F6]">
          {project.category}
        </span>
      </div>

      <div className="mt-3.5 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-[17px] font-bold tracking-tight text-[#0F1114] transition-colors group-hover:text-[#4B535D] dark:text-white dark:group-hover:text-[#C5CBD3]">
          {project.title}
        </h3>
        <span className="shrink-0 font-mono text-[11px] text-[#68707A] dark:text-[#9CA3AF]">
          {project.subtitle}
        </span>
      </div>

      <p className="mt-1.5 text-[14px] leading-relaxed text-[#58606A] dark:text-[#A9B1BB]">
        {project.summary}
      </p>
    </button>
  );
}

export function PortfolioSection({ projects, onSelectProject }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');

  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <RevealCard id="portfolio">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#68707A] dark:text-[#9CA3AF]">
            Portfolio
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F1114] dark:text-white sm:text-3xl">
            Selected work
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="glass-pill-track flex flex-wrap gap-1 rounded-full p-1"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'glass-btn-dark'
                    : 'text-[#525862] transition-colors hover:text-[#0F1114] dark:text-[#A3AAB4] dark:hover:text-white'
                }`}
              >
                <span>{filter}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
        ))}
      </div>
    </RevealCard>
  );
}
