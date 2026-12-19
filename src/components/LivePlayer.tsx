import {
  AlertCircle,
  ExternalLink,
  LoaderCircle,
  Pause,
  Play,
  Radio,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { zenoPlayerConfig } from '../config/zenoPlayer';
import { station } from '../data/station';

function isZenoHost(hostname: string) {
  return hostname === 'zeno.fm' || hostname.endsWith('.zeno.fm');
}

function getStreamUrl(url: string) {
  try {
    const source = new URL(url);
    if (
      source.protocol !== 'https:' ||
      source.hostname !== 'stream.zeno.fm' ||
      source.username ||
      source.password ||
      source.pathname === '/'
    ) {
      return null;
    }

    return source.href;
  } catch {
    return null;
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
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playbackState, setPlaybackState] = useState<'idle' | 'loading' | 'playing' | 'error'>(
    'idle',
  );
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const streamUrl = getStreamUrl(zenoPlayerConfig.streamUrl);
  const stationPageUrl = getStationPageUrl(zenoPlayerConfig.stationPageUrl);
  const providerAttributionUrl = getStationPageUrl(zenoPlayerConfig.providerAttributionUrl);
  const hasConfigurationError = streamUrl === null;
  const hasError = hasConfigurationError || playbackState === 'error';
  const isPlaying = playbackState === 'playing';
  const isLoading = playbackState === 'loading';

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume / 100;
    audioRef.current.muted = isMuted;
  }, [isMuted, volume]);

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio || !streamUrl) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    setPlaybackState('loading');
    try {
      await audio.play();
    } catch {
      setPlaybackState('error');
    }
  }

  const statusMessage = hasConfigurationError
    ? 'The configured stream is not a valid HTTPS Zeno.FM audio URL.'
    : playbackState === 'error'
      ? 'We could not play the stream. Check your connection or try again.'
      : isPlaying
        ? 'The stream is playing.'
        : isLoading
          ? 'Connecting to the stream…'
          : 'Ready to stream. Press play to start listening.';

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
          <div className="rounded-2xl bg-forest p-5 text-white shadow-card sm:p-7">
            {streamUrl && (
              <audio
                ref={audioRef}
                src={streamUrl}
                preload="none"
                aria-hidden="true"
                onPlay={() => setPlaybackState('loading')}
                onPlaying={() => setPlaybackState('playing')}
                onWaiting={() => setPlaybackState('loading')}
                onPause={() =>
                  setPlaybackState(audioRef.current?.error ? 'error' : 'idle')
                }
                onError={() => setPlaybackState('error')}
              />
            )}
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white/75">
                <Radio size={16} aria-hidden="true" />
                Online radio
              </span>
              <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white/80">
                {station.frequency}
              </span>
            </div>

            <div className="mt-7 flex items-center gap-4">
              <button
                type="button"
                className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-leaf-bright text-forest transition-colors hover:bg-white focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-50"
                onClick={togglePlayback}
                disabled={hasConfigurationError}
                aria-label={isPlaying || isLoading ? 'Pause stream' : 'Play stream'}
                aria-describedby="stream-status"
              >
                {isLoading ? (
                  <LoaderCircle className="animate-spin motion-reduce:animate-none" size={24} aria-hidden="true" />
                ) : isPlaying ? (
                  <Pause size={24} fill="currentColor" aria-hidden="true" />
                ) : (
                  <Play className="ml-1" size={24} fill="currentColor" aria-hidden="true" />
                )}
              </button>
              <div className="min-w-0">
                <p className="truncate font-display text-lg font-bold sm:text-xl">{station.name}</p>
                <p
                  id="stream-status"
                  className={`mt-1 flex min-h-6 items-center gap-2 text-sm ${
                    hasError ? 'font-semibold text-red-200' : 'text-white/70'
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {hasError && <AlertCircle size={16} aria-hidden="true" />}
                  {statusMessage}
                </p>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-3 border-t border-white/15 pt-5">
              <button
                type="button"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white focus-visible:outline-white"
                onClick={() => setIsMuted((muted) => !muted)}
                aria-label={isMuted ? 'Unmute stream' : 'Mute stream'}
                aria-pressed={isMuted}
                disabled={hasConfigurationError}
              >
                {isMuted ? (
                  <VolumeX size={20} aria-hidden="true" />
                ) : (
                  <Volume2 size={20} aria-hidden="true" />
                )}
              </button>
              <label className="flex min-w-0 flex-1 items-center gap-3 text-xs font-semibold text-white/75">
                <span>Volume</span>
                <input
                  className="h-2 min-w-0 flex-1 cursor-pointer accent-leaf-bright"
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={volume}
                  onChange={(event) => {
                    const nextVolume = Number(event.currentTarget.value);
                    setVolume(nextVolume);
                    setIsMuted(nextVolume === 0);
                  }}
                  aria-label="Stream volume"
                  aria-valuetext={`${volume}%`}
                  disabled={hasConfigurationError}
                />
              </label>
            </div>
          </div>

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
