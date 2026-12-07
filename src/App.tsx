import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FilterValue, UtilityDrawerType, ViewMode } from './types';
import { PROFILE_DATA, PROJECTS } from './data/projects';
import { SiteHeader } from './components/SiteHeader';
import { GalleryView } from './components/GalleryView';
import { IndexView } from './components/IndexView';
import { MonographDrawer } from './components/MonographDrawer';
import { UtilityDrawers } from './components/UtilityDrawers';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('gallery');
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);
  const [utilityDrawer, setUtilityDrawer] = useState<UtilityDrawerType>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const activeProjectIndex = useMemo(() => {
    if (!openProjectId) return -1;
    return PROJECTS.findIndex((project) => project.id === openProjectId);
  }, [openProjectId]);

  const activeProject = activeProjectIndex >= 0 ? PROJECTS[activeProjectIndex] : null;
  const anyDrawerOpen = activeProject !== null || utilityDrawer !== null;

  const clearUrlHash = useCallback(() => {
    if (window.location.hash && window.location.hash !== '#top') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const closeAllDrawers = useCallback(() => {
    setOpenProjectId(null);
    setUtilityDrawer(null);
    clearUrlHash();
  }, [clearUrlHash]);

  const openProjectById = useCallback((projectId: string, syncHash = true) => {
    const exists = PROJECTS.some((project) => project.id === projectId);
    if (!exists) return;
    setUtilityDrawer(null);
    setOpenProjectId(projectId);
    if (syncHash) {
      window.history.replaceState(null, '', `#${projectId}`);
    }
  }, []);

  const openUtilityDrawer = useCallback(
    (drawer: Exclude<UtilityDrawerType, null>) => {
      setOpenProjectId(null);
      clearUrlHash();
      setUtilityDrawer(drawer);
    },
    [clearUrlHash]
  );

  const handlePrevProject = useCallback(() => {
    if (activeProjectIndex < 0) return;
    const prevIdx = (activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
    openProjectById(PROJECTS[prevIdx].id, true);
  }, [activeProjectIndex, openProjectById]);

  const handleNextProject = useCallback(() => {
    if (activeProjectIndex < 0) return;
    const nextIdx = (activeProjectIndex + 1) % PROJECTS.length;
    openProjectById(PROJECTS[nextIdx].id, true);
  }, [activeProjectIndex, openProjectById]);

  const handleResetHome = useCallback(() => {
    closeAllDrawers();
    setActiveFilter('all');
    setViewMode('gallery');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [closeAllDrawers]);

  // URL hash deep-linking on mount & hashchange (#ouest-dynamics, #lign, #kloset, #od-01)
  useEffect(() => {
    const syncFromHash = () => {
      const slug = window.location.hash.replace(/^#/, '').trim().toLowerCase();
      if (!slug || slug === 'top') return;

      if (slug === 'profil' || slug === 'profile') {
        setOpenProjectId(null);
        setUtilityDrawer('profile');
        return;
      }
      if (slug === 'contact') {
        setOpenProjectId(null);
        setUtilityDrawer('contact');
        return;
      }

      const matched = PROJECTS.find((project) => project.id === slug);
      if (matched) {
        openProjectById(matched.id, false);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [openProjectById]);

  // Keyboard navigation (Escape closes any drawer; ArrowLeft / ArrowRight cycles monographs)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && anyDrawerOpen) {
        closeAllDrawers();
        return;
      }
      if (activeProject) {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          handlePrevProject();
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          handleNextProject();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [anyDrawerOpen, activeProject, closeAllDrawers, handlePrevProject, handleNextProject]);

  // Prevent background page scroll while a drawer is open
  useEffect(() => {
    if (anyDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [anyDrawerOpen]);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#121212] text-[#F2F2F0]">
      <SiteHeader
        viewMode={viewMode}
        activeFilter={activeFilter}
        activeUtilityDrawer={utilityDrawer}
        visibleCount={filteredProjects.length}
        onChangeView={setViewMode}
        onChangeFilter={setActiveFilter}
        onOpenUtilityDrawer={openUtilityDrawer}
        onResetHome={handleResetHome}
      />

      <div className="flex-1">
        {viewMode === 'gallery' ? (
          <GalleryView
            projects={filteredProjects}
            onSelectProject={(id) => openProjectById(id, true)}
          />
        ) : (
          <IndexView
            projects={filteredProjects}
            onSelectProject={(id) => openProjectById(id, true)}
          />
        )}
      </div>

      {/* Discreet Editorial Footer (extra bottom clearance on mobile for thumb switcher bar) */}
      <footer className="max-w-[1520px] w-full mx-auto px-5 sm:px-8 lg:px-10 py-6 pb-20 sm:pb-10 border-t border-[rgba(242,242,240,0.11)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 font-mono text-[10.5px] sm:text-[11px] tracking-[0.06em] uppercase text-[#6E6E6A]">
        <span>
          {PROFILE_DATA.location} — {PROFILE_DATA.timezone}
        </span>
        <span>
          {PROFILE_DATA.fullName} ({PROFILE_DATA.handle}) — Engineering Odyssey
        </span>
      </footer>

      {/* Blurred Dimmed Drawer Backdrop */}
      <div
        onClick={closeAllDrawers}
        aria-hidden={!anyDrawerOpen}
        className={`drawer-backdrop fixed inset-0 z-[60] ${
          anyDrawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Monograph Lateral Drawer */}
      <MonographDrawer
        project={activeProject}
        onClose={closeAllDrawers}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
      />

      {/* Utility Lateral Drawers (Profil & Contact) */}
      <UtilityDrawers
        activeDrawer={utilityDrawer}
        onClose={closeAllDrawers}
        onSwitchToContact={() => openUtilityDrawer('contact')}
      />
    </div>
  );
}
