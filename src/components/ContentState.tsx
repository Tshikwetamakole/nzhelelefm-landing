import { LoaderCircle, Radio } from 'lucide-react';

interface ContentStateProps {
  title: string;
  description: string;
  status?: 'empty' | 'loading';
}

export function ContentState({ title, description, status = 'empty' }: ContentStateProps) {
  const isLoading = status === 'loading';

  return (
    <div
      className="mt-10 flex min-h-44 flex-col items-center justify-center rounded-3xl border border-dashed border-forest/15 bg-white/70 px-6 py-10 text-center"
      aria-busy={isLoading}
      role={isLoading ? 'status' : undefined}
    >
      {isLoading ? (
        <LoaderCircle className="h-7 w-7 animate-spin text-leaf motion-reduce:animate-none" aria-hidden="true" />
      ) : (
        <Radio className="h-7 w-7 text-leaf" aria-hidden="true" />
      )}
      <h3 className="mt-4 font-display text-lg font-bold text-ink">{title}</h3>
      <p className="mt-2 max-w-lg text-sm leading-6 text-muted">{description}</p>
    </div>
  );
}
