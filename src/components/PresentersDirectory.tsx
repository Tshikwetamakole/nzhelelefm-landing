import { PresenterCard } from './PresenterCard';
import { SectionHeading } from './SectionHeading';
import { presenters } from '../data/presenters';

export function PresentersDirectory() {
  return (
    <section
      className="section-padding bg-white"
      id="presenters"
      aria-labelledby="presenters-title"
    >
      <div className="section-shell">
        <SectionHeading
          eyebrow="On-air voices"
          title="Meet our presenters"
          description="Explore the presenter profiles and programme associations shared by the station."
          id="presenters-title"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {presenters.map((presenter) => (
            <PresenterCard key={presenter.id} presenter={presenter} />
          ))}
        </div>
        <p className="mt-6 text-sm leading-6 text-muted">
          Presenter photos, biographies, on-air names, music interests and social links will be
          updated when supplied and approved by the station.
        </p>
      </div>
    </section>
  );
}
