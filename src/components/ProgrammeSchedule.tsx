import { CalendarDays, ChevronDown, Clock3, Radio } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  getProgrammesForDay,
  getProgrammeProgress,
  getScheduleStatus,
  stationTimeZone,
  weekDays,
  type ScheduledProgramme,
  type WeekDay,
} from '../data/programmes';
import { SectionHeading } from './SectionHeading';

function formatTimeRange(startTime: string, endTime: string): string {
  return `${startTime} – ${endTime}`;
}

function ProgrammeDetails({
  programme,
  isCurrent,
  isUpcoming,
  progress,
}: {
  programme: ScheduledProgramme;
  isCurrent: boolean;
  isUpcoming: boolean;
  progress: number;
}) {
  const confirmedDescription =
    programme.description && !programme.description.toLowerCase().includes('to be confirmed');
  const details = [
    { label: 'Presenter', value: programme.presenterNames.join(', ') },
    { label: 'Category', value: programme.category },
    { label: 'Genre', value: programme.genre },
    { label: 'Broadcast days', value: programme.broadcastDays.join(', ') },
  ].filter(({ value }) => value && !value.toLowerCase().includes('to be confirmed'));

  return (
    <details className={`group rounded-2xl border bg-white ${isCurrent ? 'border-leaf ring-2 ring-leaf/20' : 'border-forest/10'}`}>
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
          {(isCurrent || isUpcoming) && (
            <span
              className={`mt-1 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide ${
                isCurrent ? 'text-leaf' : 'text-muted'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${isCurrent ? 'bg-leaf' : 'bg-muted'}`}
                aria-hidden="true"
              />
              {isCurrent ? 'Scheduled now' : 'Next up'}
            </span>
          )}
          <span className="mt-1 flex items-center gap-1.5 text-sm font-semibold tabular-nums text-leaf">
            <Clock3 size={15} aria-hidden="true" />
            {formatTimeRange(programme.startTime, programme.endTime)}
          </span>
          {isCurrent && (
            <span className="mt-2 block max-w-xs">
              <span className="flex items-center justify-between text-xs font-semibold text-muted">
                <span>Scheduled now</span>
                <span>{progress}%</span>
              </span>
              <span
                className="mt-1 block h-2 overflow-hidden rounded-full bg-mist"
                role="progressbar"
                aria-label={`${programme.name} progress`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
              >
                <span className="block h-full rounded-full bg-leaf transition-[width]" style={{ width: `${progress}%` }} />
              </span>
            </span>
          )}
        </span>
        <ChevronDown
          className="shrink-0 text-muted transition-transform group-open:rotate-180"
          size={19}
          aria-hidden="true"
        />
      </summary>
      <div className="border-t border-forest/10 px-4 pb-5 pt-4 sm:px-5">
        {confirmedDescription && (
          <p className="text-sm leading-6 text-muted">{programme.description}</p>
        )}
        {details.length > 0 && (
          <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            {details.map(({ label, value }) => (
              <div key={label}>
                <dt className="font-semibold text-ink">{label}</dt>
                <dd className="mt-1 text-muted">{value}</dd>
              </div>
            ))}
          </dl>
        )}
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
  const [selectedDay, setSelectedDay] = useState<WeekDay>('Monday');
  const [hasSelectedDay, setHasSelectedDay] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const scheduleStatus = now ? getScheduleStatus(now) : null;
  const today = now
    ? new Intl.DateTimeFormat('en-US', { timeZone: stationTimeZone, weekday: 'long' })
      .format(now) as WeekDay
    : null;

  useEffect(() => {
    function updateClock() {
      const currentTime = new Date();
      const weekday = new Intl.DateTimeFormat('en-US', {
        timeZone: stationTimeZone,
        weekday: 'long',
      }).format(currentTime);
      setNow(currentTime);
      if (!hasSelectedDay && weekDays.includes(weekday as WeekDay)) {
        setSelectedDay(weekday as WeekDay);
      }
    }

    updateClock();
    const intervalId = window.setInterval(updateClock, 60_000);
    return () => window.clearInterval(intervalId);
  }, [hasSelectedDay]);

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
          description="Choose a day to browse its listed programmes in broadcast-time order. Presenter and programme details appear when confirmed."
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
          <h3 className="font-display text-lg font-bold text-ink">Browse by day</h3>
          <p className="flex items-center gap-2 text-sm text-muted">
            <CalendarDays size={17} aria-hidden="true" />
            Africa/Johannesburg (SAST)
          </p>
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter schedule by day">
          {weekDays.map((day) => (
            <button
              key={day}
              type="button"
              className={`min-h-11 shrink-0 rounded-xl border px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf ${
                selectedDay === day
                  ? 'border-forest bg-forest text-white'
                  : 'border-forest/15 bg-white text-ink hover:bg-mist'
              }`}
              aria-pressed={selectedDay === day}
              aria-label={today === day ? `${day}, today` : day}
              onClick={() => {
                setSelectedDay(day);
                setHasSelectedDay(true);
              }}
            >
              {day}
              {today === day && (
                <span className="ml-1 text-xs font-normal opacity-80">Today</span>
              )}
            </button>
          ))}
        </div>

        <p className="mt-5 text-sm leading-6 text-muted">
          Only the listed broadcast times are shown. Unlisted times have not been filled in.
        </p>

        <section
          className="mt-5"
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
            <div className="grid items-start gap-3 md:grid-cols-2 xl:grid-cols-3">
              {getProgrammesForDay(selectedDay).map((programme) => {
                const isCurrent = scheduleStatus?.current?.id === programme.id;
                const isUpcoming =
                  selectedDay === today &&
                  scheduleStatus?.upcomingIsToday === true &&
                  scheduleStatus.upcoming?.id === programme.id;
                return (
                  <ProgrammeDetails
                    key={programme.id}
                    programme={programme}
                    isCurrent={isCurrent}
                    isUpcoming={isUpcoming}
                    progress={isCurrent && now ? getProgrammeProgress(programme, now) : 0}
                  />
                );
              })}
            </div>
          ) : (
            <p className="rounded-2xl bg-white p-4 text-sm leading-6 text-muted">
              No programmes are listed for this day.
            </p>
          )}
        </section>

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
