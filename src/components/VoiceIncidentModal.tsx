import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  FileText,
  Info,
  Loader2,
  Lock,
  Mic,
  MicOff,
  Sparkles,
  Square,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ApiError, submitVoiceIntake } from '../services/api';
import { Language, VoiceIntakeApiResponse } from '../types';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

function mapLanguageToSpeechLocale(lang: Language): string {
  switch (lang) {
    case 'kn':
      return 'kn-IN';
    case 'hi':
      return 'hi-IN';
    default:
      return 'en-IN';
  }
}

interface VoiceIncidentModalProps {
  open: boolean;
  onClose: () => void;
}

export const VoiceIncidentModal: React.FC<VoiceIncidentModalProps> = ({ open, onClose }) => {
  const {
    language,
    incidents,
    answersByIncident,
    applyVoiceIntake,
    incidentNarrative,
    setIncidentNarrative,
    t,
  } = useApp();
  const navigate = useNavigate();

  const [transcript, setTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [extractionResult, setExtractionResult] = useState<VoiceIntakeApiResponse | null>(null);
  const [replaceExisting, setReplaceExisting] = useState(false);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const speechSupported = Boolean(getSpeechRecognitionCtor());

  const handleClose = useCallback(() => {
    if (transcript.trim()) {
      setIncidentNarrative(transcript.trim());
    }
    onClose();
  }, [onClose, setIncidentNarrative, transcript]);

  useEffect(() => {
    if (!open) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      setIsListening(false);
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      setTranscript(incidentNarrative);
    }
  }, [open, incidentNarrative]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, handleClose]);

  if (!open) return null;

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }
    setIsListening(false);
  };

  const handleToggleListening = () => {
    setMicError(null);

    if (isListening) {
      stopListening();
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setMicError(t('voice.unsupportedVoice'));
      return;
    }

    try {
      const recognition = new Ctor();
      recognition.lang = mapLanguageToSpeechLocale(language);
      recognition.continuous = true;
      recognition.interimResults = true;

      const baseText = transcript.trim();
      recognition.onresult = (event) => {
        let spoken = '';
        for (let i = 0; i < event.results.length; i += 1) {
          spoken += event.results[i][0].transcript;
        }
        const combined = baseText ? `${baseText} ${spoken.trim()}` : spoken.trim();
        setTranscript(combined);
      };

      recognition.onerror = () => {
        setIsListening(false);
        setMicError(t('voice.micPermissionError'));
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    } catch {
      setIsListening(false);
      setMicError(t('voice.micPermissionError'));
    }
  };

  const runBackendExtraction = async (inputText: string) => {
    const trimmed = inputText.trim();
    if (!trimmed) return;

    setIsAnalyzing(true);
    setApiError(null);
    setExtractionResult(null);
    setReplaceExisting(false);

    try {
      const result = await submitVoiceIntake({
        transcript: trimmed,
        language,
      });
      setExtractionResult(result);
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : 'Unable to reach the voice extraction service. You can continue manually.';
      setApiError(message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSelectSample = (sampleKey: 'upi' | 'otp' | 'app' | 'threat') => {
    stopListening();
    setMicError(null);
    setApiError(null);
    const sampleText = t(`voice.sampleTexts.${sampleKey}`);
    setTranscript(sampleText);
    setExtractionResult(null);
  };

  const handleAnalyze = () => {
    stopListening();
    void runBackendExtraction(transcript);
  };

  const handleProceedToQuestions = () => {
    if (!extractionResult?.incidentId) {
      handleClose();
      navigate('/incident');
      return;
    }
    applyVoiceIntake(extractionResult.incidentId, extractionResult.answers ?? {}, {
      replaceExisting,
    });
    handleClose();
    navigate('/questions');
  };

  const handleContinueManually = () => {
    stopListening();
    handleClose();
    navigate('/incident');
  };

  const detectedIncidentMeta =
    extractionResult?.incidentId
      ? incidents.find((item) => item.id === extractionResult.incidentId)
      : null;

  const existingAnswersForDetected =
    extractionResult?.incidentId ? answersByIncident[extractionResult.incidentId] ?? {} : {};
  const hasExistingAnswers = Object.values(existingAnswersForDetected).some(
    (v) => typeof v === 'string' && v.trim().length > 0
  );

  const prefilledCount = extractionResult
    ? Object.keys(extractionResult.answers ?? {}).length
    : 0;
  const unansweredCount = extractionResult
    ? (extractionResult.unansweredQuestions ?? []).length
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-modal-title"
    >
      <div className="relative w-full max-w-2xl rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden my-auto">
        {/* Header */}
        <div className="bg-[#0F2A4A] text-white px-5 py-4 flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-xl bg-teal-500/20 border border-teal-400/30 flex items-center justify-center shrink-0">
              <Mic className="h-5 w-5 text-teal-300" aria-hidden="true" />
            </div>
            <div>
              <h2 id="voice-modal-title" className="text-lg font-bold">
                {t('voice.modalTitle')}
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 mt-0.5">{t('voice.modalSubtitle')}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5 max-h-[82vh] overflow-y-auto">
          {/* Privacy & Extraction Notice */}
          <div className="space-y-2.5">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 flex items-start gap-2.5 text-xs sm:text-sm text-amber-950">
              <Info className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t('voice.demoNotice')}</span>
            </div>

            <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3 flex items-start gap-2.5 text-xs sm:text-sm text-teal-950">
              <Lock className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t('voice.privacyWarning')}</span>
            </div>
          </div>

          {/* Microphone Control */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 text-center space-y-3">
            <button
              type="button"
              onClick={handleToggleListening}
              disabled={isAnalyzing}
              className={`relative h-20 w-20 sm:h-24 sm:w-24 rounded-full flex items-center justify-center transition-all shadow-md ${
                isListening
                  ? 'bg-red-600 hover:bg-red-700 text-white ring-8 ring-red-200'
                  : 'bg-teal-600 hover:bg-teal-700 text-white ring-8 ring-teal-100'
              } disabled:opacity-60`}
              aria-pressed={isListening}
              aria-label={isListening ? t('voice.listening') : t('voice.tapToSpeak')}
            >
              {isListening ? (
                <Square className="h-8 w-8 fill-current" aria-hidden="true" />
              ) : speechSupported ? (
                <Mic className="h-10 w-10" aria-hidden="true" />
              ) : (
                <MicOff className="h-9 w-9" aria-hidden="true" />
              )}
            </button>

            <p className="text-sm sm:text-base font-bold text-[#0F2A4A]">
              {isListening ? t('voice.listening') : t('voice.tapToSpeak')}
            </p>

            {micError && (
              <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 flex items-center gap-1.5">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{micError}</span>
              </p>
            )}
          </div>

          {/* Editable Transcript */}
          <div className="space-y-2">
            <label
              htmlFor="voice-transcript-input"
              className="block text-sm font-semibold text-[#0F2A4A]"
            >
              {t('voice.transcriptLabel')}
            </label>
            <textarea
              id="voice-transcript-input"
              rows={3}
              value={transcript}
              onChange={(e) => {
                setTranscript(e.target.value);
                if (extractionResult) setExtractionResult(null);
                if (apiError) setApiError(null);
              }}
              placeholder={t('voice.transcriptPlaceholder')}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />

            {/* Quick Sample Voice Phrases */}
            <div className="space-y-1.5 pt-1">
              <p className="text-xs font-medium text-slate-500">{t('voice.trySampleLabel')}</p>
              <div className="flex flex-wrap gap-1.5">
                {(['upi', 'otp', 'app', 'threat'] as const).map((sampleKey) => (
                  <button
                    key={sampleKey}
                    type="button"
                    disabled={isAnalyzing}
                    onClick={() => handleSelectSample(sampleKey)}
                    className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-teal-50 hover:border-teal-300 text-slate-700 transition-colors disabled:opacity-60"
                  >
                    {t(`voice.samples.${sampleKey}`)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Analyze Button */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              disabled={isAnalyzing}
              onClick={() => {
                stopListening();
                setTranscript('');
                setIncidentNarrative('');
                setExtractionResult(null);
                setMicError(null);
                setApiError(null);
              }}
              className="rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-4 py-2.5 text-sm transition-colors disabled:opacity-60"
            >
              {t('voice.clearBtn')}
            </button>

            <button
              type="button"
              disabled={!transcript.trim() || isAnalyzing}
              onClick={handleAnalyze}
              className={`inline-flex items-center gap-2 rounded-xl font-semibold px-5 py-2.5 text-sm transition-colors ${
                transcript.trim() && !isAnalyzing
                  ? 'bg-[#0F2A4A] hover:bg-[#163A63] text-white shadow-xs'
                  : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>{t('voice.analyzingBtn')}</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{t('voice.analyzeBtn')}</span>
                </>
              )}
            </button>
          </div>

          {/* Backend / Groq Error Fallback */}
          {apiError && (
            <div
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50 p-4 space-y-3 text-sm text-red-950"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">{apiError}</p>
              </div>
              <button
                type="button"
                onClick={handleContinueManually}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F2A4A] hover:bg-[#163A63] text-white font-semibold px-4 py-2.5 text-sm transition-colors"
              >
                <span>{t('voice.continueManuallyBtn')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Needs Manual Incident Selection */}
          {extractionResult && (!extractionResult.incidentId || extractionResult.needsManualSelection) && (
            <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/70 p-4 sm:p-5 space-y-3">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-[#0F2A4A]">
                    {t('voice.manualSelectionTitle')}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {t('voice.manualSelectionDesc')}
                  </p>
                  {extractionResult.draftSummary && (
                    <p className="text-xs sm:text-sm text-slate-800 bg-white/80 rounded-lg border border-amber-200 p-2.5 mt-2">
                      {extractionResult.draftSummary}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={handleContinueManually}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F2A4A] hover:bg-[#163A63] text-white font-semibold px-4 py-2.5 text-sm transition-colors"
              >
                <span>{t('voice.continueManuallyBtn')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Extracted Draft Preview (navigates to Questionnaire for Review — never auto-submits) */}
          {extractionResult && extractionResult.incidentId && detectedIncidentMeta && (
            <div className="rounded-2xl border-2 border-teal-300 bg-teal-50/40 p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-teal-700" aria-hidden="true" />
                  <h3 className="text-base font-bold text-[#0F2A4A]">
                    {t('voice.draftCardTitle')}
                  </h3>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-teal-600 text-white">
                  {t('voice.detectedCategoryLabel')}: {t(detectedIncidentMeta.titleKey)}
                </span>
              </div>

              {extractionResult.draftSummary && (
                <p className="text-xs sm:text-sm text-slate-800 bg-white rounded-xl border border-teal-200 p-3 leading-relaxed">
                  {extractionResult.draftSummary}
                </p>
              )}

              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {t('voice.prefilledCount', { count: prefilledCount })}
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                  {t('voice.unansweredCount', { count: unansweredCount })}
                </span>
              </div>

              {(extractionResult.contradictionsDetected ||
                (extractionResult.warnings && extractionResult.warnings.length > 0)) && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950 space-y-1">
                  {extractionResult.warnings?.map((warning, idx) => (
                    <p key={idx} className="flex items-start gap-1.5">
                      <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{warning}</span>
                    </p>
                  ))}
                </div>
              )}

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {t('voice.reviewSummaryBanner')}
              </p>

              {hasExistingAnswers && (
                <label className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3 text-xs sm:text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={replaceExisting}
                    onChange={(e) => setReplaceExisting(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-600"
                  />
                  <span>{t('voice.replaceExistingLabel')}</span>
                </label>
              )}

              <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleProceedToQuestions}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2A4A] hover:bg-[#163A63] text-white font-semibold px-4 py-3 text-sm transition-colors"
                >
                  <span>{t('voice.reviewAndCompleteBtn')}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
