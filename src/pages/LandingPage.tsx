import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  AudioLines,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  ExternalLink,
  Globe,
  KeyRound,
  Lock,
  Mic,
  PhoneCall,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { INCIDENTS } from '../data/incidents';
import { IncidentDefinition, IncidentId } from '../types';
import { EmergencyAlert } from '../components/EmergencyAlert';
import { VoiceIncidentModal } from '../components/VoiceIncidentModal';

function getCategoryIcon(iconName: IncidentDefinition['iconName']) {
  switch (iconName) {
    case 'credit-card':
      return <CreditCard className="h-5 w-5 text-[#0F2A4A]" aria-hidden="true" />;
    case 'key-round':
      return <KeyRound className="h-5 w-5 text-[#0F2A4A]" aria-hidden="true" />;
    case 'smartphone-nfc':
      return <Smartphone className="h-5 w-5 text-[#0F2A4A]" aria-hidden="true" />;
    case 'shield-alert':
      return <ShieldAlert className="h-5 w-5 text-[#0F2A4A]" aria-hidden="true" />;
  }
}

export const LandingPage: React.FC = () => {
  const { t, selectIncident } = useApp();
  const navigate = useNavigate();
  const [voiceModalOpen, setVoiceModalOpen] = useState(false);

  const handleCategoryQuickStart = (id: IncidentId) => {
    selectIncident(id);
    navigate('/questions');
  };

  const steps = [
    { title: t('landing.steps.step1Title'), desc: t('landing.steps.step1Desc') },
    { title: t('landing.steps.step2Title'), desc: t('landing.steps.step2Desc') },
    { title: t('landing.steps.step3Title'), desc: t('landing.steps.step3Desc') },
    { title: t('landing.steps.step4Title'), desc: t('landing.steps.step4Desc') },
  ];

  const whyItems = [
    {
      icon: <Shield className="h-5 w-5 text-teal-700" aria-hidden="true" />,
      title: t('landing.whyPoints.clarityTitle'),
      desc: t('landing.whyPoints.clarityDesc'),
    },
    {
      icon: <Lock className="h-5 w-5 text-teal-700" aria-hidden="true" />,
      title: t('landing.whyPoints.privacyTitle'),
      desc: t('landing.whyPoints.privacyDesc'),
    },
    {
      icon: <Globe className="h-5 w-5 text-teal-700" aria-hidden="true" />,
      title: t('landing.whyPoints.multilingualTitle'),
      desc: t('landing.whyPoints.multilingualDesc'),
    },
    {
      icon: <ClipboardList className="h-5 w-5 text-teal-700" aria-hidden="true" />,
      title: t('landing.whyPoints.evidenceTitle'),
      desc: t('landing.whyPoints.evidenceDesc'),
    },
  ];

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-teal-900">
                <ShieldCheck className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                <span>{t('landing.heroEyebrow')}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F2A4A] leading-[1.15]">
                {t('landing.heroHeading')}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {t('landing.heroDesc')}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <Link
                  to="/incident"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2A4A] hover:bg-[#163A63] text-white font-semibold px-7 py-4 text-base shadow-sm transition-colors"
                >
                  <span>{t('landing.getHelpNow')}</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#0F2A4A] font-semibold px-6 py-4 text-base transition-colors"
                >
                  <span>{t('landing.howItWorksBtn')}</span>
                </a>
              </div>
            </div>

            {/* Attractive, Large, Phone-Compact Voice Assistant Button Card */}
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => setVoiceModalOpen(true)}
                className="group w-full text-center sm:text-left rounded-2xl border-2 border-teal-400/60 bg-[#0F2A4A] hover:bg-[#14355C] text-white p-4 sm:p-6 shadow-md hover:shadow-xl transition-all space-y-4"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/25 border border-teal-300/40 px-2.5 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-teal-200">
                    <Sparkles className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
                    <span>{t('voice.heroBtnSubtitle')}</span>
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-teal-500 group-hover:bg-teal-400 text-white flex items-center justify-center shrink-0 ring-8 ring-teal-400/20 shadow-md transition-all">
                    <Mic className="h-10 w-10" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <span className="block text-xl sm:text-2xl font-extrabold text-white leading-snug">
                      {t('voice.heroBtnTitle')}
                    </span>
                    <span className="block text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {t('voice.heroBtnHelper')}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-teal-600 group-hover:bg-teal-500 px-4 py-3 flex items-center justify-center gap-2 text-sm sm:text-base font-bold text-white shadow-xs transition-colors">
                  <AudioLines className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{t('voice.tapToSpeak')}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </button>
            </div>
          </div>

          {/* Prominent Emergency Notice */}
          <div className="mt-8 sm:mt-10">
            <EmergencyAlert />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2A4A]">
            {t('landing.howItWorksTitle')}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            {t('landing.howItWorksSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-2.5"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-800 font-bold text-sm border border-teal-200">
                {index + 1}
              </span>
              <h3 className="text-base font-bold text-[#0F2A4A]">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Four Incident Categories */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2A4A]">
            {t('landing.categoriesTitle')}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            {t('landing.categoriesSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {INCIDENTS.map((incident) => (
            <button
              key={incident.id}
              type="button"
              onClick={() => handleCategoryQuickStart(incident.id)}
              className="group text-left rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 hover:border-teal-500 hover:shadow-md transition-all flex flex-col justify-between gap-4 shadow-2xs"
            >
              <div className="space-y-3">
                <div className="h-11 w-11 rounded-xl bg-slate-100 group-hover:bg-teal-50 flex items-center justify-center transition-colors">
                  {getCategoryIcon(incident.iconName)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0F2A4A]">{t(incident.titleKey)}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {t(incident.shortDescKey)}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 group-hover:text-teal-800">
                <span>{t('landing.startCategoryCta')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Why SAHAYA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-2xs">
          <div className="max-w-2xl mb-7">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2A4A]">
              {t('landing.whyTitle')}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
              {t('landing.whySubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {whyItems.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-slate-50/80 p-4 sm:p-5"
              >
                <div className="h-10 w-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0F2A4A]">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contacts & Official Resources */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2A4A]">
            {t('landing.emergencySectionTitle')}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            {t('landing.emergencySectionSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-red-200 bg-red-50/70 p-5 flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-red-700">
                {t('emergency.helpline1930Title')}
              </p>
              <p className="mt-1 text-3xl font-extrabold text-red-700">1930</p>
              <p className="mt-2 text-sm text-red-950/85 leading-relaxed">
                {t('emergency.helpline1930Desc')}
              </p>
            </div>
            <a
              href="tel:1930"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2.5 text-sm transition-colors"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>{t('common.callNumber', { number: '1930' })}</span>
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                {t('emergency.portalTitle')}
              </p>
              <p className="mt-1 text-lg font-bold text-[#0F2A4A] break-all">
                {t('emergency.portalUrlLabel')}
              </p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {t('emergency.portalDesc')}
              </p>
            </div>
            <a
              href="https://cybercrime.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0F2A4A]/25 text-[#0F2A4A] hover:bg-[#0F2A4A] hover:text-white font-semibold px-4 py-2.5 text-sm transition-colors"
            >
              <span>{t('common.openOfficialLink')}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F2A4A]">
                {t('emergency.emergency112Title')}
              </p>
              <p className="mt-1 text-3xl font-extrabold text-[#0F2A4A]">112</p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {t('emergency.emergency112Desc')}
              </p>
            </div>
            <a
              href="tel:112"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-[#0F2A4A] font-semibold px-4 py-2.5 text-sm transition-colors"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>{t('common.callNumber', { number: '112' })}</span>
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F2A4A]">
                {t('emergency.bankTitle')}
              </p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {t('emergency.bankDesc')}
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t('disclaimer.title')}</span>
            </div>
          </div>
        </div>

        {/* Independent Prototype Disclaimer */}
        <div className="rounded-2xl border border-slate-300 bg-slate-100 p-4 sm:p-5 text-xs sm:text-sm text-slate-700 space-y-1">
          <p className="font-semibold text-[#0F2A4A]">{t('disclaimer.text')}</p>
          <p className="text-slate-600">{t('disclaimer.noActionClaim')}</p>
        </div>
      </section>

      <VoiceIncidentModal open={voiceModalOpen} onClose={() => setVoiceModalOpen(false)} />
    </div>
  );
};
