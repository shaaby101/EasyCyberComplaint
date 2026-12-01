export const VALID_INCIDENT_IDS = [
  'financial-fraud',
  'otp-pin-shared',
  'suspicious-app',
  'online-threats',
];

export const INCIDENTS = [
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

export function isValidIncidentId(id) {
  return typeof id === 'string' && VALID_INCIDENT_IDS.includes(id);
}
