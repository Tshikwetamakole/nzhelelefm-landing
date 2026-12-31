import { ArrowLeft, ArrowRight, Clock3 } from 'lucide-react';
import type { ScheduledProgramme } from '../data/programmes';
import { presenters } from '../data/presenters';

export function ProgrammeProfile({ programme }: { programme: ScheduledProgramme }) {
  const programmePresenters = presenters.filter(
    (presenter) => presenter.programme === programme.name,
  );

  return (
    <section className="section-padding bg-white" aria-labelledby="programme-profile-title">
      <div className="section-shell">
        <a
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-leaf underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
          href="/programmes/"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          All programmes
        </a>
        <article className="mt-8 max-w-3xl rounded-3xl border border-forest/10 bg-white p-6 shadow-sm sm:p-8">
          <p className="eyebrow">Programme profile</p>
          <h1 id="programme-profile-title" className="mt-2 font-display text-3xl font-extrabold text-ink">
            {programme.name}
          </h1>
          <p className="mt-5 text-base leading-7 text-muted">{programme.description}</p>
          <dl className="mt-7 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-ink">Broadcast days</dt>
              <dd className="mt-1 text-muted">{programme.broadcastDays.join(', ')}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Broadcast time</dt>
              <dd className="mt-1 flex items-center gap-2 text-muted">
                <Clock3 size={16} aria-hidden="true" />
                {programme.startTime}–{programme.endTime}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Category</dt>
              <dd className="mt-1 text-muted">{programme.category}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Genre</dt>
              <dd className="mt-1 text-muted">{programme.genre}</dd>
            </div>
          </dl>
          {programmePresenters.length > 0 && (
            <div className="mt-7">
              <h3 className="font-display text-lg font-bold text-ink">Presenter</h3>
              <ul className="mt-2 space-y-2">
                {programmePresenters.map((presenter) => (
                  <li key={presenter.id}>
                    <a
                      className="inline-flex min-h-11 items-center gap-2 font-semibold text-leaf underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
                      href={`/presenters/${presenter.id}/`}
                    >
                      {presenter.radioName || presenter.fullName}
                      <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
