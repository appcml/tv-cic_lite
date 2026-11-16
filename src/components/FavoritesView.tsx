import React from 'react';
import { Play, Star, Tv, Film } from 'lucide-react';
import type { Channel, SeriesItem } from '../types';
import { ChannelLogo } from './ChannelLogo';

interface FavoritesViewProps {
  channels: Channel[];
  seriesList: SeriesItem[];
  favorites: string[];
  onPlayChannel: (channel: Channel) => void;
  onOpenSeries: (series: SeriesItem) => void;
  onToggleFavorite: (id: string) => void;
  onGoToLive: () => void;
}

export function FavoritesView({
  channels,
  seriesList,
  favorites,
  onPlayChannel,
  onOpenSeries,
  onToggleFavorite,
  onGoToLive,
}: FavoritesViewProps) {
  const favChannels = channels.filter((c) => favorites.includes(c.id));
  const favSeries = seriesList.filter((s) => favorites.includes(s.id));

  const isEmpty = favChannels.length === 0 && favSeries.length === 0;

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-6">
      <div className="shrink-0">
        <h1 className="font-display text-2xl font-bold text-white">Favoritos</h1>
        <p className="text-sm text-slate-400">
          Acceso directo desde tu control remoto a tus canales y series guardadas
        </p>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto pr-1 pb-6 space-y-8">

      {isEmpty ? (
        <div className="rounded-xl bg-[#121927] border border-slate-800 p-8 text-center space-y-3">
          <Star className="w-8 h-8 text-slate-500 mx-auto" />
          <p className="text-base font-medium text-white">
            Aún no has guardado canales ni series favoritas
          </p>
          <p className="text-sm text-slate-400">
            Pulsa el ícono de estrella en cualquier canal en vivo o serie para tenerlo aquí.
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={onGoToLive}
              className="tv-focusable px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-semibold text-sm whitespace-nowrap"
            >
              Explorar TV en Vivo
            </button>
          </div>
        </div>
      ) : (
        <>
          {favChannels.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-display text-lg font-semibold text-white flex items-center gap-2">
                <Tv className="w-4 h-4 text-amber-400" />
                Canales guardados
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 lg:gap-3">
                {favChannels.map((ch) => (
                  <div
                    key={ch.id}
                    className="rounded-lg bg-[#121927] border border-slate-800 p-3 flex flex-col justify-between gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => onPlayChannel(ch)}
                      className="tv-focusable text-left flex items-center gap-2.5 min-w-0 rounded"
                    >
                      <ChannelLogo src={ch.logo} name={ch.name} size="sm" />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="text-[11px] text-slate-400 truncate">
                          <span className="font-mono-num text-amber-400 font-semibold">
                            {ch.number}
                          </span>{' '}
                          · {ch.category}
                        </div>
                        <p className="font-display text-sm font-semibold text-white truncate">
                          {ch.name}
                        </p>
                      </div>
                    </button>
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                      <button
                        type="button"
                        onClick={() => onPlayChannel(ch)}
                        aria-label={`Ver ${ch.name}`}
                        className="tv-focusable inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-500 text-slate-950 font-semibold text-[11px]"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        Ver
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(ch.id)}
                        aria-label={`Quitar ${ch.name} de favoritos`}
                        className="tv-focusable p-1.5 rounded-md bg-slate-900 border border-slate-700 text-amber-400"
                      >
                        <Star className="w-3.5 h-3.5 fill-current" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {favSeries.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-display text-lg font-semibold text-white flex items-center gap-2">
                <Film className="w-4 h-4 text-amber-400" />
                Series guardadas
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 lg:gap-4">
                {favSeries.map((series) => (
                  <div
                    key={series.id}
                    className="rounded-lg overflow-hidden bg-[#121927] border border-slate-800 flex flex-col justify-between"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenSeries(series)}
                      className="tv-focusable text-left"
                    >
                      <div className="aspect-video w-full bg-slate-900">
                        <img
                          src={series.image}
                          alt={series.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-3 space-y-0.5">
                        <h3 className="font-display text-sm font-semibold text-white truncate">
                          {series.title}
                        </h3>
                        <p className="text-[11px] text-slate-400 truncate">{series.genre}</p>
                      </div>
                    </button>
                    <div className="px-3 py-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenSeries(series)}
                        className="tv-focusable px-2.5 py-1 rounded-md bg-amber-500 text-slate-950 font-semibold text-[11px]"
                      >
                        Abrir
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(series.id)}
                        aria-label={`Quitar ${series.title} de favoritos`}
                        className="tv-focusable p-1.5 rounded-md bg-slate-900 border border-slate-700 text-amber-400"
                      >
                        <Star className="w-3.5 h-3.5 fill-current" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
      </div>
    </div>
  );
}
