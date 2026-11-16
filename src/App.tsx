import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BUILTIN_CHANNELS, BUILTIN_MOVIES, BUILTIN_SERIES } from './data/catalog';
import type {
  BoxSettings,
  Channel,
  CustomPlaylist,
  Episode,
  MovieItem,
  NavSection,
  PlaybackTarget,
  SeriesItem,
  SyncMetadata,
  WatchProgressEntry,
} from './types';
import {
  clearAllCache,
  loadCustomPlaylists,
  loadFavorites,
  loadProgress,
  loadSettings,
  loadSyncMeta,
  saveCustomPlaylists,
  saveFavorites,
  saveProgressEntry,
  saveSettings,
  saveSyncMeta,
} from './utils/storage';
import {
  DAILY_SCAN_INTERVAL_MS,
  syncCustomPlaylists,
  syncInternalCatalog,
} from './utils/repoSync';
import { moveFocusInDirection } from './utils/dpadNavigation';
import { Sidebar } from './components/Sidebar';
import { HomeView } from './components/HomeView';
import { LiveTvView } from './components/LiveTvView';
import { SeriesView } from './components/SeriesView';
import { MoviesView } from './components/MoviesView';
import { FavoritesView } from './components/FavoritesView';
import { SettingsView } from './components/SettingsView';
import { RemotePad } from './components/RemotePad';
import { PWAInstallButton } from './components/PWAInstallButton';
import { useOnlineStatus } from './hooks/useOnlineStatus';

const VideoPlayer = lazy(() =>
  import('./components/VideoPlayer').then((m) => ({ default: m.VideoPlayer }))
);

const SECTION_TITLES: Record<NavSection, string> = {
  home: 'Inicio',
  live: 'TV en Vivo',
  series: 'Series',
  movies: 'Películas',
  favorites: 'Favoritos',
  settings: 'Ajustes BoxTV',
};

export default function App() {
  const [section, setSection] = useState<NavSection>('home');
  const [selectedSeries, setSelectedSeries] = useState<SeriesItem | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<MovieItem | null>(null);
  const [playback, setPlayback] = useState<PlaybackTarget | null>(null);

  const [settings, setSettings] = useState<BoxSettings>(() => loadSettings());
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [progressMap, setProgressMap] = useState<Record<string, WatchProgressEntry>>(() =>
    loadProgress()
  );
  const [syncMeta, setSyncMeta] = useState<SyncMetadata | null>(() => loadSyncMeta());
  const [customPlaylists, setCustomPlaylists] = useState<CustomPlaylist[]>(() =>
    loadCustomPlaylists()
  );
  const [customChannels, setCustomChannels] = useState<Channel[]>([]);
  const [remoteChannels, setRemoteChannels] = useState<Channel[]>([]);
  const [remoteSeries, setRemoteSeries] = useState<SeriesItem[]>([]);
  const [remoteMovies, setRemoteMovies] = useState<MovieItem[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);

  const syncInFlightRef = useRef(false);
  const remoteChannelsCountRef = useRef(0);

  const [clockLabel, setClockLabel] = useState<string>(() =>
    new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
  );
  const isOnline = useOnlineStatus();

  const runSilentSync = useCallback(
    async (forceRefresh = false) => {
      if (syncInFlightRef.current) return;
      syncInFlightRef.current = true;
      setIsSyncing(true);

      try {
        const currentMeta = loadSyncMeta();
        // Si aún no hay canales remotos en memoria (arranque en frío), forzar descarga inicial
        const needsInitialLoad = remoteChannelsCountRef.current === 0;
        const result = await syncInternalCatalog(
          currentMeta,
          forceRefresh || needsInitialLoad,
          1,
          (partialChannels, partialSeries, partialMovies) => {
            setRemoteChannels(partialChannels);
            remoteChannelsCountRef.current = partialChannels.length;
            if (partialSeries) {
              setRemoteSeries(partialSeries);
            }
            if (partialMovies) {
              setRemoteMovies(partialMovies);
            }
          }
        );

        const now = Date.now();
        if (result.updated) {
          setRemoteChannels(result.channels);
          remoteChannelsCountRef.current = result.channels.length;
          if (result.series) {
            setRemoteSeries(result.series);
          }
          if (result.movies) {
            setRemoteMovies(result.movies);
          }
          const nextMeta: SyncMetadata = {
            lastCommitSha: result.commitSha,
            lastCheckedAt: now,
            lastUpdatedAt: now,
            channelCount: result.channels.length,
          };
          saveSyncMeta(nextMeta);
          setSyncMeta(nextMeta);
        } else if (currentMeta) {
          const nextMeta: SyncMetadata = {
            ...currentMeta,
            lastCheckedAt: now,
          };
          saveSyncMeta(nextMeta);
          setSyncMeta(nextMeta);
        }
      } catch {
        // Si no hay red temporalmente, conserva los canales integrados sin bloquear al usuario
      } finally {
        syncInFlightRef.current = false;
        setIsSyncing(false);
      }
    },
    []
  );

  const refreshCustomPlaylists = useCallback(
    async (listsToSync: CustomPlaylist[]) => {
      if (listsToSync.length === 0) {
        setCustomChannels([]);
        return;
      }
      try {
        const res = await syncCustomPlaylists(listsToSync);
        setCustomChannels(res.channels);
        setCustomPlaylists(res.updatedLists);
        saveCustomPlaylists(res.updatedLists);
      } catch {
        // Conserva la lista actual si falla la red temporalmente
      }
    },
    []
  );

  const handleAddCustomPlaylist = useCallback(
    async (name: string, url: string) => {
      const cleanUrl = url.trim();
      const newEntry: CustomPlaylist = {
        id: `pl-${Date.now()}`,
        name: name.trim() || 'Lista personalizada',
        url: cleanUrl,
        enabled: true,
        addedAt: Date.now(),
      };
      const next = [...customPlaylists, newEntry];
      setCustomPlaylists(next);
      saveCustomPlaylists(next);
      await refreshCustomPlaylists(next);
    },
    [customPlaylists, refreshCustomPlaylists]
  );

  const handleToggleCustomPlaylist = useCallback(
    async (id: string) => {
      const next = customPlaylists.map((p) =>
        p.id === id ? { ...p, enabled: !p.enabled } : p
      );
      setCustomPlaylists(next);
      saveCustomPlaylists(next);
      await refreshCustomPlaylists(next);
    },
    [customPlaylists, refreshCustomPlaylists]
  );

  const handleRemoveCustomPlaylist = useCallback(
    async (id: string) => {
      const next = customPlaylists.filter((p) => p.id !== id);
      setCustomPlaylists(next);
      saveCustomPlaylists(next);
      await refreshCustomPlaylists(next);
    },
    [customPlaylists, refreshCustomPlaylists]
  );

  // Escaneo automático al iniciar + revisión diaria (24 h) o al detectar cambios en el repositorio
  useEffect(() => {
    runSilentSync(false);
    refreshCustomPlaylists(loadCustomPlaylists());

    const dailyTimer = window.setInterval(() => {
      runSilentSync(false);
    }, DAILY_SCAN_INTERVAL_MS);

    const onVisibilityChange = () => {
      if (document.visibilityState !== 'visible') return;
      const meta = loadSyncMeta();
      if (!meta || Date.now() - meta.lastCheckedAt >= DAILY_SCAN_INTERVAL_MS) {
        runSilentSync(false);
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.clearInterval(dailyTimer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [runSilentSync]);

  // Sincronizar atributos de rendimiento BoxTV en <html>
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-lite', settings.liteMode ? 'true' : 'false');
    root.setAttribute('data-scale', settings.textScale);
    saveSettings(settings);
  }, [settings]);

  // Reloj ligero actualizado cada 30 segundos
  useEffect(() => {
    const interval = window.setInterval(() => {
      setClockLabel(
        new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
      );
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  const allChannels = useMemo(() => {
    const base = remoteChannels.length > 0 ? remoteChannels : BUILTIN_CHANNELS;
    if (customChannels.length === 0 && remoteChannels.length > 0) {
      const seen = new Set(remoteChannels.map((c) => c.streamUrl));
      const extras = BUILTIN_CHANNELS.filter((c) => !seen.has(c.streamUrl));
      return [...remoteChannels, ...extras];
    }
    const merged: Channel[] = [];
    const seen = new Set<string>();
    for (const c of customChannels) {
      if (!c.streamUrl || seen.has(c.streamUrl)) continue;
      seen.add(c.streamUrl);
      merged.push(c);
    }
    for (const c of base) {
      if (!c.streamUrl || seen.has(c.streamUrl)) continue;
      seen.add(c.streamUrl);
      merged.push(c);
    }
    if (remoteChannels.length > 0) {
      for (const c of BUILTIN_CHANNELS) {
        if (!c.streamUrl || seen.has(c.streamUrl)) continue;
        seen.add(c.streamUrl);
        merged.push(c);
      }
    }
    return merged;
  }, [customChannels, remoteChannels]);

  const allSeries = useMemo(() => {
    if (remoteSeries.length === 0) return BUILTIN_SERIES;
    const seenIds = new Set(BUILTIN_SERIES.map((s) => s.id));
    const extras = remoteSeries.filter((s) => s?.id && !seenIds.has(s.id));
    return [...BUILTIN_SERIES, ...extras];
  }, [remoteSeries]);

  const allMovies = useMemo(() => {
    if (remoteMovies.length === 0) return BUILTIN_MOVIES;
    const seenIds = new Set(BUILTIN_MOVIES.map((m) => m.id));
    const extras = remoteMovies.filter((m) => m?.id && !seenIds.has(m.id));
    return [...BUILTIN_MOVIES, ...extras];
  }, [remoteMovies]);

  const recentHistory = useMemo(
    () => Object.values(progressMap).sort((a, b) => b.updatedAt - a.updatedAt),
    [progressMap]
  );

  const handleToggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      saveFavorites(next);
      return next;
    });
  }, []);

  const handlePlayChannel = useCallback((channel: Channel) => {
    setPlayback({
      type: 'channel',
      id: channel.id,
      title: `${channel.number} · ${channel.name}`,
      subtitle: `${channel.category} · ${channel.currentProgram}`,
      streamUrl: channel.streamUrl,
      isHls: channel.isHls,
      channel,
    });
  }, []);

  const handlePlayEpisode = useCallback(
    (series: SeriesItem, seasonNumber: number, episode: Episode) => {
      const mergedSubs = [
        ...(episode.subtitleTracks ?? []),
        ...(series.subtitleTracks ?? []),
      ];
      setPlayback({
        type: 'episode',
        id: episode.id,
        title: `${series.title} — T${seasonNumber}·E${episode.number}`,
        subtitle: episode.title,
        streamUrl: episode.videoUrl,
        isHls: episode.isHls,
        imdbId: episode.imdbId || series.imdbId,
        language: series.language,
        subtitleTracks: mergedSubs.length > 0 ? mergedSubs : undefined,
        series,
        episode,
        seasonNumber,
        episodeNumber: episode.number,
      });
    },
    []
  );

  const handlePlaySeriesDefault = useCallback(
    (series: SeriesItem, seasonNum?: number, episodeId?: string) => {
      const season =
        series.seasons.find((s) => s.number === seasonNum) ?? series.seasons[0];
      if (!season || season.episodes.length === 0) return;
      const episode =
        season.episodes.find((ep) => ep.id === episodeId) ?? season.episodes[0];
      handlePlayEpisode(series, season.number, episode);
    },
    [handlePlayEpisode]
  );

  const handlePlayMovie = useCallback((movie: MovieItem) => {
    setPlayback({
      type: 'movie',
      id: movie.id,
      title: movie.title,
      subtitle: `${movie.genre} · ${movie.durationLabel}`,
      streamUrl: movie.videoUrl,
      isHls: movie.isHls,
      imdbId: movie.imdbId,
      language: movie.language,
      subtitleTracks: movie.subtitleTracks,
      movie,
    });
  }, []);

  const handleSaveProgress = useCallback(
    (seconds: number, duration: number) => {
      if (!playback) return;
      const entry: WatchProgressEntry = {
        id: playback.id,
        type: playback.type,
        title: playback.title,
        subtitle: playback.subtitle,
        seconds,
        duration,
        updatedAt: Date.now(),
        seriesId: playback.series?.id,
        episodeId: playback.episode?.id,
        movieId: playback.movie?.id,
        channelId: playback.channel?.id,
      };
      const updated = saveProgressEntry(entry);
      setProgressMap(updated);
    },
    [playback]
  );

  const handleStepChannel = useCallback(
    (delta: number) => {
      if (!playback || playback.type !== 'channel' || allChannels.length === 0) return;
      const idx = allChannels.findIndex((c) => c.id === playback.id);
      const nextIdx =
        idx === -1
          ? 0
          : (idx + delta + allChannels.length) % allChannels.length;
      handlePlayChannel(allChannels[nextIdx]);
    },
    [allChannels, handlePlayChannel, playback]
  );

  const nextEpisodeInfo = useMemo(() => {
    if (!playback || playback.type !== 'episode' || !playback.series || !playback.episode) {
      return null;
    }
    const seasons = playback.series.seasons;
    const sIdx = seasons.findIndex((s) => s.number === playback.seasonNumber);
    if (sIdx === -1) return null;
    const currentSeason = seasons[sIdx];
    const eIdx = currentSeason.episodes.findIndex(
      (ep) => ep.id === playback.episode?.id
    );
    if (eIdx !== -1 && eIdx + 1 < currentSeason.episodes.length) {
      return {
        series: playback.series,
        seasonNumber: currentSeason.number,
        episode: currentSeason.episodes[eIdx + 1],
      };
    }
    if (sIdx + 1 < seasons.length && seasons[sIdx + 1].episodes.length > 0) {
      return {
        series: playback.series,
        seasonNumber: seasons[sIdx + 1].number,
        episode: seasons[sIdx + 1].episodes[0],
      };
    }
    return null;
  }, [playback]);

  const handleResumeEntry = useCallback(
    (entry: WatchProgressEntry) => {
      if (entry.type === 'channel' && entry.channelId) {
        const found = allChannels.find((c) => c.id === entry.channelId);
        if (found) handlePlayChannel(found);
        return;
      }
      if (entry.type === 'movie' && entry.movieId) {
        const mov = allMovies.find((m) => m.id === entry.movieId);
        if (mov) handlePlayMovie(mov);
        return;
      }
      if (entry.type === 'episode' && entry.seriesId && entry.episodeId) {
        const ser = allSeries.find((s) => s.id === entry.seriesId);
        if (!ser) return;
        for (const s of ser.seasons) {
          const ep = s.episodes.find((e) => e.id === entry.episodeId);
          if (ep) {
            handlePlayEpisode(ser, s.number, ep);
            return;
          }
        }
      }
    },
    [allChannels, allMovies, allSeries, handlePlayChannel, handlePlayEpisode, handlePlayMovie]
  );

  const handleClearCache = useCallback(() => {
    clearAllCache();
    setFavorites([]);
    setProgressMap({});
    setSyncMeta(null);
  }, []);

  const handleNavigateBack = useCallback(() => {
    if (playback) {
      setPlayback(null);
      return;
    }
    if (section === 'series' && selectedSeries) {
      setSelectedSeries(null);
      return;
    }
    if (section === 'movies' && selectedMovie) {
      setSelectedMovie(null);
      return;
    }
    if (section !== 'home') {
      setSection('home');
    }
  }, [playback, section, selectedMovie, selectedSeries]);

  // Navegación global D-Pad con flechas del teclado / control remoto BoxTV
  useEffect(() => {
    if (playback) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        moveFocusInDirection('up');
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        moveFocusInDirection('down');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveFocusInDirection('left');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveFocusInDirection('right');
      } else if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault();
        handleNavigateBack();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNavigateBack, playback]);

  const handleSelectSection = (next: NavSection) => {
    setSection(next);
    if (next !== 'series') {
      setSelectedSeries(null);
    }
    if (next !== 'movies') {
      setSelectedMovie(null);
    }
  };

  return (
    <div className="app-shell-height overflow-hidden bg-[#0B0F17] text-slate-100 flex flex-col md:flex-row">
      <Sidebar
        activeSection={section}
        onSelect={handleSelectSection}
        favoritesCount={favorites.length}
        channelsCount={allChannels.length}
        seriesCount={allSeries.length}
        moviesCount={allMovies.length}
      />

      <div className="flex-1 min-w-0 min-h-0 flex flex-col overflow-hidden pb-14 md:pb-0">
        {/* Encabezado limpio fijo en la parte superior */}
        <header className="shrink-0 flex items-center justify-between gap-6 px-5 md:px-8 py-4 border-b border-slate-800/80 bg-[#0B0F17]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="md:hidden font-display text-lg font-bold text-white whitespace-nowrap">
              VíaTV Lite
            </span>
            <span className="hidden md:inline text-sm font-medium text-slate-300 truncate">
              {selectedSeries && section === 'series'
                ? `Series / ${selectedSeries.title}`
                : selectedMovie && section === 'movies'
                ? `Películas / ${selectedMovie.title}`
                : SECTION_TITLES[section]}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <PWAInstallButton />
            <span className="font-mono-num text-xs md:text-sm text-slate-400">
              {clockLabel}
            </span>
          </div>
        </header>

        {!isOnline && (
          <div className="shrink-0 bg-amber-500/15 border-b border-amber-500/40 px-5 md:px-6 py-1.5 text-xs font-medium text-amber-200">
            Sin conexión a internet — Mostrando catálogo guardado en caché local
          </div>
        )}

        <main className="flex-1 min-h-0 flex flex-col overflow-hidden px-4 md:px-6 pt-5 pb-3 max-w-[1440px] w-full mx-auto">
          {section === 'home' && (
            <HomeView
              featuredSeries={allSeries[0]}
              seriesList={allSeries}
              moviesList={allMovies}
              channels={allChannels}
              recentHistory={recentHistory}
              onPlaySeriesEpisode={handlePlaySeriesDefault}
              onOpenSeries={(series) => {
                setSelectedSeries(series);
                setSection('series');
              }}
              onOpenMovie={(movie) => {
                setSelectedMovie(movie);
                setSection('movies');
              }}
              onPlayChannel={handlePlayChannel}
              onNavigateLive={() => handleSelectSection('live')}
              onNavigateSeries={() => handleSelectSection('series')}
              onNavigateMovies={() => handleSelectSection('movies')}
              onResumeEntry={handleResumeEntry}
            />
          )}

          {section === 'live' && (
            <LiveTvView
              channels={allChannels}
              favorites={favorites}
              onPlayChannel={handlePlayChannel}
              onToggleFavorite={handleToggleFavorite}
              onRefreshCatalog={() => runSilentSync(true)}
            />
          )}

          {section === 'series' && (
            <SeriesView
              seriesList={allSeries}
              selectedSeries={selectedSeries}
              favorites={favorites}
              progressMap={progressMap}
              onSelectSeries={setSelectedSeries}
              onPlayEpisode={handlePlayEpisode}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {section === 'movies' && (
            <MoviesView
              moviesList={allMovies}
              selectedMovie={selectedMovie}
              favorites={favorites}
              progressMap={progressMap}
              onSelectMovie={setSelectedMovie}
              onPlayMovie={handlePlayMovie}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {section === 'favorites' && (
            <FavoritesView
              channels={allChannels}
              seriesList={allSeries}
              moviesList={allMovies}
              favorites={favorites}
              onPlayChannel={handlePlayChannel}
              onOpenSeries={(series) => {
                setSelectedSeries(series);
                setSection('series');
              }}
              onOpenMovie={(movie) => {
                setSelectedMovie(movie);
                setSection('movies');
              }}
              onToggleFavorite={handleToggleFavorite}
              onGoToLive={() => handleSelectSection('live')}
            />
          )}

          {section === 'settings' && (
            <SettingsView
              settings={settings}
              syncMeta={syncMeta}
              isSyncing={isSyncing}
              customPlaylists={customPlaylists}
              onUpdateSettings={setSettings}
              onManualRefresh={() => {
                runSilentSync(true);
                refreshCustomPlaylists(customPlaylists);
              }}
              onAddCustomPlaylist={handleAddCustomPlaylist}
              onToggleCustomPlaylist={handleToggleCustomPlaylist}
              onRemoveCustomPlaylist={handleRemoveCustomPlaylist}
              onRefreshCustomPlaylists={() => refreshCustomPlaylists(customPlaylists)}
              onClearCache={handleClearCache}
            />
          )}
        </main>
      </div>

      {settings.showRemoteBar && !playback && (
        <RemotePad onBack={handleNavigateBack} />
      )}

      {playback && (
        <Suspense
          fallback={
            <div className="fixed inset-0 z-50 bg-black flex items-center justify-center text-sm text-slate-200">
              Cargando reproductor...
            </div>
          }
        >
          <VideoPlayer
            target={playback}
            settings={settings}
            initialTime={progressMap[playback.id]?.seconds ?? 0}
            onClose={() => setPlayback(null)}
            onSaveProgress={handleSaveProgress}
            onPrevChannel={
              playback.type === 'channel' ? () => handleStepChannel(-1) : undefined
            }
            onNextChannel={
              playback.type === 'channel' ? () => handleStepChannel(1) : undefined
            }
            hasNextEpisode={Boolean(nextEpisodeInfo)}
            onNextEpisode={
              nextEpisodeInfo
                ? () =>
                    handlePlayEpisode(
                      nextEpisodeInfo.series,
                      nextEpisodeInfo.seasonNumber,
                      nextEpisodeInfo.episode
                    )
                : undefined
            }
          />
        </Suspense>
      )}
    </div>
  );
}
