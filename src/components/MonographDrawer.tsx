import React, { useEffect, useRef, useState } from 'react';
import { MonographProject } from '../types';
import { sanitizeExternalUrl } from '../utils/security';
import { ProjectVisual } from './ProjectVisual';

interface MonographDrawerProps {
  project: MonographProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const MonographDrawer: React.FC<MonographDrawerProps> = ({
  project,
  onClose,
  onPrev,
  onNext,
}) => {
  const [techOpen, setTechOpen] = useState(false);
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);

  // Reset collapsible technical accordion & scroll position when switching monographs
  useEffect(() => {
    setTechOpen(false);
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  const isOpen = project !== null;

  return (
    <aside
      aria-hidden={!isOpen}
      aria-label={project ? `Monographie ${project.title}` : 'Détail du projet'}
      className={`drawer-panel fixed top-0 right-0 bottom-0 h-[100dvh] w-[min(680px,100vw)] bg-[#181818] border-l border-[rgba(242,242,240,0.11)] z-[70] flex flex-col ${
        isOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full pointer-events-none'
      }`}
    >
      {project && (
        <>
          {/* 1. Pinned Top Bar (always reachable while reading on mobile/tablet) */}
          <div className="shrink-0 bg-[#181818] px-5 sm:px-8 md:px-11 py-4 sm:py-5 md:py-6 border-b border-[rgba(242,242,240,0.11)] flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#A3A39E] tabular-nums">
              Monographie {project.index} / {project.year}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#F2F2F0] min-h-[44px] md:min-h-0 px-3 py-1.5 border border-[rgba(242,242,240,0.16)] hover:border-[#F2F2F0] flex items-center transition-colors cursor-pointer whitespace-nowrap"
            >
              [ Fermer ]
            </button>
          </div>

          {/* 2. Scrollable Monograph Content */}
          <div
            ref={bodyScrollRef}
            className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-8 md:px-11 py-6 sm:py-8"
          >
            <h1 className="font-sans text-[clamp(24px,4vw,34px)] font-light tracking-[-0.02em] leading-[1.2] text-[#F2F2F0] mb-5 sm:mb-6">
              {project.title}
            </h1>

            <div className="w-full aspect-[16/10] bg-[#121212] mb-6 sm:mb-7 overflow-hidden">
              <ProjectVisual projectId={project.id} />
            </div>

            {/* Concise Editorial Narrative */}
            <p className="font-sans text-[15px] sm:text-[16px] font-light leading-[1.68] text-[#F2F2F0] mb-7 sm:mb-8">
              {project.summary}
            </p>

            {/* 3-Column Specs Grid (Compact 2+1 grid on mobile, 3-column on sm+) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 border-t border-b border-[rgba(242,242,240,0.11)] mb-6 sm:mb-7">
              <div className="py-4 sm:py-5 pr-4 sm:pr-5 border-r border-b sm:border-b-0 border-[rgba(242,242,240,0.11)]">
                <div className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#6E6E6A] mb-1.5">
                  Rôle
                </div>
                <div className="font-sans text-[13px] text-[#F2F2F0] leading-snug">
                  {project.role}
                </div>
              </div>
              <div className="py-4 sm:py-5 pl-4 sm:px-5 sm:border-r border-b sm:border-b-0 border-[rgba(242,242,240,0.11)]">
                <div className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#6E6E6A] mb-1.5">
                  Statut
                </div>
                <div className="font-sans text-[13px] text-[#F2F2F0] leading-snug">
                  {project.status}
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1 py-4 sm:py-5 sm:pl-5">
                <div className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#6E6E6A] mb-1.5">
                  Contexte
                </div>
                <div className="font-sans text-[13px] text-[#F2F2F0] leading-snug">
                  {project.context}
                </div>
              </div>
            </div>

            {/* Collapsible Technical Disclosure (Collapsed by default) */}
            <div className="mt-2 pb-2">
              <button
                type="button"
                onClick={() => setTechOpen((prev) => !prev)}
                aria-expanded={techOpen}
                className="w-full min-h-[48px] flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 bg-[#1E1E1E] border border-[rgba(242,242,240,0.11)] hover:border-[rgba(242,242,240,0.28)] font-mono text-[11px] tracking-[0.08em] uppercase text-[#A3A39E] hover:text-[#F2F2F0] transition-colors cursor-pointer text-left"
              >
                <span>
                  {techOpen
                    ? '− Masquer les choix techniques'
                    : '+ Voir les choix techniques'}
                </span>
                <span className="text-[#6E6E6A] text-[10px] sm:text-[11px] whitespace-nowrap shrink-0">
                  Architecture &amp; Stack
                </span>
              </button>

              {techOpen && (
                <div className="px-4 sm:px-5 py-5 border border-t-0 border-[rgba(242,242,240,0.11)] bg-[rgba(18,18,18,0.55)]">
                  <div className="font-mono text-[11.5px] sm:text-[12px] tracking-[0.04em] text-[#F2F2F0] leading-relaxed mb-4">
                    {project.stack}
                  </div>

                  <ul className="flex flex-col gap-3 mb-6">
                    {project.techPoints.map((point, index) => (
                      <li
                        key={index}
                        className="font-sans text-[13px] text-[#A3A39E] leading-[1.58] pl-4 relative"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-0 text-[#6E6E6A]"
                        >
                          —
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3">
                    {project.links.map((link) => {
                      const safeHref = sanitizeExternalUrl(link.url);
                      const isExternal = safeHref.startsWith('http');
                      return (
                        <a
                          key={link.label}
                          href={safeHref}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          className="font-mono text-[11px] tracking-[0.08em] uppercase min-h-[44px] px-4 py-2.5 border border-[rgba(242,242,240,0.28)] text-[#F2F2F0] hover:bg-[#F2F2F0] hover:text-[#121212] flex items-center justify-center transition-colors whitespace-nowrap"
                        >
                          {link.label}
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 3. Pinned Thumb-Zone Footer Prev / Next Navigation */}
          <div
            className="shrink-0 bg-[#181818] px-5 sm:px-8 md:px-11 py-3.5 sm:py-4 border-t border-[rgba(242,242,240,0.11)] flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.06em] text-[#A3A39E]"
            style={{
              paddingBottom: 'max(0.875rem, env(safe-area-inset-bottom, 0px))',
            }}
          >
            <button
              type="button"
              onClick={onPrev}
              className="min-h-[44px] md:min-h-0 flex items-center hover:text-[#F2F2F0] transition-colors cursor-pointer py-1 whitespace-nowrap"
            >
              <span className="sm:hidden">← Précédent</span>
              <span className="hidden sm:inline">← Projet précédent</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              className="min-h-[44px] md:min-h-0 flex items-center hover:text-[#F2F2F0] transition-colors cursor-pointer py-1 whitespace-nowrap"
            >
              <span className="sm:hidden">Suivant →</span>
              <span className="hidden sm:inline">Projet suivant →</span>
            </button>
          </div>
        </>
      )}
    </aside>
  );
};
