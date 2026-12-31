import { CalendarDays, ChevronDown, Clock3, Radio } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  getProgrammesForDay,
  getScheduleStatus,
  scheduledProgrammes,
  stationTimeZone,
  weekDays,
  type ScheduledProgramme,
  type WeekDay,
} from '../data/programmes';
import { SectionHeading } from './SectionHeading';

function formatTimeRange(startTime: string, endTime: string): string {
  return `${startTime} – ${endTime}`;
}

function ProgrammeDetails({ programme }: { programme: ScheduledProgramme }) {
  return (
    <details className="group rounded-2xl border border-forest/10 bg-white">
      <summary className="flex min-h-24 cursor-pointer list-none items-center gap-4 rounded-2xl p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf sm:p-5 [&::-webkit-details-marker]:hidden">
        <span
          className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-mist text-leaf"
          aria-hidden="true"
        >
          {programme.imageUrl ? (
            <img className="h-full w-full object-cover" src={programme.imageUrl} alt="" loading="lazy" />
          ) : (
            <Radio size={25} strokeWidth={1.7} />
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-base font-bold leading-snug text-ink">
            {programme.name}
          </span>
          <span className="mt-1 flex items-center gap-1.5 text-sm font-semibold tabular-nums text-leaf">
            <Clock3 size={15} aria-hidden="true" />
            {formatTimeRange(programme.startTime, programme.endTime)}
          </span>
        </span>
        <ChevronDown
          className="shrink-0 text-muted transition-transform group-open:rotate-180"
          size={19}
          aria-hidden="true"
        />
      </summary>
      <div className="border-t border-forest/10 px-4 pb-5 pt-4 sm:px-5">
        <p className="text-sm leading-6 text-muted">{programme.description}</p>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-ink">Presenter</dt>
            <dd className="mt-1 text-muted">
              {programme.presenterNames.length > 0
                ? programme.presenterNames.join(', ')
                : 'Presenter details to be confirmed.'}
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
          <div>
            <dt className="font-semibold text-ink">Broadcast days</dt>
            <dd className="mt-1 text-muted">{programme.broadcastDays.join(', ')}</dd>
          </div>
        </dl>
        {programme.socialMediaLink && (
          <a
            className="mt-4 inline-flex min-h-11 items-center rounded-lg font-semibold text-leaf underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
            href={programme.socialMediaLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Programme social media
          </a>
        )}
      </div>
    </details>
  );
}

export function ProgrammeSchedule() {
  const [view, setView] = useState<'week' | 'day'>('week');
  const [selectedDay, setSelectedDay] = useState<WeekDay>('Monday');
  const [now, setNow] = useState<Date | null>(null);
  const scheduleStatus = now ? getScheduleStatus(now) : null;

  useEffect(() => {
    function updateClock() {
      const currentTime = new Date();
      const weekday = new Intl.DateTimeFormat('en-US', {
        timeZone: stationTimeZone,
        weekday: 'long',
      }).format(currentTime);
      setNow(currentTime);
      if (weekDays.includes(weekday as WeekDay)) {
        setSelectedDay(weekday as WeekDay);
      }
    }

    updateClock();
    const intervalId = window.setInterval(updateClock, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section
      className="section-padding bg-cream"
      id="schedule"
      aria-labelledby="schedule-title"
    >
      <div className="section-shell">
        <SectionHeading
          eyebrow="On air"
          title="Weekly programme schedule"
          description="A balanced mix of information, education, entertainment and community-oriented content. Browse the listed programmes by week or choose a day to see its timetable."
          id="schedule-title"
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <section className="rounded-3xl bg-forest p-5 text-white sm:p-6" aria-label="Scheduled now">
            <p className="eyebrow !text-leaf-bright">Scheduled now</p>
            {scheduleStatus?.current ? (
              <>
                <h3 className="mt-3 font-display text-xl font-bold">{scheduleStatus.current.name}</h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-white/75">
                  <Clock3 size={16} aria-hidden="true" />
                  {formatTimeRange(scheduleStatus.current.startTime, scheduleStatus.current.endTime)}
                </p>
              </>
            ) : (
              <p className="mt-3 text-sm leading-6 text-white/75">
                {scheduleStatus
                  ? 'No programme is listed for this time.'
                  : 'Checking the station schedule…'}
              </p>
            )}
          </section>

          <section className="rounded-3xl border border-forest/10 bg-white p-5 sm:p-6" aria-label="Next scheduled programme">
            <p className="eyebrow">Next scheduled</p>
            {scheduleStatus?.upcoming && scheduleStatus.upcomingDay ? (
              <>
                <h3 className="mt-3 font-display text-xl font-bold text-ink">
                  {scheduleStatus.upcoming.name}
                </h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                  <Clock3 size={16} aria-hidden="true" />
                  {scheduleStatus.upcomingIsToday ? 'Today' : scheduleStatus.upcomingDay}
                  {' · '}
                  {formatTimeRange(
                    scheduleStatus.upcoming.startTime,
                    scheduleStatus.upcoming.endTime,
                  )}
                </p>
              </>
            ) : (
              <p className="mt-3 text-sm leading-6 text-muted">
                {scheduleStatus
                  ? 'No upcoming programme is listed.'
                  : 'Checking the station schedule…'}
              </p>
            )}
          </section>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-xl border border-forest/10 bg-white p-1" aria-label="Schedule view">
            <button
              type="button"
              className={`min-h-11 rounded-lg px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf ${
                view === 'week' ? 'bg-forest text-white' : 'text-muted hover:bg-mist'
              }`}
              aria-pressed={view === 'week'}
              onClick={() => setView('week')}
            >
              Weekly
            </button>
            <button
              type="button"
              className={`min-h-11 rounded-lg px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf ${
                view === 'day' ? 'bg-forest text-white' : 'text-muted hover:bg-mist'
              }`}
              aria-pressed={view === 'day'}
              onClick={() => setView('day')}
            >
              Daily
            </button>
          </div>
          <p className="flex items-center gap-2 text-sm text-muted">
            <CalendarDays size={17} aria-hidden="true" />
            Africa/Johannesburg (SAST)
          </p>
        </div>

        {view === 'day' && (
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter schedule by day">
            {weekDays.map((day) => (
              <button
                key={day}
                type="button"
                className={`min-h-11 rounded-xl border px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf ${
                  selectedDay === day
                    ? 'border-forest bg-forest text-white'
                    : 'border-forest/15 bg-white text-ink hover:bg-mist'
                }`}
                aria-pressed={selectedDay === day}
                onClick={() => setSelectedDay(day)}
              >
                {day}
              </button>
            ))}
          </div>
        )}

        <p className="mt-5 text-sm leading-6 text-muted">
          Only the listed broadcast times are shown. Unlisted times have not been filled in.
        </p>

        {view === 'week' ? (
          <section className="mt-5" aria-labelledby="schedule-full-week">
            <h3 id="schedule-full-week" className="sr-only">All listed programmes this week</h3>
            <div className="grid items-start gap-3 md:grid-cols-2 xl:grid-cols-3">
              {scheduledProgrammes.map((programme) => (
                <ProgrammeDetails key={programme.id} programme={programme} />
              ))}
            </div>
          </section>
        ) : (
          <div className="mt-5 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
            <section
              className="rounded-3xl border border-forest/10 bg-white/70 p-4 sm:p-5"
              aria-labelledby={`schedule-${selectedDay.toLowerCase()}`}
            >
              <h3
                className="mb-4 flex items-center gap-2 font-display text-lg font-bold text-ink"
                id={`schedule-${selectedDay.toLowerCase()}`}
              >
                <CalendarDays size={19} className="text-leaf" aria-hidden="true" />
                {selectedDay}
              </h3>
              {getProgrammesForDay(selectedDay).length > 0 ? (
                <div className="space-y-3">
                  {getProgrammesForDay(selectedDay).map((programme) => (
                    <ProgrammeDetails key={programme.id} programme={programme} />
                  ))}
                </div>
              ) : (
                <p className="rounded-2xl bg-mist p-4 text-sm leading-6 text-muted">
                  No programmes are listed for this day.
                </p>
              )}
            </section>
          </div>
        )}

        <p className="sr-only" aria-live="polite">
          {scheduleStatus?.current
            ? `Scheduled now: ${scheduleStatus.current.name}.`
            : scheduleStatus
              ? 'No programme is listed for this time.'
              : 'Schedule status is being updated.'}
          {scheduleStatus?.upcoming && scheduleStatus.upcomingDay
            ? ` Next scheduled: ${scheduleStatus.upcoming.name}, ${scheduleStatus.upcomingDay} at ${scheduleStatus.upcoming.startTime}.`
            : ''}
        </p>

      </div>
    </section>
  );
}
