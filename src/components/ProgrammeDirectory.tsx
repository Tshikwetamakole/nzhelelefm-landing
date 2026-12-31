import { ArrowRight, Clock3, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { scheduledProgrammes } from '../data/programmes';

export function ProgrammeDirectory() {
  const [query, setQuery] = useState('');
  const filteredProgrammes = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase();
    if (!searchTerm) return scheduledProgrammes;
    return scheduledProgrammes.filter((programme) =>
      [programme.name, ...programme.broadcastDays, ...programme.presenterNames]
        .join(' ')
        .toLocaleLowerCase()
        .includes(searchTerm),
    );
  }, [query]);

  return (
    <section className="section-padding bg-white" aria-labelledby="programmes-list-title">
      <div className="section-shell">
        <h2 id="programmes-list-title" className="sr-only">All programmes</h2>
        <label className="mx-auto mb-7 flex max-w-xl items-center gap-3 rounded-xl border border-forest/15 bg-white px-4 focus-within:outline focus-within:outline-2 focus-within:outline-leaf">
          <Search size={19} className="shrink-0 text-muted" aria-hidden="true" />
          <span className="sr-only">Search programmes</span>
          <input
            type="search"
            className="min-h-12 min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-muted"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder="Search programmes, days or presenters"
          />
        </label>
        <p className="sr-only" aria-live="polite">
          {filteredProgrammes.length} programme{filteredProgrammes.length === 1 ? '' : 's'} found.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProgrammes.map((programme) => (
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
        {filteredProgrammes.length === 0 && (
          <p className="rounded-2xl bg-mist p-6 text-center text-sm text-muted">
            No programmes match “{query}”.
          </p>
        )}
      </div>
    </section>
  );
}
