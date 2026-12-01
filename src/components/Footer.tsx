import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, PhoneCall, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { t, selectedIncident } = useApp();

  return (
    <footer className="bg-[#0F2A4A] text-slate-200 border-t border-slate-800 mt-auto no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand & Disclaimer */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-lg bg-teal-600/20 border border-teal-500/30 flex items-center justify-center">
                <ShieldCheck className="h-5 w-5 text-teal-300" aria-hidden="true" />
              </div>
              <div>
                <p className="font-bold text-white tracking-tight">{t('brand.name')}</p>
                <p className="text-xs text-slate-300">{t('brand.subtitle')}</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t('disclaimer.text')}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t('disclaimer.noActionClaim')}
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-slate-300 hover:text-white transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/incident" className="text-slate-300 hover:text-white transition-colors">
                  {t('nav.selectIncident')}
                </Link>
              </li>
              {selectedIncident && (
                <>
                  <li>
                    <Link
                      to="/questions"
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {t('nav.questionnaire')}
                    </Link>
                  </li>
                  <li>
                    <Link to="/plan" className="text-slate-300 hover:text-white transition-colors">
                      {t('nav.responsePlan')}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/summary"
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {t('nav.summary')}
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Official Help */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
              {t('footer.officialHelp')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="tel:1930"
                  className="inline-flex items-center gap-2 text-red-300 hover:text-red-200 font-medium"
                >
                  <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {t('emergency.helpline1930Title')}: 1930
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="tel:112"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-white"
                >
                  <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {t('emergency.emergency112Title')}: 112
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="https://cybercrime.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-teal-300 hover:text-teal-200"
                >
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t('emergency.portalUrlLabel')}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-400">
          <p>{t('footer.builtFor')}</p>
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};
