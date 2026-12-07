import React from 'react';
import { FilterValue, UtilityDrawerType, ViewMode } from '../types';
import { FILTER_OPTIONS, PROFILE_DATA } from '../data/projects';

interface SiteHeaderProps {
  viewMode: ViewMode;
  activeFilter: FilterValue;
  activeUtilityDrawer: UtilityDrawerType;
  visibleCount: number;
  onChangeView: (view: ViewMode) => void;
  onChangeFilter: (filter: FilterValue) => void;
  onOpenUtilityDrawer: (drawer: Exclude<UtilityDrawerType, null>) => void;
  onResetHome: () => void;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  viewMode,
  activeFilter,
  activeUtilityDrawer,
  visibleCount,
  onChangeView,
  onChangeFilter,
  onOpenUtilityDrawer,
  onResetHome,
}) => {
  const formattedCount = String(visibleCount).padStart(2, '0');

  return (
    <>
      {/* Fixed Header: Compact single-row on Mobile/Tablet, spacious editorial fade on Desktop */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#121212]/95 lg:bg-transparent border-b border-[rgba(242,242,240,0.11)] lg:border-b-0">
        <div
          className="hidden lg:block absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, rgba(18, 18, 18, 0.96) 68%, rgba(18, 18, 18, 0))',
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-[1520px] mx-auto px-5 sm:px-8 lg:px-10 h-[54px] sm:h-16 lg:h-auto lg:py-7 flex items-center lg:items-start justify-between gap-4 lg:gap-8">
          {/* Brand Block */}
          <div className="min-w-0">
            <button
              type="button"
              onClick={onResetHome}
              className="font-mono text-[11px] sm:text-[12px] font-medium tracking-[0.12em] uppercase text-[#F2F2F0] min-h-[44px] lg:min-h-0 flex items-center text-left cursor-pointer whitespace-nowrap hover:opacity-80 transition-opacity"
            >
              Engineering Odyssey
            </button>
            <p className="hidden lg:block font-sans text-[13px] font-light text-[#A3A39E] mt-1 truncate">
              {PROFILE_DATA.fullName} — {PROFILE_DATA.headline}
            </p>
          </div>

          {/* Right Navigation Cluster */}
          <nav
            aria-label="Navigation principale"
            className="flex items-center gap-3 sm:gap-5 lg:gap-6 shrink-0"
          >
            {/* View Switcher visible in top bar on Tablet & Desktop (moved to thumb bar on Mobile < 640px) */}
            <div className="hidden sm:flex items-center gap-3.5">
              <button
                type="button"
                onClick={() => onChangeView('gallery')}
                aria-pressed={viewMode === 'gallery'}
                className={`font-mono text-[11px] tracking-[0.08em] uppercase min-h-[44px] lg:min-h-0 py-1 px-0.5 flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  viewMode === 'gallery'
                    ? 'text-[#F2F2F0]'
                    : 'text-[#6E6E6A] hover:text-[#F2F2F0]'
                }`}
              >
                [ Galerie ]
              </button>
              <button
                type="button"
                onClick={() => onChangeView('index')}
                aria-pressed={viewMode === 'index'}
                className={`font-mono text-[11px] tracking-[0.08em] uppercase min-h-[44px] lg:min-h-0 py-1 px-0.5 flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  viewMode === 'index'
                    ? 'text-[#F2F2F0]'
                    : 'text-[#6E6E6A] hover:text-[#F2F2F0]'
                }`}
              >
                [ Index ]
              </button>
            </div>

            <span
              className="hidden sm:block w-px h-3 bg-[rgba(242,242,240,0.11)] shrink-0"
              aria-hidden="true"
            />

            {/* Profil & Contact always accessible in top bar across all viewports */}
            <div className="flex items-center gap-3 sm:gap-3.5">
              <button
                type="button"
                onClick={() => onOpenUtilityDrawer('profile')}
                aria-expanded={activeUtilityDrawer === 'profile'}
                className={`font-mono text-[10.5px] sm:text-[11px] tracking-[0.08em] uppercase min-h-[44px] lg:min-h-0 py-1 px-0.5 flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  activeUtilityDrawer === 'profile'
                    ? 'text-[#F2F2F0]'
                    : 'text-[#A3A39E] sm:text-[#6E6E6A] hover:text-[#F2F2F0]'
                }`}
              >
                [ Profil ]
              </button>
              <button
                type="button"
                onClick={() => onOpenUtilityDrawer('contact')}
                aria-expanded={activeUtilityDrawer === 'contact'}
                className={`font-mono text-[10.5px] sm:text-[11px] tracking-[0.08em] uppercase min-h-[44px] lg:min-h-0 py-1 px-0.5 flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  activeUtilityDrawer === 'contact'
                    ? 'text-[#F2F2F0]'
                    : 'text-[#A3A39E] sm:text-[#6E6E6A] hover:text-[#F2F2F0]'
                }`}
              >
                [ Contact ]
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Scrollable Editorial Subtitle (Mobile & Tablet only, keeps fixed header compact) + Filter Bar */}
      <div className="max-w-[1520px] mx-auto px-5 sm:px-8 lg:px-10 pt-[74px] sm:pt-[88px] lg:pt-[122px]">
        <div className="lg:hidden mb-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
          <p className="font-sans text-[13px] sm:text-[14px] font-light text-[#A3A39E] leading-snug">
            {PROFILE_DATA.fullName} — {PROFILE_DATA.headline}
          </p>
          <span className="font-mono text-[10px] tracking-[0.06em] uppercase text-[#6E6E6A] tabular-nums whitespace-nowrap">
            Selected Works 2024—2026 ({formattedCount})
          </span>
        </div>

        {/* Filter Bar: single-line horizontal scroll on Mobile, full bar with count on Desktop */}
        <div className="flex items-center justify-between gap-4 border-b border-[rgba(242,242,240,0.11)]">
          <div
            role="tablist"
            aria-label="Filtrer les réalisations par domaine"
            className="flex items-center gap-5 sm:gap-6 flex-nowrap overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 w-[calc(100%+2.5rem)] sm:w-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeFilter(option.value)}
                  className={`relative font-mono text-[11px] tracking-[0.08em] uppercase min-h-[44px] lg:min-h-0 lg:pb-4 flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isActive
                      ? 'text-[#F2F2F0]'
                      : 'text-[#6E6E6A] hover:text-[#F2F2F0]'
                  }`}
                >
                  {option.label}
                  {isActive && (
                    <span
                      className="absolute left-0 right-0 bottom-0 h-px bg-[#F2F2F0]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <span className="hidden lg:inline font-mono text-[11px] tracking-[0.06em] uppercase text-[#6E6E6A] tabular-nums whitespace-nowrap pb-4">
            Selected Works 2024—2026 ({formattedCount})
          </span>
        </div>
      </div>

      {/* Mobile-Only Thumb-Zone Bottom Switcher Bar (< 640px) */}
      <nav
        aria-label="Changer de vue"
        className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#121212]/96 border-t border-[rgba(242,242,240,0.11)]"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="grid grid-cols-2 divide-x divide-[rgba(242,242,240,0.11)]">
          <button
            type="button"
            onClick={() => onChangeView('gallery')}
            aria-pressed={viewMode === 'gallery'}
            className={`relative min-h-[48px] flex items-center justify-center font-mono text-[11px] tracking-[0.1em] uppercase cursor-pointer transition-colors ${
              viewMode === 'gallery'
                ? 'text-[#F2F2F0] bg-[#181818]'
                : 'text-[#6E6E6A]'
            }`}
          >
            {viewMode === 'gallery' && (
              <span
                className="absolute top-0 left-0 right-0 h-px bg-[#F2F2F0]"
                aria-hidden="true"
              />
            )}
            [ Galerie ]
          </button>

          <button
            type="button"
            onClick={() => onChangeView('index')}
            aria-pressed={viewMode === 'index'}
            className={`relative min-h-[48px] flex items-center justify-center font-mono text-[11px] tracking-[0.1em] uppercase cursor-pointer transition-colors ${
              viewMode === 'index'
                ? 'text-[#F2F2F0] bg-[#181818]'
                : 'text-[#6E6E6A]'
            }`}
          >
            {viewMode === 'index' && (
              <span
                className="absolute top-0 left-0 right-0 h-px bg-[#F2F2F0]"
                aria-hidden="true"
              />
            )}
            [ Index ]
          </button>
        </div>
      </nav>
    </>
  );
};
