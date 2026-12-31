import { ArrowRight, Clock3 } from 'lucide-react';
import { scheduledProgrammes } from '../data/programmes';

export function ProgrammeDirectory() {
  return (
    <section className="section-padding bg-white" aria-labelledby="programmes-list-title">
      <div className="section-shell">
        <h2 id="programmes-list-title" className="sr-only">All programmes</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {scheduledProgrammes.map((programme) => (
            <article key={programme.id} className="rounded-2xl border border-forest/10 bg-white p-5">
              <h3 className="font-display text-lg font-bold text-ink">{programme.name}</h3>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-leaf">
                <Clock3 size={16} aria-hidden="true" />
                {programme.startTime}–{programme.endTime}
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                {programme.broadcastDays.join(', ')}
              </p>
              <a
                className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-leaf underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
                href={`/programmes/${programme.id}/`}
              >
                Programme details
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
