import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Command, Download, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/profile';
import type { NavSectionId, ThemeMode } from '../../types/portfolio';

interface NavbarProps {
  activeSection: NavSectionId;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  pdfAvailable: boolean;
}

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  pdfAvailable,
}: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const primaryItems = NAV_ITEMS.filter((item) => item.primary);
  const secondaryItems = NAV_ITEMS.filter((item) => !item.primary);
  const isSecondaryActive = secondaryItems.some((item) => item.id === activeSection);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        setMoreOpen(false);
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#home" className="brand-mark" aria-label={`${PROFILE.fullName} Home`}>
            <span className="brand-monogram" aria-hidden="true">
              VA
            </span>
            <span>
              {PROFILE.shortName}
              <span className="brand-text-sub">AI Engineer · Founder &amp; CFO</span>
            </span>
          </a>

          <nav className="nav-links-desktop" aria-label="Primary Navigation">
            {primaryItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            ))}

            <div className="nav-more-wrapper" ref={dropdownRef}>
              <button
                type="button"
                className={`nav-more-btn ${isSecondaryActive ? 'is-active' : ''}`}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                onClick={() => setMoreOpen((prev) => !prev)}
              >
                More <ChevronDown size={15} />
              </button>
              {moreOpen && (
                <div className="nav-dropdown" role="menu" aria-label="Additional Sections">
                  {secondaryItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      role="menuitem"
                      className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                      onClick={() => setMoreOpen(false)}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="cmd-trigger-btn"
              onClick={onOpenCommandPalette}
              aria-label="Open Command Palette (Ctrl+K)"
              title="Command Palette (Ctrl + K / Cmd + K)"
            >
              <Search size={15} aria-hidden="true" />
              <span className="cmd-trigger-label">Search</span>
              <kbd className="cmd-kbd mono">
                <Command size={11} aria-hidden="true" />K
              </kbd>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {pdfAvailable ? (
              <a
                href={PROFILE.resumePdfPath}
                download="Vedant_Ramdas_Aher_Resume.pdf"
                className="btn btn-primary btn-sm nav-resume-desktop"
              >
                <Download size={15} />
                Resume PDF
              </a>
            ) : (
              <a href="#resume" className="btn btn-primary btn-sm nav-resume-desktop">
                Resume
              </a>
            )}

            <button
              type="button"
              className="icon-btn nav-menu-toggle"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <>
          <div
            className="mobile-drawer-backdrop"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="mobile-drawer" aria-label="Mobile Navigation Drawer">
            <div className="mobile-drawer-header">
              <span className="brand-mark">
                <span className="brand-monogram" aria-hidden="true">
                  VA
                </span>
                <span>{PROFILE.shortName}</span>
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={18} />
              </button>
            </div>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setDrawerOpen(false);
                onOpenCommandPalette();
              }}
            >
              <Search size={16} />
              Command Palette (Ctrl + K)
            </button>

            <nav className="mobile-drawer-links" aria-label="Mobile Sections">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`mobile-drawer-link ${activeSection === item.id ? 'is-active' : ''}`}
                  onClick={() => setDrawerOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {pdfAvailable ? (
              <a
                href={PROFILE.resumePdfPath}
                download="Vedant_Ramdas_Aher_Resume.pdf"
                className="btn btn-primary"
                onClick={() => setDrawerOpen(false)}
              >
                <Download size={16} />
                Download Resume (PDF)
              </a>
            ) : (
              <a
                href="#resume"
                className="btn btn-primary"
                onClick={() => setDrawerOpen(false)}
              >
                View Resume Summary
              </a>
            )}
          </aside>
        </>
      )}
    </>
  );
}
