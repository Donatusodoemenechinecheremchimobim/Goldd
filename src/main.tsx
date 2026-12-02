import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

window.addEventListener('vite:preloadError', () => {
  try {
    const key = 'gmp_chunk_reload_once';
    if (!window.sessionStorage.getItem(key)) {
      window.sessionStorage.setItem(key, '1');
      window.location.reload();
    }
  } catch {
    window.location.reload();
  }
});

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error('Application render error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#080808] text-white px-6 text-center">
          <div className="max-w-md space-y-5">
            <p className="text-xs uppercase tracking-[0.28em] text-[#D4AF37] font-semibold">
              Golden Mind Psychiatry PLLC
            </p>
            <h1 className="text-2xl font-serif text-white">
              We refreshed our site — please reload
            </h1>
            <p className="text-sm text-stone-300 leading-relaxed">
              A recent update was published while your browser had an older copy cached. Click below to load the latest version.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-[#ECCB6A] via-[#D4AF37] to-[#B8860B] text-[#14110B] font-bold text-sm cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

try {
  window.sessionStorage.removeItem('gmp_chunk_reload_once');
  window.sessionStorage.removeItem('gmp_asset_retry');
} catch {
  // ignore storage errors
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
