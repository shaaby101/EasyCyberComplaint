import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, Home, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const MissingIncidentFallback: React.FC = () => {
  const { t } = useApp();

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 sm:py-16">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-center shadow-xs space-y-5">
        <div className="mx-auto h-12 w-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
          <AlertCircle className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl sm:text-2xl font-bold text-[#0F2A4A]">
            {t('errors.noIncidentTitle')}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t('errors.noIncidentDesc')}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            to="/incident"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2A4A] hover:bg-[#163A63] text-white font-semibold px-5 py-3 text-sm sm:text-base transition-colors"
          >
            <span>{t('errors.goToIncidentSelection')}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-5 py-3 text-sm sm:text-base transition-colors"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>{t('errors.goHome')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-2xl border border-slate-200 bg-white p-6 text-center space-y-4 shadow-sm">
            <div className="mx-auto h-12 w-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="text-xl font-bold text-[#0F2A4A]">Something went wrong</h1>
            <p className="text-sm text-slate-600">
              An unexpected display error occurred. You can safely reset your session and return home.
            </p>
            <button
              type="button"
              onClick={() => {
                try {
                  window.sessionStorage.removeItem('sahaya_demo_session_v1');
                } catch {
                  // Ignore
                }
                window.location.href = '/';
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2A4A] text-white font-semibold px-5 py-3 text-sm"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset & Return Home</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
