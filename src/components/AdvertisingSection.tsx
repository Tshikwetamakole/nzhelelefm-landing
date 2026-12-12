import { Mail, Megaphone, Phone } from 'lucide-react';
import { advertisingServices } from '../data/advertising';
import { station } from '../data/station';
import { ContentState } from './ContentState';
import { SectionHeading } from './SectionHeading';

export function AdvertisingSection() {
  return (
    <section className="section-padding bg-cream" id="advertise" aria-labelledby="advertise-title">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Partner with the station"
              title="Advertise with us"
              description="Use Nzhelele FM as a platform for advertising and community engagement."
              id="advertise-title"
            />
            <p className="mt-5 max-w-lg text-sm leading-6 text-muted">
              Talk to the station about the right way to share your message, support a programme or connect with a
              community initiative.
            </p>
          </div>
          {advertisingServices.length > 0 ? (
            <ul className="grid gap-4 sm:grid-cols-2">
              {advertisingServices.map((service) => (
                <li key={service.id} className="rounded-3xl border border-forest/10 bg-white p-5 shadow-sm">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-mist text-leaf">
                    <Megaphone size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display font-bold text-ink">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{service.description}</p>
                </li>
              ))}
            </ul>
          ) : (
            <ContentState title="Advertising details are coming soon" description="Service information will appear here." />
          )}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            className="button-primary focus-ring"
            href={`mailto:${station.email}?subject=Advertising%20enquiry`}
          >
            <Mail size={18} aria-hidden="true" />
            Enquire by email
          </a>
          <a
            className="button-secondary !border-forest/15 !text-ink hover:!border-forest/30 hover:!bg-forest/5 focus-ring"
            href={`tel:${station.studioLine.replace(/\s/g, '')}`}
          >
            <Phone size={18} aria-hidden="true" />
            Call the studio
          </a>
        </div>
      </div>
    </section>
  );
}
