import { IncidentId, QuestionnaireAnswers } from '../types';

export interface VoiceIntakeResult {
  incidentId: IncidentId;
  answers: QuestionnaireAnswers;
  detectedKeywords: string[];
}

const FINANCIAL_KEYWORDS = [
  'upi',
  'gpay',
  'google pay',
  'phonepe',
  'paytm',
  'bhim',
  'money',
  'rupees',
  'rs',
  '₹',
  'bank',
  'debited',
  'deducted',
  'transfer',
  'transferred',
  'scam',
  'fraud',
  'payment',
  'card',
  'credit card',
  'debit card',
  'net banking',
  'imps',
  'neft',
  'utr',
  'transaction',
  'ಹಣ',
  'ಬ್ಯಾಂಕ್',
  'ವಂಚನೆ',
  'पैसे',
  'बैंक',
  'धोखाधड़ी',
  'रुपये',
];

const OTP_KEYWORDS = [
  'otp',
  'pin',
  'password',
  'passcode',
  'cvv',
  'shared',
  'told',
  'code',
  'verification code',
  'ಒಟಿಪಿ',
  'ಪಿನ್',
  'ಪಾಸ್‌ವರ್ಡ್',
  'ओटीपी',
  'पिन',
  'पासवर्ड',
];

const APP_KEYWORDS = [
  'app',
  'apk',
  'download',
  'installed',
  'install',
  'anydesk',
  'teamviewer',
  'screen share',
  'screen sharing',
  'accessibility',
  'remote',
  'link',
  'hacked',
  'phone',
  'device',
  'freeze',
  'popup',
  'ಆ್ಯಪ್',
  'ಲಿಂಕ್',
  'ಫೋನ್',
  'ऐप',
  'लिंक',
  'फोन',
  'इंस्टॉल',
];

const THREAT_KEYWORDS = [
  'blackmail',
  'threat',
  'threatening',
  'extortion',
  'harass',
  'harassment',
  'nude',
  'intimate',
  'video',
  'sextortion',
  'photo',
  'leak',
  'whatsapp',
  'instagram',
  'police',
  'ಬೆದರಿಕೆ',
  'ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್',
  'धमकी',
  'ब्लैकमेल',
];

function countMatches(text: string, keywords: string[]): string[] {
  return keywords.filter((kw) => text.includes(kw));
}

/**
 * Local frontend-only demo parser that inspects a user's spoken or typed
 * incident description and maps it to a sample incident category and
 * pre-filled non-sensitive questionnaire answers.
 */
export function parseVoiceIncident(rawTranscript: string): VoiceIntakeResult {
  const text = rawTranscript.toLowerCase().trim();

  const financialHits = countMatches(text, FINANCIAL_KEYWORDS);
  const otpHits = countMatches(text, OTP_KEYWORDS);
  const appHits = countMatches(text, APP_KEYWORDS);
  const threatHits = countMatches(text, THREAT_KEYWORDS);

  // Score categories with clear tie-breaking priority
  const scores: { id: IncidentId; score: number; hits: string[] }[] = [
    { id: 'online-threats', score: threatHits.length * 2, hits: threatHits },
    { id: 'suspicious-app', score: appHits.length * 2, hits: appHits },
    { id: 'otp-pin-shared', score: otpHits.length * 2, hits: otpHits },
    { id: 'financial-fraud', score: financialHits.length * 1.5, hits: financialHits },
  ];

  scores.sort((a, b) => b.score - a.score);
  const winner = scores[0].score > 0 ? scores[0] : { id: 'financial-fraud' as IncidentId, hits: [] };

  const incidentId = winner.id;
  const answers: QuestionnaireAnswers = {};

  if (incidentId === 'financial-fraud') {
    if (text.includes('minute') || text.includes('hour') || text.includes('just now') || text.includes('now')) {
      answers.whenHappened = 'within-2-hours';
    } else if (text.includes('today') || text.includes('morning') || text.includes('evening')) {
      answers.whenHappened = 'today';
    } else if (text.includes('yesterday') || text.includes('days')) {
      answers.whenHappened = '1-to-3-days';
    } else {
      answers.whenHappened = 'within-2-hours';
    }

    if (text.includes('failed') || text.includes('not debited') || text.includes('stopped')) {
      answers.moneyTransferred = 'no';
    } else {
      answers.moneyTransferred = 'yes';
    }

    if (
      text.includes('upi') ||
      text.includes('gpay') ||
      text.includes('google pay') ||
      text.includes('phonepe') ||
      text.includes('paytm') ||
      text.includes('bhim')
    ) {
      answers.paymentMethod = 'upi';
    } else if (
      text.includes('debit card') ||
      text.includes('credit card') ||
      /\bcard\b/.test(text)
    ) {
      answers.paymentMethod = 'card';
    } else if (text.includes('net banking') || text.includes('netbanking')) {
      answers.paymentMethod = 'net-banking';
    } else if (text.includes('imps') || text.includes('neft') || text.includes('rtgs')) {
      answers.paymentMethod = 'imps-neft';
    } else {
      answers.paymentMethod = 'upi';
    }

    answers.contactedBank = text.includes('called bank') || text.includes('informed bank') ? 'yes' : 'no';
    answers.hasTransactionId = text.includes('utr') || text.includes('transaction id') ? 'yes' : 'not-sure';
  } else if (incidentId === 'otp-pin-shared') {
    if (text.includes('pin') || text.includes('password')) {
      answers.credentialType = text.includes('otp') ? 'both-or-unsure' : 'pin-or-password';
    } else {
      answers.credentialType = 'otp';
    }

    if (text.includes('card')) {
      answers.serviceInvolved = 'card';
    } else if (text.includes('email') || text.includes('gmail')) {
      answers.serviceInvolved = 'email';
    } else if (text.includes('instagram') || text.includes('facebook') || text.includes('whatsapp')) {
      answers.serviceInvolved = 'social-media';
    } else {
      answers.serviceInvolved = 'bank-upi';
    }

    answers.contactedProvider = text.includes('called') || text.includes('reported') ? 'yes' : 'no';
  } else if (incidentId === 'suspicious-app') {
    answers.installedUnfamiliarApp =
      text.includes('play store') || text.includes('app store') ? 'yes-store' : 'yes-link-apk';
    answers.grantedPermissions =
      text.includes('screen') || text.includes('accessibility') || text.includes('anydesk') || text.includes('remote')
        ? 'yes'
        : 'not-sure';
    answers.unusualBehavior =
      text.includes('freeze') || text.includes('slow') || text.includes('popup') || text.includes('sms')
        ? 'yes'
        : 'slightly';
  } else if (incidentId === 'online-threats') {
    answers.receivingThreats = text.includes('repeated') || text.includes('multiple') ? 'yes-repeated' : 'yes-recent';
    answers.demandingMoney =
      text.includes('money') || text.includes('pay') || text.includes('rs') || text.includes('₹') || text.includes('rupees')
        ? 'yes'
        : 'implied';
    answers.hasScreenshots = text.includes('screenshot') || text.includes('recording') ? 'yes' : 'partial';
    answers.immediateSafetyConcern =
      text.includes('danger') || text.includes('home') || text.includes('address') || text.includes('hurt')
        ? 'yes'
        : 'concerned';
  }

  return {
    incidentId,
    answers,
    detectedKeywords: winner.hits.slice(0, 5),
  };
}
