import React, { useEffect, useRef, useState, useCallback } from 'react';
import Hls from 'hls.js';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  SkipForward,
  Sliders,
  AlertTriangle,
  PictureInPicture2,
} from 'lucide-react';
import type { BoxSettings, PlaybackTarget } from '../types';

interface ViaTvNativeBridge {
  isPipSupported?: () => boolean;
  setPlaying?: (playing: boolean) => void;
  enterPip?: () => void;
}

function getNativeBridge(): ViaTvNativeBridge | undefined {
  return (window as Window & { ViaTVNative?: ViaTvNativeBridge }).ViaTVNative;
}

interface VideoPlayerProps {
  target: PlaybackTarget;
  settings: BoxSettings;
  initialTime?: number;
  onClose: () => void;
  onSaveProgress: (seconds: number, duration: number) => void;
  onPrevChannel?: () => void;
  onNextChannel?: () => void;
  onNextEpisode?: () => void;
  hasNextEpisode?: boolean;
}

interface QualityOption {
  index: number;
  label: string;
  height: number;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function VideoPlayer({
  target,
  settings,
  initialTime = 0,
  onClose,
  onSaveProgress,
  onPrevChannel,
  onNextChannel,
  onNextEpisode,
  hasNextEpisode = false,
}: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const retryCountRef = useRef(0);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isBuffering, setIsBuffering] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [qualities, setQualities] = useState<QualityOption[]>([]);
  const [selectedQuality, setSelectedQuality] = useState<number>(-1);
  const [showQualityMenu, setShowQualityMenu] = useState(false);
  const [isAudioOnly, setIsAudioOnly] = useState(false);
  const [isInPip, setIsInPip] = useState(false);

  const nativePipSupported = Boolean(getNativeBridge()?.isPipSupported?.());
  const browserPipSupported =
    typeof document !== 'undefined' &&
    Boolean(
      (document as Document & { pictureInPictureEnabled?: boolean })
        .pictureInPictureEnabled
    );
  const canPip = nativePipSupported || browserPipSupported;

  const wakeControls = useCallback(() => {
    setShowControls(true);
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setShowControls(false);
      setShowQualityMenu(false);
    }, 4500);
  }, []);

  const loadStream = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    setErrorMessage(null);
    setIsBuffering(true);
    setQualities([]);
    setSelectedQuality(-1);
    retryCountRef.current = 0;

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    const url = target.streamUrl;

    if (target.isHls && Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
        capLevelToPlayerSize: true,
        maxBufferLength: settings.lowBufferMode ? 12 : 30,
        maxMaxBufferLength: settings.lowBufferMode ? 20 : 60,
        maxBufferSize: settings.lowBufferMode ? 20 * 1000 * 1000 : 60 * 1000 * 1000,
        backBufferLength: settings.lowBufferMode ? 10 : 30,
      });

      hlsRef.current = hls;
      hls.loadSource(url);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, (_event, data) => {
        const mapped: QualityOption[] = data.levels
          .map((lvl, idx) => ({
            index: idx,
            height: lvl.height || 0,
            label: lvl.height
              ? `${lvl.height}p${lvl.height <= 360 ? ' (Ahorro)' : ''}`
              : `Nivel ${idx + 1}`,
          }))
          .sort((a, b) => a.height - b.height);

        setQualities(mapped);

        if (mapped.length > 0 && settings.defaultQuality !== 'auto') {
          const maxDesired = settings.defaultQuality === 'eco' ? 360 : 480;
          const matching = mapped.filter((q) => q.height > 0 && q.height <= maxDesired);
          const chosen = matching.length > 0 ? matching[matching.length - 1] : mapped[0];
          hls.currentLevel = chosen.index;
          setSelectedQuality(chosen.index);
        }

        if (target.type === 'episode' && initialTime > 5) {
          video.currentTime = initialTime;
        }

        video.play().catch(() => {
          setIsPlaying(false);
        });
      });

      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (!data.fatal) return;
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR && retryCountRef.current < 1) {
          retryCountRef.current += 1;
          hls.startLoad();
          return;
        }
        if (data.type === Hls.ErrorTypes.MEDIA_ERROR && retryCountRef.current < 1) {
          retryCountRef.current += 1;
          hls.recoverMediaError();
          return;
        }
        setIsBuffering(false);
        setErrorMessage(
          'No se pudo reproducir la señal. El servidor puede estar saturado, bloqueado por CORS o fuera de línea.'
        );
      });
    } else if (target.isHls && video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = url;
      video.addEventListener(
        'loadedmetadata',
        () => {
          if (target.type === 'episode' && initialTime > 5) {
            video.currentTime = initialTime;
          }
          video.play().catch(() => setIsPlaying(false));
        },
        { once: true }
      );
    } else {
      video.src = url;
      video.addEventListener(
        'loadedmetadata',
        () => {
          if (target.type === 'episode' && initialTime > 5) {
            video.currentTime = initialTime;
          }
          setIsAudioOnly(video.videoWidth === 0);
          video.play().catch(() => setIsPlaying(false));
        },
        { once: true }
      );
    }
  }, [target, settings.lowBufferMode, settings.defaultQuality, initialTime]);

  useEffect(() => {
    loadStream();
    wakeControls();

    return () => {
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [loadStream, wakeControls]);

  const handleClose = useCallback(() => {
    const video = videoRef.current;
    if (video && target.type === 'episode') {
      onSaveProgress(video.currentTime, video.duration || 0);
    } else if (target.type === 'channel') {
      onSaveProgress(0, 0);
    }
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.removeAttribute('src');
      videoRef.current.load();
    }
    getNativeBridge()?.setPlaying?.(false);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    }
    onClose();
  }, [onClose, onSaveProgress, target.type]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => undefined);
    } else {
      video.pause();
    }
    wakeControls();
  }, [wakeControls]);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
    wakeControls();
  }, [wakeControls]);

  const toggleFullscreen = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen().catch(() => undefined);
    } else {
      document.exitFullscreen().catch(() => undefined);
    }
    wakeControls();
  }, [wakeControls]);

  const handleTogglePip = useCallback(() => {
    const bridge = getNativeBridge();
    if (bridge?.isPipSupported?.()) {
      bridge.setPlaying?.(true);
      bridge.enterPip?.();
      return;
    }
    const video = videoRef.current as
      | (HTMLVideoElement & {
          requestPictureInPicture?: () => Promise<unknown>;
        })
      | null;
    const doc = document as Document & {
      pictureInPictureElement?: Element | null;
      exitPictureInPicture?: () => Promise<void>;
    };
    if (doc.pictureInPictureElement && doc.exitPictureInPicture) {
      doc.exitPictureInPicture().catch(() => undefined);
      return;
    }
    if (video?.requestPictureInPicture) {
      video.requestPictureInPicture().catch(() => undefined);
    }
  }, []);

  useEffect(() => {
    const bridge = getNativeBridge();
    bridge?.setPlaying?.(isPlaying && !errorMessage);
    return () => {
      bridge?.setPlaying?.(false);
    };
  }, [errorMessage, isPlaying]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    const onNativePip = (event: Event) => {
      const custom = event as CustomEvent<{ active?: boolean }>;
      setIsInPip(Boolean(custom.detail?.active));
    };
    const video = videoRef.current;
    const onEnterPip = () => setIsInPip(true);
    const onLeavePip = () => setIsInPip(false);

    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('viatv-pip-change', onNativePip);
    video?.addEventListener('enterpictureinpicture', onEnterPip);
    video?.addEventListener('leavepictureinpicture', onLeavePip);

    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('viatv-pip-change', onNativePip);
      video?.removeEventListener('enterpictureinpicture', onEnterPip);
      video?.removeEventListener('leavepictureinpicture', onLeavePip);
    };
  }, []);

  // Controles de teclado / control remoto BoxTV dentro del reproductor
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea') return;

      wakeControls();

      if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === ' ' || e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        togglePlay();
        return;
      }

      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
        return;
      }

      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleMute();
        return;
      }

      const video = videoRef.current;
      if (!video) return;

      if (e.key === 'ArrowLeft') {
        if (target.type === 'channel' && onPrevChannel) {
          e.preventDefault();
          onPrevChannel();
        } else if (target.type === 'episode') {
          e.preventDefault();
          video.currentTime = Math.max(0, video.currentTime - 10);
        }
      } else if (e.key === 'ArrowRight') {
        if (target.type === 'channel' && onNextChannel) {
          e.preventDefault();
          onNextChannel();
        } else if (target.type === 'episode') {
          e.preventDefault();
          video.currentTime = Math.min(video.duration || Infinity, video.currentTime + 10);
        }
      } else if (e.key === 'PageUp' && target.type === 'channel' && onNextChannel) {
        e.preventDefault();
        onNextChannel();
      } else if (e.key === 'PageDown' && target.type === 'channel' && onPrevChannel) {
        e.preventDefault();
        onPrevChannel();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleClose,
    onNextChannel,
    onPrevChannel,
    target.type,
    toggleFullscreen,
    toggleMute,
    togglePlay,
    wakeControls,
  ]);

  const handleQualityChange = (levelIndex: number) => {
    setSelectedQuality(levelIndex);
    if (hlsRef.current) {
      hlsRef.current.currentLevel = levelIndex;
    }
    setShowQualityMenu(false);
  };

  const handleForceEcoQuality = () => {
    if (hlsRef.current && qualities.length > 0) {
      const lowest = qualities[0];
      hlsRef.current.currentLevel = lowest.index;
      setSelectedQuality(lowest.index);
    }
    loadStream();
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={wakeControls}
      onClick={wakeControls}
      role="dialog"
      aria-label={`Reproduciendo ${target.title}`}
      className="fixed inset-0 z-50 bg-black flex flex-col justify-between select-none"
    >
      <video
        ref={videoRef}
        className="w-full h-full object-contain bg-black"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onWaiting={() => setIsBuffering(true)}
        onPlaying={() => {
          setIsBuffering(false);
          setErrorMessage(null);
          const v = videoRef.current;
          if (v) setIsAudioOnly(v.videoWidth === 0);
        }}
        onCanPlay={() => setIsBuffering(false)}
        onTimeUpdate={() => {
          const v = videoRef.current;
          if (!v) return;
          setCurrentTime(v.currentTime);
          setDuration(v.duration || 0);
        }}
        onEnded={() => {
          if (target.type === 'episode') {
            onSaveProgress(0, duration);
            if (settings.autoplayNextEpisode && hasNextEpisode && onNextEpisode) {
              onNextEpisode();
            }
          }
        }}
        onError={() => {
          if (!target.isHls) {
            setIsBuffering(false);
            const isMixedContent =
              window.location.protocol === 'https:' &&
              target.streamUrl.startsWith('http://');
            setErrorMessage(
              isMixedContent
                ? 'Este enlace usa HTTP sin cifrado (http://) y el navegador web lo bloquea por seguridad en páginas HTTPS. En un APK de Android TV funcionará normalmente.'
                : 'No se pudo cargar la señal de audio o video.'
            );
          }
        }}
      />

      {isAudioOnly && !isBuffering && !errorMessage && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-[#111827]/95 border border-slate-700 rounded-xl px-8 py-6 text-center space-y-2 max-w-md mx-4">
            <Volume2 className="w-8 h-8 text-amber-400 mx-auto" />
            <p className="font-display text-lg font-semibold text-white">
              {target.title}
            </p>
            <p className="text-xs text-slate-400">
              Emisión de radio / audio en directo
            </p>
          </div>
        </div>
      )}

      {/* Indicador de carga limpio sin animaciones pesadas */}
      {isBuffering && !errorMessage && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-[#0B0F17]/90 border border-slate-700 px-5 py-3 rounded-lg text-sm font-medium text-slate-100">
            Cargando señal...
          </div>
        </div>
      )}

      {/* Estado de error recuperable */}
      {errorMessage && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/85 p-6">
          <div className="max-w-md w-full bg-[#111827] border border-slate-700 rounded-xl p-6 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="font-display text-lg font-semibold text-white">
                  Señal interrumpida
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">{errorMessage}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                onClick={loadStream}
                className="tv-focusable inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-sm font-semibold whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                Reintentar
              </button>
              {qualities.length > 0 && (
                <button
                  type="button"
                  onClick={handleForceEcoQuality}
                  className="tv-focusable px-4 py-2 rounded-lg bg-slate-800 text-slate-100 text-sm font-medium whitespace-nowrap"
                >
                  Probar en baja calidad
                </button>
              )}
              {target.type === 'channel' && onNextChannel && (
                <button
                  type="button"
                  onClick={onNextChannel}
                  className="tv-focusable px-4 py-2 rounded-lg bg-slate-800 text-slate-100 text-sm font-medium whitespace-nowrap"
                >
                  Siguiente canal
                </button>
              )}
              <button
                type="button"
                onClick={handleClose}
                className="tv-focusable px-4 py-2 rounded-lg border border-slate-700 text-slate-300 text-sm font-medium whitespace-nowrap"
              >
                Volver
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Barra superior OSD (oculta automáticamente en ventana flotante PiP) */}
      {!isInPip && (
        <div
          className={`absolute top-0 inset-x-0 bg-gradient-to-b from-black/85 via-black/45 to-transparent p-4 md:p-6 flex items-center justify-between gap-4 ${
            showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={handleClose}
            className="tv-focusable inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900/90 border border-slate-700 text-sm font-medium text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver
          </button>
          <div className="min-w-0">
            <h2 className="font-display text-lg md:text-xl font-semibold text-white truncate">
              {target.title}
            </h2>
            <p className="text-xs md:text-sm text-slate-300 truncate">{target.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {qualities.length > 0 && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowQualityMenu((v) => !v)}
                className="tv-focusable inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/90 border border-slate-700 text-xs md:text-sm font-medium text-slate-100 hover:bg-slate-800 whitespace-nowrap"
              >
                <Sliders className="w-4 h-4 text-amber-400" />
                {selectedQuality === -1
                  ? 'Calidad: Auto'
                  : `Calidad: ${qualities.find((q) => q.index === selectedQuality)?.label ?? 'Manual'}`}
              </button>

              {showQualityMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-[#111827] border border-slate-700 rounded-lg p-1.5 space-y-1 z-20">
                  <button
                    type="button"
                    onClick={() => handleQualityChange(-1)}
                    className={`w-full text-left px-3 py-2 rounded text-xs font-medium ${
                      selectedQuality === -1
                        ? 'bg-amber-500 text-slate-950 font-semibold'
                        : 'text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    Automática (Adaptativa)
                  </button>
                  {qualities.map((q) => (
                    <button
                      key={q.index}
                      type="button"
                      onClick={() => handleQualityChange(q.index)}
                      className={`w-full text-left px-3 py-2 rounded text-xs font-medium ${
                        selectedQuality === q.index
                          ? 'bg-amber-500 text-slate-950 font-semibold'
                          : 'text-slate-200 hover:bg-slate-800'
                      }`}
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
        </div>
      )}

      {/* Barra inferior de reproducción */}
      {!isInPip && (
        <div
          className={`absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-4 md:p-6 space-y-3 ${
            showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
        {target.type === 'episode' && duration > 0 && (
          <div className="flex items-center gap-3">
            <span className="font-mono-num text-xs text-slate-300 w-14 text-right shrink-0">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              aria-label="Progreso de reproducción"
              min={0}
              max={duration}
              step={1}
              value={currentTime}
              onChange={(e) => {
                const next = Number(e.target.value);
                setCurrentTime(next);
                if (videoRef.current) videoRef.current.currentTime = next;
              }}
              className="w-full accent-amber-500 h-1.5 cursor-pointer"
            />
            <span className="font-mono-num text-xs text-slate-300 w-14 shrink-0">
              {formatTime(duration)}
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="tv-focusable inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-semibold text-sm whitespace-nowrap"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isPlaying ? 'Pausar' : 'Reproducir'}
            </button>

            {target.type === 'channel' && onPrevChannel && onNextChannel && (
              <>
                <button
                  type="button"
                  onClick={onPrevChannel}
                  className="tv-focusable inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900/90 border border-slate-700 text-sm text-slate-100 hover:bg-slate-800 whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Canal ant.
                </button>
                <button
                  type="button"
                  onClick={onNextChannel}
                  className="tv-focusable inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900/90 border border-slate-700 text-sm text-slate-100 hover:bg-slate-800 whitespace-nowrap"
                >
                  Canal sig.
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            {target.type === 'episode' && hasNextEpisode && onNextEpisode && (
              <button
                type="button"
                onClick={onNextEpisode}
                className="tv-focusable inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900/90 border border-slate-700 text-sm text-slate-100 hover:bg-slate-800 whitespace-nowrap"
              >
                <SkipForward className="w-4 h-4" />
                Siguiente episodio
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
              className="tv-focusable p-2 rounded-lg bg-slate-900/90 border border-slate-700 text-slate-100 hover:bg-slate-800"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <input
              type="range"
              aria-label="Volumen"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                const val = Number(e.target.value);
                setVolume(val);
                if (videoRef.current) {
                  videoRef.current.volume = val;
                  videoRef.current.muted = val === 0;
                  setIsMuted(val === 0);
                }
              }}
              className="w-20 md:w-24 accent-amber-500 cursor-pointer"
            />
            {canPip && (
              <button
                type="button"
                onClick={handleTogglePip}
                aria-label="Ventana flotante"
                className="tv-focusable inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900/90 border border-slate-700 text-sm text-slate-100 hover:bg-slate-800 whitespace-nowrap"
              >
                <PictureInPicture2 className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">Ventana flotante</span>
              </button>
            )}
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
              className="tv-focusable inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900/90 border border-slate-700 text-sm text-slate-100 hover:bg-slate-800 whitespace-nowrap"
            >
              {isFullscreen ? (
                <Minimize className="w-4 h-4" />
              ) : (
                <Maximize className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">
                {isFullscreen ? 'Salir' : 'Pantalla completa'}
              </span>
            </button>
          </div>
        </div>
      </div>
      )}
    </div>
  );
}
