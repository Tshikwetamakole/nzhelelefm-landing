import { Facebook, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { station } from '../data/station';

interface ContactDetailsProps {
  inverse?: boolean;
  headingId?: string;
}

export function ContactDetails({
  inverse = false,
  headingId = 'footer-contact-title',
}: ContactDetailsProps) {
  const studioWhatsappNumber = station.studioLine.replace(/\D/g, '').replace(/^0/, '27');
  const textColor = inverse ? 'text-white/75' : 'text-muted';
  const linkColor = inverse ? 'text-white hover:text-leaf-bright' : 'text-leaf hover:text-forest';
  const focusColor = inverse ? 'focus-visible:outline-leaf-bright' : 'focus-visible:outline-leaf';

  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className="font-display font-bold">Contact the station</h2>
      <ul className={`mt-3 space-y-3 text-sm ${textColor}`}>
        <li>
          <a
            className={`inline-flex min-h-11 items-center gap-2 rounded-lg ${linkColor} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${focusColor}`}
            href={`tel:${station.studioLine.replace(/\s/g, '')}`}
          >
            <Phone size={17} aria-hidden="true" />
            Studio line: {station.studioLine}
          </a>
        </li>
        <li>
          <a
            className={`inline-flex min-h-11 items-center gap-2 rounded-lg ${linkColor} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${focusColor}`}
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
            className={`inline-flex min-h-11 items-center gap-2 rounded-lg ${linkColor} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${focusColor}`}
            href={`tel:${station.enquiriesLine.replace(/\s/g, '')}`}
          >
            <Phone size={17} aria-hidden="true" />
            Enquiries: {station.enquiriesLine}
          </a>
        </li>
        <li>
          <a
            className={`inline-flex min-h-11 items-center gap-2 rounded-lg ${linkColor} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${focusColor}`}
            href={`mailto:${station.email}`}
          >
            <Mail size={17} aria-hidden="true" />
            General enquiries: {station.email}
          </a>
        </li>
        <li>
          <a
            className={`inline-flex min-h-11 items-center gap-2 rounded-lg ${linkColor} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${focusColor}`}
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
        className={`mt-2 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold underline underline-offset-4 ${linkColor} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${focusColor}`}
        href={station.facebookPageUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Facebook size={17} aria-hidden="true" />
        Follow Nzhelele FM on Facebook
      </a>
    </section>
  );
}
