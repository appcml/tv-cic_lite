import React from 'react';
import { Play, Info, ChevronRight } from 'lucide-react';
import type { Channel, MovieItem, SeriesItem, WatchProgressEntry } from '../types';
import { ChannelLogo } from './ChannelLogo';
import { MediaPoster } from './MediaPoster';

interface HomeViewProps {
  featuredSeries: SeriesItem;
  seriesList: SeriesItem[];
  moviesList: MovieItem[];
  channels: Channel[];
  recentHistory: WatchProgressEntry[];
  onPlaySeriesEpisode: (series: SeriesItem, seasonNum?: number, episodeId?: string) => void;
  onOpenSeries: (series: SeriesItem) => void;
  onOpenMovie: (movie: MovieItem) => void;
  onPlayChannel: (channel: Channel) => void;
  onNavigateLive: () => void;
  onNavigateSeries: () => void;
  onNavigateMovies: () => void;
  onResumeEntry: (entry: WatchProgressEntry) => void;
}

export function HomeView({
  featuredSeries,
  seriesList,
  moviesList,
  channels,
  recentHistory,
  onPlaySeriesEpisode,
  onOpenSeries,
  onOpenMovie,
  onPlayChannel,
  onNavigateLive,
  onNavigateSeries,
  onNavigateMovies,
  onResumeEntry,
}: HomeViewProps) {
  const quickChannels = channels.slice(0, 4);

  return (
    <div className="flex-1 min-h-0 overflow-y-auto pr-1 pb-6 space-y-10">
      {/* Banner principal único */}
      <section className="relative rounded-xl overflow-hidden border border-slate-800/90 bg-[#121927]">
        <div className="aspect-[16/9] md:aspect-[21/9] w-full relative">
          <img
            src={featuredSeries.image}
            alt={featuredSeries.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/65 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F17]/95 via-[#0B0F17]/55 to-transparent" />

          <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-8 lg:p-10 max-w-2xl space-y-3">
            <div className="flex items-center gap-2 text-xs md:text-sm text-amber-300 font-medium">
              <span>Serie destacada</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-300">{featuredSeries.genre}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num text-slate-300">{featuredSeries.year}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight text-balance">
              {featuredSeries.title}
            </h1>

            <p className="text-sm md:text-base text-slate-300 line-clamp-2 leading-relaxed">
              {featuredSeries.synopsis}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onPlaySeriesEpisode(featuredSeries)}
                className="tv-focusable inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                Reproducir T1 · E1
              </button>
              <button
                type="button"
                onClick={() => onOpenSeries(featuredSeries)}
                className="tv-focusable inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-slate-100 font-medium text-sm whitespace-nowrap shrink-0"
              >
                <Info className="w-4 h-4" />
                Episodios
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Continuar viendo (solo si existe historial real) */}
      {recentHistory.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg md:text-xl font-semibold text-white">
              Continuar viendo
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {recentHistory.slice(0, 4).map((entry) => {
              const pct =
                entry.duration > 0
                  ? Math.min(100, Math.round((entry.seconds / entry.duration) * 100))
                  : 0;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => onResumeEntry(entry)}
                  className="tv-focusable text-left rounded-lg bg-[#121927] border border-slate-800 hover:border-slate-600 p-3 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-amber-400 font-medium">
                      {entry.type === 'channel'
                        ? 'Canal reciente'
                        : entry.type === 'movie'
                        ? 'Película'
                        : 'Episodio'}
                    </span>
                    {pct > 0 && (
                      <span className="font-mono-num text-[11px] text-slate-400">{pct}%</span>
                    )}
                  </div>
                  <p className="font-display text-sm font-semibold text-white truncate">
                    {entry.title}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">{entry.subtitle}</p>
                  {pct > 0 && (
                    <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Canales en vivo de acceso rápido */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-lg md:text-xl font-semibold text-white">
            TV en Vivo — Acceso rápido
          </h2>
          <button
            type="button"
            onClick={onNavigateLive}
            className="tv-focusable inline-flex items-center gap-1 text-sm font-medium text-amber-400 hover:text-amber-300 whitespace-nowrap shrink-0"
          >
            Ver todos los canales
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {quickChannels.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => onPlayChannel(ch)}
              className="tv-focusable text-left rounded-lg bg-[#121927] border border-slate-800 hover:border-slate-600 p-3 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <ChannelLogo src={ch.logo} name={ch.name} size="md" />
                <span className="font-mono-num text-[11px] font-semibold text-amber-400 shrink-0">
                  Canal {ch.number}
                </span>
              </div>
              <div className="space-y-0.5 min-w-0">
                <p className="font-display text-sm font-semibold text-white truncate">
                  {ch.name}
                </p>
                <p className="text-[11px] text-slate-400 truncate">
                  {ch.category} · {ch.language}
                </p>
              </div>
              <p className="text-[11px] text-slate-300 truncate pt-1 border-t border-slate-800/80">
                {ch.currentProgram}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Catálogo de Series */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-lg md:text-xl font-semibold text-white">
            Series disponibles
          </h2>
          <button
            type="button"
            onClick={onNavigateSeries}
            className="tv-focusable inline-flex items-center gap-1 text-sm font-medium text-amber-400 hover:text-amber-300 whitespace-nowrap shrink-0"
          >
            Explorar catálogo
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {seriesList.slice(0, 8).map((series) => (
            <button
              key={series.id}
              type="button"
              onClick={() => onOpenSeries(series)}
              className="tv-focusable group text-left rounded-lg overflow-hidden bg-[#121927] border border-slate-800 hover:border-slate-600"
            >
              <div className="aspect-video w-full bg-slate-900 overflow-hidden">
                <MediaPoster src={series.image} title={series.title} kind="series" />
              </div>
              <div className="p-3 space-y-0.5">
                <h3 className="font-display text-sm font-semibold text-white truncate">
                  {series.title}
                </h3>
                <p className="text-[11px] text-slate-400 truncate">
                  {series.genre} · {series.seasons.length}{' '}
                  {series.seasons.length === 1 ? 'temporada' : 'temporadas'}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Catálogo de Películas */}
      {moviesList.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-lg md:text-xl font-semibold text-white">
              Películas destacadas
            </h2>
            <button
              type="button"
              onClick={onNavigateMovies}
              className="tv-focusable inline-flex items-center gap-1 text-sm font-medium text-amber-400 hover:text-amber-300 whitespace-nowrap shrink-0"
            >
              Explorar películas
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {moviesList.slice(0, 8).map((movie) => (
              <button
                key={movie.id}
                type="button"
                onClick={() => onOpenMovie(movie)}
                className="tv-focusable group text-left rounded-lg overflow-hidden bg-[#121927] border border-slate-800 hover:border-slate-600"
              >
                <div className="aspect-video w-full bg-slate-900 overflow-hidden">
                  <MediaPoster src={movie.image} title={movie.title} kind="movie" />
                </div>
                <div className="p-3 space-y-0.5">
                  <h3 className="font-display text-sm font-semibold text-white truncate">
                    {movie.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 truncate">
                    {movie.genre} · {movie.durationLabel}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
