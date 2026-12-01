import { IncidentId, RecommendationTemplate } from '../types';

export const DEMO_RECOMMENDATIONS: Record<IncidentId, RecommendationTemplate[]> = {
  'financial-fraud': [
    {
      id: 'ff-contact-bank',
      priority: 'URGENT',
      titleKey: 'recommendations.financialFraud.contactBank.title',
      descriptionKey: 'recommendations.financialFraud.contactBank.desc',
      whyItMattersKey: 'recommendations.financialFraud.contactBank.why',
      link: {
        labelKey: 'recommendations.links.rbiSachet',
        url: 'https://sachet.rbi.org.in/',
      },
      condition: (answers) => answers.contactedBank !== 'yes',
    },
    {
      id: 'ff-follow-up-bank',
      priority: 'HIGH',
      titleKey: 'recommendations.financialFraud.followUpBank.title',
      descriptionKey: 'recommendations.financialFraud.followUpBank.desc',
      whyItMattersKey: 'recommendations.financialFraud.followUpBank.why',
      condition: (answers) => answers.contactedBank === 'yes',
    },
    {
      id: 'ff-report-1930',
      priority: 'URGENT',
      titleKey: 'recommendations.financialFraud.report1930.title',
      descriptionKey: 'recommendations.financialFraud.report1930.desc',
      whyItMattersKey: 'recommendations.financialFraud.report1930.why',
      link: {
        labelKey: 'recommendations.links.call1930',
        url: 'tel:1930',
        isPhone: true,
      },
    },
    {
      id: 'ff-file-portal',
      priority: 'URGENT',
      titleKey: 'recommendations.financialFraud.filePortal.title',
      descriptionKey: 'recommendations.financialFraud.filePortal.desc',
      whyItMattersKey: 'recommendations.financialFraud.filePortal.why',
      link: {
        labelKey: 'recommendations.links.cybercrimePortal',
        url: 'https://cybercrime.gov.in/',
      },
      condition: (answers) => answers.moneyTransferred !== 'no',
    },
    {
      id: 'ff-preserve-evidence',
      priority: 'HIGH',
      titleKey: 'recommendations.financialFraud.preserveEvidence.title',
      descriptionKey: 'recommendations.financialFraud.preserveEvidence.desc',
      whyItMattersKey: 'recommendations.financialFraud.preserveEvidence.why',
    },
    {
      id: 'ff-secure-upi-card',
      priority: 'RECOMMENDED',
      titleKey: 'recommendations.financialFraud.secureMethod.title',
      descriptionKey: 'recommendations.financialFraud.secureMethod.desc',
      whyItMattersKey: 'recommendations.financialFraud.secureMethod.why',
    },
  ],

  'otp-pin-shared': [
    {
      id: 'otp-contact-provider',
      priority: 'URGENT',
      titleKey: 'recommendations.otpPinShared.contactProvider.title',
      descriptionKey: 'recommendations.otpPinShared.contactProvider.desc',
      whyItMattersKey: 'recommendations.otpPinShared.contactProvider.why',
      condition: (answers) => answers.contactedProvider !== 'yes',
    },
    {
      id: 'otp-change-credentials',
      priority: 'URGENT',
      titleKey: 'recommendations.otpPinShared.changeCredentials.title',
      descriptionKey: 'recommendations.otpPinShared.changeCredentials.desc',
      whyItMattersKey: 'recommendations.otpPinShared.changeCredentials.why',
    },
    {
      id: 'otp-check-transactions',
      priority: 'HIGH',
      titleKey: 'recommendations.otpPinShared.checkActivity.title',
      descriptionKey: 'recommendations.otpPinShared.checkActivity.desc',
      whyItMattersKey: 'recommendations.otpPinShared.checkActivity.why',
      link: {
        labelKey: 'recommendations.links.call1930',
        url: 'tel:1930',
        isPhone: true,
      },
      condition: (answers) =>
        answers.serviceInvolved === 'bank-upi' || answers.serviceInvolved === 'card',
    },
    {
      id: 'otp-enable-2fa',
      priority: 'HIGH',
      titleKey: 'recommendations.otpPinShared.secureAccount.title',
      descriptionKey: 'recommendations.otpPinShared.secureAccount.desc',
      whyItMattersKey: 'recommendations.otpPinShared.secureAccount.why',
      link: {
        labelKey: 'recommendations.links.cybercrimePortal',
        url: 'https://cybercrime.gov.in/',
      },
    },
    {
      id: 'otp-monitor-sim',
      priority: 'RECOMMENDED',
      titleKey: 'recommendations.otpPinShared.monitorSim.title',
      descriptionKey: 'recommendations.otpPinShared.monitorSim.desc',
      whyItMattersKey: 'recommendations.otpPinShared.monitorSim.why',
      link: {
        labelKey: 'recommendations.links.sancharSaathi',
        url: 'https://sancharsaathi.gov.in/',
      },
    },
  ],

  'suspicious-app': [
    {
      id: 'app-disconnect-network',
      priority: 'URGENT',
      titleKey: 'recommendations.suspiciousApp.disconnectNetwork.title',
      descriptionKey: 'recommendations.suspiciousApp.disconnectNetwork.desc',
      whyItMattersKey: 'recommendations.suspiciousApp.disconnectNetwork.why',
      condition: (answers) =>
        answers.grantedPermissions === 'yes' || answers.unusualBehavior === 'yes',
    },
    {
      id: 'app-revoke-permissions',
      priority: 'URGENT',
      titleKey: 'recommendations.suspiciousApp.revokePermissions.title',
      descriptionKey: 'recommendations.suspiciousApp.revokePermissions.desc',
      whyItMattersKey: 'recommendations.suspiciousApp.revokePermissions.why',
    },
    {
      id: 'app-alert-bank',
      priority: 'HIGH',
      titleKey: 'recommendations.suspiciousApp.alertBank.title',
      descriptionKey: 'recommendations.suspiciousApp.alertBank.desc',
      whyItMattersKey: 'recommendations.suspiciousApp.alertBank.why',
      link: {
        labelKey: 'recommendations.links.call1930',
        url: 'tel:1930',
        isPhone: true,
      },
    },
    {
      id: 'app-change-passwords-clean-device',
      priority: 'HIGH',
      titleKey: 'recommendations.suspiciousApp.changePasswords.title',
      descriptionKey: 'recommendations.suspiciousApp.changePasswords.desc',
      whyItMattersKey: 'recommendations.suspiciousApp.changePasswords.why',
    },
    {
      id: 'app-report-portal',
      priority: 'RECOMMENDED',
      titleKey: 'recommendations.suspiciousApp.reportPortal.title',
      descriptionKey: 'recommendations.suspiciousApp.reportPortal.desc',
      whyItMattersKey: 'recommendations.suspiciousApp.reportPortal.why',
      link: {
        labelKey: 'recommendations.links.cybercrimePortal',
        url: 'https://cybercrime.gov.in/',
      },
    },
  ],

  'online-threats': [
    {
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
      condition: (answers) => answers.immediateSafetyConcern !== 'no',
    },
    {
      id: 'ot-do-not-pay',
      priority: 'URGENT',
      titleKey: 'recommendations.onlineThreats.doNotPay.title',
      descriptionKey: 'recommendations.onlineThreats.doNotPay.desc',
      whyItMattersKey: 'recommendations.onlineThreats.doNotPay.why',
      condition: (answers) => answers.demandingMoney !== 'no',
    },
    {
      id: 'ot-preserve-chats',
      priority: 'HIGH',
      titleKey: 'recommendations.onlineThreats.preserveEvidence.title',
      descriptionKey: 'recommendations.onlineThreats.preserveEvidence.desc',
      whyItMattersKey: 'recommendations.onlineThreats.preserveEvidence.why',
    },
    {
      id: 'ot-report-cybercrime',
      priority: 'HIGH',
      titleKey: 'recommendations.onlineThreats.reportPortal.title',
      descriptionKey: 'recommendations.onlineThreats.reportPortal.desc',
      whyItMattersKey: 'recommendations.onlineThreats.reportPortal.why',
      link: {
        labelKey: 'recommendations.links.cybercrimePortal',
        url: 'https://cybercrime.gov.in/',
      },
    },
    {
      id: 'ot-block-and-privacy',
      priority: 'RECOMMENDED',
      titleKey: 'recommendations.onlineThreats.blockAndPrivacy.title',
      descriptionKey: 'recommendations.onlineThreats.blockAndPrivacy.desc',
      whyItMattersKey: 'recommendations.onlineThreats.blockAndPrivacy.why',
      link: {
        labelKey: 'recommendations.links.stopNcii',
        url: 'https://stopncii.org/',
      },
    },
  ],
};
