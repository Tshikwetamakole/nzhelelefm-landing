import { ChevronDown, LoaderCircle, Menu, MessageCircle, Pause, Play, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { primaryNavigationItems, secondaryNavigationItems } from '../data/navigation';
import { getStudioWhatsappUrl, station } from '../data/station';
import { MobileNavigation } from './MobileNavigation';

interface HeaderProps {
  onTogglePlayback: () => void;
  isPlaying: boolean;
  isLoading: boolean;
  hasConfigurationError: boolean;
}

export function Header({
  onTogglePlayback,
  isPlaying,
  isLoading,
  hasConfigurationError,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const moreMenuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-forest text-white shadow-lg shadow-black/5">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8">
        <a
          href="/"
          className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leaf-bright"
          aria-label={`${station.name} home`}
        >
          <img
            src={station.logoPath}
            srcSet={station.logoSrcSet}
            alt=""
            className="h-10 w-[4.5rem] shrink-0 object-contain sm:h-12 sm:w-[5.5rem]"
          />
          <span className="min-w-0">
            <span className="block truncate font-display text-sm font-bold sm:text-base">Nzhelele FM</span>
            <span className="hidden text-xs text-white/65 sm:block">{station.frequency}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-2 lg:flex" aria-label="Main navigation">
          {primaryNavigationItems.map((item) => (
            <a key={item.href} href={item.href} className="header-nav-button">
              {item.label}
            </a>
          ))}
          <a
            href={getStudioWhatsappUrl('Hello, I would like to contact the studio.')}
            target="_blank"
            rel="noopener noreferrer"
            className="header-whatsapp"
          >
            <MessageCircle size={16} aria-hidden="true" />
            WhatsApp
          </a>
          <details ref={moreMenuRef} className="group relative">
            <summary className="header-more">
              More
              <ChevronDown size={16} className="transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <ul className="header-more-menu">
              {secondaryNavigationItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="header-more-link"
                    onClick={() => {
                      if (moreMenuRef.current) moreMenuRef.current.open = false;
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </nav>

        <button
          type="button"
          className="focus-ring grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-leaf-bright text-forest hover:bg-white disabled:cursor-not-allowed disabled:opacity-50 lg:hidden"
          onClick={onTogglePlayback}
          disabled={hasConfigurationError}
          aria-label={isPlaying || isLoading ? 'Pause live stream' : 'Play live stream'}
        >
          {isLoading ? (
            <LoaderCircle className="animate-spin motion-reduce:animate-none" size={20} aria-hidden="true" />
          ) : isPlaying ? (
            <Pause size={20} fill="currentColor" aria-hidden="true" />
          ) : (
            <Play size={20} fill="currentColor" aria-hidden="true" />
          )}
        </button>
        <button
          ref={menuButtonRef}
          type="button"
          className="focus-ring grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/20 text-white hover:bg-white/10 lg:hidden"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>
      <MobileNavigation
        isOpen={isMenuOpen}
        onNavigate={() => setIsMenuOpen(false)}
        onClose={() => {
          setIsMenuOpen(false);
          menuButtonRef.current?.focus();
        }}
      />
    </header>
  );
}
