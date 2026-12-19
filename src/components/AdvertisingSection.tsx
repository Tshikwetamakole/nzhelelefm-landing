import { Mail, Megaphone, Phone } from 'lucide-react';
import {
  advertisingServices,
  dailyAdvertisingRates,
  interviewRates,
  monthlyAdvertisingRates,
  outsideBroadcastRates,
} from '../data/advertising';
import { station } from '../data/station';
import type { AdvertisingRate } from '../types/content';
import { ContentState } from './ContentState';
import { SectionHeading } from './SectionHeading';

function RateTable({ title, rates }: { title: string; rates: AdvertisingRate[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-forest/10 bg-white">
      <table className="min-w-full text-left text-sm">
        <caption className="bg-white px-4 py-3 text-left font-display font-bold text-ink">{title}</caption>
        <thead className="bg-mist text-muted">
          <tr>
            <th scope="col" className="px-4 py-2 font-semibold">Time / duration</th>
            <th scope="col" className="px-4 py-2 text-right font-semibold">Rate</th>
          </tr>
        </thead>
        <tbody>
          {rates.map((item) => (
            <tr key={item.label} className="border-t border-forest/10">
              <th scope="row" className="px-4 py-2 font-medium text-ink">{item.label}</th>
              <td className="px-4 py-2 text-right text-ink">{item.rate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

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
                </li>
              ))}
            </ul>
          ) : (
            <ContentState title="Advertising details are coming soon" description="Service information will appear here." />
          )}
        </div>
        <div className="mt-14">
          <h3 className="font-display text-2xl font-bold text-ink">Advertising rates</h3>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
            Rates are shown as listed on the supplied rate card and may change without notice. For a monthly
            booking, multiply the listed monthly slot rate by the number of days in that month. The card does
            not specify the advert duration or frequency covered by each slot rate; please confirm these
            details and airtime availability with the station before booking.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <RateTable title="Daily advertising" rates={dailyAdvertisingRates} />
            <RateTable title="Monthly advertising (per-day rate)" rates={monthlyAdvertisingRates} />
            <RateTable title="Interviews" rates={interviewRates} />
            <RateTable title="Outside broadcasts" rates={outsideBroadcastRates} />
          </div>
        </div>
        <div className="mt-12">
          <h3 className="font-display text-2xl font-bold text-ink">Advertising terms and conditions</h3>
          <details className="mt-4 rounded-2xl border border-forest/10 bg-white p-5">
            <summary className="cursor-pointer font-semibold text-ink">
              Read the advertising terms and conditions
            </summary>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-6 text-muted">
              <li>Full payment and proof of payment must be received before an advertisement is scheduled.</li>
              <li>
                Promotional content must comply with broadcasting regulations, station policies and community
                broadcasting standards. The station may reject or request edits to content that is inappropriate,
                offensive, misleading or non-compliant.
              </li>
              <li>
                Customized packages are available on request; pricing may vary with airtime requirements and campaign
                duration.
              </li>
              <li>Rates and promotional prices may change without prior notice.</li>
              <li>
                Multiple adverts scheduled per day under one package must promote the same product, service, event,
                business or campaign unless station management approves otherwise.
              </li>
              <li>Scheduling depends on airtime availability and station programming.</li>
              <li>
                Clients are responsible for accurate advertisement information and for providing approved audio
                content within agreed timelines.
              </li>
              <li>Voice-over recording fees are separate unless included in a package agreement.</li>
              <li>
                The station is not responsible for losses arising from incorrect information supplied by the client.
              </li>
            </ul>
          </details>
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
