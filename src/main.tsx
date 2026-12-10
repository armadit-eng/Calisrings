import React from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

try {
  if ('serviceWorker' in navigator) {
    registerSW({ immediate: true });
  }
} catch {
  // Ignore service worker registration errors in restricted WebViews
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F6F6F3] text-[#141413] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#141413] p-6 space-y-4">
            <h1 className="font-display text-xl font-extrabold">
              CALIS RINGS
            </h1>
            <p className="text-sm text-[#575753]">
              Terjadi kendala saat memuat data aplikasi. Muat ulang halaman untuk melanjutkan.
            </p>
            <button
              type="button"
              onClick={() => {
                try {
                  localStorage.clear();
                } catch {
                  // ignore
                }
                window.location.reload();
              }}
              className="px-4 py-2.5 bg-[#C4F500] border border-[#141413] text-xs font-bold cursor-pointer"
            >
              Muat Ulang Aplikasi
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
