import { createActionTemplate } from './actionCatalog.js';

/**
 * Deterministic rule evaluation for Suspicious App / Compromised Device.
 * Provides cautious, validated security guidance only.
 */
export function evaluateSuspiciousApp(answers = {}) {
  const actions = [];

  const installedUnfamiliarApp = answers.installedUnfamiliarApp;
  const grantedPermissions = answers.grantedPermissions;
  const unusualBehavior = answers.unusualBehavior;

  const highRiskCompromise =
    !grantedPermissions ||
    grantedPermissions === 'yes' ||
    grantedPermissions === 'not-sure' ||
    unusualBehavior === 'yes' ||
    installedUnfamiliarApp === 'yes-link-apk';

  const appOrPermissionPresent =
    installedUnfamiliarApp !== 'no' || grantedPermissions !== 'no';

  // 1. Disconnect from network when remote access or unusual activity is possible
  if (highRiskCompromise) {
    actions.push(
      createActionTemplate({
        id: 'app-disconnect-network',
        priority: 'URGENT',
        titleKey: 'recommendations.suspiciousApp.disconnectNetwork.title',
        descriptionKey: 'recommendations.suspiciousApp.disconnectNetwork.desc',
        whyItMattersKey: 'recommendations.suspiciousApp.disconnectNetwork.why',
      })
    );
  }

  // 2. Revoke accessibility / device admin permissions & uninstall unknown app
  actions.push(
    createActionTemplate({
      id: 'app-revoke-permissions',
      priority: appOrPermissionPresent ? 'URGENT' : 'HIGH',
      titleKey: 'recommendations.suspiciousApp.revokePermissions.title',
      descriptionKey: 'recommendations.suspiciousApp.revokePermissions.desc',
      whyItMattersKey: 'recommendations.suspiciousApp.revokePermissions.why',
    })
  );

  // 3. Alert bank from another clean device & call 1930 if financial risk exists
  actions.push(
    createActionTemplate({
      id: 'app-alert-bank',
      priority:
        grantedPermissions === 'yes' && unusualBehavior === 'yes' ? 'URGENT' : 'HIGH',
      titleKey: 'recommendations.suspiciousApp.alertBank.title',
      descriptionKey: 'recommendations.suspiciousApp.alertBank.desc',
      whyItMattersKey: 'recommendations.suspiciousApp.alertBank.why',
      link: {
        labelKey: 'recommendations.links.call1930',
        url: 'tel:1930',
        isPhone: true,
      },
    })
  );

  // 4. Reset important passwords from another clean device
  actions.push(
    createActionTemplate({
      id: 'app-change-passwords-clean-device',
      priority: 'HIGH',
      titleKey: 'recommendations.suspiciousApp.changePasswords.title',
      descriptionKey: 'recommendations.suspiciousApp.changePasswords.desc',
      whyItMattersKey: 'recommendations.suspiciousApp.changePasswords.why',
    })
  );

  // 5. Preserve app details & report on cybercrime portal
  actions.push(
    createActionTemplate({
      id: 'app-report-portal',
      priority: 'RECOMMENDED',
      titleKey: 'recommendations.suspiciousApp.reportPortal.title',
      descriptionKey: 'recommendations.suspiciousApp.reportPortal.desc',
      whyItMattersKey: 'recommendations.suspiciousApp.reportPortal.why',
      link: {
        labelKey: 'recommendations.links.cybercrimePortal',
        url: 'https://cybercrime.gov.in/',
      },
    })
  );

  const summaryKey = highRiskCompromise
    ? 'prioritySummary.suspiciousAppUrgent'
    : 'prioritySummary.suspiciousAppModerate';

  const evidenceIds = [
    'suspicious-url',
    'suspicious-phone',
    'chat-screenshots',
    'timestamps',
    'bank-screenshot',
    'transaction-utr',
    'other-evidence',
  ];

  const resourceKeys = [
    'helpline1930',
    'cybercrimePortal',
    'bankOfficialChannels',
    'sancharSaathi',
  ];

  return { actions, summaryKey, evidenceIds, resourceKeys };
}
