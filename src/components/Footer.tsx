import { ArrowUp } from 'lucide-react';
import { navigationItems } from '../data/navigation';
import { station } from '../data/station';
import { ContactDetails } from './ContactDetails';

export function Footer() {
  return (
    <footer id="footer" className="bg-forest text-white">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-[1fr_auto] md:items-center lg:grid-cols-[1fr_auto_auto]">
        <div>
          <a
            href="/"
            className="inline-flex items-center gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leaf-bright"
            aria-label={`${station.name} home`}
          >
            <img
              src={station.logoPath}
              alt=""
              className="h-14 w-[6.5rem] shrink-0 object-contain"
            />
            <span>
              <span className="block font-display font-bold">Nzhelele FM</span>
              <span className="block text-xs text-white/60">{station.frequency}</span>
            </span>
          </a>
          <p className="mt-5 max-w-lg text-sm leading-6 text-white/65">
            {station.name} — {station.tagline}
          </p>
        </div>
        <div className="md:col-span-2 lg:col-span-1">
          <ContactDetails inverse />
        </div>
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-5 gap-y-3 md:justify-end">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <a className="footer-link" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between md:col-span-2 lg:col-span-3">
          <p>© {new Date().getFullYear()} {station.name}</p>
          <a
            className="inline-flex w-fit items-center gap-1 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leaf-bright"
            href="/"
          >
            Back to home
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
