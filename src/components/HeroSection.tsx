import { ArrowRight, Clock3, LoaderCircle, MessageCircle, Pause, Play, Radio } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getScheduleStatus, type ScheduleStatus } from '../data/programmes';
import { getStudioWhatsappUrl, station } from '../data/station';
import { ButtonLink } from './ButtonLink';

function formatTimeRange(startTime: string, endTime: string): string {
  return `${startTime} – ${endTime}`;
}

interface HeroSectionProps {
  onTogglePlayback: () => void;
  isPlaying: boolean;
  isLoading: boolean;
  hasConfigurationError: boolean;
}

export function HeroSection({
  onTogglePlayback,
  isPlaying,
  isLoading,
  hasConfigurationError,
}: HeroSectionProps) {
  const [scheduleStatus, setScheduleStatus] = useState<ScheduleStatus | null>(null);

  useEffect(() => {
    function updateSchedule() {
      setScheduleStatus(getScheduleStatus(new Date()));
    }

    updateSchedule();
    const intervalId = window.setInterval(updateSchedule, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden bg-forest text-white">
      <div className="hero-glow" aria-hidden="true" />
      <div className="section-shell relative grid min-h-[610px] items-center gap-12 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white/85">
            <span className="h-2 w-2 rounded-full bg-leaf-bright" />
            Community radio · {station.frequency}
          </p>
          <h1 className="mt-7 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            A community voice,
            <span className="mt-2 block text-leaf-bright">close to the heart.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
            A trusted community broadcasting platform for information, education, entertainment and local voices in the Nzhelele Valley and surrounding communities.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/listen/" aria-label="Listen live to Nzhelele FM 103.0 Community Radio">
              Listen live
              <ArrowRight size={18} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/schedule/" variant="secondary">
              Explore programmes
              <ArrowRight size={17} aria-hidden="true" />
            </ButtonLink>
            <a
              href={getStudioWhatsappUrl('Hello, I would like to send a news tip.')}
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary"
            >
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp the studio
            </a>
          </div>
          <section className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-4 sm:p-5" aria-labelledby="on-air-title">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <p className="eyebrow !text-leaf-bright">On the schedule now</p>
                <h2 id="on-air-title" className="mt-2 font-display text-xl font-bold">
                  {scheduleStatus
                    ? scheduleStatus.current?.name ?? 'No programme is listed right now'
                    : 'Checking the schedule…'}
                </h2>
                {scheduleStatus?.current && (
                  <>
                    <p className="mt-1 flex items-center gap-2 text-sm text-white/75">
                      <Clock3 size={15} aria-hidden="true" />
                      {formatTimeRange(scheduleStatus.current.startTime, scheduleStatus.current.endTime)}
                    </p>
                    {scheduleStatus.current.presenterNames.length > 0 && (
                      <p className="mt-1 text-sm text-white/75">
                        Presenter: {scheduleStatus.current.presenterNames.join(', ')}
                      </p>
                    )}
                  </>
                )}
              </div>
              <button
                type="button"
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-leaf-bright text-forest transition-colors hover:bg-white focus-visible:outline-white"
                onClick={onTogglePlayback}
                disabled={hasConfigurationError}
                aria-label={isPlaying || isLoading ? 'Pause live stream' : 'Play live stream'}
              >
                {isLoading ? (
                  <LoaderCircle className="animate-spin motion-reduce:animate-none" size={21} aria-hidden="true" />
                ) : isPlaying ? (
                  <Pause size={21} fill="currentColor" aria-hidden="true" />
                ) : (
                  <Play size={21} fill="currentColor" aria-hidden="true" />
                )}
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-white/15 pt-3">
              <p className="text-sm text-white/80">
                <span className="font-bold text-white">Next up: </span>
                {scheduleStatus?.upcoming && scheduleStatus.upcomingDay
                  ? `${scheduleStatus.upcoming.name} · ${
                    scheduleStatus.upcomingIsToday ? 'Today' : scheduleStatus.upcomingDay
                  } ${formatTimeRange(scheduleStatus.upcoming.startTime, scheduleStatus.upcoming.endTime)}`
                  : scheduleStatus
                    ? 'No upcoming programme is listed.'
                    : 'Schedule details are loading.'}
              </p>
              <a
                href={getStudioWhatsappUrl('Hello, I would like to request a song.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-leaf-bright underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-bright"
              >
                <MessageCircle size={16} aria-hidden="true" />
                Request a song
              </a>
            </div>
          </section>
          <p className="mt-8 text-sm font-medium text-white/55">{station.tagline}</p>
        </div>

        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="absolute -inset-5 rounded-[2.5rem] border border-white/10" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white p-3 shadow-2xl shadow-black/30 sm:p-4">
            <img
              src={station.heroImagePath}
              srcSet={station.heroImageSrcSet}
              sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1279px) 42vw, 560px"
              alt="Nzhelele FM studio with its broadcast console and headphones"
              width="1366"
              height="768"
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full rounded-2xl object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-forest-soft px-5 py-4 shadow-xl sm:flex">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-leaf-bright text-forest">
              <Radio size={23} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs text-white/60">Tune in</span>
              <span className="block font-display font-bold">{station.frequency}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
