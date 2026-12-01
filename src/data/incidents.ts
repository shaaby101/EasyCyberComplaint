import { IncidentDefinition } from '../types';

export const INCIDENTS: IncidentDefinition[] = [
  {
    id: 'financial-fraud',
    iconName: 'credit-card',
    titleKey: 'incidents.financialFraud.title',
    shortDescKey: 'incidents.financialFraud.desc',
    urgencyHintKey: 'incidents.financialFraud.urgencyHint',
  },
  {
    id: 'otp-pin-shared',
    iconName: 'key-round',
    titleKey: 'incidents.otpPinShared.title',
    shortDescKey: 'incidents.otpPinShared.desc',
    urgencyHintKey: 'incidents.otpPinShared.urgencyHint',
  },
  {
    id: 'suspicious-app',
    iconName: 'smartphone-nfc',
    titleKey: 'incidents.suspiciousApp.title',
    shortDescKey: 'incidents.suspiciousApp.desc',
    urgencyHintKey: 'incidents.suspiciousApp.urgencyHint',
  },
  {
    id: 'online-threats',
    iconName: 'shield-alert',
    titleKey: 'incidents.onlineThreats.title',
    shortDescKey: 'incidents.onlineThreats.desc',
    urgencyHintKey: 'incidents.onlineThreats.urgencyHint',
  },
];
