import React, { useState } from 'react';
import { Trash2, Check, RefreshCw } from 'lucide-react';
import type { BoxSettings, DefaultQuality, SyncMetadata } from '../types';

interface SettingsViewProps {
  settings: BoxSettings;
  syncMeta: SyncMetadata | null;
  isSyncing: boolean;
  onUpdateSettings: (next: BoxSettings) => void;
  onManualRefresh: () => void;
  onClearCache: () => void;
}

export function SettingsView({
  settings,
  syncMeta,
  isSyncing,
  onUpdateSettings,
  onManualRefresh,
  onClearCache,
}: SettingsViewProps) {
  const [cleared, setCleared] = useState(false);

  const toggle = (key: keyof BoxSettings) => {
    onUpdateSettings({
      ...settings,
      [key]: !settings[key],
    });
  };

  const lastUpdateLabel = syncMeta?.lastUpdatedAt
    ? new Date(syncMeta.lastUpdatedAt).toLocaleString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      })
    : 'Actualizando...';

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-6 max-w-4xl w-full">
      <div className="shrink-0">
        <h1 className="font-display text-2xl font-bold text-white">
          Ajustes para BoxTV de bajos recursos
        </h1>
        <p className="text-sm text-slate-400">
          Opciones diseñadas para reducir consumo de RAM, evitar tirones de GPU y facilitar la lectura desde el sofá.
        </p>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto pr-1 pb-6 space-y-6">

      {/* Actualización automática del catálogo (sin exponer URLs ni archivos M3U) */}
      <div className="rounded-xl bg-[#121927] border border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-base font-semibold text-white">
            Catálogo de canales y series
          </h2>
          <p className="text-xs md:text-sm text-slate-400">
            Se actualiza automáticamente cada 24 h y al detectar nuevos estrenos o señales.
            {' '}
            <span className="font-mono-num text-slate-300">
              Última actualización: {lastUpdateLabel}
            </span>
          </p>
        </div>
        <button
          type="button"
          disabled={isSyncing}
          onClick={onManualRefresh}
          className="tv-focusable inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs whitespace-nowrap shrink-0 disabled:opacity-50"
        >
          <RefreshCw className="w-4 h-4" />
          {isSyncing ? 'Buscando cambios...' : 'Buscar actualizaciones'}
        </button>
      </div>

      <div className="rounded-xl bg-[#121927] border border-slate-800 divide-y divide-slate-800">
        {/* Modo Ultra Ligero */}
        <div className="p-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-base font-semibold text-white">
              Modo Ultra Ligero (Sin animaciones ni desenfoques)
            </h2>
            <p className="text-xs md:text-sm text-slate-400">
              Desactiva transiciones CSS, sombras pesadas y efectos de transparencia para TV Box con 1 GB o 2 GB de RAM.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.liteMode}
            onClick={() => toggle('liteMode')}
            className={`tv-focusable px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 ${
              settings.liteMode
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-800 border border-slate-700 text-slate-300'
            }`}
          >
            {settings.liteMode ? 'Activado' : 'Desactivado'}
          </button>
        </div>

        {/* Búfer reducido */}
        <div className="p-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-base font-semibold text-white">
              Búfer de video reducido (Ahorro de RAM)
            </h2>
            <p className="text-xs md:text-sm text-slate-400">
              Limita la precarga HLS a 12 segundos (máximo 20 MB) para evitar cierres inesperados en dispositivos antiguos.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.lowBufferMode}
            onClick={() => toggle('lowBufferMode')}
            className={`tv-focusable px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 ${
              settings.lowBufferMode
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-800 border border-slate-700 text-slate-300'
            }`}
          >
            {settings.lowBufferMode ? 'Activado' : 'Desactivado'}
          </button>
        </div>

        {/* Calidad inicial */}
        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-base font-semibold text-white">
              Calidad de video inicial
            </h2>
            <p className="text-xs md:text-sm text-slate-400">
              Inicia en 360p o 480p para acelerar el arranque del canal en conexiones lentas.
            </p>
          </div>
          <div className="flex items-center gap-1.5 bg-[#0B0F17] p-1 rounded-lg border border-slate-800 shrink-0">
            {(
              [
                { id: 'eco', label: 'Eco 360p' },
                { id: 'balanced', label: 'Media 480p' },
                { id: 'auto', label: 'Automática' },
              ] as { id: DefaultQuality; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  onUpdateSettings({ ...settings, defaultQuality: opt.id })
                }
                className={`tv-focusable px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
                  settings.defaultQuality === opt.id
                    ? 'bg-amber-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Escala de texto 10-foot */}
        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-base font-semibold text-white">
              Tamaño de interfaz para televisor
            </h2>
            <p className="text-xs md:text-sm text-slate-400">
              Aumenta la escala general de tipografía y botones para ver cómodamente a distancia.
            </p>
          </div>
          <div className="flex items-center gap-1.5 bg-[#0B0F17] p-1 rounded-lg border border-slate-800 shrink-0">
            <button
              type="button"
              onClick={() =>
                onUpdateSettings({ ...settings, textScale: 'normal' })
              }
              className={`tv-focusable px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
                settings.textScale === 'normal'
                  ? 'bg-amber-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Normal
            </button>
            <button
              type="button"
              onClick={() =>
                onUpdateSettings({ ...settings, textScale: 'large' })
              }
              className={`tv-focusable px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
                settings.textScale === 'large'
                  ? 'bg-amber-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Grande (Sofá)
            </button>
          </div>
        </div>

        {/* Auto-reproducción de siguiente episodio */}
        <div className="p-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-base font-semibold text-white">
              Reproducir siguiente episodio automáticamente
            </h2>
            <p className="text-xs md:text-sm text-slate-400">
              Al finalizar un capítulo de serie, inicia el siguiente sin usar el control remoto.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.autoplayNextEpisode}
            onClick={() => toggle('autoplayNextEpisode')}
            className={`tv-focusable px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 ${
              settings.autoplayNextEpisode
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-800 border border-slate-700 text-slate-300'
            }`}
          >
            {settings.autoplayNextEpisode ? 'Activado' : 'Desactivado'}
          </button>
        </div>

        {/* Control remoto en pantalla */}
        <div className="p-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-base font-semibold text-white">
              Control remoto virtual en pantalla
            </h2>
            <p className="text-xs md:text-sm text-slate-400">
              Muestra una cruceta flotante útil si usas pantalla táctil o ratón sin teclado.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.showRemoteBar}
            onClick={() => toggle('showRemoteBar')}
            className={`tv-focusable px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 ${
              settings.showRemoteBar
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-800 border border-slate-700 text-slate-300'
            }`}
          >
            {settings.showRemoteBar ? 'Visible' : 'Oculto'}
          </button>
        </div>
      </div>

      {/* Guía de atajos de control remoto */}
      <div className="rounded-xl bg-[#121927] border border-slate-800 p-5 space-y-3">
        <h2 className="font-display text-base font-semibold text-white">
          Guía rápida de control remoto / teclado
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <span>Mover foco</span>
            <span className="font-mono-num text-xs text-amber-400">Flechas D-Pad</span>
          </div>
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <span>Abrir / Pausar</span>
            <span className="font-mono-num text-xs text-amber-400">Enter / OK</span>
          </div>
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <span>Cambiar canal (en vivo)</span>
            <span className="font-mono-num text-xs text-amber-400">Izquierda / Derecha</span>
          </div>
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <span>Volver / Cerrar video</span>
            <span className="font-mono-num text-xs text-amber-400">Atrás / Esc</span>
          </div>
          <div className="flex items-center justify-between pb-1">
            <span>Pantalla completa</span>
            <span className="font-mono-num text-xs text-amber-400">Tecla F</span>
          </div>
          <div className="flex items-center justify-between pb-1">
            <span>Silenciar</span>
            <span className="font-mono-num text-xs text-amber-400">Tecla M</span>
          </div>
        </div>
      </div>

      {/* Limpiar caché */}
      <div className="rounded-xl bg-[#121927] border border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-base font-semibold text-white">
            Limpiar historial y caché local
          </h2>
          <p className="text-xs md:text-sm text-slate-400">
            Borra favoritos y progreso de episodios para liberar almacenamiento local.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onClearCache();
            setCleared(true);
            window.setTimeout(() => setCleared(false), 3000);
          }}
          className="tv-focusable inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-950/60 hover:bg-red-900/70 border border-red-700/60 text-red-200 text-xs font-semibold whitespace-nowrap shrink-0"
        >
          {cleared ? <Check className="w-4 h-4" /> : <Trash2 className="w-4 h-4" />}
          {cleared ? 'Caché limpiado' : 'Borrar datos locales'}
        </button>
      </div>
      </div>
    </div>
  );
}
