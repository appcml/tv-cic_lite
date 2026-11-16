import React from 'react';
import {
  Tv,
  Film,
  Clapperboard,
  Home,
  Star,
  SlidersHorizontal,
} from 'lucide-react';
import type { NavSection } from '../types';

interface SidebarProps {
  activeSection: NavSection;
  onSelect: (section: NavSection) => void;
  favoritesCount: number;
  channelsCount: number;
  seriesCount: number;
  moviesCount: number;
}

const NAV_ITEMS: { id: NavSection; label: string; mobileLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Inicio', mobileLabel: 'Inicio', icon: Home },
  { id: 'live', label: 'TV en Vivo', mobileLabel: 'TV', icon: Tv },
  { id: 'series', label: 'Series', mobileLabel: 'Series', icon: Film },
  { id: 'movies', label: 'Películas', mobileLabel: 'Cine', icon: Clapperboard },
  { id: 'favorites', label: 'Favoritos', mobileLabel: 'Favoritos', icon: Star },
  { id: 'settings', label: 'Ajustes BoxTV', mobileLabel: 'Ajustes', icon: SlidersHorizontal },
];

export function Sidebar({
  activeSection,
  onSelect,
  favoritesCount,
  channelsCount,
  seriesCount,
  moviesCount,
}: SidebarProps) {
  return (
    <>
      <aside
        aria-label="Navegación principal"
        className="hidden md:flex md:h-full md:w-48 lg:w-56 shrink-0 flex-col justify-between overflow-y-auto bg-[#0E1420] border-r border-slate-800/80 p-3.5 select-none"
      >
        <div className="space-y-6">
          <div className="px-2 pt-1">
            <span className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap">
              VíaTV Lite
            </span>
          </div>

          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              const badgeCount =
                item.id === 'live'
                  ? channelsCount
                  : item.id === 'series'
                  ? seriesCount
                  : item.id === 'movies'
                  ? moviesCount
                  : item.id === 'favorites'
                  ? favoritesCount
                  : 0;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`tv-focusable w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {badgeCount > 0 && (
                    <span
                      className={`font-mono-num text-xs ${
                        isActive ? 'text-slate-900' : 'text-slate-400'
                      }`}
                    >
                      {badgeCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="px-2 pt-4 border-t border-slate-800/80 text-xs text-slate-400 space-y-1">
          <p className="text-slate-300 font-medium">Atajos de control</p>
          <p>Flechas · Enter · Atrás (Esc)</p>
        </div>
      </aside>

      <nav
        aria-label="Navegación móvil"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#0E1420] border-t border-slate-800 flex items-center justify-around px-0.5 py-1.5"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={`tv-focusable flex flex-col items-center justify-center gap-0.5 px-1.5 py-1.5 rounded-md min-w-[46px] text-[11px] whitespace-nowrap ${
                isActive ? 'text-amber-400 font-semibold' : 'text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-[54px]">{item.mobileLabel}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
