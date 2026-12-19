import { ChevronDown, Mic2 } from 'lucide-react';
import type { Presenter } from '../types/content';
import { scheduledProgrammes } from '../data/programmes';

interface PresenterCardProps {
  presenter: Presenter;
}

export function PresenterCard({ presenter }: PresenterCardProps) {
  const hasDistinctRadioName =
    presenter.radioName !== null && presenter.radioName !== presenter.fullName;
  const shouldShowFullName = !presenter.radioName || hasDistinctRadioName;
  const programmeSchedule = presenter.programme
    ? scheduledProgrammes.find((programme) => programme.name === presenter.programme)
    : undefined;
  const broadcastTimes = programmeSchedule
    ? `${programmeSchedule.broadcastDays.join(', ')} · ${programmeSchedule.startTime}–${programmeSchedule.endTime}`
    : 'Broadcast times to be confirmed.';

  return (
    <article className="overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-sm">
      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        {presenter.imageUrl ? (
          <img
            className="h-full w-full object-contain"
            src={presenter.imageUrl}
            alt={presenter.imageAlt ?? `Portrait of ${presenter.radioName || presenter.fullName}`}
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-forest to-forest-soft text-white">
            <div className="flex flex-col items-center gap-3 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-2xl border border-white/20 bg-white/10 text-leaf-bright">
                <Mic2 size={32} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold tracking-wide text-white/75">
                Station portrait to be added
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="p-5">
        <p className="eyebrow">Presenter</p>
        <h3 className="mt-2 font-display text-xl font-bold text-ink">
          {presenter.radioName || presenter.fullName}
        </h3>
        <p className="mt-1 text-sm text-muted">
          {hasDistinctRadioName
            ? `Full name: ${presenter.fullName}`
            : presenter.radioName
              ? `Presenter name: ${presenter.radioName}`
              : 'Radio name to be confirmed'}
        </p>
        {presenter.programme && (
          <p className="mt-4 inline-flex max-w-full rounded-full bg-mist px-3 py-1.5 text-sm font-semibold text-leaf">
            <span className="truncate">{presenter.programme}</span>
          </p>
        )}

        <details className="group mt-5 border-t border-forest/10 pt-3">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg text-sm font-semibold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf [&::-webkit-details-marker]:hidden">
            View presenter profile
            <ChevronDown
              className="shrink-0 text-muted transition-transform group-open:rotate-180"
              size={18}
              aria-hidden="true"
            />
          </summary>
          <dl className="mt-3 space-y-4 text-sm">
            <div>
              <dt className="font-semibold text-ink">
                {presenter.radioName && !hasDistinctRadioName ? 'Presenter name' : 'Radio name'}
              </dt>
              <dd className="mt-1 leading-6 text-muted">
                {presenter.radioName || 'To be confirmed.'}
              </dd>
            </div>
            {shouldShowFullName && (
              <div>
                <dt className="font-semibold text-ink">Full name</dt>
                <dd className="mt-1 leading-6 text-muted">{presenter.fullName}</dd>
              </div>
            )}
            <div>
              <dt className="font-semibold text-ink">Biography</dt>
              <dd className="mt-1 leading-6 text-muted">{presenter.biography}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Programme</dt>
              <dd className="mt-1 leading-6 text-muted">
                {presenter.programme || 'Programme details to be confirmed.'}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Broadcast times</dt>
              <dd className="mt-1 leading-6 text-muted">{broadcastTimes}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Music interests</dt>
              <dd className="mt-1 leading-6 text-muted">
                {presenter.musicInterests.length > 0
                  ? presenter.musicInterests.join(', ')
                  : 'To be confirmed.'}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Social media</dt>
              <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-2 leading-6">
                {presenter.socialMediaLinks.length > 0 ? (
                  presenter.socialMediaLinks.map((link) => (
                    <a
                      key={link.platform}
                      className="min-h-11 inline-flex items-center font-semibold text-leaf underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.platform}
                    </a>
                  ))
                ) : (
                  <span className="text-muted">No station-approved links provided.</span>
                )}
              </dd>
            </div>
          </dl>
        </details>
      </div>
    </article>
  );
}
