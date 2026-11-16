import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Star, ArrowLeft, Search, Film, ArrowUp, Languages } from 'lucide-react';
import type { Episode, SeriesItem, WatchProgressEntry } from '../types';
import { MediaPoster } from './MediaPoster';

interface SeriesViewProps {
  seriesList: SeriesItem[];
  selectedSeries: SeriesItem | null;
  favorites: string[];
  progressMap: Record<string, WatchProgressEntry>;
  onSelectSeries: (series: SeriesItem | null) => void;
  onPlayEpisode: (series: SeriesItem, seasonNumber: number, episode: Episode) => void;
  onToggleFavorite: (id: string) => void;
}

type LanguageFilter = 'Todos' | 'Español' | 'Subtitulables';

function isSpanishSeries(series: SeriesItem): boolean {
  const lang = (series.language || '').toLowerCase();
  const g = series.genre.toLowerCase();
  const t = series.title.toLowerCase();
  return (
    lang.includes('español') ||
    lang.includes('latino') ||
    lang.includes('castellano') ||
    g.includes('español') ||
    t.includes('español') ||
    t.includes('latam') ||
    t.includes('latino') ||
    t.includes('castellano')
  );
}

function hasSubtitlesOrImdb(series: SeriesItem): boolean {
  return Boolean(
    series.imdbId ||
      (series.subtitleTracks && series.subtitleTracks.length > 0) ||
      series.seasons.some((s) =>
        s.episodes.some((ep) => Boolean(ep.imdbId || ep.subtitleTracks?.length))
      )
  );
}

type SeriesFilter =
  | 'Todas'
  | 'Anime'
  | 'Dibujos Infantiles'
  | 'Drama y Novelas'
  | 'Ciencia Ficción'
  | 'Fantasía y Acción'
  | 'Misterio y Comedia';

const SERIES_FILTERS: SeriesFilter[] = [
  'Todas',
  'Anime',
  'Dibujos Infantiles',
  'Drama y Novelas',
  'Ciencia Ficción',
  'Fantasía y Acción',
  'Misterio y Comedia',
];

function matchesSeriesFilter(series: SeriesItem, filter: SeriesFilter): boolean {
  if (filter === 'Todas') return true;
  const g = series.genre.toLowerCase();
  if (filter === 'Anime') return g.includes('anime');
  if (filter === 'Dibujos Infantiles') {
    return (
      g.includes('infantil') ||
      g.includes('dibujos') ||
      g.includes('animación') ||
      g.includes('animacion') ||
      g.includes('familiar') ||
      g.includes('clásicos')
    );
  }
  if (filter === 'Drama y Novelas') {
    return g.includes('drama') || g.includes('k-drama') || g.includes('novela');
  }
  if (filter === 'Ciencia Ficción') {
    return (
      g.includes('ciencia ficción') ||
      g.includes('cyberpunk') ||
      g.includes('suspenso') ||
      g.includes('espacio')
    );
  }
  if (filter === 'Fantasía y Acción') {
    return (
      g.includes('fantasía') ||
      g.includes('aventura') ||
      g.includes('acción') ||
      g.includes('series clásicas')
    );
  }
  if (filter === 'Misterio y Comedia') {
    return g.includes('misterio') || g.includes('comedia') || g.includes('dominio público');
  }
  return true;
}

const BATCH_SIZE = 32;

export function SeriesView({
  seriesList,
  selectedSeries,
  favorites,
  progressMap,
  onSelectSeries,
  onPlayEpisode,
  onToggleFavorite,
}: SeriesViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<SeriesFilter>('Todas');
  const [languageFilter, setLanguageFilter] = useState<LanguageFilter>('Todos');
  const [activeSeasonNum, setActiveSeasonNum] = useState<number>(1);
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setDebouncedQuery(searchQuery.trim().toLowerCase());
      setVisibleCount(BATCH_SIZE);
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    }, 150);
    return () => window.clearTimeout(id);
  }, [searchQuery]);

  const filterCounts = useMemo(() => {
    const counts = new Map<SeriesFilter, number>();
    for (const f of SERIES_FILTERS) {
      counts.set(f, seriesList.filter((s) => matchesSeriesFilter(s, f)).length);
    }
    return counts;
  }, [seriesList]);

  const filteredSeries = useMemo(() => {
    const q = debouncedQuery;
    if (selectedFilter === 'Todas' && languageFilter === 'Todos' && !q) return seriesList;
    return seriesList.filter((s) => {
      if (!matchesSeriesFilter(s, selectedFilter)) return false;
      if (languageFilter === 'Español' && !isSpanishSeries(s)) return false;
      if (languageFilter === 'Subtitulables' && !hasSubtitlesOrImdb(s)) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.genre.toLowerCase().includes(q) ||
        String(s.year).includes(q) ||
        s.synopsis.toLowerCase().includes(q)
      );
    });
  }, [seriesList, selectedFilter, languageFilter, debouncedQuery]);

  const visibleSeries = useMemo(
    () => filteredSeries.slice(0, visibleCount),
    [filteredSeries, visibleCount]
  );

  const hasMore = visibleCount < filteredSeries.length;

  useEffect(() => {
    if (selectedSeries) return;
    const el = sentinelRef.current;
    const rootEl = scrollContainerRef.current;
    if (!el || !hasMore || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => Math.min(filteredSeries.length, prev + BATCH_SIZE));
        }
      },
      { root: rootEl, rootMargin: '320px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, filteredSeries.length, selectedSeries]);

  if (selectedSeries) {
    const seasons = selectedSeries.seasons;
    const currentSeason =
      seasons.find((s) => s.number === activeSeasonNum) ?? seasons[0];
    const isFav = favorites.includes(selectedSeries.id);

    return (
      <div className="flex-1 min-h-0 flex flex-col gap-5">
        <div className="shrink-0 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectSeries(null)}
            className="tv-focusable inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#121927] border border-slate-800 text-sm font-medium text-slate-200 hover:text-white whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al catálogo
          </button>

          <span className="font-display text-sm font-semibold text-slate-300 truncate">
            {selectedSeries.title}
          </span>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto pr-1 pb-6 space-y-6">
          {/* Encabezado de la serie */}
          <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#121927] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 aspect-video lg:aspect-auto bg-slate-900 min-h-[220px]">
              <MediaPoster src={selectedSeries.image} title={selectedSeries.title} kind="series" />
            </div>
            <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span className="text-amber-400 font-medium">{selectedSeries.genre}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">{selectedSeries.year}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">{selectedSeries.ageRating}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-200 font-medium">
                    {isSpanishSeries(selectedSeries)
                      ? 'Audio Español'
                      : hasSubtitlesOrImdb(selectedSeries)
                      ? `${selectedSeries.language || 'VO'} · Subtítulos ES`
                      : selectedSeries.language || 'Idioma original'}
                  </span>
                </div>
                <h1 className="font-display text-2xl md:text-3xl font-bold text-white">
                  {selectedSeries.title}
                </h1>
                <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                  {selectedSeries.synopsis}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {currentSeason?.episodes[0] && (
                  <button
                    type="button"
                    onClick={() =>
                      onPlayEpisode(
                        selectedSeries,
                        currentSeason.number,
                        currentSeason.episodes[0]
                      )
                    }
                    className="tv-focusable inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm whitespace-nowrap"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Reproducir T{currentSeason.number} · E1
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onToggleFavorite(selectedSeries.id)}
                  className={`tv-focusable inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium whitespace-nowrap ${
                    isFav
                      ? 'bg-amber-500/15 border-amber-500/50 text-amber-300'
                      : 'bg-slate-900 border-slate-700 text-slate-200 hover:text-white'
                  }`}
                >
                  <Star className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                  {isFav ? 'En favoritos' : 'Añadir a favoritos'}
                </button>
              </div>
            </div>
          </div>

          {/* Selector de temporadas */}
          {seasons.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              {seasons.map((season) => {
                const active = season.number === currentSeason.number;
                return (
                  <button
                    key={season.number}
                    type="button"
                    onClick={() => setActiveSeasonNum(season.number)}
                    className={`tv-focusable px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${
                      active
                        ? 'bg-amber-500 text-slate-950 font-semibold'
                        : 'bg-[#121927] border border-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    {season.title}
                  </button>
                );
              })}
            </div>
          )}

          {/* Lista de episodios */}
          <div className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-white">
              Episodios — {currentSeason.title}
            </h2>
            <div className="divide-y divide-slate-800/80 rounded-xl border border-slate-800 bg-[#121927] overflow-hidden">
              {currentSeason.episodes.map((ep) => {
                const prog = progressMap[ep.id];
                const pct =
                  prog && prog.duration > 0
                    ? Math.min(100, Math.round((prog.seconds / prog.duration) * 100))
                    : 0;
                return (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() =>
                      onPlayEpisode(selectedSeries, currentSeason.number, ep)
                    }
                    className="tv-focusable w-full text-left p-4 md:p-5 hover:bg-slate-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono-num font-semibold text-amber-400">
                          E{String(ep.number).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num">{ep.durationLabel}</span>
                        {pct > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-num text-amber-300">
                              Visto {pct}%
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {ep.title}
                      </h3>
                      <p className="text-xs md:text-sm text-slate-400 line-clamp-2">
                        {ep.synopsis}
                      </p>
                      {pct > 0 && (
                        <div className="h-1 w-48 max-w-full bg-slate-800 rounded-full overflow-hidden pt-0.5">
                          <div
                            className="h-full bg-amber-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      )}
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-semibold text-white shrink-0 whitespace-nowrap self-start sm:self-center">
                      <Play className="w-3.5 h-3.5 text-amber-400 fill-current" />
                      {pct > 5 && pct < 95 ? 'Reanudar' : 'Reproducir'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-5">
      {/* Encabezado fijo de Series */}
      <div className="shrink-0 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Series</h1>
            <p className="text-sm text-slate-400">
              Series, anime y dibujos infantiles con guardado automático de progreso
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar serie, anime o año..."
              className="tv-focusable w-full pl-9 pr-3 py-2 rounded-lg bg-[#121927] border border-slate-700 text-sm text-white placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Filtros de categoría y selector de idioma */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 min-w-0 flex-1">
            {SERIES_FILTERS.map((filter) => {
              const active = selectedFilter === filter;
              const count = filterCounts.get(filter) ?? 0;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setSelectedFilter(filter);
                    setVisibleCount(BATCH_SIZE);
                    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
                  }}
                  className={`tv-focusable px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-amber-500 text-slate-950 font-semibold'
                      : 'bg-[#121927] border border-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`font-mono-num ${
                      active ? 'text-slate-900' : 'text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 bg-[#121927] border border-slate-800 rounded-lg p-1 shrink-0">
            <Languages className="w-3.5 h-3.5 text-amber-400 ml-1.5 shrink-0" />
            {(['Todos', 'Español', 'Subtitulables'] as LanguageFilter[]).map((langOpt) => (
              <button
                key={langOpt}
                type="button"
                onClick={() => {
                  setLanguageFilter(langOpt);
                  setVisibleCount(BATCH_SIZE);
                  scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
                }}
                className={`tv-focusable px-2.5 py-1 rounded text-[11px] font-medium whitespace-nowrap ${
                  languageFilter === langOpt
                    ? 'bg-amber-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {langOpt === 'Español' ? 'Solo Español' : langOpt === 'Subtitulables' ? 'Con Subtítulos' : 'Todos'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cuadro independiente con scroll incremental para ahorrar RAM */}
      <div
        ref={scrollContainerRef}
        className="flex-1 min-h-0 overflow-y-auto pr-1 pb-4 space-y-5"
      >
        {visibleSeries.length === 0 ? (
          <div className="rounded-xl bg-[#121927] border border-slate-800 p-8 text-center space-y-2">
            <Film className="w-8 h-8 text-slate-500 mx-auto" />
            <p className="text-base font-medium text-white">
              No se encontraron series con ese criterio
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 lg:gap-4">
              {visibleSeries.map((series) => {
                const isFav = favorites.includes(series.id);
                const totalEpisodes = series.seasons.reduce(
                  (acc, s) => acc + s.episodes.length,
                  0
                );
                return (
                  <div
                    key={series.id}
                    className="rounded-lg overflow-hidden bg-[#121927] border border-slate-800 hover:border-slate-600 flex flex-col justify-between"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveSeasonNum(series.seasons[0]?.number ?? 1);
                        onSelectSeries(series);
                      }}
                      className="tv-focusable text-left flex-1 flex flex-col"
                    >
                      <div className="aspect-video w-full bg-slate-900 overflow-hidden">
                        <MediaPoster src={series.image} title={series.title} kind="series" />
                      </div>
                      <div className="p-3 space-y-1 flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                          <span className="text-amber-400 font-medium truncate">
                            {series.genre}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-num shrink-0">
                            {isSpanishSeries(series) ? 'ES' : hasSubtitlesOrImdb(series) ? 'Sub ES' : `${totalEpisodes} ep.`}
                          </span>
                        </div>
                        <h3 className="font-display text-sm lg:text-base font-semibold text-white truncate">
                          {series.title}
                        </h3>
                        <p className="text-[11px] text-slate-400 line-clamp-2 leading-snug">
                          {series.synopsis}
                        </p>
                      </div>
                    </button>

                    <div className="px-3 py-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveSeasonNum(series.seasons[0]?.number ?? 1);
                          onSelectSeries(series);
                        }}
                        className="tv-focusable inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-[11px] whitespace-nowrap"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        Episodios
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(series.id)}
                        aria-label={isFav ? 'Quitar de favoritos' : 'Añadir a favoritos'}
                        className={`tv-focusable p-1.5 rounded-md border ${
                          isFav
                            ? 'bg-amber-500/15 border-amber-500/50 text-amber-400'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {hasMore ? (
              <div ref={sentinelRef} className="flex flex-col items-center gap-2 py-4">
                <p className="text-xs text-slate-400 font-mono-num">
                  Mostrando {visibleSeries.length} de {filteredSeries.length} series
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((prev) => Math.min(filteredSeries.length, prev + BATCH_SIZE))
                  }
                  className="tv-focusable px-4 py-2 rounded-lg bg-[#121927] border border-slate-700 text-xs font-semibold text-amber-400 hover:text-amber-300"
                >
                  Cargar más series
                </button>
              </div>
            ) : (
              filteredSeries.length > BATCH_SIZE && (
                <div className="flex justify-center pt-2 pb-2">
                  <button
                    type="button"
                    onClick={() => scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' })}
                    className="tv-focusable inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#121927] border border-slate-800 text-xs text-slate-300 hover:text-white"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                    Volver arriba
                  </button>
                </div>
              )
            )}
          </>
        )}
      </div>
    </div>
  );
}
