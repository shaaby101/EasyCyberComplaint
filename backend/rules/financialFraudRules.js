import { createActionTemplate } from './actionCatalog.js';

/**
 * Deterministic rule evaluation for Financial Fraud / UPI Scam.
 * Evaluates multiple conditions simultaneously and handles missing answers safely.
 */
export function evaluateFinancialFraud(answers = {}) {
  const actions = [];

  const moneyTransferred = answers.moneyTransferred;
  const whenHappened = answers.whenHappened;
  const contactedBank = answers.contactedBank;
  const hasTransactionId = answers.hasTransactionId;

  const isMoneyAtRisk = moneyTransferred !== 'no';
  const isImmediateWindow =
    !whenHappened || whenHappened === 'within-2-hours' || whenHappened === 'today';

  // 1. Bank contact / follow-up
  if (contactedBank !== 'yes') {
    actions.push(
      createActionTemplate({
        id: 'ff-contact-bank',
        priority: 'URGENT',
        titleKey: 'recommendations.financialFraud.contactBank.title',
        descriptionKey: 'recommendations.financialFraud.contactBank.desc',
        whyItMattersKey: 'recommendations.financialFraud.contactBank.why',
        link: {
          labelKey: 'recommendations.links.rbiSachet',
          url: 'https://sachet.rbi.org.in/',
        },
      })
    );
  } else {
    actions.push(
      createActionTemplate({
        id: 'ff-follow-up-bank',
        priority: 'HIGH',
        titleKey: 'recommendations.financialFraud.followUpBank.title',
        descriptionKey: 'recommendations.financialFraud.followUpBank.desc',
        whyItMattersKey: 'recommendations.financialFraud.followUpBank.why',
      })
    );
  }

  // 2. Call 1930 helpline
  actions.push(
    createActionTemplate({
      id: 'ff-report-1930',
      priority: isMoneyAtRisk ? 'URGENT' : 'HIGH',
      titleKey: 'recommendations.financialFraud.report1930.title',
      descriptionKey: 'recommendations.financialFraud.report1930.desc',
      whyItMattersKey: 'recommendations.financialFraud.report1930.why',
      link: {
        labelKey: 'recommendations.links.call1930',
        url: 'tel:1930',
        isPhone: true,
      },
    })
  );

  // 3. Report on cybercrime.gov.in
  actions.push(
    createActionTemplate({
      id: 'ff-file-portal',
      priority: isMoneyAtRisk ? 'URGENT' : 'HIGH',
      titleKey: 'recommendations.financialFraud.filePortal.title',
      descriptionKey: 'recommendations.financialFraud.filePortal.desc',
      whyItMattersKey: 'recommendations.financialFraud.filePortal.why',
      link: {
        labelKey: 'recommendations.links.cybercrimePortal',
        url: 'https://cybercrime.gov.in/',
      },
    })
  );

  // 4. Preserve transaction evidence (tailored if UTR is missing or unsure)
  const needsUtrSearch = hasTransactionId !== 'yes';
  actions.push(
    createActionTemplate({
      id: 'ff-preserve-evidence',
      priority: 'HIGH',
      titleKey: needsUtrSearch
        ? 'recommendations.financialFraud.preserveEvidenceFindUtr.title'
        : 'recommendations.financialFraud.preserveEvidence.title',
      descriptionKey: needsUtrSearch
        ? 'recommendations.financialFraud.preserveEvidenceFindUtr.desc'
        : 'recommendations.financialFraud.preserveEvidence.desc',
      whyItMattersKey: needsUtrSearch
        ? 'recommendations.financialFraud.preserveEvidenceFindUtr.why'
        : 'recommendations.financialFraud.preserveEvidence.why',
    })
  );

  // 5. Secure payment channels
  actions.push(
    createActionTemplate({
      id: 'ff-secure-upi-card',
      priority: 'RECOMMENDED',
      titleKey: 'recommendations.financialFraud.secureMethod.title',
      descriptionKey: 'recommendations.financialFraud.secureMethod.desc',
      whyItMattersKey: 'recommendations.financialFraud.secureMethod.why',
    })
  );

  const summaryKey = !isMoneyAtRisk
    ? 'prioritySummary.financialAttempted'
    : isImmediateWindow
    ? 'prioritySummary.financialUrgentImmediate'
    : 'prioritySummary.financialUrgentGeneral';

  const evidenceIds = [
    'transaction-utr',
    'bank-screenshot',
    'suspicious-phone',
    'chat-screenshots',
    'suspicious-url',
    'timestamps',
    'other-evidence',
  ];

  const resourceKeys = [
    'helpline1930',
    'cybercrimePortal',
    'bankOfficialChannels',
    'rbiSachet',
  ];

  return { actions, summaryKey, evidenceIds, resourceKeys };
}
