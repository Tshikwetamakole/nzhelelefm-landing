import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Presenter } from '../types/content';
import { scheduledProgrammes } from '../data/programmes';

export function PresenterProfile({ presenter }: { presenter: Presenter }) {
  const programme = presenter.programme
    ? scheduledProgrammes.find((item) => item.name === presenter.programme)
    : undefined;

  return (
    <section className="section-padding bg-white" aria-labelledby="profile-title">
      <div className="section-shell">
        <a
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-leaf underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
          href="/presenters/"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          All presenters
        </a>
        <article className="mt-8 grid gap-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="overflow-hidden rounded-3xl bg-mist">
            {presenter.imageUrl ? (
              <img
                className="aspect-[4/3] w-full object-contain"
                src={presenter.imageUrl}
                alt={presenter.imageAlt ?? `Portrait of ${presenter.radioName || presenter.fullName}`}
              />
            ) : (
              <div className="grid aspect-[4/3] place-items-center text-muted">
                Presenter portrait to be added
              </div>
            )}
          </div>
          <div>
            <p className="eyebrow">Presenter profile</p>
            <h1 id="profile-title" className="mt-2 font-display text-3xl font-extrabold text-ink">
              {presenter.radioName || presenter.fullName}
            </h1>
            {presenter.radioName && presenter.radioName !== presenter.fullName && (
              <p className="mt-2 text-muted">Full name: {presenter.fullName}</p>
            )}
            <div className="mt-6">
              <h3 className="font-display text-xl font-bold text-ink">Biography</h3>
              <p className="mt-3 whitespace-pre-line text-base leading-7 text-muted">
                {presenter.biography}
              </p>
            </div>
            <dl className="mt-7 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-ink">Programme</dt>
                <dd className="mt-1 text-muted">
                  {presenter.programme || 'Programme details to be confirmed.'}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Broadcast times</dt>
                <dd className="mt-1 text-muted">
                  {programme
                    ? `${programme.broadcastDays.join(', ')} · ${programme.startTime}–${programme.endTime}`
                    : 'Broadcast times to be confirmed.'}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Music interests</dt>
                <dd className="mt-1 text-muted">
                  {presenter.musicInterests.length > 0
                    ? presenter.musicInterests.join(', ')
                    : 'To be confirmed.'}
                </dd>
              </div>
              {presenter.socialMediaLinks.length > 0 && (
                <div>
                  <dt className="font-semibold text-ink">Social media</dt>
                  <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-2">
                    {presenter.socialMediaLinks.map((link) => (
                      <a
                        key={link.platform}
                        className="min-h-11 inline-flex items-center font-semibold text-leaf underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.platform}
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
            {programme && (
              <a
                className="mt-7 inline-flex min-h-11 items-center gap-2 font-semibold text-leaf underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
                href={`/programmes/${programme.id}/`}
              >
                View {programme.name}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
