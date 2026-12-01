import { createActionTemplate } from './actionCatalog.js';

/**
 * Deterministic rule evaluation for OTP or PIN Shared.
 * Never requests or processes actual OTP, PIN, or password values.
 */
export function evaluateOtpPinShared(answers = {}) {
  const actions = [];

  const serviceInvolved = answers.serviceInvolved;
  const contactedProvider = answers.contactedProvider;
  const isFinancialService =
    !serviceInvolved || serviceInvolved === 'bank-upi' || serviceInvolved === 'card';

  // 1. Contact bank / service provider
  if (contactedProvider !== 'yes') {
    actions.push(
      createActionTemplate({
        id: 'otp-contact-provider',
        priority: 'URGENT',
        titleKey: 'recommendations.otpPinShared.contactProvider.title',
        descriptionKey: 'recommendations.otpPinShared.contactProvider.desc',
        whyItMattersKey: 'recommendations.otpPinShared.contactProvider.why',
      })
    );
  } else {
    actions.push(
      createActionTemplate({
        id: 'otp-follow-up-provider',
        priority: 'HIGH',
        titleKey: 'recommendations.otpPinShared.followUpProvider.title',
        descriptionKey: 'recommendations.otpPinShared.followUpProvider.desc',
        whyItMattersKey: 'recommendations.otpPinShared.followUpProvider.why',
      })
    );
  }

  // 2. Change credentials from a clean device
  actions.push(
    createActionTemplate({
      id: 'otp-change-credentials',
      priority: 'URGENT',
      titleKey: 'recommendations.otpPinShared.changeCredentials.title',
      descriptionKey: 'recommendations.otpPinShared.changeCredentials.desc',
      whyItMattersKey: 'recommendations.otpPinShared.changeCredentials.why',
    })
  );

  // 3. Check recent transactions & call 1930 if financial
  if (isFinancialService) {
    actions.push(
      createActionTemplate({
        id: 'otp-check-transactions',
        priority: 'URGENT',
        titleKey: 'recommendations.otpPinShared.checkActivity.title',
        descriptionKey: 'recommendations.otpPinShared.checkActivity.desc',
        whyItMattersKey: 'recommendations.otpPinShared.checkActivity.why',
        link: {
          labelKey: 'recommendations.links.call1930',
          url: 'tel:1930',
          isPhone: true,
        },
      })
    );
  }

  // 4. Enable 2FA & report if fraud/takeover occurred
  actions.push(
    createActionTemplate({
      id: 'otp-enable-2fa',
      priority: 'HIGH',
      titleKey: 'recommendations.otpPinShared.secureAccount.title',
      descriptionKey: 'recommendations.otpPinShared.secureAccount.desc',
      whyItMattersKey: 'recommendations.otpPinShared.secureAccount.why',
      link: {
        labelKey: 'recommendations.links.cybercrimePortal',
        url: 'https://cybercrime.gov.in/',
      },
    })
  );

  // 5. Monitor SIM / mobile security
  actions.push(
    createActionTemplate({
      id: 'otp-monitor-sim',
      priority: 'RECOMMENDED',
      titleKey: 'recommendations.otpPinShared.monitorSim.title',
      descriptionKey: 'recommendations.otpPinShared.monitorSim.desc',
      whyItMattersKey: 'recommendations.otpPinShared.monitorSim.why',
      link: {
        labelKey: 'recommendations.links.sancharSaathi',
        url: 'https://sancharsaathi.gov.in/',
      },
    })
  );

  const evidenceIds = isFinancialService
    ? [
        'suspicious-phone',
        'transaction-utr',
        'bank-screenshot',
        'chat-screenshots',
        'suspicious-url',
        'timestamps',
        'other-evidence',
      ]
    : [
        'suspicious-phone',
        'chat-screenshots',
        'suspicious-url',
        'email-communication',
        'timestamps',
        'other-evidence',
      ];

  const resourceKeys = isFinancialService
    ? ['helpline1930', 'cybercrimePortal', 'bankOfficialChannels', 'sancharSaathi']
    : ['cybercrimePortal', 'sancharSaathi', 'helpline1930'];

  return {
    actions,
    summaryKey: 'prioritySummary.otpUrgent',
    evidenceIds,
    resourceKeys,
  };
}
