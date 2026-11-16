import React from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

interface NativeWindow extends Window {
  Capacitor?: {
    isNativePlatform?: () => boolean;
  };
}

const isCapacitorNative = Boolean(
  (window as NativeWindow).Capacitor?.isNativePlatform?.()
);

if (!isCapacitorNative && 'serviceWorker' in navigator) {
  registerSW({ immediate: true });
} else if (isCapacitorNative && 'serviceWorker' in navigator) {
  // Evita cachés redundantes dentro del APK de Capacitor para ahorrar RAM en BoxTV
  navigator.serviceWorker
    .getRegistrations()
    .then((regs) => Promise.all(regs.map((r) => r.unregister())))
    .catch(() => undefined);
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Error inesperado al renderizar la interfaz.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0B0F17] text-slate-100 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#111827] border border-slate-800 rounded-xl p-6 space-y-4 text-center">
            <h1 className="font-display text-xl font-bold text-white">VíaTV Lite</h1>
            <p className="text-sm text-amber-300">
              No se pudo cargar la pantalla en este dispositivo.
            </p>
            <p className="text-xs text-slate-400 break-words">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-sm font-semibold"
            >
              Reintentar
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
