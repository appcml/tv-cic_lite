import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Star, ArrowLeft, Search, Clapperboard, ArrowUp, Languages } from 'lucide-react';
import type { MovieItem, WatchProgressEntry } from '../types';
import { MediaPoster } from './MediaPoster';

interface MoviesViewProps {
  moviesList: MovieItem[];
  selectedMovie: MovieItem | null;
  favorites: string[];
  progressMap: Record<string, WatchProgressEntry>;
  onSelectMovie: (movie: MovieItem | null) => void;
  onPlayMovie: (movie: MovieItem) => void;
  onToggleFavorite: (id: string) => void;
}

type LanguageFilter = 'Todos' | 'Español' | 'Subtitulables';

function isSpanishMovie(movie: MovieItem): boolean {
  const lang = (movie.language || '').toLowerCase();
  const g = movie.genre.toLowerCase();
  const t = movie.title.toLowerCase();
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

function hasMovieSubtitles(movie: MovieItem): boolean {
  return Boolean(movie.imdbId || (movie.subtitleTracks && movie.subtitleTracks.length > 0));
}

type MovieFilter =
  | 'Todas'
  | 'Cine en Vivo 24/7'
  | 'Acción y Aventura'
  | 'Ciencia Ficción'
  | 'Terror y Suspenso'
  | 'Comedia'
  | 'Drama y Romance'
  | 'Animación y Clásicos';

const MOVIE_FILTERS: MovieFilter[] = [
  'Todas',
  'Cine en Vivo 24/7',
  'Acción y Aventura',
  'Ciencia Ficción',
  'Terror y Suspenso',
  'Comedia',
  'Drama y Romance',
  'Animación y Clásicos',
];

const BATCH_SIZE = 32;

function matchesMovieFilter(movie: MovieItem, filter: MovieFilter): boolean {
  if (filter === 'Todas') return true;
  const g = movie.genre.toLowerCase();
  if (filter === 'Cine en Vivo 24/7') return movie.isHls || g.includes('24/7');
  if (filter === 'Acción y Aventura') {
    return g.includes('acción') || g.includes('aventura') || g.includes('western') || g.includes('fantasía');
  }
  if (filter === 'Ciencia Ficción') {
    return g.includes('ciencia ficción') || g.includes('cyberpunk') || g.includes('espacio');
  }
  if (filter === 'Terror y Suspenso') {
    return g.includes('terror') || g.includes('suspenso') || g.includes('misterio') || g.includes('crimen') || g.includes('noir');
  }
  if (filter === 'Comedia') return g.includes('comedia') || g.includes('humor');
  if (filter === 'Drama y Romance') return g.includes('drama') || g.includes('romance');
  if (filter === 'Animación y Clásicos') {
    return g.includes('animación') || g.includes('dibujos') || g.includes('clásico') || g.includes('dominio público');
  }
  return true;
}

export function MoviesView({
  moviesList,
  selectedMovie,
  favorites,
  progressMap,
  onSelectMovie,
  onPlayMovie,
  onToggleFavorite,
}: MoviesViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<MovieFilter>('Todas');
  const [languageFilter, setLanguageFilter] = useState<LanguageFilter>('Todos');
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
    const counts = new Map<MovieFilter, number>();
    for (const f of MOVIE_FILTERS) {
      counts.set(f, moviesList.filter((m) => matchesMovieFilter(m, f)).length);
    }
    return counts;
  }, [moviesList]);

  const filteredMovies = useMemo(() => {
    const q = debouncedQuery;
    if (selectedFilter === 'Todas' && languageFilter === 'Todos' && !q) return moviesList;
    return moviesList.filter((m) => {
      if (!matchesMovieFilter(m, selectedFilter)) return false;
      if (languageFilter === 'Español' && !isSpanishMovie(m)) return false;
      if (languageFilter === 'Subtitulables' && !hasMovieSubtitles(m)) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.genre.toLowerCase().includes(q) ||
        String(m.year).includes(q) ||
        m.synopsis.toLowerCase().includes(q)
      );
    });
  }, [moviesList, selectedFilter, languageFilter, debouncedQuery]);

  const visibleMovies = useMemo(
    () => filteredMovies.slice(0, visibleCount),
    [filteredMovies, visibleCount]
  );

  const hasMore = visibleCount < filteredMovies.length;

  useEffect(() => {
    if (selectedMovie) return;
    const el = sentinelRef.current;
    const rootEl = scrollContainerRef.current;
    if (!el || !hasMore || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => Math.min(filteredMovies.length, prev + BATCH_SIZE));
        }
      },
      { root: rootEl, rootMargin: '320px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, filteredMovies.length, selectedMovie]);

  if (selectedMovie) {
    const isFav = favorites.includes(selectedMovie.id);
    const prog = progressMap[selectedMovie.id];
    const pct =
      prog && prog.duration > 0
        ? Math.min(100, Math.round((prog.seconds / prog.duration) * 100))
        : 0;

    return (
      <div className="flex-1 min-h-0 flex flex-col gap-5">
        <div className="shrink-0 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectMovie(null)}
            className="tv-focusable inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#121927] border border-slate-800 text-sm font-medium text-slate-200 hover:text-white whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a películas
          </button>

          <span className="font-display text-sm font-semibold text-slate-300 truncate">
            {selectedMovie.title}
          </span>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto pr-1 pb-6">
          <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#121927] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 aspect-video lg:aspect-auto bg-slate-900 min-h-[220px]">
              <MediaPoster src={selectedMovie.image} title={selectedMovie.title} kind="movie" />
            </div>
            <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span className="text-amber-400 font-medium">{selectedMovie.genre}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">{selectedMovie.year}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">{selectedMovie.durationLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">{selectedMovie.ageRating}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-200 font-medium">
                    {isSpanishMovie(selectedMovie)
                      ? 'Audio Español'
                      : hasMovieSubtitles(selectedMovie)
                      ? `${selectedMovie.language || 'VO'} · Subtítulos ES`
                      : selectedMovie.language || 'Idioma original'}
                  </span>
                </div>
                <h1 className="font-display text-2xl md:text-3xl font-bold text-white">
                  {selectedMovie.title}
                </h1>
                <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                  {selectedMovie.synopsis}
                </p>
                {pct > 0 && (
                  <div className="space-y-1 pt-1">
                    <span className="font-mono-num text-xs text-amber-300">
                      Progreso guardado: {pct}%
                    </span>
                    <div className="h-1.5 w-56 max-w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onPlayMovie(selectedMovie)}
                  className="tv-focusable inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm whitespace-nowrap"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {pct > 5 && pct < 95 ? 'Reanudar película' : 'Reproducir película'}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleFavorite(selectedMovie.id)}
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
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-5">
      {/* Encabezado fijo de Películas */}
      <div className="shrink-0 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Películas</h1>
            <p className="text-sm text-slate-400">
              Cine abierto, clásicos de dominio público y canales de películas 24/7
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar película, género o año..."
              className="tv-focusable w-full pl-9 pr-3 py-2 rounded-lg bg-[#121927] border border-slate-700 text-sm text-white placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Filtros de categoría y selector de idioma */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 min-w-0 flex-1">
            {MOVIE_FILTERS.map((filter) => {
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

      {/* Listado incremental con scroll independiente */}
      <div
        ref={scrollContainerRef}
        className="flex-1 min-h-0 overflow-y-auto pr-1 pb-4 space-y-5"
      >
        {visibleMovies.length === 0 ? (
          <div className="rounded-xl bg-[#121927] border border-slate-800 p-8 text-center space-y-2">
            <Clapperboard className="w-8 h-8 text-slate-500 mx-auto" />
            <p className="text-base font-medium text-white">
              No se encontraron películas con ese criterio
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 lg:gap-4">
              {visibleMovies.map((movie) => {
                const isFav = favorites.includes(movie.id);
                return (
                  <div
                    key={movie.id}
                    className="rounded-lg overflow-hidden bg-[#121927] border border-slate-800 hover:border-slate-600 flex flex-col justify-between"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectMovie(movie)}
                      className="tv-focusable text-left flex-1 flex flex-col"
                    >
                      <div className="aspect-video w-full bg-slate-900 overflow-hidden">
                        <MediaPoster src={movie.image} title={movie.title} kind="movie" />
                      </div>
                      <div className="p-3 space-y-1 flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                          <span className="text-amber-400 font-medium truncate">
                            {movie.genre}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-num shrink-0">
                            {isSpanishMovie(movie)
                              ? 'ES'
                              : hasMovieSubtitles(movie)
                              ? 'Sub ES'
                              : movie.durationLabel}
                          </span>
                        </div>
                        <h3 className="font-display text-sm lg:text-base font-semibold text-white truncate">
                          {movie.title}
                        </h3>
                        <p className="text-[11px] text-slate-400 line-clamp-2 leading-snug">
                          {movie.synopsis}
                        </p>
                      </div>
                    </button>

                    <div className="px-3 py-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onPlayMovie(movie)}
                        className="tv-focusable inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-[11px] whitespace-nowrap"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        Ver
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(movie.id)}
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
                  Mostrando {visibleMovies.length} de {filteredMovies.length} películas
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((prev) => Math.min(filteredMovies.length, prev + BATCH_SIZE))
                  }
                  className="tv-focusable px-4 py-2 rounded-lg bg-[#121927] border border-slate-700 text-xs font-semibold text-amber-400 hover:text-amber-300"
                >
                  Cargar más películas
                </button>
              </div>
            ) : (
              filteredMovies.length > BATCH_SIZE && (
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
