import React, { useEffect, useState } from 'react';
import { MonographProject } from '../types';
import { ProjectVisual } from './ProjectVisual';

interface IndexViewProps {
  projects: MonographProject[];
  onSelectProject: (projectId: string) => void;
}

export const IndexView: React.FC<IndexViewProps> = ({
  projects,
  onSelectProject,
}) => {
  const [highlightedIdx, setHighlightedIdx] = useState<number>(0);

  useEffect(() => {
    if (highlightedIdx >= projects.length) {
      setHighlightedIdx(0);
    }
  }, [projects.length, highlightedIdx]);

  const activeProject = projects[highlightedIdx] || projects[0];

  if (!activeProject) {
    return null;
  }

  return (
    <main className="max-w-[1520px] mx-auto px-5 sm:px-8 lg:px-10 pt-6 sm:pt-8 lg:pt-10 pb-16 sm:pb-24 lg:pb-28">
      <section
        aria-label="Index typographique des réalisations"
        className="grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-16 items-start md:items-center md:min-h-[calc(100vh-260px)]"
      >
        {/* Left Column: Swiss Typographic Rows (includes inline 16:10 thumbnail on mobile < 768px) */}
        <div className="flex flex-col">
          {projects.map((project, idx) => {
            const isHighlighted = idx === highlightedIdx;
            return (
              <button
                key={project.id}
                type="button"
                onMouseEnter={() => setHighlightedIdx(idx)}
                onFocus={() => setHighlightedIdx(idx)}
                onClick={() => onSelectProject(project.id)}
                className={`index-row w-full text-left py-4 sm:py-5 md:py-6 border-b border-[rgba(242,242,240,0.11)] first:border-t cursor-pointer overflow-hidden active:bg-[#181818] md:active:bg-transparent transition-colors ${
                  isHighlighted ? 'is-highlighted' : ''
                }`}
              >
                <div className="index-row-inner flex items-center md:items-baseline justify-between gap-3.5 md:gap-4 md:pr-4">
                  <div className="flex items-center md:items-baseline gap-3.5 sm:gap-4 md:gap-5 min-w-0 flex-1">
                    {/* Mobile-only crisp inline 16:10 thumbnail (< 768px) */}
                    <div
                      aria-hidden="true"
                      className="md:hidden w-20 sm:w-24 aspect-[16/10] bg-[#181818] shrink-0 overflow-hidden border border-[rgba(242,242,240,0.11)]"
                    >
                      <ProjectVisual projectId={project.id} />
                    </div>

                    <div className="flex flex-col md:flex-row md:items-baseline md:gap-5 min-w-0">
                      <span className="font-mono text-[11px] md:text-[13px] text-[#6E6E6A] tabular-nums shrink-0">
                        {project.index}
                        <span className="md:hidden ml-2 text-[#6E6E6A]">
                          {project.categoryLabel} · {project.year}
                        </span>
                      </span>
                      <span
                        className={`font-sans text-[19px] sm:text-[22px] md:text-[clamp(22px,2.5vw,32px)] font-light tracking-[-0.02em] truncate transition-colors mt-0.5 md:mt-0 ${
                          isHighlighted
                            ? 'text-[#F2F2F0]'
                            : 'text-[#F2F2F0] md:text-[#A3A39E]'
                        }`}
                      >
                        {project.title}
                      </span>
                    </div>
                  </div>

                  {/* Desktop/Tablet right metadata; Mobile right arrow affordance */}
                  <span className="hidden md:inline font-mono text-[11px] tracking-[0.08em] uppercase text-[#6E6E6A] whitespace-nowrap shrink-0 tabular-nums">
                    {project.categoryLabel} · {project.year}
                  </span>
                  <span
                    aria-hidden="true"
                    className="md:hidden font-mono text-[12px] text-[#A3A39E] shrink-0 pl-1"
                  >
                    →
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Sticky Live Preview Stage on Tablet & Desktop (>= 768px) */}
        <div className="hidden md:block md:sticky md:top-28">
          <div
            role="button"
            tabIndex={0}
            onClick={() => onSelectProject(activeProject.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(activeProject.id);
              }
            }}
            className="w-full aspect-[16/10] bg-[#181818] overflow-hidden cursor-pointer"
            aria-label={`Ouvrir la monographie ${activeProject.title}`}
          >
            <ProjectVisual projectId={activeProject.id} />
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.06em] uppercase text-[#6E6E6A] tabular-nums">
            <span>
              {activeProject.index} — {activeProject.title} ({activeProject.year})
            </span>
            <button
              type="button"
              onClick={() => onSelectProject(activeProject.id)}
              className="text-[#A3A39E] hover:text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap"
            >
              [ Cliquer pour ouvrir la monographie ]
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
