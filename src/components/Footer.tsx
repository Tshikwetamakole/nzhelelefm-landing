import { ArrowUp, Facebook, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { navigationItems } from '../data/navigation';
import { station } from '../data/station';

export function Footer() {
  const studioWhatsappNumber = station.studioLine.replace(/\D/g, '').replace(/^0/, '27');

  return (
    <footer id="footer" className="bg-forest text-white">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-[1fr_auto] md:items-center lg:grid-cols-[1fr_auto_auto]">
        <div>
          <a
            href="#top"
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
        <section id="contact" aria-labelledby="contact-title" className="md:col-span-2 lg:col-span-1">
          <h2 id="contact-title" className="font-display font-bold">Contact the station</h2>
          <ul className="mt-3 space-y-3 text-sm text-white/75">
            <li>
              <a
                className="inline-flex min-h-11 items-center gap-2 rounded-lg hover:text-leaf-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-bright"
                href={`tel:${station.studioLine.replace(/\s/g, '')}`}
              >
                <Phone size={17} aria-hidden="true" />
                Studio line: {station.studioLine}
              </a>
            </li>
            <li>
              <a
                className="inline-flex min-h-11 items-center gap-2 rounded-lg hover:text-leaf-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-bright"
                href={`https://wa.me/${studioWhatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={17} aria-hidden="true" />
                Studio WhatsApp: {station.studioLine}
              </a>
            </li>
            <li>
              <a
                className="inline-flex min-h-11 items-center gap-2 rounded-lg hover:text-leaf-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-bright"
                href={`tel:${station.enquiriesLine.replace(/\s/g, '')}`}
              >
                <Phone size={17} aria-hidden="true" />
                Enquiries: {station.enquiriesLine}
              </a>
            </li>
            <li>
              <a
                className="inline-flex min-h-11 items-center gap-2 rounded-lg hover:text-leaf-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-bright"
                href={`mailto:${station.email}`}
              >
                <Mail size={17} aria-hidden="true" />
                General enquiries: {station.email}
              </a>
            </li>
            <li>
              <a
                className="inline-flex min-h-11 items-center gap-2 rounded-lg hover:text-leaf-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-bright"
                href={`mailto:${station.musicEmail}?subject=Music%20submission%20or%20interview%20enquiry`}
              >
                <Mail size={17} aria-hidden="true" />
                Music submissions &amp; interviews: {station.musicEmail}
              </a>
            </li>
            <li className="flex items-start gap-2 py-2">
              <MapPin className="mt-0.5 shrink-0" size={17} aria-hidden="true" />
              <span>{station.location}</span>
            </li>
          </ul>
          <a
            className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-white underline underline-offset-4 hover:text-leaf-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-bright"
            href={station.facebookPageUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Facebook size={17} aria-hidden="true" />
            Follow Nzhelele FM on Facebook
          </a>
        </section>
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
            href="#top"
          >
            Back to home
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
