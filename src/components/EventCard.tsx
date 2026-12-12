import { CalendarDays, MapPin } from 'lucide-react';
import type { CommunityEvent } from '../types/content';

interface EventCardProps {
  event: CommunityEvent;
}

export function EventCard({ event }: EventCardProps) {
  return (
    <article className="rounded-3xl border border-forest/10 bg-white p-6 shadow-sm">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mist text-leaf">
        <CalendarDays size={24} aria-hidden="true" />
      </span>
      <h3 className="mt-5 font-display text-xl font-bold text-ink">{event.title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{event.description}</p>
      <div className="mt-5 space-y-2 text-sm text-muted">
        {event.startsAt && (
          <p className="flex items-center gap-2">
            <CalendarDays size={16} aria-hidden="true" />
            <time dateTime={event.startsAt}>{event.startsAt}</time>
          </p>
        )}
        {event.location && (
          <p className="flex items-center gap-2">
            <MapPin size={16} aria-hidden="true" />
            {event.location}
          </p>
        )}
      </div>
    </article>
  );
}
