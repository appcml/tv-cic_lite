import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Star, Search, Tv, ArrowUp } from 'lucide-react';
import type { Channel } from '../types';
import { ChannelLogo } from './ChannelLogo';

interface LiveTvViewProps {
  channels: Channel[];
  favorites: string[];
  onPlayChannel: (channel: Channel) => void;
  onToggleFavorite: (id: string) => void;
  onRefreshCatalog: () => void;
}

const BATCH_SIZE = 32;

export function LiveTvView({
  channels,
  favorites,
  onPlayChannel,
  onToggleFavorite,
  onRefreshCatalog,
}: LiveTvViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);

  const sentinelRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setDebouncedQuery(searchQuery.trim().toLowerCase());
      setVisibleCount(BATCH_SIZE);
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    }, 150);
    return () => window.clearTimeout(id);
  }, [searchQuery]);

  const { categories, categoryCounts } = useMemo(() => {
    const counts = new Map<string, number>();
    counts.set('Todos', channels.length);
    for (const ch of channels) {
      if (ch.category) {
        counts.set(ch.category, (counts.get(ch.category) ?? 0) + 1);
      }
    }
    const sortedCats = Array.from(counts.keys()).sort((a, b) => {
      if (a === 'Todos') return -1;
      if (b === 'Todos') return 1;
      return (counts.get(b) ?? 0) - (counts.get(a) ?? 0);
    });
    return { categories: sortedCats, categoryCounts: counts };
  }, [channels]);

  const filtered = useMemo(() => {
    const q = debouncedQuery;
    if (selectedCategory === 'Todos' && !q) return channels;
    return channels.filter((ch) => {
      const catOk = selectedCategory === 'Todos' || ch.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        ch.name.toLowerCase().includes(q) ||
        ch.number.toLowerCase().includes(q) ||
        ch.category.toLowerCase().includes(q)
      );
    });
  }, [channels, selectedCategory, debouncedQuery]);

  const visibleChannels = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount]
  );

  const hasMore = visibleCount < filtered.length;

  // Scroll continuo dentro del recuadro de canales: carga bloques de 30 sin mover el menú
  useEffect(() => {
    const el = sentinelRef.current;
    const rootEl = scrollContainerRef.current;
    if (!el || !hasMore) return;

    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => Math.min(filtered.length, prev + BATCH_SIZE));
        }
      },
      { root: rootEl, rootMargin: '320px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, filtered.length]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setVisibleCount(BATCH_SIZE);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-5">
      {/* Encabezado fijo de TV en Vivo */}
      <div className="shrink-0 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-white">TV en Vivo</h1>
            <p className="text-sm text-slate-400">
              Desliza hacia abajo en el listado para cargar más canales sin consumir memoria extra
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar canal o número..."
              className="tv-focusable w-full pl-9 pr-3 py-2 rounded-lg bg-[#121927] border border-slate-700 text-sm text-white placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Categorías limpias siempre visibles */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            const count = categoryCounts.get(cat) ?? 0;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`tv-focusable px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-amber-500 text-slate-950 font-semibold'
                    : 'bg-[#121927] border border-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                <span>{cat}</span>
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
      </div>

      {/* Área con scroll independiente solo para los canales */}
      <div
        ref={scrollContainerRef}
        className="flex-1 min-h-0 overflow-y-auto pr-1 pb-4 space-y-5"
      >
        {visibleChannels.length === 0 ? (
          <div className="rounded-xl bg-[#121927] border border-slate-800 p-8 text-center space-y-3">
            <Tv className="w-8 h-8 text-slate-500 mx-auto" />
            <p className="text-base font-medium text-white">
              No hay canales que coincidan con tu búsqueda
            </p>
            <p className="text-sm text-slate-400">
              Prueba otra categoría o actualiza el catálogo de canales.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={onRefreshCatalog}
                className="tv-focusable px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-semibold text-sm whitespace-nowrap"
              >
                Actualizar canales
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 lg:gap-3">
              {visibleChannels.map((ch) => {
                const isFav = favorites.includes(ch.id);
                return (
                  <div
                    key={ch.id}
                    className="rounded-lg bg-[#121927] border border-slate-800 hover:border-slate-600 p-3 flex flex-col justify-between gap-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onPlayChannel(ch)}
                        className="tv-focusable flex items-center gap-2 min-w-0 rounded text-left"
                      >
                        <ChannelLogo src={ch.logo} name={ch.name} size="md" />
                        <div className="min-w-0">
                          <span className="font-mono-num text-[11px] font-semibold text-amber-400 block">
                            {ch.number}
                          </span>
                          <span className="text-[11px] text-slate-400 block truncate">
                            {ch.category}
                          </span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(ch.id)}
                        aria-label={
                          isFav
                            ? `Quitar ${ch.name} de favoritos`
                            : `Agregar ${ch.name} a favoritos`
                        }
                        className={`tv-focusable p-1.5 rounded-md border shrink-0 ${
                          isFav
                            ? 'bg-amber-500/15 border-amber-500/50 text-amber-400'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onPlayChannel(ch)}
                      className="tv-focusable text-left w-full min-w-0 space-y-0.5 rounded"
                    >
                      <h3 className="font-display text-sm font-semibold text-white truncate">
                        {ch.name}
                      </h3>
                      <p className="text-[11px] text-slate-400 truncate">
                        {ch.currentProgram}
                      </p>
                    </button>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                      <span className="font-mono-num text-[11px] text-slate-400 truncate">
                        {ch.resolutionHint}
                      </span>
                      <button
                        type="button"
                        onClick={() => onPlayChannel(ch)}
                        className="tv-focusable inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-[11px] whitespace-nowrap shrink-0"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        Ver
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              ref={sentinelRef}
              className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-800"
            >
              <span className="font-mono-num text-xs text-slate-400">
                Mostrando {visibleChannels.length} de {filtered.length} canales
              </span>

              <div className="flex items-center gap-2">
                {visibleCount > BATCH_SIZE * 2 && (
                  <button
                    type="button"
                    onClick={() =>
                      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' })
                    }
                    className="tv-focusable inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121927] border border-slate-700 text-xs font-medium text-slate-200 whitespace-nowrap"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                    Subir
                  </button>
                )}

                {hasMore && (
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((prev) =>
                        Math.min(filtered.length, prev + BATCH_SIZE)
                      )
                    }
                    className="tv-focusable px-3.5 py-1.5 rounded-lg bg-[#121927] border border-slate-700 hover:border-amber-500/60 text-xs font-medium text-amber-300 whitespace-nowrap"
                  >
                    Cargar más
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
