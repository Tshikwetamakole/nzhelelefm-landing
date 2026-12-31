import { ArrowRight, Mic2 } from 'lucide-react';
import type { Presenter } from '../types/content';

interface PresenterCardProps {
  presenter: Presenter;
}

export function PresenterCard({ presenter }: PresenterCardProps) {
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
        <p className="mt-1 text-sm text-muted">{presenter.fullName}</p>
        {presenter.programme && (
          <p className="mt-4 inline-flex max-w-full rounded-full bg-mist px-3 py-1.5 text-sm font-semibold text-leaf">
            <span className="truncate">{presenter.programme}</span>
          </p>
        )}

        <a
          className="mt-5 inline-flex min-h-11 items-center gap-2 border-t border-forest/10 pt-3 text-sm font-semibold text-leaf underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
          href={`/presenters/${presenter.id}/`}
        >
          View {presenter.radioName || presenter.fullName} profile
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
