import { createActionTemplate } from './actionCatalog.js';

/**
 * Deterministic rule evaluation for Online Threats or Blackmail.
 * Prioritises 112 emergency help whenever immediate physical danger or safety concern is indicated.
 */
export function evaluateOnlineThreats(answers = {}) {
  const actions = [];

  const demandingMoney = answers.demandingMoney;
  const hasScreenshots = answers.hasScreenshots;
  const immediateSafetyConcern = answers.immediateSafetyConcern;

  const hasSafetyConcern = immediateSafetyConcern !== 'no';
  const hasMoneyDemand = demandingMoney !== 'no';

  // 1. Immediate physical safety / 112
  if (hasSafetyConcern) {
    actions.push(
      createActionTemplate({
        id: 'ot-emergency-safety',
        priority: 'URGENT',
        titleKey: 'recommendations.onlineThreats.immediateSafety.title',
        descriptionKey: 'recommendations.onlineThreats.immediateSafety.desc',
        whyItMattersKey: 'recommendations.onlineThreats.immediateSafety.why',
        link: {
          labelKey: 'recommendations.links.call112',
          url: 'tel:112',
          isPhone: true,
        },
      })
    );
  }

  // 2. Do not pay extortion demands
  if (hasMoneyDemand) {
    actions.push(
      createActionTemplate({
        id: 'ot-do-not-pay',
        priority: 'URGENT',
        titleKey: 'recommendations.onlineThreats.doNotPay.title',
        descriptionKey: 'recommendations.onlineThreats.doNotPay.desc',
        whyItMattersKey: 'recommendations.onlineThreats.doNotPay.why',
      })
    );
  }

  // 3. Preserve screenshots & profile evidence (URGENT if not yet saved)
  actions.push(
    createActionTemplate({
      id: 'ot-preserve-chats',
      priority: hasScreenshots === 'no' ? 'URGENT' : 'HIGH',
      titleKey: 'recommendations.onlineThreats.preserveEvidence.title',
      descriptionKey: 'recommendations.onlineThreats.preserveEvidence.desc',
      whyItMattersKey: 'recommendations.onlineThreats.preserveEvidence.why',
    })
  );

  // 4. Official reporting on cybercrime.gov.in
  actions.push(
    createActionTemplate({
      id: 'ot-report-cybercrime',
      priority: 'HIGH',
      titleKey: 'recommendations.onlineThreats.reportPortal.title',
      descriptionKey: 'recommendations.onlineThreats.reportPortal.desc',
      whyItMattersKey: 'recommendations.onlineThreats.reportPortal.why',
      link: {
        labelKey: 'recommendations.links.cybercrimePortal',
        url: 'https://cybercrime.gov.in/',
      },
    })
  );

  // 5. Block accounts, tighten privacy & StopNCII
  actions.push(
    createActionTemplate({
      id: 'ot-block-and-privacy',
      priority: 'RECOMMENDED',
      titleKey: 'recommendations.onlineThreats.blockAndPrivacy.title',
      descriptionKey: 'recommendations.onlineThreats.blockAndPrivacy.desc',
      whyItMattersKey: 'recommendations.onlineThreats.blockAndPrivacy.why',
      link: {
        labelKey: 'recommendations.links.stopNcii',
        url: 'https://stopncii.org/',
      },
    })
  );

  const summaryKey = hasSafetyConcern
    ? 'prioritySummary.threatsEmergency112'
    : 'prioritySummary.threatsHigh';

  const evidenceIds = [
    'chat-screenshots',
    'suspicious-phone',
    'timestamps',
    'suspicious-url',
    'email-communication',
    ...(demandingMoney === 'yes' ? ['transaction-utr', 'bank-screenshot'] : []),
    'other-evidence',
  ];

  const resourceKeys = [
    ...(hasSafetyConcern ? ['emergency112'] : []),
    'cybercrimePortal',
    'stopNcii',
    ...(hasMoneyDemand ? ['helpline1930'] : []),
    ...(!hasSafetyConcern ? ['emergency112'] : []),
  ];

  return { actions, summaryKey, evidenceIds, resourceKeys };
}
