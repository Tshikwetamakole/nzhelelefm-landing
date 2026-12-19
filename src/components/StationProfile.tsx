import { station } from '../data/station';
import { SectionHeading } from './SectionHeading';

const programmingAreas = [
  {
    title: 'News and Current Affairs',
    description: 'Local, provincial and national news, interviews, public-interest discussions and analysis.',
  },
  {
    title: 'Community Affairs',
    description: 'Community challenges, development initiatives, public services and issues affecting residents.',
  },
  {
    title: 'Education and Information',
    description: 'Support for learners, students, parents, job seekers, entrepreneurs and community members.',
  },
  {
    title: 'Culture and Heritage',
    description: 'Tshivenda language, traditions, music, history, arts and cultural identity.',
  },
  {
    title: 'Youth Programming',
    description: 'Education, skills development, career opportunities, aspirations and creative expression.',
  },
  {
    title: 'Music and Entertainment',
    description: 'Local and national music, entertainment features, personalities and interactive programming.',
  },
  {
    title: 'Sports',
    description: 'Coverage and discussion of local sporting activities and broader sporting events.',
  },
];

export function StationProfile() {
  return (
    <section className="section-padding bg-white" id="about" aria-labelledby="about-title">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About the station"
          title="A community broadcasting platform"
          description={station.mission}
          id="about-title"
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-forest/10 bg-mist p-5">
            <p className="eyebrow">Coverage</p>
            <p className="mt-3 text-sm leading-6 text-muted">{station.coverageArea}</p>
          </div>
          <div className="rounded-2xl border border-forest/10 bg-mist p-5">
            <p className="eyebrow">Licensing</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Licensed in {station.licensedIn}; commenced broadcasting on {station.commencedOn}.
            </p>
          </div>
          <div className="rounded-2xl border border-forest/10 bg-mist p-5">
            <p className="eyebrow">Languages</p>
            <p className="mt-3 text-sm leading-6 text-muted">{station.primaryLanguages}</p>
          </div>
        </div>

        <div className="mt-12 rounded-3xl bg-forest p-6 text-white sm:p-8">
          <p className="eyebrow !text-leaf-bright">Our vision</p>
          <p className="mt-4 max-w-4xl font-display text-xl font-bold leading-8 sm:text-2xl">
            {station.vision}
          </p>
        </div>

        <div className="mt-12">
          <SectionHeading
            eyebrow="Programming profile"
            title="Community-focused content"
            description="The station's programme areas are designed to be locally relevant and responsive to community needs."
            id="programming-profile-title"
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {programmingAreas.map((area) => (
              <article key={area.title} className="rounded-2xl border border-forest/10 bg-white p-5">
                <h3 className="font-display font-bold text-ink">{area.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
