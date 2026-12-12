import { CalendarDays, Newspaper } from 'lucide-react';
import type { NewsItem } from '../types/content';

interface NewsCardProps {
  item: NewsItem;
}

export function NewsCard({ item }: NewsCardProps) {
  return (
    <article className="content-card">
      {item.imageUrl ? (
        <img className="content-card-image" src={item.imageUrl} alt="" loading="lazy" />
      ) : (
        <div className="content-card-art" aria-hidden="true">
          <Newspaper size={30} />
        </div>
      )}
      <div className="p-6">
        {item.publishedAt && (
          <p className="flex items-center gap-2 text-xs font-semibold text-muted">
            <CalendarDays size={15} aria-hidden="true" />
            <time dateTime={item.publishedAt}>{item.publishedAt}</time>
          </p>
        )}
        <h3 className="mt-3 font-display text-xl font-bold text-ink">{item.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{item.excerpt}</p>
      </div>
    </article>
  );
}
