import {
  AlertCircle,
  ExternalLink,
  LoaderCircle,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { zenoPlayerConfig } from '../config/zenoPlayer';
import { getScheduleStatus, type ScheduleStatus } from '../data/programmes';

function getStreamUrl(url: string): string | null {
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

function getZenoPageUrl(url: string): string | null {
  try {
    const parsedUrl = new URL(url);
    const isZenoHost =
      parsedUrl.hostname === 'zeno.fm' || parsedUrl.hostname.endsWith('.zeno.fm');
    return parsedUrl.protocol === 'https:' &&
      isZenoHost &&
      !parsedUrl.username &&
      !parsedUrl.password
      ? parsedUrl.href
      : null;
  } catch {
    return null;
  }
}

export function ListenProviderLinks() {
  const stationPageUrl = getZenoPageUrl(zenoPlayerConfig.stationPageUrl);
  const providerAttributionUrl = getZenoPageUrl(zenoPlayerConfig.providerAttributionUrl);

  return (
    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {stationPageUrl ? (
        <a
          className="inline-flex min-h-11 items-center gap-2 rounded-lg font-semibold text-leaf underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
          href={stationPageUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open the station on Zeno.FM
          <ExternalLink size={16} aria-hidden="true" />
        </a>
      ) : (
        <p className="py-3 text-muted">The official Zeno.FM station page link has not been configured yet.</p>
      )}
      {providerAttributionUrl && (
        <a
          className="inline-flex min-h-11 items-center rounded-lg text-muted underline underline-offset-4 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
          href={providerAttributionUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          A Zeno.FM Station
        </a>
      )}
    </div>
  );
}

export function useLivePlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playbackState, setPlaybackState] = useState<'idle' | 'loading' | 'playing' | 'error'>(
    'idle',
  );
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [scheduleStatus, setScheduleStatus] = useState<ScheduleStatus | null>(null);
  const streamUrl = getStreamUrl(zenoPlayerConfig.streamUrl);
  const hasConfigurationError = streamUrl === null;
  const hasError = hasConfigurationError || playbackState === 'error';
  const isPlaying = playbackState === 'playing';
  const isLoading = playbackState === 'loading';

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume / 100;
    audioRef.current.muted = isMuted;
  }, [isMuted, volume]);

  useEffect(() => {
    function updateSchedule() {
      setScheduleStatus(getScheduleStatus(new Date()));
    }

    updateSchedule();
    const intervalId = window.setInterval(updateSchedule, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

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

  return {
    audioRef,
    streamUrl,
    isPlaying,
    isLoading,
    hasConfigurationError,
    hasError,
    statusMessage,
    currentShowName: scheduleStatus?.current?.name ?? 'Nzhelele FM 103.0',
    volume,
    isMuted,
    setVolume,
    setIsMuted,
    togglePlayback,
    setPlaybackState,
  };
}

type LivePlayerState = ReturnType<typeof useLivePlayer>;

export function LivePlayer({ player }: { player: LivePlayerState }) {
  return (
    <aside className="player-dock" aria-label="Station audio player">
        {player.streamUrl && (
          <audio
            ref={player.audioRef}
            src={player.streamUrl}
            controls
            preload="none"
            className="player-audio-fallback"
            aria-label="Nzhelele FM live audio stream"
            onPlay={() => player.setPlaybackState('loading')}
            onPlaying={() => player.setPlaybackState('playing')}
            onWaiting={() => player.setPlaybackState('loading')}
            onPause={() =>
              player.setPlaybackState(player.audioRef.current?.error ? 'error' : 'idle')
            }
            onError={() => player.setPlaybackState('error')}
          />
        )}
        <div className="player-dock-inner">
          <button
            type="button"
            className="player-button"
            onClick={player.togglePlayback}
            disabled={player.hasConfigurationError}
            aria-label={player.isPlaying || player.isLoading ? 'Pause stream' : 'Play stream'}
            aria-describedby="player-status"
          >
            {player.isLoading ? (
              <LoaderCircle className="animate-spin motion-reduce:animate-none" size={20} aria-hidden="true" />
            ) : player.isPlaying ? (
              <Pause size={20} fill="currentColor" aria-hidden="true" />
            ) : (
              <Play size={20} fill="currentColor" aria-hidden="true" />
            )}
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-white">{player.currentShowName}</p>
            <p
              id="player-status"
              className={`sr-only ${player.hasError ? 'text-red-200' : ''}`}
              role="status"
              aria-live="polite"
            >
              {player.statusMessage}
            </p>
            {player.hasError && (
              <p className="truncate text-xs font-semibold text-red-200" aria-hidden="true">
                <AlertCircle className="mr-1 inline" size={14} aria-hidden="true" />
                {player.statusMessage}
              </p>
            )}
          </div>
          <button
            type="button"
            className="player-volume-button"
            onClick={() => player.setIsMuted((muted) => !muted)}
            aria-label={player.isMuted ? 'Unmute stream' : 'Mute stream'}
            aria-pressed={player.isMuted}
            disabled={player.hasConfigurationError}
          >
            {player.isMuted ? <VolumeX size={19} aria-hidden="true" /> : <Volume2 size={19} aria-hidden="true" />}
          </button>
          <label className="player-volume">
            <span className="sr-only">Stream volume</span>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={player.volume}
              onChange={(event) => {
                const nextVolume = Number(event.currentTarget.value);
                player.setVolume(nextVolume);
                player.setIsMuted(nextVolume === 0);
              }}
              aria-label="Stream volume"
              aria-valuetext={`${player.volume}%`}
              disabled={player.hasConfigurationError}
            />
          </label>
        </div>
    </aside>
  );
}
