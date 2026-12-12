import { AlertCircle, ExternalLink, LoaderCircle, Radio, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { zenoPlayerConfig } from '../config/zenoPlayer';
import { station } from '../data/station';

function isZenoHost(hostname: string) {
  return hostname === 'zeno.fm' || hostname.endsWith('.zeno.fm');
}

type PlayerSourceResult =
  | { source: string; issue: null }
  | { source: null; issue: 'missing' | 'invalid' | 'autoplay' };

function getPlayerSource(embedCode: string): PlayerSourceResult {
  if (!embedCode.trim()) return { source: null, issue: 'missing' };

  const parsedEmbed = new DOMParser().parseFromString(embedCode, 'text/html');
  const frames = parsedEmbed.querySelectorAll('iframe[src]');

  if (frames.length !== 1) return { source: null, issue: 'invalid' };

  const rawSource = frames[0].getAttribute('src')?.trim();
  if (!rawSource) return { source: null, issue: 'invalid' };

  try {
    const source = new URL(rawSource.startsWith('//') ? `https:${rawSource}` : rawSource);
    if (
      source.protocol !== 'https:' ||
      !isZenoHost(source.hostname) ||
      source.username ||
      source.password
    ) {
      return { source: null, issue: 'invalid' };
    }

    if (['1', 'true', 'yes'].includes(source.searchParams.get('autoplay')?.toLowerCase() ?? '')) {
      return { source: null, issue: 'autoplay' };
    }

    return { source: source.href, issue: null };
  } catch {
    return { source: null, issue: 'invalid' };
  }
}

function getStationPageUrl(url: string) {
  if (!url.trim()) return null;

  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === 'https:' &&
      isZenoHost(parsedUrl.hostname) &&
      !parsedUrl.username &&
      !parsedUrl.password
      ? parsedUrl.href
      : null;
  } catch {
    return null;
  }
}

export function LivePlayer() {
  const [isPlayerLoaded, setIsPlayerLoaded] = useState(false);
  const [hasPlayerError, setHasPlayerError] = useState(false);
  const { source, issue } = getPlayerSource(zenoPlayerConfig.embedCode);
  const stationPageUrl = getStationPageUrl(zenoPlayerConfig.stationPageUrl);
  const providerAttributionUrl = getStationPageUrl(zenoPlayerConfig.providerAttributionUrl);
  const hasConfigurationError = issue !== null;
  const hasError = hasConfigurationError || hasPlayerError;

  const statusMessage = hasConfigurationError
    ? issue === 'missing'
      ? 'The official Zeno.FM player has not been configured yet.'
      : issue === 'autoplay'
        ? 'The embed is set to autoplay. Use the non-autoplay embed code from Zeno Tools.'
        : 'The embed code is not a valid HTTPS Zeno.FM player. Check the code from Zeno Tools.'
    : hasPlayerError
      ? 'We could not load the official player. Please refresh the page or use the station page on Zeno.FM.'
      : isPlayerLoaded
        ? 'The player is ready. Use its controls to start listening.'
        : 'Loading the official Zeno.FM player…';

  return (
    <section id="listen" className="relative z-10 -mt-2 px-5 pb-8 sm:px-8" aria-labelledby="listen-title">
      <div className="mx-auto grid max-w-7xl gap-7 rounded-[2rem] bg-white p-6 shadow-card sm:p-9 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-center">
        <div>
          <span className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-mist text-leaf">
            <Radio size={28} aria-hidden="true" />
          </span>
          <p className="eyebrow">Listen to the station</p>
          <h2 id="listen-title" className="mt-1 font-display text-2xl font-extrabold text-ink">
            Listen live
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted sm:text-base">
            Listen to {station.name} online using the official Zeno.FM player.
          </p>
          <p className="mt-3 text-sm text-muted">Station frequency: {station.frequency}</p>
        </div>

        <div className="min-w-0">
          {source ? (
            <iframe
              className="live-player-frame"
              src={source}
              title={`Official Zeno.FM live player for ${station.name}`}
              allow="encrypted-media; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              aria-describedby="stream-status"
              onLoad={() => setIsPlayerLoaded(true)}
              onError={() => setHasPlayerError(true)}
            />
          ) : (
            <div className="live-player-frame grid place-items-center rounded-2xl border border-dashed border-forest/20 bg-mist p-6 text-center">
              <p className="max-w-sm text-sm leading-6 text-muted">
                The official player will appear here once its Zeno Tools embed code is configured.
              </p>
            </div>
          )}

          <p
            id="stream-status"
            className={`mt-4 flex min-h-10 items-center gap-2 text-sm ${
              hasError ? 'font-semibold text-red-700' : 'text-muted'
            }`}
            role="status"
            aria-live="polite"
          >
            {hasError ? (
              <AlertCircle className="shrink-0" size={17} aria-hidden="true" />
            ) : isPlayerLoaded ? (
              <Volume2 className="shrink-0 text-leaf" size={17} aria-hidden="true" />
            ) : (
              <LoaderCircle
                className="shrink-0 animate-spin text-leaf motion-reduce:animate-none"
                size={17}
                aria-hidden="true"
              />
            )}
            {statusMessage}
          </p>

          {stationPageUrl ? (
            <a
              className="mt-2 flex min-h-11 w-fit items-center gap-2 rounded-lg text-sm font-semibold text-leaf underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
              href={stationPageUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open the station on Zeno.FM
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          ) : (
            <p className="mt-2 text-xs text-muted">
              The official Zeno.FM station page link has not been configured yet.
            </p>
          )}

          {providerAttributionUrl && (
            <a
              className="mt-1 inline-flex min-h-11 items-center rounded-lg text-sm text-muted underline underline-offset-4 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
              href={providerAttributionUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              A Zeno.FM Station
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
