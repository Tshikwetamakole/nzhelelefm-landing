import { MessageCircle } from 'lucide-react';
import { navigationItems } from '../data/navigation';
import { getStudioWhatsappUrl } from '../data/station';

interface MobileNavigationProps {
  isOpen: boolean;
  onNavigate: () => void;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onNavigate, onClose }: MobileNavigationProps) {
  return (
    <nav
      id="mobile-navigation"
      className={`${isOpen ? 'block' : 'hidden'} border-t border-white/10 bg-forest px-5 pb-5 pt-3 lg:hidden sm:px-8`}
      aria-label="Mobile navigation"
    >
      <ul className="mx-auto grid max-w-7xl gap-1">
        {navigationItems.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="block rounded-xl px-4 py-3 text-sm font-semibold text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-bright"
              onClick={onNavigate}
            >
              {item.label}
            </a>
          </li>
        ))}
        <li>
          <a
            href={getStudioWhatsappUrl('Hello, I would like to contact the studio.')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-leaf-bright hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-bright"
          >
            <MessageCircle size={17} aria-hidden="true" />
            WhatsApp the studio
          </a>
        </li>
        <li>
          <button
            type="button"
            className="mt-1 w-full rounded-xl px-4 py-3 text-left text-sm font-semibold text-white/60 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-bright"
            onClick={onClose}
          >
            Close menu
          </button>
        </li>
      </ul>
    </nav>
  );
}
