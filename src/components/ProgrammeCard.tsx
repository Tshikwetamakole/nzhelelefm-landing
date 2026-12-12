import { Clock3, Radio } from 'lucide-react';
import type { Programme } from '../types/content';

interface ProgrammeCardProps {
  programme: Programme;
}

export function ProgrammeCard({ programme }: ProgrammeCardProps) {
  return (
    <article className="content-card">
      {programme.imageUrl ? (
        <img className="content-card-image" src={programme.imageUrl} alt="" loading="lazy" />
      ) : (
        <div className="content-card-art" aria-hidden="true">
          <Radio size={30} />
        </div>
      )}
      <div className="p-6">
        <h3 className="font-display text-xl font-bold text-ink">{programme.title}</h3>
        {programme.broadcastTime && (
          <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-leaf">
            <Clock3 size={16} aria-hidden="true" />
            {programme.broadcastTime}
          </p>
        )}
        <p className="mt-3 text-sm leading-6 text-muted">{programme.description}</p>
      </div>
    </article>
  );
}
