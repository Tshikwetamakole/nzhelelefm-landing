import { ArrowRight, Facebook } from 'lucide-react';
import { useEffect } from 'react';
import { AdvertisingSection } from './components/AdvertisingSection';
import { BackToTop } from './components/BackToTop';
import { ContactDetails } from './components/ContactDetails';
import { ContentState } from './components/ContentState';
import { EventCard } from './components/EventCard';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LivePlayer, ListenProviderLinks, useLivePlayer } from './components/LivePlayer';
import { NewsCard } from './components/NewsCard';
import { PresenterProfile } from './components/PresenterProfile';
import { PresentersDirectory } from './components/PresentersDirectory';
import { ProgrammeDirectory } from './components/ProgrammeDirectory';
import { ProgrammeProfile } from './components/ProgrammeProfile';
import { ProgrammeSchedule } from './components/ProgrammeSchedule';
import { SectionHeading } from './components/SectionHeading';
import { StationProfile } from './components/StationProfile';
import { events, newsItems } from './data/homepage';
import { getPageForPath } from './data/routes';
import { presenters } from './data/presenters';
import { scheduledProgrammes } from './data/programmes';
import { station } from './data/station';

function PageIntro({ title, description }: { title: string; description: string }) {
  return (
    <section className="bg-mist py-10 sm:py-14">
      <div className="section-shell">
        <p className="eyebrow">Nzhelele FM 103.0 Community Radio</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted">{description}</p>
      </div>
    </section>
  );
}

function DirectoryLinks() {
  const links = [
    { href: '/listen/', title: 'Listen live', description: 'Open the station player.' },
    { href: '/schedule/', title: 'Weekly schedule', description: 'Browse listed broadcast times.' },
    { href: '/presenters/', title: 'Presenters', description: 'Meet the station presenters.' },
    { href: '/programmes/', title: 'Programmes', description: 'Explore programme profiles.' },
    { href: '/contact/', title: 'Contact the station', description: 'Find station contact details.' },
  ];

  return (
    <section className="section-padding bg-white" aria-labelledby="explore-title">
      <div className="section-shell">
        <h2 id="explore-title" className="font-display text-2xl font-bold text-ink">
          Explore Nzhelele FM
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <li key={link.href}>
              <a
                className="flex min-h-24 items-center justify-between gap-4 rounded-2xl border border-forest/10 p-5 text-ink transition hover:border-forest/30 hover:bg-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
                href={link.href}
              >
                <span>
                  <span className="block font-display font-bold">{link.title}</span>
                  <span className="mt-1 block text-sm text-muted">{link.description}</span>
                </span>
                <ArrowRight size={19} className="shrink-0 text-leaf" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CommunityPage() {
  return (
    <section className="section-padding bg-white" aria-labelledby="community-title">
      <div className="section-shell">
        <SectionHeading
          eyebrow="From the community"
          title="News & community"
          description="Station announcements and community updates will be shared here."
          id="community-title"
        />
        {newsItems.length > 0 ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {newsItems.map((item) => <NewsCard key={item.id} item={item} />)}
          </div>
        ) : (
          <div className="mt-8">
            <ContentState
              title="No updates to share just yet"
              description="Check back for confirmed station announcements and community stories."
            />
            <a
              className="button-primary mx-auto mt-5 w-fit focus-ring"
              href={station.facebookPageUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow Nzhelele FM on Facebook
              <Facebook size={18} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

function EventsPage() {
  return (
    <section className="section-padding bg-white" aria-labelledby="events-title">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Together in the community"
          title="Events"
          description="Find station-approved community events and outside broadcasts."
          id="events-title"
        />
        {events.length > 0 ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => <EventCard key={event.id} event={event} />)}
          </div>
        ) : (
          <div className="mt-8">
            <ContentState
              title="No upcoming events listed"
              description="Confirmed event details will be posted here when available."
            />
          </div>
        )}
      </div>
    </section>
  );
}

function App({ pathname }: { pathname: string }) {
  const page = getPageForPath(pathname);
  const player = useLivePlayer();
  const presenter = page.kind === 'presenter'
    ? presenters.find((item) => item.id === page.id)
    : undefined;
  const programme = page.kind === 'programme'
    ? scheduledProgrammes.find((item) => item.id === page.id)
    : undefined;

  useEffect(() => {
    document.title = page.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = page.description;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = `https://nzhelelefm.org.za${page.path}`;
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = page.title;
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = page.description;
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = `https://nzhelelefm.org.za${page.path}`;
    const twitterTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.content = page.title;
    const twitterDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="twitter:description"]',
    );
    if (twitterDescription) twitterDescription.content = page.description;
  }, [page.description, page.path, page.title]);

  let content;
  switch (page.kind) {
    case 'home':
      content = (
        <>
          <HeroSection
            onTogglePlayback={player.togglePlayback}
            isPlaying={player.isPlaying}
            isLoading={player.isLoading}
            hasConfigurationError={player.hasConfigurationError}
          />
          <DirectoryLinks />
        </>
      );
      break;
    case 'listen':
      content = (
        <>
          <PageIntro title="Listen live" description="Listen to the station using the persistent player. Playback starts only when you choose Play." />
          <section className="section-padding bg-white" aria-labelledby="listen-page-title">
            <div className="section-shell">
              <h2 id="listen-page-title" className="font-display text-2xl font-bold text-ink">
                Station player
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
                Use the persistent player at the bottom of the page, or the play button in the header.
                Playback starts only when you choose Play.
              </p>
              <ListenProviderLinks />
            </div>
          </section>
        </>
      );
      break;
    case 'about':
      content = (
        <>
          <PageIntro title="About the station" description="Information about Nzhelele FM 103.0 Community Radio." />
          <StationProfile />
        </>
      );
      break;
    case 'schedule':
      content = (
        <>
          <PageIntro title="Weekly programme schedule" description="Browse the listed broadcast days and times. Unlisted times have not been filled in." />
          <ProgrammeSchedule />
        </>
      );
      break;
    case 'presenters':
      content = (
        <>
          <PageIntro title="Meet our presenters" description="Explore the presenter profiles and programme associations shared by the station." />
          <PresentersDirectory />
        </>
      );
      break;
    case 'presenter':
      content = presenter ? (
        <PresenterProfile presenter={presenter} />
      ) : <NotFoundPage />;
      break;
    case 'programmes':
      content = (
        <>
          <PageIntro title="Programmes" description="Explore programme profiles and their listed broadcast days and times." />
          <ProgrammeDirectory />
        </>
      );
      break;
    case 'programme':
      content = programme ? (
        <ProgrammeProfile programme={programme} />
      ) : <NotFoundPage />;
      break;
    case 'community':
      content = (
        <>
          <PageIntro title="News & community" description="Station announcements and community updates." />
          <CommunityPage />
        </>
      );
      break;
    case 'events':
      content = (
        <>
          <PageIntro title="Events" description="Station-approved community events and outside broadcasts." />
          <EventsPage />
        </>
      );
      break;
    case 'advertise':
      content = (
        <>
          <PageIntro title="Advertise with us" description="Advertising information and ways to contact the station about a booking." />
          <AdvertisingSection />
        </>
      );
      break;
    case 'contact':
      content = (
        <>
          <PageIntro title="Contact the station" description="Use the station's listed contact details below." />
          <section className="section-padding bg-white">
            <div className="section-shell">
              <ContactDetails headingId="contact-page-title" />
            </div>
          </section>
        </>
      );
      break;
    default:
      content = <NotFoundPage />;
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header
        onTogglePlayback={player.togglePlayback}
        isPlaying={player.isPlaying}
        isLoading={player.isLoading}
        hasConfigurationError={player.hasConfigurationError}
      />
      <main id="main-content" tabIndex={-1}>{content}</main>
      <Footer />
      <LivePlayer player={player} />
      <BackToTop />
    </>
  );
}

function NotFoundPage() {
  return (
    <>
      <PageIntro title="Page not found" description="The page you requested could not be found." />
      <section className="section-padding bg-white">
        <div className="section-shell">
          <a className="button-primary focus-ring" href="/">Return to the homepage</a>
        </div>
      </section>
    </>
  );
}

export default App;
