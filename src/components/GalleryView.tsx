import React, { useState } from 'react';
import { MonographProject } from '../types';
import { ProjectVisual } from './ProjectVisual';

interface GalleryViewProps {
  projects: MonographProject[];
  onSelectProject: (projectId: string) => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({
  projects,
  onSelectProject,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <main className="max-w-[1520px] mx-auto px-5 sm:px-8 lg:px-10 pt-7 sm:pt-10 lg:pt-12 pb-16 sm:pb-24 lg:pb-36">
      <section
        aria-label="Galerie des réalisations"
        className={`gallery-grid ${hoveredId ? 'has-hover' : ''}`}
      >
        {projects.map((project, idx) => {
          const slotIndex = idx % 4;
          const isHovered = hoveredId === project.id;

          return (
            <article
              key={project.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectProject(project.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project.id);
                }
              }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId((prev) => (prev === project.id ? null : prev))}
              onFocus={() => setHoveredId(project.id)}
              onBlur={() => setHoveredId((prev) => (prev === project.id ? null : prev))}
              className={`gallery-piece gallery-slot-${slotIndex} cursor-pointer ${
                isHovered ? 'is-hovered' : ''
              }`}
              aria-label={`Ouvrir la monographie ${project.index}. ${project.title}`}
            >
              <div className="gallery-visual-frame relative w-full aspect-[16/10] bg-[#181818] overflow-hidden">
                <ProjectVisual projectId={project.id} />
                {/* Desktop hover badge */}
                <span
                  aria-hidden="true"
                  className="inspect-badge hidden lg:inline-block absolute bottom-3.5 right-3.5 font-mono text-[10px] tracking-[0.1em] uppercase text-[#F2F2F0] bg-[rgba(18,18,18,0.88)] px-2.5 py-1.5"
                >
                  [ Inspecter ]
                </span>
              </div>

              <div className="mt-3.5 sm:mt-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                <h2 className="font-sans text-[14px] sm:text-[14px] font-normal tracking-[-0.01em] text-[#F2F2F0] min-w-0 truncate">
                  <span className="font-mono text-[12px] text-[#A3A39E] mr-2 tabular-nums">
                    {project.index}.
                  </span>
                  {project.title} — <span className="tabular-nums">{project.year}</span>
                </h2>

                <div className="flex items-center justify-between sm:justify-end gap-3">
                  <span className="font-mono text-[10.5px] sm:text-[11px] tracking-[0.06em] uppercase text-[#6E6E6A] whitespace-nowrap shrink-0">
                    {project.categoryLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className="lg:hidden font-mono text-[10px] tracking-[0.08em] uppercase text-[#A3A39E] whitespace-nowrap"
                  >
                    [ Ouvrir → ]
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
};
