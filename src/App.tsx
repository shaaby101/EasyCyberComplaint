import React, { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AlertCircle, ArrowRight, Home } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { PageStepRadioBar } from './components/PageStepRadioBar';
import { Footer } from './components/Footer';
import { ErrorBoundary } from './components/ErrorFallback';
import { LandingPage } from './pages/LandingPage';
import { IncidentSelection } from './pages/IncidentSelection';
import { QuestionnairePage } from './pages/QuestionnairePage';
import { ResponsePlan } from './pages/ResponsePlan';
import { SummaryPage } from './pages/SummaryPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const NotFoundPage: React.FC = () => {
  const { t } = useApp();
  return (
    <div className="max-w-2xl mx-auto px-4 py-14 text-center">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5 shadow-xs">
        <div className="mx-auto h-12 w-12 rounded-xl bg-slate-100 text-[#0F2A4A] flex items-center justify-center">
          <AlertCircle className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-[#0F2A4A]">{t('errors.notFoundTitle')}</h1>
          <p className="text-sm sm:text-base text-slate-600">{t('errors.notFoundDesc')}</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-5 py-3 text-sm"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>{t('errors.goHome')}</span>
          </Link>
          <Link
            to="/incident"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2A4A] hover:bg-[#163A63] text-white font-semibold px-5 py-3 text-sm"
          >
            <span>{t('errors.goToIncidentSelection')}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AppProvider>
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-slate-50">
            <Header />
            <PageStepRadioBar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/incident" element={<IncidentSelection />} />
                <Route path="/questions" element={<QuestionnairePage />} />
                <Route path="/plan" element={<ResponsePlan />} />
                <Route path="/summary" element={<SummaryPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </AppProvider>
    </ErrorBoundary>
  );
};

export default App;
