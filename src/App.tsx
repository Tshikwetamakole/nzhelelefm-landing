import { AdvertisingSection } from './components/AdvertisingSection';
import { BackToTop } from './components/BackToTop';
import { EventCard } from './components/EventCard';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LivePlayer } from './components/LivePlayer';
import { NewsCard } from './components/NewsCard';
import { PresentersDirectory } from './components/PresentersDirectory';
import { ProgrammeSchedule } from './components/ProgrammeSchedule';
import { SectionHeading } from './components/SectionHeading';
import { ContentState } from './components/ContentState';
import { StationProfile } from './components/StationProfile';
import { events, newsItems } from './data/homepage';

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <LivePlayer />
        <StationProfile />

        <PresentersDirectory />

        <ProgrammeSchedule />

        <section className="section-padding bg-mist" id="community" aria-labelledby="community-title">
          <div className="section-shell">
            <SectionHeading
              eyebrow="From the community"
              title="News & community"
              description="Station announcements and community updates will be shared here."
              id="community-title"
            />
            {newsItems.length > 0 ? (
              <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {newsItems.map((item) => (
                  <NewsCard key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <ContentState
                title="No updates to share just yet"
                description="Check back for confirmed station announcements and community stories."
              />
            )}
          </div>
        </section>

        <section className="section-padding bg-white" id="events" aria-labelledby="events-title">
          <div className="section-shell">
            <SectionHeading
              eyebrow="Together in the community"
              title="Events"
              description="Find station-approved community events and outside broadcasts."
              id="events-title"
            />
            {events.length > 0 ? (
              <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {events.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <ContentState
                title="No upcoming events listed"
                description="Confirmed event details will be posted here when available."
              />
            )}
          </div>
        </section>

        <AdvertisingSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
