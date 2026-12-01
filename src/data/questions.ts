import { IncidentId, QuestionDefinition } from '../types';

export const QUESTIONS_BY_INCIDENT: Record<IncidentId, QuestionDefinition[]> = {
  'financial-fraud': [
    {
      id: 'whenHappened',
      type: 'radio',
      required: true,
      labelKey: 'questions.financialFraud.whenHappened.label',
      options: [
        { value: 'within-2-hours', labelKey: 'questions.financialFraud.whenHappened.options.within2Hours' },
        { value: 'today', labelKey: 'questions.financialFraud.whenHappened.options.today' },
        { value: '1-to-3-days', labelKey: 'questions.financialFraud.whenHappened.options.oneToThreeDays' },
        { value: 'more-than-3-days', labelKey: 'questions.financialFraud.whenHappened.options.moreThanThreeDays' },
      ],
    },
    {
      id: 'moneyTransferred',
      type: 'radio',
      required: true,
      labelKey: 'questions.financialFraud.moneyTransferred.label',
      options: [
        { value: 'yes', labelKey: 'questions.financialFraud.moneyTransferred.options.yes' },
        { value: 'no', labelKey: 'questions.financialFraud.moneyTransferred.options.no' },
        { value: 'not-sure', labelKey: 'questions.financialFraud.moneyTransferred.options.notSure' },
      ],
    },
    {
      id: 'paymentMethod',
      type: 'select',
      required: true,
      labelKey: 'questions.financialFraud.paymentMethod.label',
      placeholderKey: 'questions.common.selectPlaceholder',
      options: [
        { value: 'upi', labelKey: 'questions.financialFraud.paymentMethod.options.upi' },
        { value: 'card', labelKey: 'questions.financialFraud.paymentMethod.options.card' },
        { value: 'net-banking', labelKey: 'questions.financialFraud.paymentMethod.options.netBanking' },
        { value: 'imps-neft', labelKey: 'questions.financialFraud.paymentMethod.options.impsNeft' },
        { value: 'wallet-other', labelKey: 'questions.financialFraud.paymentMethod.options.walletOther' },
      ],
    },
    {
      id: 'contactedBank',
      type: 'radio',
      required: true,
      labelKey: 'questions.financialFraud.contactedBank.label',
      options: [
        { value: 'yes', labelKey: 'questions.financialFraud.contactedBank.options.yes' },
        { value: 'trying', labelKey: 'questions.financialFraud.contactedBank.options.trying' },
        { value: 'no', labelKey: 'questions.financialFraud.contactedBank.options.no' },
      ],
    },
    {
      id: 'hasTransactionId',
      type: 'radio',
      required: true,
      labelKey: 'questions.financialFraud.hasTransactionId.label',
      options: [
        { value: 'yes', labelKey: 'questions.financialFraud.hasTransactionId.options.yes' },
        { value: 'no', labelKey: 'questions.financialFraud.hasTransactionId.options.no' },
        { value: 'not-sure', labelKey: 'questions.financialFraud.hasTransactionId.options.notSure' },
      ],
    },
    {
      id: 'bankOrAppNote',
      type: 'text',
      required: false,
      labelKey: 'questions.financialFraud.bankOrAppNote.label',
      helperKey: 'questions.financialFraud.bankOrAppNote.helper',
      placeholderKey: 'questions.financialFraud.bankOrAppNote.placeholder',
    },
  ],

  'otp-pin-shared': [
    {
      id: 'credentialType',
      type: 'radio',
      required: true,
      labelKey: 'questions.otpPinShared.credentialType.label',
      options: [
        { value: 'otp', labelKey: 'questions.otpPinShared.credentialType.options.otp' },
        { value: 'pin-or-password', labelKey: 'questions.otpPinShared.credentialType.options.pinOrPassword' },
        { value: 'both-or-unsure', labelKey: 'questions.otpPinShared.credentialType.options.bothOrUnsure' },
      ],
    },
    {
      id: 'serviceInvolved',
      type: 'select',
      required: true,
      labelKey: 'questions.otpPinShared.serviceInvolved.label',
      placeholderKey: 'questions.common.selectPlaceholder',
      options: [
        { value: 'bank-upi', labelKey: 'questions.otpPinShared.serviceInvolved.options.bankUpi' },
        { value: 'card', labelKey: 'questions.otpPinShared.serviceInvolved.options.card' },
        { value: 'email', labelKey: 'questions.otpPinShared.serviceInvolved.options.email' },
        { value: 'social-media', labelKey: 'questions.otpPinShared.serviceInvolved.options.socialMedia' },
        { value: 'other-service', labelKey: 'questions.otpPinShared.serviceInvolved.options.otherService' },
      ],
    },
    {
      id: 'contactedProvider',
      type: 'radio',
      required: true,
      labelKey: 'questions.otpPinShared.contactedProvider.label',
      options: [
        { value: 'yes', labelKey: 'questions.otpPinShared.contactedProvider.options.yes' },
        { value: 'trying', labelKey: 'questions.otpPinShared.contactedProvider.options.trying' },
        { value: 'no', labelKey: 'questions.otpPinShared.contactedProvider.options.no' },
      ],
    },
    {
      id: 'serviceNameNote',
      type: 'text',
      required: false,
      labelKey: 'questions.otpPinShared.serviceNameNote.label',
      helperKey: 'questions.otpPinShared.serviceNameNote.helper',
      placeholderKey: 'questions.otpPinShared.serviceNameNote.placeholder',
    },
  ],

  'suspicious-app': [
    {
      id: 'installedUnfamiliarApp',
      type: 'radio',
      required: true,
      labelKey: 'questions.suspiciousApp.installedUnfamiliarApp.label',
      options: [
        { value: 'yes-link-apk', labelKey: 'questions.suspiciousApp.installedUnfamiliarApp.options.yesLinkApk' },
        { value: 'yes-store', labelKey: 'questions.suspiciousApp.installedUnfamiliarApp.options.yesStore' },
        { value: 'not-sure', labelKey: 'questions.suspiciousApp.installedUnfamiliarApp.options.notSure' },
        { value: 'no', labelKey: 'questions.suspiciousApp.installedUnfamiliarApp.options.no' },
      ],
    },
    {
      id: 'grantedPermissions',
      type: 'radio',
      required: true,
      labelKey: 'questions.suspiciousApp.grantedPermissions.label',
      options: [
        { value: 'yes', labelKey: 'questions.suspiciousApp.grantedPermissions.options.yes' },
        { value: 'not-sure', labelKey: 'questions.suspiciousApp.grantedPermissions.options.notSure' },
        { value: 'no', labelKey: 'questions.suspiciousApp.grantedPermissions.options.no' },
      ],
    },
    {
      id: 'unusualBehavior',
      type: 'radio',
      required: true,
      labelKey: 'questions.suspiciousApp.unusualBehavior.label',
      options: [
        { value: 'yes', labelKey: 'questions.suspiciousApp.unusualBehavior.options.yes' },
        { value: 'slightly', labelKey: 'questions.suspiciousApp.unusualBehavior.options.slightly' },
        { value: 'no', labelKey: 'questions.suspiciousApp.unusualBehavior.options.no' },
      ],
    },
    {
      id: 'appSourceNote',
      type: 'text',
      required: false,
      labelKey: 'questions.suspiciousApp.appSourceNote.label',
      helperKey: 'questions.suspiciousApp.appSourceNote.helper',
      placeholderKey: 'questions.suspiciousApp.appSourceNote.placeholder',
    },
  ],

  'online-threats': [
    {
      id: 'receivingThreats',
      type: 'radio',
      required: true,
      labelKey: 'questions.onlineThreats.receivingThreats.label',
      options: [
        { value: 'yes-repeated', labelKey: 'questions.onlineThreats.receivingThreats.options.yesRepeated' },
        { value: 'yes-recent', labelKey: 'questions.onlineThreats.receivingThreats.options.yesRecent' },
        { value: 'no', labelKey: 'questions.onlineThreats.receivingThreats.options.no' },
      ],
    },
    {
      id: 'demandingMoney',
      type: 'radio',
      required: true,
      labelKey: 'questions.onlineThreats.demandingMoney.label',
      options: [
        { value: 'yes', labelKey: 'questions.onlineThreats.demandingMoney.options.yes' },
        { value: 'implied', labelKey: 'questions.onlineThreats.demandingMoney.options.implied' },
        { value: 'no', labelKey: 'questions.onlineThreats.demandingMoney.options.no' },
      ],
    },
    {
      id: 'hasScreenshots',
      type: 'radio',
      required: true,
      labelKey: 'questions.onlineThreats.hasScreenshots.label',
      options: [
        { value: 'yes', labelKey: 'questions.onlineThreats.hasScreenshots.options.yes' },
        { value: 'partial', labelKey: 'questions.onlineThreats.hasScreenshots.options.partial' },
        { value: 'no', labelKey: 'questions.onlineThreats.hasScreenshots.options.no' },
      ],
    },
    {
      id: 'immediateSafetyConcern',
      type: 'radio',
      required: true,
      labelKey: 'questions.onlineThreats.immediateSafetyConcern.label',
      options: [
        { value: 'yes', labelKey: 'questions.onlineThreats.immediateSafetyConcern.options.yes' },
        { value: 'concerned', labelKey: 'questions.onlineThreats.immediateSafetyConcern.options.concerned' },
        { value: 'no', labelKey: 'questions.onlineThreats.immediateSafetyConcern.options.no' },
      ],
    },
    {
      id: 'platformNote',
      type: 'text',
      required: false,
      labelKey: 'questions.onlineThreats.platformNote.label',
      helperKey: 'questions.onlineThreats.platformNote.helper',
      placeholderKey: 'questions.onlineThreats.platformNote.placeholder',
    },
  ],
};
