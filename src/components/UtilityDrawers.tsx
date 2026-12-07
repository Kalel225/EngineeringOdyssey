import React, { useEffect, useRef, useState } from 'react';
import { UtilityDrawerType } from '../types';
import { PROFILE_DATA } from '../data/projects';
import { sanitizeExternalUrl } from '../utils/security';

interface UtilityDrawersProps {
  activeDrawer: UtilityDrawerType;
  onClose: () => void;
  onSwitchToContact: () => void;
}

export const UtilityDrawers: React.FC<UtilityDrawersProps> = ({
  activeDrawer,
  onClose,
  onSwitchToContact,
}) => {
  const [copied, setCopied] = useState(false);
  const profileBodyRef = useRef<HTMLDivElement | null>(null);
  const contactBodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeDrawer === 'profile' && profileBodyRef.current) {
      profileBodyRef.current.scrollTop = 0;
    } else if (activeDrawer === 'contact' && contactBodyRef.current) {
      contactBodyRef.current.scrollTop = 0;
    }
  }, [activeDrawer]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE_DATA.email);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = PROFILE_DATA.email;
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const isProfileOpen = activeDrawer === 'profile';
  const isContactOpen = activeDrawer === 'contact';

  return (
    <>
      {/* PROFIL DRAWER */}
      <aside
        aria-hidden={!isProfileOpen}
        aria-label="Profil et parcours de Carl Elie Aka"
        className={`drawer-panel fixed top-0 right-0 bottom-0 h-[100dvh] w-[min(680px,100vw)] bg-[#181818] border-l border-[rgba(242,242,240,0.11)] z-[70] flex flex-col ${
          isProfileOpen
            ? 'translate-x-0 pointer-events-auto'
            : 'translate-x-full pointer-events-none'
        }`}
      >
        {/* Pinned Header */}
        <div className="shrink-0 bg-[#181818] px-5 sm:px-8 md:px-11 py-4 sm:py-5 md:py-6 border-b border-[rgba(242,242,240,0.11)] flex items-center justify-between gap-4">
          <span className="font-mono text-[10.5px] sm:text-[11px] tracking-[0.1em] uppercase text-[#A3A39E] truncate">
            Profil — {PROFILE_DATA.fullName} ({PROFILE_DATA.handle})
          </span>
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#F2F2F0] min-h-[44px] md:min-h-0 px-3 py-1.5 border border-[rgba(242,242,240,0.16)] hover:border-[#F2F2F0] flex items-center transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            [ Fermer ]
          </button>
        </div>

        {/* Scrollable Body */}
        <div
          ref={profileBodyRef}
          className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-8 md:px-11 py-6 sm:py-8"
        >
          <h2 className="font-sans text-[clamp(22px,4vw,32px)] font-light tracking-[-0.02em] leading-[1.24] text-[#F2F2F0] mb-7 sm:mb-8">
            {PROFILE_DATA.introTitle}
          </h2>

          <section className="mb-7">
            <h3 className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#6E6E6A] mb-2.5">
              Approche
            </h3>
            <p className="font-sans text-[14px] text-[#A3A39E] leading-[1.68]">
              {PROFILE_DATA.approach}
            </p>
          </section>

          <section className="mb-7 pt-6 border-t border-[rgba(242,242,240,0.11)]">
            <h3 className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#6E6E6A] mb-3">
              Domaines d&apos;intervention
            </h3>
            <ul className="flex flex-col gap-2.5">
              {PROFILE_DATA.domains.map((domain) => (
                <li
                  key={domain.label}
                  className="font-sans text-[14px] text-[#A3A39E] leading-[1.6] pl-4 relative"
                >
                  <span aria-hidden="true" className="absolute left-0 text-[#6E6E6A]">
                    —
                  </span>
                  <span className="text-[#F2F2F0]">{domain.label} :</span> {domain.detail}
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-7 pt-6 border-t border-[rgba(242,242,240,0.11)]">
            <h3 className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#6E6E6A] mb-3.5">
              Expériences clés
            </h3>
            <div className="flex flex-col gap-5">
              {PROFILE_DATA.experiences.map((exp) => (
                <div key={`${exp.organization}-${exp.period}`}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1.5">
                    <span className="font-sans text-[14px] text-[#F2F2F0]">
                      {exp.organization}, {exp.location} — {exp.role}
                    </span>
                    <span className="font-mono text-[11px] text-[#6E6E6A] tabular-nums shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-1.5 mt-1.5">
                    {exp.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="font-sans text-[13px] text-[#A3A39E] leading-[1.58] pl-4 relative"
                      >
                        <span aria-hidden="true" className="absolute left-0 text-[#6E6E6A]">
                          —
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-7 pt-6 border-t border-[rgba(242,242,240,0.11)]">
            <h3 className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#6E6E6A] mb-3">
              Formation
            </h3>
            <ul className="flex flex-col gap-3">
              {PROFILE_DATA.education.map((edu) => (
                <li
                  key={edu.degree}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 font-sans text-[13px] text-[#A3A39E] leading-[1.55]"
                >
                  <span>
                    <span className="text-[#F2F2F0]">{edu.degree}</span> — {edu.institution} (
                    {edu.location})
                  </span>
                  <span className="font-mono text-[11px] text-[#6E6E6A] tabular-nums shrink-0">
                    {edu.period}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="pb-2 pt-6 border-t border-[rgba(242,242,240,0.11)]">
            <h3 className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#6E6E6A] mb-3">
              Certifications &amp; Langues
            </h3>
            <ul className="flex flex-col gap-2.5 mb-4">
              {PROFILE_DATA.certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="font-sans text-[13px] text-[#A3A39E] leading-[1.55] pl-4 relative"
                >
                  <span aria-hidden="true" className="absolute left-0 text-[#6E6E6A]">
                    —
                  </span>
                  <span className="text-[#F2F2F0]">{cert.title}</span> · {cert.issuer} ({cert.year})
                  — {cert.detail}
                </li>
              ))}
            </ul>
            <p className="font-mono text-[11px] text-[#6E6E6A] leading-relaxed">
              {PROFILE_DATA.languages.join('  ·  ')}
            </p>
          </section>
        </div>

        {/* Pinned Footer */}
        <div
          className="shrink-0 bg-[#181818] px-5 sm:px-8 md:px-11 py-3.5 sm:py-4 border-t border-[rgba(242,242,240,0.11)] flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.06em] uppercase text-[#A3A39E]"
          style={{
            paddingBottom: 'max(0.875rem, env(safe-area-inset-bottom, 0px))',
          }}
        >
          <span className="truncate">{PROFILE_DATA.location}</span>
          <button
            type="button"
            onClick={onSwitchToContact}
            className="min-h-[44px] md:min-h-0 flex items-center text-[#F2F2F0] hover:opacity-75 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            Prendre contact →
          </button>
        </div>
      </aside>

      {/* CONTACT DRAWER */}
      <aside
        aria-hidden={!isContactOpen}
        aria-label="Contact direct"
        className={`drawer-panel fixed top-0 right-0 bottom-0 h-[100dvh] w-[min(680px,100vw)] bg-[#181818] border-l border-[rgba(242,242,240,0.11)] z-[70] flex flex-col ${
          isContactOpen
            ? 'translate-x-0 pointer-events-auto'
            : 'translate-x-full pointer-events-none'
        }`}
      >
        {/* Pinned Header */}
        <div className="shrink-0 bg-[#181818] px-5 sm:px-8 md:px-11 py-4 sm:py-5 md:py-6 border-b border-[rgba(242,242,240,0.11)] flex items-center justify-between gap-4">
          <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#A3A39E]">
            Contact Direct
          </span>
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#F2F2F0] min-h-[44px] md:min-h-0 px-3 py-1.5 border border-[rgba(242,242,240,0.16)] hover:border-[#F2F2F0] flex items-center transition-colors cursor-pointer whitespace-nowrap"
          >
            [ Fermer ]
          </button>
        </div>

        {/* Scrollable Body */}
        <div
          ref={contactBodyRef}
          className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-8 md:px-11 py-6 sm:py-8"
        >
          <h2 className="font-sans text-[clamp(22px,4vw,32px)] font-light tracking-[-0.02em] leading-[1.26] text-[#F2F2F0] mb-7 sm:mb-8">
            Disponible pour des projets d&apos;architecture, de développement produit ou des
            opportunités en ingénierie.
          </h2>

          {/* Copyable Email Box */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-[rgba(242,242,240,0.11)] bg-[#121212] mb-6">
            <div className="min-w-0">
              <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#6E6E6A] block mb-1">
                Email direct
              </span>
              <span className="font-mono text-[13px] text-[#F2F2F0] break-all">
                {PROFILE_DATA.email}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="font-mono text-[11px] tracking-[0.08em] uppercase min-h-[44px] px-4 py-2.5 border border-[rgba(242,242,240,0.28)] text-[#F2F2F0] hover:bg-[#F2F2F0] hover:text-[#121212] flex items-center justify-center transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copied ? '[ Copié ]' : "[ Copier l'email ]"}
            </button>
          </div>

          {/* Direct Phone & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-b border-[rgba(242,242,240,0.11)] mb-8">
            <div className="py-4 sm:pr-4 sm:border-r border-b sm:border-b-0 border-[rgba(242,242,240,0.11)]">
              <div className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#6E6E6A] mb-1">
                Téléphone
              </div>
              <a
                href={`tel:${PROFILE_DATA.phone.replace(/\s+/g, '')}`}
                className="font-mono text-[13px] text-[#F2F2F0] hover:opacity-80 tabular-nums inline-flex items-center min-h-[44px] sm:min-h-0"
              >
                {PROFILE_DATA.phone}
              </a>
            </div>
            <div className="py-4 sm:pl-4">
              <div className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#6E6E6A] mb-1">
                Localisation
              </div>
              <div className="font-sans text-[13px] text-[#F2F2F0] sm:mt-1">
                {PROFILE_DATA.location} ({PROFILE_DATA.timezone})
              </div>
            </div>
          </div>

          {/* External Channels (Full-width touch buttons on mobile, flex row on sm+) */}
          <section className="pb-2">
            <h3 className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#6E6E6A] mb-3.5">
              Canaux
            </h3>
            <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="font-mono text-[11px] tracking-[0.08em] uppercase min-h-[44px] px-4 py-2.5 border border-[rgba(242,242,240,0.28)] text-[#F2F2F0] hover:bg-[#F2F2F0] hover:text-[#121212] flex items-center justify-center transition-colors whitespace-nowrap"
              >
                [ Envoyer un mail ]
              </a>
              <a
                href={sanitizeExternalUrl(PROFILE_DATA.githubUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] tracking-[0.08em] uppercase min-h-[44px] px-4 py-2.5 border border-[rgba(242,242,240,0.28)] text-[#F2F2F0] hover:bg-[#F2F2F0] hover:text-[#121212] flex items-center justify-center transition-colors whitespace-nowrap"
              >
                [ GitHub ]
              </a>
              <a
                href={sanitizeExternalUrl(PROFILE_DATA.linkedinUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] tracking-[0.08em] uppercase min-h-[44px] px-4 py-2.5 border border-[rgba(242,242,240,0.28)] text-[#F2F2F0] hover:bg-[#F2F2F0] hover:text-[#121212] flex items-center justify-center transition-colors whitespace-nowrap"
              >
                [ LinkedIn ]
              </a>
            </div>
          </section>
        </div>

        {/* Pinned Footer */}
        <div
          className="shrink-0 bg-[#181818] px-5 sm:px-8 md:px-11 py-3.5 sm:py-4 border-t border-[rgba(242,242,240,0.11)] flex items-center justify-between gap-4 font-mono text-[10.5px] sm:text-[11px] tracking-[0.06em] uppercase text-[#6E6E6A]"
          style={{
            paddingBottom: 'max(0.875rem, env(safe-area-inset-bottom, 0px))',
          }}
        >
          <span>Réponse habituelle : &lt; 24H</span>
          <span>{PROFILE_DATA.timezone}</span>
        </div>
      </aside>
    </>
  );
};
