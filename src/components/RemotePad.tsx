import React from 'react';
import {
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CornerDownLeft,
  RotateCcw,
} from 'lucide-react';
import { moveFocusInDirection } from '../utils/dpadNavigation';

interface RemotePadProps {
  onBack: () => void;
}

export function RemotePad({ onBack }: RemotePadProps) {
  const triggerOk = () => {
    const el = document.activeElement as HTMLElement | null;
    if (el && el.classList.contains('tv-focusable')) {
      el.click();
    }
  };

  return (
    <div
      aria-label="Control remoto virtual"
      className="fixed bottom-16 md:bottom-6 right-4 z-40 bg-[#0E1420] border border-slate-700 rounded-xl p-2.5 flex flex-col items-center gap-1 select-none"
    >
      <button
        type="button"
        aria-label="Arriba"
        onClick={() => moveFocusInDirection('up')}
        className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center"
      >
        <ChevronUp className="w-4 h-4" />
      </button>

      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Izquierda"
          onClick={() => moveFocusInDirection('left')}
          className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-label="Aceptar"
          onClick={triggerOk}
          className="w-9 h-9 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center"
        >
          <CornerDownLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-label="Derecha"
          onClick={() => moveFocusInDirection('right')}
          className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Atrás"
          onClick={onBack}
          className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          aria-label="Abajo"
          onClick={() => moveFocusInDirection('down')}
          className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
