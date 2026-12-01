import { EvidenceItemDefinition } from '../types';

export const EVIDENCE_ITEMS: EvidenceItemDefinition[] = [
  {
    id: 'transaction-utr',
    labelKey: 'evidence.items.transactionUtr.label',
    hintKey: 'evidence.items.transactionUtr.hint',
  },
  {
    id: 'bank-screenshot',
    labelKey: 'evidence.items.bankScreenshot.label',
    hintKey: 'evidence.items.bankScreenshot.hint',
  },
  {
    id: 'suspicious-phone',
    labelKey: 'evidence.items.suspiciousPhone.label',
    hintKey: 'evidence.items.suspiciousPhone.hint',
  },
  {
    id: 'chat-screenshots',
    labelKey: 'evidence.items.chatScreenshots.label',
    hintKey: 'evidence.items.chatScreenshots.hint',
  },
  {
    id: 'suspicious-url',
    labelKey: 'evidence.items.suspiciousUrl.label',
    hintKey: 'evidence.items.suspiciousUrl.hint',
  },
  {
    id: 'timestamps',
    labelKey: 'evidence.items.timestamps.label',
    hintKey: 'evidence.items.timestamps.hint',
  },
  {
    id: 'email-communication',
    labelKey: 'evidence.items.emailCommunication.label',
    hintKey: 'evidence.items.emailCommunication.hint',
  },
  {
    id: 'other-evidence',
    labelKey: 'evidence.items.otherEvidence.label',
    hintKey: 'evidence.items.otherEvidence.hint',
  },
];
