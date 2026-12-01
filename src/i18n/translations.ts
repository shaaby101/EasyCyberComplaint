import { Language } from '../types';

const en = {
  brand: {
    name: 'SAHAYA',
    subtitle: 'Your First Response to Cybercrime',
    shortTag: 'Cybercrime First-Response Guide',
  },
  nav: {
    home: 'Home',
    selectIncident: 'Select Incident',
    questionnaire: 'Questions',
    responsePlan: 'Response Plan',
    summary: 'Summary',
    call1930: 'Call 1930',
    startAgain: 'Start Again',
    languageLabel: 'Language',
  },
  common: {
    back: 'Back',
    continue: 'Continue',
    required: 'Required',
    optional: 'Optional',
    stepOf: 'Step {{current}} of {{total}}',
    answeredOf: '{{answered}} of {{total}} required answered',
    openOfficialLink: 'Open Official Resource',
    callNumber: 'Call {{number}}',
    privacyNoteTitle: 'Your privacy is protected',
    privacyNoteBody:
      'Do not enter passwords, OTPs, PINs, CVV numbers, or full bank account numbers. Everything stays locally in this browser session.',
  },
  emergency: {
    title: 'Urgent Emergency Notice',
    financialNotice:
      'Financial fraud? Call 1930 immediately and contact your bank through its official communication channels.',
    helpline1930Title: 'National Cybercrime Helpline',
    helpline1930Number: '1930',
    helpline1930Desc: '24/7 helpline to report financial cyber fraud and request urgent bank/transaction holds.',
    portalTitle: 'National Cybercrime Reporting Portal',
    portalUrlLabel: 'cybercrime.gov.in',
    portalDesc: 'Official Government of India portal to lodge cybercrime complaints.',
    emergency112Title: 'Emergency Police & Safety Support',
    emergency112Number: '112',
    emergency112Desc: 'Call 112 immediately if you face an urgent physical threat or immediate danger.',
    bankTitle: 'Your Bank’s Official Channels',
    bankDesc: 'Use only the phone number on the back of your debit/credit card or your bank’s official app/website.',
  },
  disclaimer: {
    title: 'Independent Support Prototype',
    text: 'SAHAYA is an independent support prototype and is not an official government or banking service.',
    noActionClaim:
      'SAHAYA provides step-by-step guidance only. It does not file official complaints, block bank accounts, or recover funds on your behalf.',
  },
  landing: {
    heroEyebrow: 'Calm, Step-by-Step Cybercrime First Aid',
    heroHeading: 'When a scam happens, know what to do next.',
    heroDesc:
      'Get clear, step-by-step guidance to respond to cybercrime, protect yourself and preserve important evidence.',
    getHelpNow: 'Get Help Now',
    howItWorksBtn: 'See How It Works',
    howItWorksTitle: 'How SAHAYA Works',
    howItWorksSubtitle:
      'Follow four calm, structured steps to take immediate protective action and organize your evidence.',
    steps: {
      step1Title: '1. Choose What Happened',
      step1Desc: 'Select the category that best matches the cyber incident you experienced.',
      step2Title: '2. Answer Quick Questions',
      step2Desc: 'Share only basic context — never passwords, OTPs, PINs, or account numbers.',
      step3Title: '3. Follow Your Action Plan',
      step3Desc: 'Review prioritized immediate steps and verified official reporting channels.',
      step4Title: '4. Track Evidence & Summary',
      step4Desc: 'Use the interactive checklist and print or save your summary for reporting.',
    },
    categoriesTitle: 'Four Cyber Incident Categories',
    categoriesSubtitle:
      'Select any category to begin guided response steps tailored to your situation.',
    startCategoryCta: 'Start with this category',
    whyTitle: 'Why Use SAHAYA?',
    whySubtitle: 'Designed to reduce panic in the critical first minutes after a cyber incident.',
    whyPoints: {
      clarityTitle: 'Clear Priorities Without Panic',
      clarityDesc:
        'Know what to do first — from calling 1930 and alerting your bank to securing compromised devices.',
      privacyTitle: 'Zero Sensitive Credentials Needed',
      privacyDesc:
        'We never ask for your OTP, UPI PIN, password, or bank login. Your inputs stay in your browser.',
      multilingualTitle: 'Available in English, ಕನ್ನಡ & हिन्दी',
      multilingualDesc:
        'Switch languages at any step without losing your questionnaire answers or checklist progress.',
      evidenceTitle: 'Ready-to-Report Evidence Checklist',
      evidenceDesc:
        'Organize UTRs, screenshots, timestamps, and phone numbers cleanly before calling or filing online.',
    },
    emergencySectionTitle: 'Official Emergency Contacts & Resources',
    emergencySectionSubtitle:
      'Always verify contact details and use official government or banking channels only.',
  },
  incidents: {
    pageTitle: 'What kind of cyber incident happened?',
    pageSubtitle:
      'Choose the option that closest matches what you are experiencing right now. You can change this later.',
    selectedBadge: 'Selected',
    selectionHint: 'Please select one incident card above to continue.',
    financialFraud: {
      title: 'Financial Fraud / UPI Scam',
      desc: 'Unauthorized UPI transfer, fake payment request, card fraud, or deceptive money transfer.',
      urgencyHint: 'Time-critical: Contact your bank and 1930 immediately.',
    },
    otpPinShared: {
      title: 'OTP or PIN Shared',
      desc: 'You accidentally shared an OTP, UPI PIN, ATM PIN, or account password with a caller or link.',
      urgencyHint: 'Act fast to secure accounts and change credentials.',
    },
    suspiciousApp: {
      title: 'Suspicious App / Compromised Device',
      desc: 'Installed an unknown APK/app, granted screen-sharing or accessibility access, or noticed strange phone behavior.',
      urgencyHint: 'Isolate device network and revoke risky permissions.',
    },
    onlineThreats: {
      title: 'Online Threats or Blackmail',
      desc: 'Receiving threatening messages, sextortion, impersonation, or online extortion demands.',
      urgencyHint: 'Preserve evidence safely and do not pay demands.',
    },
  },
  questions: {
    pageTitle: 'Tell us a little about what happened',
    pageSubtitle:
      'Answer these short questions so we can tailor the action steps for your situation.',
    generatePlanBtn: 'View Response Plan',
    assessingBtn: 'Generating Plan...',
    validationBanner: 'Please complete the highlighted required questions before continuing.',
    voicePrefilledBadge: 'Voice pre-filled — please verify',
    backendErrorTitle: 'Unable to reach assessment server',
    retryBtn: 'Retry Assessment',
    common: {
      selectPlaceholder: 'Select an option...',
    },
    financialFraud: {
      whenHappened: {
        label: 'When did the incident happen?',
        options: {
          within2Hours: 'Within the last 2 hours',
          today: 'Today (2 to 24 hours ago)',
          oneToThreeDays: '1 to 3 days ago',
          moreThanThreeDays: 'More than 3 days ago',
        },
      },
      moneyTransferred: {
        label: 'Was money transferred?',
        options: {
          yes: 'Yes, money was debited from my account',
          no: 'No, the attempt failed or was stopped',
          notSure: 'Not sure yet',
        },
      },
      paymentMethod: {
        label: 'Which payment method was used?',
        options: {
          upi: 'UPI (GPay, PhonePe, Paytm, BHIM, etc.)',
          card: 'Debit or Credit Card',
          netBanking: 'Net Banking',
          impsNeft: 'IMPS / NEFT / RTGS Bank Transfer',
          walletOther: 'Digital Wallet or Other Method',
        },
      },
      contactedBank: {
        label: 'Have you contacted your bank?',
        options: {
          yes: 'Yes, I have already reported it to my bank',
          trying: 'I am currently trying to reach them',
          no: 'Not yet',
        },
      },
      hasTransactionId: {
        label: 'Do you have the transaction ID / UTR?',
        options: {
          yes: 'Yes, I have the transaction ID or UTR',
          no: 'No, I do not have it right now',
          notSure: 'Not sure where to find it',
        },
      },
      bankOrAppNote: {
        label: 'Bank or payment app name',
        helper: 'Optional. Do NOT enter your account number, card number, PIN, or OTP.',
        placeholder: 'e.g., SBI, HDFC, PhonePe (no sensitive numbers)',
      },
    },
    otpPinShared: {
      credentialType: {
        label: 'Did you share an OTP, PIN or password?',
        options: {
          otp: 'Yes, I shared an OTP',
          pinOrPassword: 'Yes, I shared a PIN or password',
          bothOrUnsure: 'Both or I am not sure',
        },
      },
      serviceInvolved: {
        label: 'Which service was involved?',
        options: {
          bankUpi: 'Bank account or UPI app',
          card: 'Debit or Credit Card',
          email: 'Email account',
          socialMedia: 'Social media or messaging account',
          otherService: 'Other online service',
        },
      },
      contactedProvider: {
        label: 'Have you contacted the service provider?',
        options: {
          yes: 'Yes, I have contacted them',
          trying: 'Trying to contact support',
          no: 'Not yet',
        },
      },
      serviceNameNote: {
        label: 'Specific app or service name',
        helper: 'Optional. Never enter passwords, OTPs, or PINs here.',
        placeholder: 'e.g., Gmail, Instagram, Bank App',
      },
    },
    suspiciousApp: {
      installedUnfamiliarApp: {
        label: 'Did you install an unfamiliar application?',
        options: {
          yesLinkApk: 'Yes, from a link, WhatsApp, or APK file',
          yesStore: 'Yes, from an app store',
          notSure: 'Not sure',
          no: 'No, I did not install any new app',
        },
      },
      grantedPermissions: {
        label: 'Did you grant accessibility or screen-sharing permissions?',
        options: {
          yes: 'Yes, I granted accessibility or screen-sharing access',
          notSure: 'Not sure',
          no: 'No',
        },
      },
      unusualBehavior: {
        label: 'Is your device behaving unusually?',
        options: {
          yes: 'Yes (screen freezes, pop-ups, unknown SMS/calls, battery drain)',
          slightly: 'Slightly slower or unusual notifications',
          no: 'No unusual behavior noticed',
        },
      },
      appSourceNote: {
        label: 'Name of suspicious app or where the link came from',
        helper: 'Optional. Helps you remember details when reporting.',
        placeholder: 'e.g., Fake courier update app via SMS',
      },
    },
    onlineThreats: {
      receivingThreats: {
        label: 'Are you receiving threatening messages?',
        options: {
          yesRepeated: 'Yes, repeatedly or from multiple numbers/accounts',
          yesRecent: 'Yes, recently started',
          no: 'No direct threats right now',
        },
      },
      demandingMoney: {
        label: 'Is someone demanding money?',
        options: {
          yes: 'Yes, they are demanding money',
          implied: 'They have hinted or threatened to demand money',
          no: 'No money demand',
        },
      },
      hasScreenshots: {
        label: 'Do you have screenshots or other evidence?',
        options: {
          yes: 'Yes, I have saved screenshots or recordings',
          partial: 'Some details only',
          no: 'Not yet',
        },
      },
      immediateSafetyConcern: {
        label: 'Is there an immediate safety concern?',
        options: {
          yes: 'Yes, there is an immediate physical safety concern',
          concerned: 'I feel unsafe or worried about escalation',
          no: 'No immediate physical danger',
        },
      },
      platformNote: {
        label: 'Platform or app where contact occurred',
        helper: 'Optional. Do not paste sensitive personal information.',
        placeholder: 'e.g., WhatsApp, Instagram, Phone Call',
      },
    },
  },
  validation: {
    required: 'Please select or enter an answer for this required question.',
    tooLong: 'Please keep this note under 160 characters.',
    noSensitiveNumbers:
      'For your safety, please do not enter long digit sequences such as card, account, or phone numbers here.',
  },
  plan: {
    pageTitle: 'Your Illustrative Response Plan',
    pageSubtitle: 'Prioritized sample next steps tailored to your selected incident and responses.',
    selectedScenarioLabel: 'Selected Incident',
    editAnswers: 'Edit Answers',
    continueToSummary: 'View Printable Summary',
    actionLabel: 'Action {{number}}',
    whyItMatters: 'Why it matters',
    priority: {
      URGENT: 'URGENT',
      HIGH: 'HIGH',
      RECOMMENDED: 'RECOMMENDED',
    },
    emptyTitle: 'No recommendations could be generated',
    emptyDesc: 'Please select an incident and answer the questionnaire to view tailored steps.',
    loadingTitle: 'Generating your response plan...',
    incompleteTitle: 'Complete the questionnaire first',
    incompleteDesc:
      'Please review and submit your questionnaire answers so SAHAYA can generate your tailored response plan.',
    goToQuestionsBtn: 'Go to Questionnaire',
    retryBtn: 'Retry Assessment',
  },
  recommendations: {
    links: {
      call1930: 'Call 1930 (Cybercrime Helpline)',
      call112: 'Call 112 (Emergency)',
      cybercrimePortal: 'cybercrime.gov.in',
      rbiSachet: 'RBI Sachet Portal',
      sancharSaathi: 'Sanchar Saathi Portal',
      stopNcii: 'StopNCII.org',
    },
    financialFraud: {
      contactBank: {
        title: 'Contact Your Bank Immediately',
        desc: 'Contact your bank using its official communication channel (the helpline printed on your card or inside your verified banking app) and report the suspicious transaction to request an account/card freeze or dispute.',
        why: 'Your bank may be able to take protective action and flag the recipient transaction quickly.',
      },
      followUpBank: {
        title: 'Obtain Your Bank Complaint Reference Number',
        desc: 'Keep the ticket or complaint reference number from your bank call and confirm whether temporary card, UPI, or net banking limits should be enabled.',
        why: 'A bank reference number helps connect your bank dispute with official cybercrime reporting.',
      },
      report1930: {
        title: 'Report Financial Cyber Fraud',
        desc: 'Call India’s cybercrime helpline 1930 immediately and report the incident through the official cybercrime portal with your transaction details.',
        why: 'Early reporting in financial fraud helps authorities alert payment intermediaries faster.',
      },
      filePortal: {
        title: 'Submit Details on the National Cybercrime Portal',
        desc: 'Log your financial fraud complaint on cybercrime.gov.in using your transaction ID/UTR, date, time, and beneficiary details.',
        why: 'Creates an official complaint acknowledgment number that your bank and police can reference.',
      },
      preserveEvidence: {
        title: 'Preserve Transaction Evidence',
        desc: 'Keep your UTR / reference number, bank SMS alerts, transaction screenshots, caller numbers, chat messages, and exact timestamps without deleting anything.',
        why: 'Accurate evidence is essential for bank chargebacks and cybercrime investigations.',
      },
      secureMethod: {
        title: 'Secure Your Payment Apps and Cards',
        desc: 'Review active UPI mandates, disable international or unused card channels, and ensure no unauthorized forwarding or app permissions exist.',
        why: 'Reduces the risk of repeat unauthorized transactions.',
      },
    },
    otpPinShared: {
      contactProvider: {
        title: 'Alert Your Bank or Service Provider Immediately',
        desc: 'Call your bank or service provider through official support channels to report compromised credentials and temporarily freeze transactions or account access.',
        why: 'Immediate notification helps prevent unauthorized transfers or account takeover.',
      },
      changeCredentials: {
        title: 'Change Passwords and PINs from a Clean Device',
        desc: 'Update your account password, UPI PIN, and any reused passwords immediately using a trusted device. Do not use links sent by the caller.',
        why: 'Stops anyone holding the old OTP, PIN, or password from re-entering your account.',
      },
      checkActivity: {
        title: 'Check Recent Transactions & Call 1930 if Debited',
        desc: 'Review your recent bank statements, UPI history, and SMS alerts. If any unauthorized amount was debited, call 1930 immediately.',
        why: 'Fast detection and reporting improve the chance of timely action.',
      },
      secureAccount: {
        title: 'Enable Two-Factor Authentication & Report Incident',
        desc: 'Turn on app-based two-factor authentication, review logged-in devices, and document the incident on cybercrime.gov.in if fraud occurred.',
        why: 'Prevents attackers from keeping persistent sessions on your account.',
      },
      monitorSim: {
        title: 'Verify Active SIMs and Mobile Security',
        desc: 'Watch for sudden loss of mobile network signal (a sign of SIM swap) and verify registered mobile numbers on Sanchar Saathi.',
        why: 'Protects SMS-based alerts and banking recovery channels.',
      },
    },
    suspiciousApp: {
      disconnectNetwork: {
        title: 'Disconnect Device from Internet Immediately',
        desc: 'Turn on Airplane Mode or switch off Wi-Fi and mobile data on the affected phone right away to interrupt remote screen-sharing or background data access.',
        why: 'Cuts off active remote control or hidden forwarding by a malicious app.',
      },
      revokePermissions: {
        title: 'Revoke Accessibility & Uninstall the Unknown App',
        desc: 'Open device Settings → Accessibility / Device Admin Apps, turn off permissions for unfamiliar apps, and uninstall the suspicious app safely (or seek trusted technician help for a factory reset after backing up non-app personal files).',
        why: 'Malicious APK and remote-support apps abuse accessibility permissions to read OTPs and control screens.',
      },
      alertBank: {
        title: 'Alert Your Bank & Call 1930 if Financial Risk Exists',
        desc: 'Using a different, clean phone, contact your bank to temporarily lock UPI/net banking and call 1930 if any unauthorized transaction occurred.',
        why: 'Avoids performing banking actions from a potentially monitored phone.',
      },
      changePasswords: {
        title: 'Reset Important Passwords from Another Trusted Device',
        desc: 'Using a separate clean device, update passwords for your primary email, banking apps, and social accounts.',
        why: 'Ensures new passwords are not captured by keyloggers or screen readers on the affected device.',
      },
      reportPortal: {
        title: 'Preserve App Details & Report on Cybercrime Portal',
        desc: 'Note the app name, download link, sender number, and any SMS/call logs before removing the app, and report on cybercrime.gov.in.',
        why: 'Helps investigators trace malicious APK distribution links and numbers.',
      },
    },
    onlineThreats: {
      immediateSafety: {
        title: 'Prioritize Physical Safety — Call 112 if in Danger',
        desc: 'If someone threatens physical harm or knows your location, contact local emergency services at 112 immediately and inform a trusted family member or friend.',
        why: 'Your personal physical safety always comes first.',
      },
      doNotPay: {
        title: 'Do Not Pay Extortion or Blackmail Demands',
        desc: 'Stop engaging with the blackmailer and do not send money. Paying rarely stops demands and often leads to repeated extortion attempts.',
        why: 'Cutting off engagement and financial payment removes the attacker’s leverage.',
      },
      preserveEvidence: {
        title: 'Save Screenshots, Profiles, and Call Logs Safely',
        desc: 'Take clear screenshots showing profile URLs, usernames, phone numbers, threat messages, and timestamps before blocking or deleting anything.',
        why: 'Attackers often delete chats or deactivate accounts once blocked.',
      },
      reportPortal: {
        title: 'Report Online Harassment or Blackmail Officially',
        desc: 'Submit a complaint under Women/Child or Other Cybercrime categories on cybercrime.gov.in, or visit your nearest cyber police station with saved evidence.',
        why: 'Official reporting enables legal action and platform takedown support.',
      },
      blockAndPrivacy: {
        title: 'Block Accounts, Tighten Privacy & Protect Intimate Images',
        desc: 'Block the sender after capturing evidence, lock social media privacy settings, and if non-consensual intimate images are threatened, consider StopNCII.org.',
        why: 'Helps stop further contact and proactively blocks image sharing across participating platforms.',
      },
    },
  },
  evidence: {
    sectionTitle: 'Evidence Preservation Checklist',
    sectionSubtitle:
      'Check off items as you gather them locally. No files or personal data are uploaded anywhere.',
    uploadTitle: 'Select evidence files',
    uploadDescription: 'Choose any files you want listed in your final report.',
    bytesLabel: 'bytes',
    unknownFileType: 'file type unavailable',
    removeFile: 'Remove {{name}}',
    uploadPrivacyNote:
      'Files are not sent to SAHAYA or embedded in the report. The report lists their names and details; attach the original files separately when filing.',
    completedCount: '{{completed}} completed',
    remainingCount: '{{remaining}} remaining',
    percentComplete: '{{percent}}% ready',
    items: {
      transactionUtr: {
        label: 'Transaction ID / UTR',
        hint: '12-digit UTR or payment app reference ID from your bank SMS or payment receipt.',
      },
      bankScreenshot: {
        label: 'Bank transaction screenshot',
        hint: 'Screenshot showing debited amount, date, time, and recipient UPI ID or account.',
      },
      suspiciousPhone: {
        label: 'Suspicious phone number',
        hint: 'Caller phone numbers, WhatsApp numbers, or SMS sender IDs used by the scammer.',
      },
      chatScreenshots: {
        label: 'Messages or chat screenshots',
        hint: 'Full screenshots of SMS, WhatsApp, Telegram, email, or social media conversations.',
      },
      suspiciousUrl: {
        label: 'Suspicious website URL',
        hint: 'Exact phishing link, fake customer-care webpage, or APK download link (do not re-open it).',
      },
      timestamps: {
        label: 'Relevant timestamps',
        hint: 'Approximate time of calls, messages, app installation, and unauthorized debit.',
      },
      emailCommunication: {
        label: 'Email communication',
        hint: 'Phishing emails or bank alert emails with sender address and subject lines.',
      },
      otherEvidence: {
        label: 'Other relevant evidence',
        hint: 'Call recordings, suspicious app name, fake invoice, or bank complaint reference number.',
      },
    },
  },
  summary: {
    pageTitle: 'Incident Response & Evidence Summary',
    pageSubtitle:
      "Review the incident, the victim's account, questionnaire answers, response plan, and evidence before reporting.",
    printBtn: 'Print Summary',
    downloadBtn: 'Download Summary (.txt)',
    startAgainBtn: 'Start Again',
    confirmReset: 'Start a new session? This clears your current selections and checklist.',
    incidentSection: '1. Selected Incident',
    victimStatementSection: "2. Victim's Account (What Happened)",
    noVictimStatement: 'No spoken or typed account was provided.',
    victimStatementNote: 'Spoken input is shown as its recognized text.',
    answersSection: '3. Your Questionnaire Responses',
    noOptionalNote: 'Not provided',
    recommendationsSection: '4. Illustrative Response Plan',
    evidenceSection: '5. Evidence Checklist Status',
    uploadedEvidenceSection: 'Selected Evidence Files',
    noUploadedEvidence: 'No evidence files selected.',
    collectedLabel: 'Collected',
    pendingLabel: 'Still Needed',
    emergencySection: '6. Emergency Contacts & Official Resources',
    generatedNote: 'Generated locally on {{date}}',
  },
  errors: {
    noIncidentTitle: 'No incident selected yet',
    noIncidentDesc:
      'To show relevant questions, recommendations, or a summary, please start by choosing what kind of incident occurred.',
    goToIncidentSelection: 'Select an Incident',
    goHome: 'Return to Home',
    notFoundTitle: 'Page not found',
    notFoundDesc: 'The page you requested is not available. You can return home or start a new incident check.',
    unexpectedTitle: 'Something went wrong',
    unexpectedDesc:
      'An unexpected display error occurred. Your session can be safely reset without losing control.',
    resetSession: 'Reset & Return Home',
  },
  footer: {
    builtFor: 'SAHAYA — Public-Interest Cybercrime First-Response Prototype',
    quickLinks: 'Quick Navigation',
    officialHelp: 'Official Channels',
    copyright: 'Frontend Hackathon Prototype • Works locally without storing sensitive data.',
  },
  voice: {
    heroBtnTitle: 'Speak What Happened',
    heroBtnSubtitle: 'AI Voice Intake',
    heroBtnHelper: 'Describe the incident in your own words to prepare a draft complaint & response plan.',
    modalTitle: 'Voice Incident Assistant',
    modalSubtitle:
      'Speak naturally about what happened. SAHAYA will locally identify the incident type and prepare a draft complaint summary and action plan.',
    demoNotice:
      'Confirmed descriptions are sent to SAHAYA’s extraction API without permanent storage. SAHAYA prepares draft answers and guidance only and never files complaints automatically.',
    privacyWarning:
      'Please do NOT speak or type passwords, OTPs, PINs, or full bank account/card numbers.',
    tapToSpeak: 'Tap to Speak',
    listening: 'Listening... Tap to Stop',
    unsupportedVoice:
      'Live voice recognition is not supported in this browser. You can type what happened below or try a sample phrase.',
    micPermissionError:
      'Microphone access was blocked or unavailable. Please type your description below or use a sample phrase.',
    transcriptLabel: 'What happened (spoken or typed description)',
    transcriptPlaceholder:
      'Example: Someone called pretending to be my bank and ₹5,000 was debited via UPI 30 minutes ago...',
    trySampleLabel: 'Or try a sample incident:',
    samples: {
      upi: 'UPI money debited 30 mins ago',
      otp: 'Shared OTP with fake caller',
      app: 'Installed unknown APK screen-share app',
      threat: 'Blackmail messages demanding money',
    },
    sampleTexts: {
      upi: 'Someone sent a fake payment link and money was debited from my PhonePe UPI 30 minutes ago. I have not called my bank yet.',
      otp: 'I accidentally shared an OTP with a caller pretending to be customer support for my bank account.',
      app: 'I installed an unknown APK app from a WhatsApp link and granted screen-sharing permission. Now my phone is freezing.',
      threat: 'Someone is sending threatening messages on WhatsApp and demanding money right now.',
    },
    analyzeBtn: 'Extract Details & Prefill Questions',
    analyzingBtn: 'Analyzing Description...',
    clearBtn: 'Clear',
    continueManuallyBtn: 'Continue Manually',
    draftCardTitle: 'Extracted Incident Summary & Draft Answers',
    detectedCategoryLabel: 'Detected Category',
    manualSelectionTitle: 'Please choose the incident category manually',
    manualSelectionDesc:
      'We could not determine the incident category with high confidence from your description. Please choose the category manually.',
    reviewSummaryBanner:
      'Please review every pre-filled answer in the questionnaire. Unmentioned questions remain unanswered.',
    prefilledCount: '{{count}} pre-filled',
    unansweredCount: '{{count}} remaining to answer',
    replaceExistingLabel: 'Replace my existing questionnaire answers with these extracted answers',
    reviewAndCompleteBtn: 'Review & Complete Questionnaire',
    officialSubmissionHint:
      'Ready to file officially? Use this prepared summary when calling 1930 or submitting on cybercrime.gov.in.',
    applyPlanBtn: 'Open Tailored Response Plan',
    reviewQuestionsBtn: 'Review / Edit Pre-filled Questions',
    openSummaryBtn: 'Open Printable Complaint Draft',
  },
};

export type TranslationDict = typeof en;

const kn: TranslationDict = {
  brand: {
    name: 'SAHAYA (ಸಹಾಯ)',
    subtitle: 'ಸೈಬರ್ ಅಪರಾಧಕ್ಕೆ ನಿಮ್ಮ ಮೊದಲ ಪ್ರತಿಕ್ರಿಯೆ',
    shortTag: 'ಸೈಬರ್ ಅಪರಾಧ ಪ್ರಥಮ ಸ್ಪಂದನ ಮಾರ್ಗದರ್ಶಿ',
  },
  nav: {
    home: 'ಮುಖಪುಟ',
    selectIncident: 'ಘಟನೆ ಆಯ್ಕೆ',
    questionnaire: 'ಪ್ರಶ್ನಾವಳಿ',
    responsePlan: 'ಪ್ರತಿಕ್ರಿಯಾ ಯೋಜನೆ',
    summary: 'ಸಾರಾಂಶ',
    call1930: '1930 ಗೆ ಕರೆ ಮಾಡಿ',
    startAgain: 'ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ',
    languageLabel: 'ಭಾಷೆ',
  },
  common: {
    back: 'ಹಿಂದಕ್ಕೆ',
    continue: 'ಮುಂದುವರಿಸಿ',
    required: 'ಅಗತ್ಯವಿದೆ',
    optional: 'ಐಚ್ಛಿಕ',
    stepOf: 'ಹಂತ {{current}} / {{total}}',
    answeredOf: '{{total}} ಅಗತ್ಯ ಪ್ರಶ್ನೆಗಳಲ್ಲಿ {{answered}} ಕ್ಕೆ ಉತ್ತರಿಸಲಾಗಿದೆ',
    openOfficialLink: 'ಅಧಿಕೃತ ಜಾಲತಾಣ ತೆರೆಯಿರಿ',
    callNumber: '{{number}} ಗೆ ಕರೆ ಮಾಡಿ',
    privacyNoteTitle: 'ನಿಮ್ಮ ಗೌಪ್ಯತೆಯನ್ನು ರಕ್ಷಿಸಲಾಗಿದೆ',
    privacyNoteBody:
      'ದಯವಿಟ್ಟು ಪಾಸ್‌ವರ್ಡ್‌ಗಳು, OTP, PIN, CVV ಅಥವಾ ಸಂಪೂರ್ಣ ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆಗಳನ್ನು ನಮೂದಿಸಬೇಡಿ. ಎಲ್ಲಾ ಮಾಹಿತಿಯು ಈ ಬ್ರೌಸರ್ ಸೆಷನ್‌ನಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತದೆ.',
  },
  emergency: {
    title: 'ತುರ್ತು ಎಚ್ಚರಿಕೆ ಸೂಚನೆ',
    financialNotice:
      'ಹಣಕಾಸು ವಂಚನೆ ನಡೆದಿದೆಯೇ? ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನ ಅಧಿಕೃತ ಸಂಪರ್ಕ ಮಾರ್ಗಗಳ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.',
    helpline1930Title: 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ',
    helpline1930Number: '1930',
    helpline1930Desc: 'ಹಣಕಾಸು ಸೈಬರ್ ವಂಚನೆಯನ್ನು ವರದಿ ಮಾಡಲು ಮತ್ತು ತಕ್ಷಣದ ಬ್ಯಾಂಕ್ ಕ್ರಮಕ್ಕಾಗಿ 24/7 ಸಹಾಯವಾಣಿ.',
    portalTitle: 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ವರದಿ ಪೋರ್ಟಲ್',
    portalUrlLabel: 'cybercrime.gov.in',
    portalDesc: 'ಸೈಬರ್ ಅಪರಾಧ ದೂರುಗಳನ್ನು ಸಲ್ಲಿಸಲು ಭಾರತ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಪೋರ್ಟಲ್.',
    emergency112Title: 'ತುರ್ತು ಪೊಲೀಸ್ ಮತ್ತು ಸುರಕ್ಷತಾ ಸಹಾಯ',
    emergency112Number: '112',
    emergency112Desc: 'ತಕ್ಷಣದ ದೈಹಿಕ ಅಪಾಯ ಅಥವಾ ಬೆದರಿಕೆ ಇದ್ದಲ್ಲಿ ತಕ್ಷಣ 112 ಗೆ ಕರೆ ಮಾಡಿ.',
    bankTitle: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನ ಅಧಿಕೃತ ಸಂಪರ್ಕ ಮಾರ್ಗಗಳು',
    bankDesc: 'ನಿಮ್ಮ ಡೆಬಿಟ್/ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಹಿಂಭಾಗದಲ್ಲಿರುವ ಸಂಖ್ಯೆ ಅಥವಾ ಬ್ಯಾಂಕ್‌ನ ಅಧಿಕೃತ ಆ್ಯಪ್/ವೆಬ್‌ಸೈಟ್ ಮಾತ್ರ ಬಳಸಿ.',
  },
  disclaimer: {
    title: 'ಸ್ವತಂತ್ರ ಸಹಾಯ ಮೂಲಮಾದರಿ',
    text: 'SAHAYA ಒಂದು ಸ್ವತಂತ್ರ ಸಹಾಯ ಮೂಲಮಾದರಿಯಾಗಿದೆ (prototype) ಮತ್ತು ಇದು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಅಥವಾ ಬ್ಯಾಂಕಿಂಗ್ ಸೇವೆಯಲ್ಲ.',
    noActionClaim:
      'SAHAYA ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶನವನ್ನು ಮಾತ್ರ ನೀಡುತ್ತದೆ. ಇದು ನಿಮ್ಮ ಪರವಾಗಿ ಅಧಿಕೃತ ದೂರು ದಾಖಲಿಸುವುದಿಲ್ಲ, ಬ್ಯಾಂಕ್ ಖಾತೆ ನಿರ್ಬಂಧಿಸುವುದಿಲ್ಲ ಅಥವಾ ಹಣವನ್ನು ಮರಳಿ ಪಡೆಯುವುದಿಲ್ಲ.',
  },
  landing: {
    heroEyebrow: 'ಶಾಂತವಾದ, ಹಂತ-ಹಂತದ ಸೈಬರ್ ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ',
    heroHeading: 'ವಂಚನೆ ನಡೆದಾಗ, ಮುಂದೆ ಏನು ಮಾಡಬೇಕೆಂದು ತಿಳಿಯಿರಿ.',
    heroDesc:
      'ಸೈಬರ್ ಅಪರಾಧಕ್ಕೆ ಪ್ರತಿಕ್ರಿಯಿಸಲು, ನಿಮ್ಮನ್ನು ರಕ್ಷಿಸಿಕೊಳ್ಳಲು ಮತ್ತು ಪ್ರಮುಖ ಸಾಕ್ಷ್ಯಗಳನ್ನು ಸಂರಕ್ಷಿಸಲು ಸ್ಪಷ್ಟ, ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ.',
    getHelpNow: 'ಈಗಲೇ ಸಹಾಯ ಪಡೆಯಿರಿ',
    howItWorksBtn: 'ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
    howItWorksTitle: 'SAHAYA ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ',
    howItWorksSubtitle:
      'ತಕ್ಷಣದ ರಕ್ಷಣಾತ್ಮಕ ಕ್ರಮಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ಮತ್ತು ಸಾಕ್ಷ್ಯಗಳನ್ನು ಸಂಘಟಿಸಲು ನಾಲ್ಕು ಸುಲಭ ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ.',
    steps: {
      step1Title: '1. ಏನಾಯಿತು ಎಂಬುದನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      step1Desc: 'ನಿಮಗೆ ಎದುರಾದ ಸೈಬರ್ ಘಟನೆಗೆ ಸೂಕ್ತವಾದ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      step2Title: '2. ಸರಳ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ',
      step2Desc: 'ಮೂಲಭೂತ ವಿವರಗಳನ್ನು ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳಿ — ಪಾಸ್‌ವರ್ಡ್, OTP ಅಥವಾ PIN ಎಂದಿಗೂ ನೀಡಬೇಡಿ.',
      step3Title: '3. ಪ್ರತಿಕ್ರಿಯಾ ಯೋಜನೆಯನ್ನು ಅನುಸರಿಸಿ',
      step3Desc: 'ಆದ್ಯತೆಯ ತಕ್ಷಣದ ಕ್ರಮಗಳು ಮತ್ತು ಪರಿಶೀಲಿಸಿದ ಅಧಿಕೃತ ವರದಿ ಮಾರ್ಗಗಳನ್ನು ನೋಡಿ.',
      step4Title: '4. ಸಾಕ್ಷ್ಯ ಮತ್ತು ಸಾರಾಂಶ ಪಡೆಯಿರಿ',
      step4Desc: 'ಸಾಕ್ಷ್ಯ ಪರಿಶೀಲನಾ ಪಟ್ಟಿಯನ್ನು ಬಳಸಿ ಮತ್ತು ವರದಿ ಮಾಡಲು ಸಾರಾಂಶವನ್ನು ಮುದ್ರಿಸಿ ಅಥವಾ ಉಳಿಸಿ.',
    },
    categoriesTitle: 'ನಾಲ್ಕು ಸೈಬರ್ ಘಟನೆ ವರ್ಗಗಳು',
    categoriesSubtitle:
      'ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಗೆ ತಕ್ಕ ಮಾರ್ಗದರ್ಶನವನ್ನು ಪ್ರಾರಂಭಿಸಲು ಯಾವುದೇ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    startCategoryCta: 'ಈ ವರ್ಗದೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಿ',
    whyTitle: 'SAHAYA ಏಕೆ ಬಳಸಬೇಕು?',
    whySubtitle: 'ಸೈಬರ್ ಘಟನೆಯ ನಂತರದ ನಿರ್ಣಾಯಕ ಮೊದಲ ನಿಮಿಷಗಳಲ್ಲಿ ಗಾಬರಿಯನ್ನು ಕಡಿಮೆ ಮಾಡಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.',
    whyPoints: {
      clarityTitle: 'ಗಾಬರಿಯಿಲ್ಲದೆ ಸ್ಪಷ್ಟ ಆದ್ಯತೆಗಳು',
      clarityDesc:
        '1930 ಗೆ ಕರೆ ಮಾಡುವುದರಿಂದ ಹಿಡಿದು ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸುವುದು ಮತ್ತು ಸಾಧನವನ್ನು ಸುರಕ್ಷಿತಗೊಳಿಸುವವರೆಗೆ ಮೊದಲು ಏನು ಮಾಡಬೇಕೆಂದು ತಿಳಿಯಿರಿ.',
      privacyTitle: 'ಗೌಪ್ಯ ಮಾಹಿತಿಯ ಅಗತ್ಯವಿಲ್ಲ',
      privacyDesc:
        'ನಾವು ಎಂದಿಗೂ ನಿಮ್ಮ OTP, UPI PIN, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಲಾಗಿನ್ ಕೇಳುವುದಿಲ್ಲ. ಎಲ್ಲವೂ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿಯೇ ಇರುತ್ತದೆ.',
      multilingualTitle: 'English, ಕನ್ನಡ ಮತ್ತು हिन्दी ಯಲ್ಲಿ ಲಭ್ಯ',
      multilingualDesc:
        'ನಿಮ್ಮ ಪ್ರಶ್ನಾವಳಿ ಉತ್ತರಗಳು ಅಥವಾ ಸಾಕ್ಷ್ಯ ಪಟ್ಟಿಯನ್ನು ಕಳೆದುಕೊಳ್ಳದೆ ಯಾವುದೇ ಹಂತದಲ್ಲಿ ಭಾಷೆಯನ್ನು ಬದಲಾಯಿಸಿ.',
      evidenceTitle: 'ವರದಿ ಮಾಡಲು ಸಿದ್ಧ ಸಾಕ್ಷ್ಯ ಪಟ್ಟಿ',
      evidenceDesc:
        'ಕರೆ ಮಾಡುವ ಅಥವಾ ಆನ್‌ಲೈನ್ ದೂರು ಸಲ್ಲಿಸುವ ಮೊದಲು UTR, ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು, ಸಮಯ ಮತ್ತು ಫೋನ್ ಸಂಖ್ಯೆಗಳನ್ನು ವ್ಯವಸ್ಥಿತವಾಗಿ ಜೋಡಿಸಿ.',
    },
    emergencySectionTitle: 'ಅಧಿಕೃತ ತುರ್ತು ಸಂಪರ್ಕಗಳು ಮತ್ತು ಸಂಪನ್ಮೂಲಗಳು',
    emergencySectionSubtitle:
      'ಯಾವಾಗಲೂ ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಅಥವಾ ಬ್ಯಾಂಕಿಂಗ್ ಮಾರ್ಗಗಳನ್ನು ಮಾತ್ರ ಬಳಸಿ.',
  },
  incidents: {
    pageTitle: 'ಯಾವ ರೀತಿಯ ಸೈಬರ್ ಘಟನೆ ನಡೆದಿದೆ?',
    pageSubtitle:
      'ಈಗ ನೀವು ಎದುರಿಸುತ್ತಿರುವ ಪರಿಸ್ಥಿತಿಗೆ ಹತ್ತಿರವಿರುವ ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿ. ನಂತರ ಇದನ್ನು ಬದಲಾಯಿಸಬಹುದು.',
    selectedBadge: 'ಆಯ್ಕೆಯಾಗಿದೆ',
    selectionHint: 'ಮುಂದುವರಿಸಲು ದಯವಿಟ್ಟು ಮೇಲಿನ ಒಂದು ಘಟನೆಯ ಕಾರ್ಡ್ ಅನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    financialFraud: {
      title: 'ಹಣಕಾಸು ವಂಚನೆ / UPI ಮೋಸ',
      desc: 'ಅನಧಿಕೃತ UPI ವರ್ಗಾವಣೆ, ನಕಲಿ ಪಾವತಿ ವಿನಂತಿ, ಕಾರ್ಡ್ ವಂಚನೆ ಅಥವಾ ಮೋಸದ ಹಣ ವರ್ಗಾವಣೆ.',
      urgencyHint: 'ಸಮಯ ಅತ್ಯಂತ ಮುಖ್ಯ: ತಕ್ಷಣ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಮತ್ತು 1930 ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    },
    otpPinShared: {
      title: 'OTP ಅಥವಾ PIN ಹಂಚಿಕೊಳ್ಳಲಾಗಿದೆ',
      desc: 'ನೀವು ಆಕಸ್ಮಿಕವಾಗಿ OTP, UPI PIN, ATM PIN ಅಥವಾ ಖಾತೆ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಕರೆ ಮಾಡಿದವರಿಗೆ ಅಥವಾ ಲಿಂಕ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಂಡಿದ್ದೀರಿ.',
      urgencyHint: 'ಖಾತೆಗಳನ್ನು ರಕ್ಷಿಸಲು ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಲು ವೇಗವಾಗಿ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ.',
    },
    suspiciousApp: {
      title: 'ಅನುಮಾನಾಸ್ಪದ ಆ್ಯಪ್ / ಹ್ಯಾಕ್ ಆದ ಸಾಧನ',
      desc: 'ಅಪರಿಚಿತ APK/ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲಾಗಿದೆ, ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಅಥವಾ ಆಕ್ಸೆಸಿಬಿಲಿಟಿ ಅನುಮತಿ ನೀಡಲಾಗಿದೆ, ಅಥವಾ ಫೋನ್ ಅಸಹಜವಾಗಿ ವರ್ತಿಸುತ್ತಿದೆ.',
      urgencyHint: 'ಸಾಧನದ ನೆಟ್‌ವರ್ಕ್ ಕಡಿತಗೊಳಿಸಿ ಮತ್ತು ಅಪಾಯಕಾರಿ ಅನುಮತಿಗಳನ್ನು ತೆಗೆದುಹಾಕಿ.',
    },
    onlineThreats: {
      title: 'ಆನ್‌ಲೈನ್ ಬೆದರಿಕೆ ಅಥವಾ ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್',
      desc: 'ಬೆದರಿಕೆ ಸಂದೇಶಗಳು, ಸೆಕ್ಸ್‌ಟಾರ್ಷನ್, ನಕಲಿ ಗುರುತು ಬಳಕೆ ಅಥವಾ ಆನ್‌ಲೈನ್ ಸುಲಿಗೆ ಬೇಡಿಕೆಗಳು ಬರುತ್ತಿವೆ.',
      urgencyHint: 'ಸಾಕ್ಷ್ಯಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸಿ ಮತ್ತು ಹಣ ಪಾವತಿಸಬೇಡಿ.',
    },
  },
  questions: {
    pageTitle: 'ಏನಾಯಿತು ಎಂಬುದರ ಕುರಿತು ಸ್ವಲ್ಪ ಮಾಹಿತಿ ನೀಡಿ',
    pageSubtitle:
      'ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಗೆ ತಕ್ಕ ಪ್ರತಿಕ್ರಿಯಾ ಹಂತಗಳನ್ನು ತೋರಿಸಲು ಈ ಕಿರು ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ.',
    generatePlanBtn: 'ಪ್ರತಿಕ್ರಿಯಾ ಯೋಜನೆ ನೋಡಿ',
    assessingBtn: 'ಯೋಜನೆ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...',
    validationBanner: 'ಮುಂದುವರಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ಗುರುತಿಸಲಾದ ಅಗತ್ಯ ಪ್ರಶ್ನೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
    voicePrefilledBadge: 'ಧ್ವನಿಯಿಂದ ತುಂಬಲಾಗಿದೆ — ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ',
    backendErrorTitle: 'ಮೌಲ್ಯಮಾಪನ ಸರ್ವರ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
    retryBtn: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
    common: {
      selectPlaceholder: 'ಒಂದು ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿ...',
    },
    financialFraud: {
      whenHappened: {
        label: 'ಈ ಘಟನೆ ಯಾವಾಗ ನಡೆಯಿತು?',
        options: {
          within2Hours: 'ಕಳೆದ 2 ಗಂಟೆಗಳ ಒಳಗೆ',
          today: 'ಇಂದು (2 ರಿಂದ 24 ಗಂಟೆಗಳ ಹಿಂದೆ)',
          oneToThreeDays: '1 ರಿಂದ 3 ದಿನಗಳ ಹಿಂದೆ',
          moreThanThreeDays: '3 ದಿನಗಳಿಗಿಂತ ಹೆಚ್ಚು ಸಮಯದ ಹಿಂದೆ',
        },
      },
      moneyTransferred: {
        label: 'ಹಣ ವರ್ಗಾವಣೆಯಾಗಿದೆಯೇ?',
        options: {
          yes: 'ಹೌದು, ನನ್ನ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತವಾಗಿದೆ',
          no: 'ಇಲ್ಲ, ಪ್ರಯತ್ನ ವಿಫಲವಾಗಿದೆ ಅಥವಾ ತಡೆಯಲಾಗಿದೆ',
          notSure: 'ಇನ್ನೂ ಖಚಿತವಾಗಿಲ್ಲ',
        },
      },
      paymentMethod: {
        label: 'ಯಾವ ಪಾವತಿ ವಿಧಾನವನ್ನು ಬಳಸಲಾಗಿದೆ?',
        options: {
          upi: 'UPI (GPay, PhonePe, Paytm, BHIM ಇತ್ಯಾದಿ)',
          card: 'ಡೆಬಿಟ್ ಅಥವಾ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್',
          netBanking: 'ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್',
          impsNeft: 'IMPS / NEFT / RTGS ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ',
          walletOther: 'ಡಿಜಿಟಲ್ ವ್ಯಾಲೆಟ್ ಅಥವಾ ಇತರೆ ವಿಧಾನ',
        },
      },
      contactedBank: {
        label: 'ನೀವು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿದ್ದೀರಾ?',
        options: {
          yes: 'ಹೌದು, ನಾನು ಈಗಾಗಲೇ ಬ್ಯಾಂಕ್‌ಗೆ ವರದಿ ಮಾಡಿದ್ದೇನೆ',
          trying: 'ಸಂಪರ್ಕಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದೇನೆ',
          no: 'ಇನ್ನೂ ಇಲ್ಲ',
        },
      },
      hasTransactionId: {
        label: 'ನಿಮ್ಮ ಬಳಿ ವಹಿವಾಟು ಸಂಖ್ಯೆ (Transaction ID / UTR) ಇದೆಯೇ?',
        options: {
          yes: 'ಹೌದು, ನನ್ನ ಬಳಿ Transaction ID ಅಥವಾ UTR ಇದೆ',
          no: 'ಇಲ್ಲ, ಸದ್ಯಕ್ಕೆ ನನ್ನ ಬಳಿ ಇಲ್ಲ',
          notSure: 'ಎಲ್ಲಿ ನೋಡಬೇಕೆಂದು ತಿಳಿದಿಲ್ಲ',
        },
      },
      bankOrAppNote: {
        label: 'ಬ್ಯಾಂಕ್ ಅಥವಾ ಪಾವತಿ ಆ್ಯಪ್ ಹೆಸರು',
        helper: 'ಐಚ್ಛಿಕ. ನಿಮ್ಮ ಖಾತೆ ಸಂಖ್ಯೆ, ಕಾರ್ಡ್ ಸಂಖ್ಯೆ, PIN ಅಥವಾ OTP ನಮೂದಿಸಬೇಡಿ.',
        placeholder: 'ಉದಾ: SBI, HDFC, PhonePe (ಗೌಪ್ಯ ಸಂಖ್ಯೆ ಬೇಡ)',
      },
    },
    otpPinShared: {
      credentialType: {
        label: 'ನೀವು OTP, PIN ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಂಡಿದ್ದೀರಾ?',
        options: {
          otp: 'ಹೌದು, OTP ಹಂಚಿಕೊಂಡಿದ್ದೇನೆ',
          pinOrPassword: 'ಹೌದು, PIN ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಂಡಿದ್ದೇನೆ',
          bothOrUnsure: 'ಎರಡೂ ಅಥವಾ ಖಚಿತವಾಗಿಲ್ಲ',
        },
      },
      serviceInvolved: {
        label: 'ಯಾವ ಸೇವೆಯು ಒಳಗೊಂಡಿತ್ತು?',
        options: {
          bankUpi: 'ಬ್ಯಾಂಕ್ ಖಾತೆ ಅಥವಾ UPI ಆ್ಯಪ್',
          card: 'ಡೆಬಿಟ್ ಅಥವಾ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್',
          email: 'ಇಮೇಲ್ ಖಾತೆ',
          socialMedia: 'ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ಅಥವಾ ಮೆಸೇಜಿಂಗ್ ಖಾತೆ',
          otherService: 'ಇತರೆ ಆನ್‌ಲೈನ್ ಸೇವೆ',
        },
      },
      contactedProvider: {
        label: 'ನೀವು ಸೇವಾ ಪೂರೈಕೆದಾರರನ್ನು ಸಂಪರ್ಕಿಸಿದ್ದೀರಾ?',
        options: {
          yes: 'ಹೌದು, ಸಂಪರ್ಕಿಸಿದ್ದೇನೆ',
          trying: 'ಬೆಂಬಲ ಕೇಂದ್ರವನ್ನು ಸಂಪರ್ಕಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದೇನೆ',
          no: 'ಇನ್ನೂ ಇಲ್ಲ',
        },
      },
      serviceNameNote: {
        label: 'ನಿರ್ದಿಷ್ಟ ಆ್ಯಪ್ ಅಥವಾ ಸೇವೆಯ ಹೆಸರು',
        helper: 'ಐಚ್ಛಿಕ. ಇಲ್ಲಿ ಪಾಸ್‌ವರ್ಡ್, OTP ಅಥವಾ PIN ನಮೂದಿಸಬೇಡಿ.',
        placeholder: 'ಉದಾ: Gmail, Instagram, ಬ್ಯಾಂಕ್ ಆ್ಯಪ್',
      },
    },
    suspiciousApp: {
      installedUnfamiliarApp: {
        label: 'ನೀವು ಅಪರಿಚಿತ ಆ್ಯಪ್ ಅನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿದ್ದೀರಾ?',
        options: {
          yesLinkApk: 'ಹೌದು, ಲಿಂಕ್, WhatsApp ಅಥವಾ APK ಫೈಲ್ ಮೂಲಕ',
          yesStore: 'ಹೌದು, ಆ್ಯಪ್ ಸ್ಟೋರ್‌ನಿಂದ',
          notSure: 'ಖಚಿತವಾಗಿಲ್ಲ',
          no: 'ಇಲ್ಲ, ಯಾವುದೇ ಹೊಸ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿಲ್ಲ',
        },
      },
      grantedPermissions: {
        label: 'ನೀವು ಆಕ್ಸೆಸಿಬಿಲಿಟಿ (Accessibility) ಅಥವಾ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಅನುಮತಿ ನೀಡಿದ್ದೀರಾ?',
        options: {
          yes: 'ಹೌದು, ಆಕ್ಸೆಸಿಬಿಲಿಟಿ ಅಥವಾ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಅನುಮತಿ ನೀಡಿದ್ದೇನೆ',
          notSure: 'ಖಚಿತವಾಗಿಲ್ಲ',
          no: 'ಇಲ್ಲ',
        },
      },
      unusualBehavior: {
        label: 'ನಿಮ್ಮ ಸಾಧನವು ಅಸಹಜವಾಗಿ ವರ್ತಿಸುತ್ತಿದೆಯೇ?',
        options: {
          yes: 'ಹೌದು (ಸ್ಕ್ರೀನ್ ಹ್ಯಾಂಗ್, ಪಾಪ್-ಅಪ್‌ಗಳು, ಅಪರಿಚಿತ SMS/ಕರೆ, ಬ್ಯಾಟರಿ ಬೇಗ ಖಾಲಿ)',
          slightly: 'ಸ್ವಲ್ಪ ನಿಧಾನವಾಗಿದೆ ಅಥವಾ ಅಪರಿಚಿತ ನೋಟಿಫಿಕೇಶನ್‌ಗಳು ಬರುತ್ತಿವೆ',
          no: 'ಯಾವುದೇ ಅಸಹಜ ವರ್ತನೆ ಕಂಡುಬಂದಿಲ್ಲ',
        },
      },
      appSourceNote: {
        label: 'ಅನುಮಾನಾಸ್ಪದ ಆ್ಯಪ್ ಹೆಸರು ಅಥವಾ ಲಿಂಕ್ ಎಲ್ಲಿಂದ ಬಂತು',
        helper: 'ಐಚ್ಛಿಕ. ವರದಿ ಮಾಡುವಾಗ ವಿವರಗಳನ್ನು ನೆನಪಿಟ್ಟುಕೊಳ್ಳಲು ಸಹಾಯವಾಗುತ್ತದೆ.',
        placeholder: 'ಉದಾ: SMS ಮೂಲಕ ಬಂದ ನಕಲಿ ಕೊರಿಯರ್ ಆ್ಯಪ್',
      },
    },
    onlineThreats: {
      receivingThreats: {
        label: 'ನಿಮಗೆ ಬೆದರಿಕೆ ಸಂದೇಶಗಳು ಬರುತ್ತಿವೆಯೇ?',
        options: {
          yesRepeated: 'ಹೌದು, ಪದೇ ಪದೇ ಅಥವಾ ಹಲವು ಸಂಖ್ಯೆ/ಖಾತೆಗಳಿಂದ',
          yesRecent: 'ಹೌದು, ಇತ್ತೀಚೆಗೆ ಪ್ರಾರಂಭವಾಗಿದೆ',
          no: 'ಸದ್ಯಕ್ಕೆ ನೇರ ಬೆದರಿಕೆಗಳಿಲ್ಲ',
        },
      },
      demandingMoney: {
        label: 'ಯಾರಾದರೂ ಹಣಕ್ಕೆ ಬೇಡಿಕೆ ಇಡುತ್ತಿದ್ದಾರೆಯೇ?',
        options: {
          yes: 'ಹೌದು, ಹಣಕ್ಕಾಗಿ ಒತ್ತಾಯಿಸುತ್ತಿದ್ದಾರೆ',
          implied: 'ಹಣ ಕೇಳುವ ಸುಳಿವು ಅಥವಾ ಬೆದರಿಕೆ ನೀಡಿದ್ದಾರೆ',
          no: 'ಹಣದ ಬೇಡಿಕೆ ಇಲ್ಲ',
        },
      },
      hasScreenshots: {
        label: 'ನಿಮ್ಮ ಬಳಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು ಅಥವಾ ಇತರೆ ಸಾಕ್ಷ್ಯಗಳಿವೆಯೇ?',
        options: {
          yes: 'ಹೌದು, ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು ಅಥವಾ ರೆಕಾರ್ಡಿಂಗ್ ಉಳಿಸಿದ್ದೇನೆ',
          partial: 'ಕೆಲವು ವಿವರಗಳು ಮಾತ್ರ ಇವೆ',
          no: 'ಇನ್ನೂ ಇಲ್ಲ',
        },
      },
      immediateSafetyConcern: {
        label: 'ತಕ್ಷಣದ ಸುರಕ್ಷತಾ ಅಪಾಯ ಇದೆಯೇ?',
        options: {
          yes: 'ಹೌದು, ತಕ್ಷಣದ ದೈಹಿಕ ಸುರಕ್ಷತೆಯ ಆತಂಕವಿದೆ',
          concerned: 'ನನಗೆ ಅಸುರಕ್ಷತೆ ಅಥವಾ ಪರಿಸ್ಥಿತಿ ಗಂಭೀರವಾಗುವ ಭಯವಿದೆ',
          no: 'ತಕ್ಷಣದ ದೈಹಿಕ ಅಪಾಯವಿಲ್ಲ',
        },
      },
      platformNote: {
        label: 'ಸಂಪರ್ಕ ನಡೆದ ವೇದಿಕೆ ಅಥವಾ ಆ್ಯಪ್',
        helper: 'ಐಚ್ಛಿಕ. ಗೌಪ್ಯ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ನಮೂದಿಸಬೇಡಿ.',
        placeholder: 'ಉದಾ: WhatsApp, Instagram, ಫೋನ್ ಕರೆ',
      },
    },
  },
  validation: {
    required: 'ದಯವಿಟ್ಟು ಈ ಅಗತ್ಯ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ನಮೂದಿಸಿ.',
    tooLong: 'ದಯವಿಟ್ಟು ಈ ಟಿಪ್ಪಣಿಯನ್ನು 160 ಅಕ್ಷರಗಳ ಒಳಗೆ ಇರಿಸಿ.',
    noSensitiveNumbers:
      'ನಿಮ್ಮ ಸುರಕ್ಷತೆಗಾಗಿ, ದಯವಿಟ್ಟು ಕಾರ್ಡ್, ಖಾತೆ ಅಥವಾ ಫೋನ್ ಸಂಖ್ಯೆಗಳಂತಹ ಉದ್ದದ ಅಂಕಿಗಳನ್ನು ಇಲ್ಲಿ ನಮೂದಿಸಬೇಡಿ.',
  },
  plan: {
    pageTitle: 'ನಿಮ್ಮ ಉದಾಹರಣಾತ್ಮಕ ಪ್ರತಿಕ್ರಿಯಾ ಯೋಜನೆ',
    pageSubtitle: 'ನಿಮ್ಮ ಆಯ್ದ ಘಟನೆ ಮತ್ತು ಉತ್ತರಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಆದ್ಯತೆಯ ಮುಂದಿನ ಹಂತಗಳು.',
    selectedScenarioLabel: 'ಆಯ್ಕೆಮಾಡಿದ ಘಟನೆ',
    editAnswers: 'ಉತ್ತರಗಳನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಿ',
    continueToSummary: 'ಮುದ್ರಿಸಬಹುದಾದ ಸಾರಾಂಶ ನೋಡಿ',
    actionLabel: 'ಕ್ರಮ {{number}}',
    whyItMatters: 'ಇದು ಏಕೆ ಮುಖ್ಯ',
    priority: {
      URGENT: 'ತುರ್ತು (URGENT)',
      HIGH: 'ಅತಿ ಮುಖ್ಯ (HIGH)',
      RECOMMENDED: 'ಶಿಫಾರಸು (RECOMMENDED)',
    },
    emptyTitle: 'ಯಾವುದೇ ಶಿಫಾರಸುಗಳನ್ನು ತೋರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
    emptyDesc: 'ಸೂಕ್ತ ಹಂತಗಳನ್ನು ನೋಡಲು ದಯವಿಟ್ಟು ಘಟನೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಪ್ರಶ್ನಾವಳಿಯನ್ನು ಭರ್ತಿ ಮಾಡಿ.',
    loadingTitle: 'ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯಾ ಯೋಜನೆಯನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...',
    incompleteTitle: 'ಮೊದಲು ಪ್ರಶ್ನಾವಳಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ',
    incompleteDesc:
      'ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಗೆ ತಕ್ಕ ಪ್ರತಿಕ್ರಿಯಾ ಯೋಜನೆಯನ್ನು ಪಡೆಯಲು ದಯವಿಟ್ಟು ಪ್ರಶ್ನಾವಳಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಸಲ್ಲಿಸಿ.',
    goToQuestionsBtn: 'ಪ್ರಶ್ನಾವಳಿಗೆ ಹೋಗಿ',
    retryBtn: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
  },
  recommendations: {
    links: {
      call1930: '1930 ಗೆ ಕರೆ ಮಾಡಿ (ಸೈಬರ್ ಸಹಾಯವಾಣಿ)',
      call112: '112 ಗೆ ಕರೆ ಮಾಡಿ (ತುರ್ತು)',
      cybercrimePortal: 'cybercrime.gov.in',
      rbiSachet: 'RBI ಸಚೇತ್ ಪೋರ್ಟಲ್',
      sancharSaathi: 'ಸಂಚಾರ್ ಸಾಥಿ ಪೋರ್ಟಲ್',
      stopNcii: 'StopNCII.org',
    },
    financialFraud: {
      contactBank: {
        title: 'ತಕ್ಷಣ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ',
        desc: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನ ಅಧಿಕೃತ ಸಂಪರ್ಕ ಮಾರ್ಗದ ಮೂಲಕ (ಕಾರ್ಡ್ ಹಿಂಭಾಗದ ಸಂಖ್ಯೆ ಅಥವಾ ಅಧಿಕೃತ ಆ್ಯಪ್) ತಕ್ಷಣ ಸಂಪರ್ಕಿಸಿ ಅನುಮಾನಾಸ್ಪದ ವಹಿವಾಟನ್ನು ವರದಿ ಮಾಡಿ ಹಾಗೂ ಖಾತೆ/ಕಾರ್ಡ್ ತಾತ್ಕಾಲಿಕವಾಗಿ ತಡೆಹಿಡಿಯಲು ವಿನಂತಿಸಿ.',
        why: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ರಕ್ಷಣಾತ್ಮಕ ಕ್ರಮ ಕೈಗೊಳ್ಳಲು ಮತ್ತು ಸ್ವೀಕರಿಸುವ ಖಾತೆಯನ್ನು ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಬಹುದು.',
      },
      followUpBank: {
        title: 'ಬ್ಯಾಂಕ್ ದೂರು ಉಲ್ಲೇಖ ಸಂಖ್ಯೆಯನ್ನು ಪಡೆಯಿರಿ',
        desc: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಕರೆಯ ದೂರು ಸಂಖ್ಯೆಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಬರೆದಿಟ್ಟುಕೊಳ್ಳಿ ಮತ್ತು ಕಾರ್ಡ್, UPI ಅಥವಾ ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಮಿತಿಗಳನ್ನು ಕಡಿಮೆ ಮಾಡಬೇಕೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
        why: 'ಅಧಿಕೃತ ಸೈಬರ್ ಅಪರಾಧ ವರದಿಯೊಂದಿಗೆ ಬ್ಯಾಂಕ್ ವಿವಾದವನ್ನು ಜೋಡಿಸಲು ಇದು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
      },
      report1930: {
        title: 'ಹಣಕಾಸು ಸೈಬರ್ ವಂಚನೆಯನ್ನು ವರದಿ ಮಾಡಿ',
        desc: 'ತಕ್ಷಣ ಭಾರತದ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ವಹಿವಾಟಿನ ವಿವರಗಳೊಂದಿಗೆ ಅಧಿಕೃತ ಸೈಬರ್ ಅಪರಾಧ ಪೋರ್ಟಲ್ ಮೂಲಕ ವರದಿ ಮಾಡಿ.',
        why: 'ಹಣಕಾಸು ವಂಚನೆಯಲ್ಲಿ ಶೀಘ್ರ ವರದಿ ಮಾಡುವುದರಿಂದ ಪಾವತಿ ಸಂಸ್ಥೆಗಳಿಗೆ ವೇಗವಾಗಿ ಎಚ್ಚರಿಕೆ ನೀಡಲು ಸಾಧ್ಯವಾಗುತ್ತದೆ.',
      },
      filePortal: {
        title: 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ',
        desc: 'ನಿಮ್ಮ Transaction ID/UTR, ದಿನಾಂಕ, ಸಮಯ ಮತ್ತು ವಿವರಗಳೊಂದಿಗೆ cybercrime.gov.in ನಲ್ಲಿ ಹಣಕಾಸು ವಂಚನೆ ದೂರನ್ನು ಸಲ್ಲಿಸಿ.',
        why: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಮತ್ತು ಪೊಲೀಸರು ಬಳಸಬಹುದಾದ ಅಧಿಕೃತ ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆ ದೊರೆಯುತ್ತದೆ.',
      },
      preserveEvidence: {
        title: 'ವಹಿವಾಟಿನ ಸಾಕ್ಷ್ಯಗಳನ್ನು ಸಂರಕ್ಷಿಸಿ',
        desc: 'ನಿಮ್ಮ UTR / ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ, ಬ್ಯಾಂಕ್ SMS ಎಚ್ಚರಿಕೆಗಳು, ವಹಿವಾಟಿನ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು, ಕರೆ ಸಂಖ್ಯೆಗಳು, ಚಾಟ್ ಸಂದೇಶಗಳು ಮತ್ತು ನಿಖರ ಸಮಯಗಳನ್ನು ಅಳಿಸದೆ ಉಳಿಸಿ.',
        why: 'ಬ್ಯಾಂಕ್ ಪರಿಶೀಲನೆ ಮತ್ತು ಸೈಬರ್ ಅಪರಾಧ ತನಿಖೆಗೆ ನಿಖರ ಸಾಕ್ಷ್ಯ ಅತ್ಯಗತ್ಯ.',
      },
      secureMethod: {
        title: 'ನಿಮ್ಮ ಪಾವತಿ ಆ್ಯಪ್‌ಗಳು ಮತ್ತು ಕಾರ್ಡ್‌ಗಳನ್ನು ಸುರಕ್ಷಿತಗೊಳಿಸಿ',
        desc: 'ಸಕ್ರಿಯ UPI ಆಟೋ-ಪೇ ಅನುಮತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಬಳಕೆಯಲ್ಲಿಲ್ಲದ ಅಂತರರಾಷ್ಟ್ರೀಯ/ಆನ್‌ಲೈನ್ ಕಾರ್ಡ್ ಚಾನೆಲ್‌ಗಳನ್ನು ಆಫ್ ಮಾಡಿ.',
        why: 'ಮತ್ತೆ ಅನಧಿಕೃತ ವಹಿವಾಟುಗಳು ನಡೆಯುವ ಅಪಾಯವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
      },
    },
    otpPinShared: {
      contactProvider: {
        title: 'ತಕ್ಷಣ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸೇವಾ ಪೂರೈಕೆದಾರರಿಗೆ ತಿಳಿಸಿ',
        desc: 'ಅಧಿಕೃತ ಬೆಂಬಲ ಸಂಖ್ಯೆಯ ಮೂಲಕ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸೇವಾ ಪೂರೈಕೆದಾರರಿಗೆ ಕರೆ ಮಾಡಿ ಗೌಪ್ಯ ಮಾಹಿತಿ ಹಂಚಿಕೊಂಡಿರುವುದನ್ನು ತಿಳಿಸಿ ಮತ್ತು ಖಾತೆಯನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿರ್ಬಂಧಿಸಿ.',
        why: 'ತಕ್ಷಣದ ಮಾಹಿತಿಯು ಅನಧಿಕೃತ ಹಣ ವರ್ಗಾವಣೆ ಅಥವಾ ಖಾತೆ ದುರುಪಯೋಗವನ್ನು ತಡೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
      },
      changeCredentials: {
        title: 'ಸುರಕ್ಷಿತ ಸಾಧನದಿಂದ ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತು PIN ಬದಲಾಯಿಸಿ',
        desc: 'ವಿಶ್ವಾಸಾರ್ಹ ಸಾಧನವನ್ನು ಬಳಸಿ ನಿಮ್ಮ ಖಾತೆ ಪಾಸ್‌ವರ್ಡ್, UPI PIN ಮತ್ತು ಇತರ ಕಡೆಗಳಲ್ಲಿ ಬಳಸಿದ ಅದೇ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ತಕ್ಷಣ ಬದಲಾಯಿಸಿ. ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ಬಳಸಬೇಡಿ.',
        why: 'ಹಳೆಯ OTP, PIN ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿರುವವರು ಮತ್ತೆ ಖಾತೆಗೆ ಪ್ರವೇಶಿಸುವುದನ್ನು ತಡೆಯುತ್ತದೆ.',
      },
      checkActivity: {
        title: 'ಇತ್ತೀಚಿನ ವಹಿವಾಟುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಹಣ ಕಡಿತವಾಗಿದ್ದರೆ 1930 ಗೆ ಕರೆ ಮಾಡಿ',
        desc: 'ನಿಮ್ಮ ಇತ್ತೀಚಿನ ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್, UPI ಇತಿಹಾಸ ಮತ್ತು SMS ಎಚ್ಚರಿಕೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. ಅನಧಿಕೃತ ಹಣ ಕಡಿತವಾಗಿದ್ದರೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
        why: 'ವೇಗದ ಪತ್ತೆ ಮತ್ತು ವರದಿಯು ಸಮಯೋಚಿತ ಕ್ರಮದ ಸಾಧ್ಯತೆಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.',
      },
      secureAccount: {
        title: 'ಎರಡು-ಹಂತದ ದೃಢೀಕರಣ (2FA) ಸಕ್ರಿಯಗೊಳಿಸಿ ಮತ್ತು ವರದಿ ಮಾಡಿ',
        desc: 'ಆ್ಯಪ್ ಆಧಾರಿತ 2FA ಆನ್ ಮಾಡಿ, ಲಾಗಿನ್ ಆಗಿರುವ ಅಪರಿಚಿತ ಸಾಧನಗಳನ್ನು ಲಾಗ್-ಔಟ್ ಮಾಡಿ ಮತ್ತು ವಂಚನೆ ನಡೆದಿದ್ದರೆ cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
        why: 'ದಾಳಿಕೋರರು ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿ ನಿರಂತರ ಪ್ರವೇಶ ಹೊಂದಿರುವುದನ್ನು ತಡೆಯುತ್ತದೆ.',
      },
      monitorSim: {
        title: 'ಸಕ್ರಿಯ SIM ಮತ್ತು ಮೊಬೈಲ್ ಸುರಕ್ಷತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ',
        desc: 'ಮೊಬೈಲ್ ನೆಟ್‌ವರ್ಕ್ ಹಠಾತ್ ಕಡಿತಗೊಳ್ಳುವುದನ್ನು ಗಮನಿಸಿ (SIM ಸ್ವಾಪ್ ಚಿಹ್ನೆ) ಮತ್ತು ಸಂಚಾರ್ ಸಾಥಿಯಲ್ಲಿ ನಿಮ್ಮ ಹೆಸರಿನಲ್ಲಿರುವ ಸಂಖ್ಯೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
        why: 'SMS ಆಧಾರಿತ ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್ ಮರುಪಡೆಯುವಿಕೆ ಮಾರ್ಗಗಳನ್ನು ರಕ್ಷಿಸುತ್ತದೆ.',
      },
    },
    suspiciousApp: {
      disconnectNetwork: {
        title: 'ತಕ್ಷಣ ಸಾಧನದ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಿ',
        desc: 'ದೂರದಿಂದ ಸ್ಕ್ರೀನ್ ಹಂಚಿಕೆ ಅಥವಾ ಹಿನ್ನೆಲೆ ಡೇಟಾ ಪ್ರವೇಶವನ್ನು ತಡೆಯಲು ಪೀಡಿತ ಫೋನ್‌ನಲ್ಲಿ ತಕ್ಷಣ ಏರ್‌ಪ್ಲೇನ್ ಮೋಡ್ (Airplane Mode) ಆನ್ ಮಾಡಿ ಅಥವಾ Wi-Fi ಮತ್ತು ಮೊಬೈಲ್ ಡೇಟಾ ಆಫ್ ಮಾಡಿ.',
        why: 'ಹಾನಿಕಾರಕ ಆ್ಯಪ್ ಮೂಲಕ ನಡೆಯುತ್ತಿರುವ ದೂರಸ್ಥ ನಿಯಂತ್ರಣವನ್ನು ತಕ್ಷಣ ನಿಲ್ಲಿಸುತ್ತದೆ.',
      },
      revokePermissions: {
        title: 'ಆಕ್ಸೆಸಿಬಿಲಿಟಿ ಅನುಮತಿ ತೆಗೆದುಹಾಕಿ ಮತ್ತು ಅಪರಿಚಿತ ಆ್ಯಪ್ ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
        desc: 'ಫೋನ್ Settings → Accessibility / Device Admin Apps ಗೆ ಹೋಗಿ ಅಪರಿಚಿತ ಆ್ಯಪ್‌ಗಳ ಅನುಮತಿ ಆಫ್ ಮಾಡಿ ಮತ್ತು ಆ ಆ್ಯಪ್ ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ (ಅಗತ್ಯವಿದ್ದರೆ ಫೋಟೋಗಳನ್ನು ಬ್ಯಾಕಪ್ ಮಾಡಿ ಫ್ಯಾಕ್ಟರಿ ರೀಸೆಟ್‌ಗೆ ವಿಶ್ವಾಸಾರ್ಹ ತಂತ್ರಜ್ಞರ ಸಹಾಯ ಪಡೆಯಿರಿ).',
        why: 'ನಕಲಿ APK ಆ್ಯಪ್‌ಗಳು OTP ಓದಲು ಮತ್ತು ಪರದೆ ನಿಯಂತ್ರಿಸಲು ಆಕ್ಸೆಸಿಬಿಲಿಟಿ ಅನುಮತಿಯನ್ನು ದುರುಪಯೋಗಪಡಿಸಿಕೊಳ್ಳುತ್ತವೆ.',
      },
      alertBank: {
        title: 'ಬ್ಯಾಂಕ್‌ಗೆ ಎಚ್ಚರಿಕೆ ನೀಡಿ ಮತ್ತು ಹಣಕಾಸು ಅಪಾಯವಿದ್ದರೆ 1930 ಗೆ ಕರೆ ಮಾಡಿ',
        desc: 'ಬೇರೆ ಸುರಕ್ಷಿತ ಫೋನ್ ಬಳಸಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ಗೆ ಕರೆ ಮಾಡಿ UPI/ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಾಕ್ ಮಾಡಿಸಿ ಮತ್ತು ಅನಧಿಕೃತ ವಹಿವಾಟು ನಡೆದಿದ್ದರೆ 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
        why: 'ಅಪಾಯದಲ್ಲಿರುವ ಫೋನ್‌ನಿಂದ ಬ್ಯಾಂಕಿಂಗ್ ಕ್ರಮಗಳನ್ನು ಮಾಡುವುದನ್ನು ತಪ್ಪಿಸುತ್ತದೆ.',
      },
      changePasswords: {
        title: 'ಬೇರೆ ಸುರಕ್ಷಿತ ಸಾಧನದಿಂದ ಪ್ರಮುಖ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಬದಲಾಯಿಸಿ',
        desc: 'ಪ್ರತ್ಯೇಕ ಸುರಕ್ಷಿತ ಸಾಧನವನ್ನು ಬಳಸಿ ನಿಮ್ಮ ಪ್ರಮುಖ ಇಮೇಲ್, ಬ್ಯಾಂಕಿಂಗ್ ಆ್ಯಪ್‌ಗಳು ಮತ್ತು ಸಾಮಾಜಿಕ ಖಾತೆಗಳ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಬದಲಾಯಿಸಿ.',
        why: 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹಾನಿಗೊಳಗಾದ ಫೋನ್‌ನಲ್ಲಿ ಸೆರೆಯಾಗದಂತೆ ತಡೆಯುತ್ತದೆ.',
      },
      reportPortal: {
        title: 'ಆ್ಯಪ್ ವಿವರಗಳನ್ನು ಉಳಿಸಿ ಸೈಬರ್ ಅಪರಾಧ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ವರದಿ ಮಾಡಿ',
        desc: 'ಆ್ಯಪ್ ಅಳಿಸುವ ಮೊದಲು ಆ್ಯಪ್ ಹೆಸರು, ಡೌನ್‌ಲೋಡ್ ಲಿಂಕ್, ಕಳುಹಿಸಿದವರ ಸಂಖ್ಯೆ ಮತ್ತು SMS/ಕರೆ ದಾಖಲೆಗಳನ್ನು ಬರೆದಿಟ್ಟು cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
        why: 'ಹಾನಿಕಾರಕ APK ಲಿಂಕ್‌ಗಳು ಮತ್ತು ಸಂಖ್ಯೆಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಲು ತನಿಖಾಧಿಕಾರಿಗಳಿಗೆ ನೆರವಾಗುತ್ತದೆ.',
      },
    },
    onlineThreats: {
      immediateSafety: {
        title: 'ದೈಹಿಕ ಸುರಕ್ಷತೆಗೆ ಆದ್ಯತೆ ನೀಡಿ — ಅಪಾಯವಿದ್ದರೆ 112 ಗೆ ಕರೆ ಮಾಡಿ',
        desc: 'ಯಾರಾದರೂ ದೈಹಿಕ ಹಾನಿಯ ಬೆದರಿಕೆ ಹಾಕಿದರೆ ಅಥವಾ ನಿಮ್ಮ ಸ್ಥಳ ತಿಳಿದಿದ್ದರೆ ತಕ್ಷಣ 112 ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ನಂಬಿಕಸ್ಥ ಕುಟುಂಬದವರು ಅಥವಾ ಸ್ನೇಹಿತರಿಗೆ ತಿಳಿಸಿ.',
        why: 'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ದೈಹಿಕ ಸುರಕ್ಷತೆ ಯಾವಾಗಲೂ ಮೊದಲ ಆದ್ಯತೆಯಾಗಿದೆ.',
      },
      doNotPay: {
        title: 'ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್ ಅಥವಾ ಸುಲಿಗೆ ಹಣದ ಬೇಡಿಕೆಗಳಿಗೆ ಪಾವತಿಸಬೇಡಿ',
        desc: 'ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್ ಮಾಡುವವರೊಂದಿಗೆ ಸಂವಾದ ನಿಲ್ಲಿಸಿ ಮತ್ತು ಹಣ ಕಳುಹಿಸಬೇಡಿ. ಹಣ ನೀಡುವುದರಿಂದ ಬೇಡಿಕೆಗಳು ನಿಲ್ಲುವುದಿಲ್ಲ, ಬದಲಾಗಿ ಮತ್ತಷ್ಟು ಒತ್ತಾಯ ಹೆಚ್ಚಾಗುತ್ತದೆ.',
        why: 'ಸಂಪರ್ಕ ಮತ್ತು ಹಣ ಪಾವತಿಯನ್ನು ನಿಲ್ಲಿಸುವುದರಿಂದ ದಾಳಿಕೋರರ ಒತ್ತಡದ ಶಕ್ತಿ ಕಡಿಮೆಯಾಗುತ್ತದೆ.',
      },
      preserveEvidence: {
        title: 'ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು, ಪ್ರೊಫೈಲ್‌ಗಳು ಮತ್ತು ಕರೆ ವಿವರಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿಸಿ',
        desc: 'ಬ್ಲಾಕ್ ಮಾಡುವ ಅಥವಾ ಅಳಿಸುವ ಮೊದಲು ಪ್ರೊಫೈಲ್ URL, ಬಳಕೆದಾರಹೆಸರು, ಫೋನ್ ಸಂಖ್ಯೆಗಳು, ಬೆದರಿಕೆ ಸಂದೇಶಗಳು ಮತ್ತು ಸಮಯ ಕಾಣುವಂತೆ ಸ್ಪಷ್ಟ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದುಕೊಳ್ಳಿ.',
        why: 'ಬ್ಲಾಕ್ ಮಾಡಿದ ನಂತರ ದಾಳಿಕೋರರು ಚಾಟ್ ಅಥವಾ ಖಾತೆಯನ್ನು ಅಳಿಸುವ ಸಾಧ್ಯತೆ ಇರುತ್ತದೆ.',
      },
      reportPortal: {
        title: 'ಆನ್‌ಲೈನ್ ಕಿರುಕುಳ ಅಥವಾ ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್ ಅನ್ನು ಅಧಿಕೃತವಾಗಿ ವರದಿ ಮಾಡಿ',
        desc: 'ಉಳಿಸಿದ ಸಾಕ್ಷ್ಯಗಳೊಂದಿಗೆ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಿ ಅಥವಾ ಹತ್ತಿರದ ಸೈಬರ್ ಪೊಲೀಸ್ ಠಾಣೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',
        why: 'ಅಧಿಕೃತ ವರದಿಯು ಕಾನೂನು ಕ್ರಮ ಮತ್ತು ವೇದಿಕೆಯಿಂದ ವಿಷಯ ತೆಗೆದುಹಾಕಲು ನೆರವಾಗುತ್ತದೆ.',
      },
      blockAndPrivacy: {
        title: 'ಖಾತೆಗಳನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ, ಗೌಪ್ಯತೆ ಹೆಚ್ಚಿಸಿ ಮತ್ತು ಖಾಸಗಿ ಚಿತ್ರಗಳನ್ನು ರಕ್ಷಿಸಿ',
        desc: 'ಸಾಕ್ಷ್ಯ ಸಂಗ್ರಹಿಸಿದ ನಂತರ ಕಳುಹಿಸಿದವರನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ, ಸಾಮಾಜಿಕ ಜಾಲತಾಣಗಳ ಗೌಪ್ಯತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಬಿಗಿಗೊಳಿಸಿ ಮತ್ತು ಖಾಸಗಿ ಚಿತ್ರಗಳ ಬೆದರಿಕೆಯಿದ್ದರೆ StopNCII.org ಪರಿಶೀಲಿಸಿ.',
        why: 'ಮುಂದಿನ ಸಂಪರ್ಕವನ್ನು ತಡೆಯುತ್ತದೆ ಮತ್ತು ಭಾಗವಹಿಸುವ ವೇದಿಕೆಗಳಲ್ಲಿ ಚಿತ್ರ ಹಂಚಿಕೆಯನ್ನು ತಡೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
      },
    },
  },
  evidence: {
    sectionTitle: 'ಸಾಕ್ಷ್ಯ ಸಂರಕ್ಷಣಾ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ',
    sectionSubtitle:
      'ನೀವು ಸ್ಥಳೀಯವಾಗಿ ಸಂಗ್ರಹಿಸಿದ ಅಂಶಗಳನ್ನು ಗುರುತು ಹಾಕಿ. ಯಾವುದೇ ಫೈಲ್‌ಗಳು ಅಥವಾ ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ಎಲ್ಲಿಯೂ ಅಪ್‌ಲೋಡ್ ಮಾಡಲಾಗುವುದಿಲ್ಲ.',
    uploadTitle: 'ಸಾಕ್ಷ್ಯ ಫೈಲ್‌ಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    uploadDescription: 'ಅಂತಿಮ ವರದಿಯಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಲು ಬೇಕಾದ ಯಾವುದೇ ಫೈಲ್‌ಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    bytesLabel: 'ಬೈಟ್‌ಗಳು',
    unknownFileType: 'ಫೈಲ್ ಪ್ರಕಾರ ಲಭ್ಯವಿಲ್ಲ',
    removeFile: '{{name}} ತೆಗೆದುಹಾಕಿ',
    uploadPrivacyNote:
      'ಫೈಲ್‌ಗಳನ್ನು SAHAYA ಗೆ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ ಅಥವಾ ವರದಿಗೆ ಸೇರಿಸಲಾಗುವುದಿಲ್ಲ. ವರದಿಯಲ್ಲಿ ಅವುಗಳ ಹೆಸರು ಮತ್ತು ವಿವರಗಳು ಮಾತ್ರ ಇರುತ್ತವೆ; ದೂರು ಸಲ್ಲಿಸುವಾಗ ಮೂಲ ಫೈಲ್‌ಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಸೇರಿಸಿ.',
    completedCount: '{{completed}} ಪೂರ್ಣಗೊಂಡಿದೆ',
    remainingCount: '{{remaining}} ಬಾಕಿ ಇದೆ',
    percentComplete: '{{percent}}% ಸಿದ್ಧ',
    items: {
      transactionUtr: {
        label: 'ವಹಿವಾಟು ಸಂಖ್ಯೆ / UTR',
        hint: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ SMS ಅಥವಾ ಪಾವತಿ ರಶೀದಿಯಲ್ಲಿರುವ 12-ಅಂಕಿಯ UTR ಅಥವಾ ರೆಫರೆನ್ಸ್ ಸಂಖ್ಯೆ.',
      },
      bankScreenshot: {
        label: 'ಬ್ಯಾಂಕ್ ವಹಿವಾಟಿನ ಸ್ಕ್ರೀನ್‌ಶಾಟ್',
        hint: 'ಕಡಿತವಾದ ಮೊತ್ತ, ದಿನಾಂಕ, ಸಮಯ ಮತ್ತು ಸ್ವೀಕರಿಸಿದವರ UPI ID ತೋರಿಸುವ ಸ್ಕ್ರೀನ್‌ಶಾಟ್.',
      },
      suspiciousPhone: {
        label: 'ಅನುಮಾನಾಸ್ಪದ ಫೋನ್ ಸಂಖ್ಯೆ',
        hint: 'ವಂಚಕರು ಬಳಸಿದ ಕರೆ ಸಂಖ್ಯೆಗಳು, WhatsApp ಸಂಖ್ಯೆಗಳು ಅಥವಾ SMS ಕಳುಹಿಸುವವರ ID.',
      },
      chatScreenshots: {
        label: 'ಸಂದೇಶಗಳು ಅಥವಾ ಚಾಟ್ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು',
        hint: 'SMS, WhatsApp, Telegram, ಇಮೇಲ್ ಅಥವಾ ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ಸಂಭಾಷಣೆಗಳ ಸಂಪೂರ್ಣ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು.',
      },
      suspiciousUrl: {
        label: 'ಅನುಮಾನಾಸ್ಪದ ವೆಬ್‌ಸೈಟ್ URL',
        hint: 'ನಕಲಿ ಲಿಂಕ್, ನಕಲಿ ಕಸ್ಟಮರ್-ಕೇರ್ ಪುಟ ಅಥವಾ APK ಡೌನ್‌ಲೋಡ್ ಲಿಂಕ್ (ಮತ್ತೆ ತೆರೆಯಬೇಡಿ).',
      },
      timestamps: {
        label: 'ಸಂಬಂಧಿತ ಸಮಯ ಮತ್ತು ದಿನಾಂಕಗಳು (Timestamps)',
        hint: 'ಕರೆಗಳು, ಸಂದೇಶಗಳು, ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮತ್ತು ಅನಧಿಕೃತ ಹಣ ಕಡಿತದ ಅಂದಾಜು ಸಮಯ.',
      },
      emailCommunication: {
        label: 'ಇಮೇಲ್ ಸಂವಹನ',
        hint: 'ಕಳುಹಿಸಿದವರ ವಿಳಾಸ ಮತ್ತು ವಿಷಯದೊಂದಿಗೆ ಅನುಮಾನಾಸ್ಪದ ಇಮೇಲ್‌ಗಳು ಅಥವಾ ಬ್ಯಾಂಕ್ ಎಚ್ಚರಿಕೆ ಇಮೇಲ್‌ಗಳು.',
      },
      otherEvidence: {
        label: 'ಇತರೆ ಸಂಬಂಧಿತ ಸಾಕ್ಷ್ಯಗಳು',
        hint: 'ಕರೆ ರೆಕಾರ್ಡಿಂಗ್, ಅನುಮಾನಾಸ್ಪದ ಆ್ಯಪ್ ಹೆಸರು, ನಕಲಿ ಬಿಲ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ದೂರು ಸಂಖ್ಯೆ.',
      },
    },
  },
  summary: {
    pageTitle: 'ಪ್ರತಿಕ್ರಿಯಾ ಯೋಜನೆ ಮತ್ತು ಸಾಕ್ಷ್ಯ ಸಾರಾಂಶ',
    pageSubtitle:
      'ವರದಿ ಮಾಡುವ ಮೊದಲು ಘಟನೆ, ಸಂತ್ರಸ್ತರ ಹೇಳಿಕೆ, ಪ್ರಶ್ನಾವಳಿ ಉತ್ತರಗಳು, ಪ್ರತಿಕ್ರಿಯಾ ಯೋಜನೆ ಮತ್ತು ಸಾಕ್ಷ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ.',
    printBtn: 'ಸಾರಾಂಶ ಮುದ್ರಿಸಿ',
    downloadBtn: 'ಸಾರಾಂಶ ಡೌನ್‌ಲೋಡ್ (.txt)',
    startAgainBtn: 'ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ',
    confirmReset: 'ಹೊಸ ಸೆಷನ್ ಪ್ರಾರಂಭಿಸಬೇಕೇ? ಇದು ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಆಯ್ಕೆಗಳು ಮತ್ತು ಪಟ್ಟಿಯನ್ನು ತೆರವುಗೊಳಿಸುತ್ತದೆ.',
    incidentSection: '1. ಆಯ್ಕೆಮಾಡಿದ ಘಟನೆ',
    victimStatementSection: '2. ಸಂತ್ರಸ್ತರ ಹೇಳಿಕೆ (ಏನಾಯಿತು)',
    noVictimStatement: 'ಮಾತನಾಡಿದ ಅಥವಾ ಟೈಪ್ ಮಾಡಿದ ವಿವರವನ್ನು ಒದಗಿಸಿಲ್ಲ.',
    victimStatementNote: 'ಮಾತನಾಡಿದ ವಿವರವನ್ನು ಗುರುತಿಸಿದ ಪಠ್ಯವಾಗಿ ತೋರಿಸಲಾಗಿದೆ.',
    answersSection: '3. ನಿಮ್ಮ ಪ್ರಶ್ನಾವಳಿ ಉತ್ತರಗಳು',
    noOptionalNote: 'ಒದಗಿಸಲಾಗಿಲ್ಲ',
    recommendationsSection: '4. ಉದಾಹರಣಾತ್ಮಕ ಪ್ರತಿಕ್ರಿಯಾ ಯೋಜನೆ',
    evidenceSection: '5. ಸಾಕ್ಷ್ಯ ಪರಿಶೀಲನಾ ಪಟ್ಟಿಯ ಸ್ಥಿತಿ',
    uploadedEvidenceSection: 'ಆಯ್ಕೆಮಾಡಿದ ಸಾಕ್ಷ್ಯ ಫೈಲ್‌ಗಳು',
    noUploadedEvidence: 'ಯಾವುದೇ ಸಾಕ್ಷ್ಯ ಫೈಲ್‌ಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿಲ್ಲ.',
    collectedLabel: 'ಸಂಗ್ರಹಿಸಲಾಗಿದೆ',
    pendingLabel: 'ಇನ್ನೂ ಬೇಕಾಗಿದೆ',
    emergencySection: '6. ತುರ್ತು ಸಂಪರ್ಕಗಳು ಮತ್ತು ಅಧಿಕೃತ ಸಂಪನ್ಮೂಲಗಳು',
    generatedNote: 'ಸ್ಥಳೀಯವಾಗಿ ರಚಿಸಲಾಗಿದೆ: {{date}}',
  },
  errors: {
    noIncidentTitle: 'ಇನ್ನೂ ಯಾವುದೇ ಘಟನೆ ಆಯ್ಕೆಯಾಗಿಲ್ಲ',
    noIncidentDesc:
      'ಸೂಕ್ತ ಪ್ರಶ್ನೆಗಳು, ಶಿಫಾರಸುಗಳು ಅಥವಾ ಸಾರಾಂಶವನ್ನು ತೋರಿಸಲು, ದಯವಿಟ್ಟು ಮೊದಲು ಯಾವ ರೀತಿಯ ಘಟನೆ ನಡೆದಿದೆ ಎಂಬುದನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    goToIncidentSelection: 'ಘಟನೆ ಆಯ್ಕೆಮಾಡಿ',
    goHome: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    notFoundTitle: 'ಪುಟ ಕಂಡುಬಂದಿಲ್ಲ',
    notFoundDesc: 'ನೀವು ಕೋರಿದ ಪುಟ ಲಭ್ಯವಿಲ್ಲ. ನೀವು ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಬಹುದು ಅಥವಾ ಹೊಸ ಪರಿಶೀಲನೆ ಪ್ರಾರಂಭಿಸಬಹುದು.',
    unexpectedTitle: 'ಏನೋ ತಪ್ಪಾಗಿದೆ',
    unexpectedDesc: 'ಅನಿರೀಕ್ಷಿತ ದೋಷ ಸಂಭವಿಸಿದೆ. ನಿಮ್ಮ ಸೆಷನ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಮರುಹೊಂದಿಸಬಹುದು.',
    resetSession: 'ಮರುಹೊಂದಿಸಿ ಮತ್ತು ಮುಖಪುಟಕ್ಕೆ ತೆರಳಿ',
  },
  footer: {
    builtFor: 'SAHAYA (ಸಹಾಯ) — ಸಾರ್ವಜನಿಕ ಹಿತಾಸಕ್ತಿ ಸೈಬರ್ ಅಪರಾಧ ಪ್ರಥಮ-ಸ್ಪಂದನ ಮೂಲಮಾದರಿ',
    quickLinks: 'ತ್ವರಿತ ನ್ಯಾವಿಗೇಷನ್',
    officialHelp: 'ಅಧಿಕೃತ ಮಾರ್ಗಗಳು',
    copyright: 'ಫ್ರಂಟ್‌ಎಂಡ್ ಹ್ಯಾಕಥಾನ್ ಮೂಲಮಾದರಿ • ಗೌಪ್ಯ ಡೇಟಾ ಸಂಗ್ರಹಿಸದೆ ಸ್ಥಳೀಯವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.',
  },
  voice: {
    heroBtnTitle: 'ಏನಾಯಿತು ಎಂದು ಮಾತನಾಡಿ',
    heroBtnSubtitle: 'AI ಧ್ವನಿ ಸಹಾಯಕ',
    heroBtnHelper: 'ದೂರು ಕರಡು ಮತ್ತು ಪ್ರತಿಕ್ರಿಯಾ ಯೋಜನೆಯನ್ನು ಸಿದ್ಧಪಡಿಸಲು ನಿಮ್ಮ ಮಾತುಗಳಲ್ಲಿ ಘಟನೆಯನ್ನು ವಿವರಿಸಿ.',
    modalTitle: 'ಧ್ವನಿ ಘಟನೆ ಸಹಾಯಕ',
    modalSubtitle:
      'ಏನಾಯಿತು ಎಂಬುದನ್ನು ಸಹಜವಾಗಿ ಹೇಳಿ. SAHAYA ಸ್ಥಳೀಯವಾಗಿ ಘಟನೆಯ ವರ್ಗವನ್ನು ಗುರುತಿಸಿ ದೂರು ಕರಡು ಮತ್ತು ಕ್ರಮಗಳ ಯೋಜನೆಯನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತದೆ.',
    demoNotice:
      'ದೃಢಪಡಿಸಿದ ವಿವರಣೆಯನ್ನು ಶಾಶ್ವತವಾಗಿ ಉಳಿಸದೆ SAHAYA API ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ. SAHAYA ಕೇವಲ ಕರಡು ಉತ್ತರಗಳು ಮತ್ತು ಮಾರ್ಗದರ್ಶನವನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತದೆ; ಸ್ವಯಂಚಾಲಿತವಾಗಿ ದೂರು ದಾಖಲಿಸುವುದಿಲ್ಲ.',
    privacyWarning:
      'ದಯವಿಟ್ಟು ಪಾಸ್‌ವರ್ಡ್‌ಗಳು, OTP, PIN ಅಥವಾ ಸಂಪೂರ್ಣ ಬ್ಯಾಂಕ್ ಖಾತೆ/ಕಾರ್ಡ್ ಸಂಖ್ಯೆಗಳನ್ನು ಹೇಳಬೇಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಬೇಡಿ.',
    tapToSpeak: 'ಮಾತನಾಡಲು ಒತ್ತಿರಿ',
    listening: 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದೆ... ನಿಲ್ಲಿಸಲು ಒತ್ತಿರಿ',
    unsupportedVoice:
      'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ನೇರ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ಕೆಳಗೆ ಏನಾಯಿತು ಎಂಬುದನ್ನು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾದರಿ ವಾಕ್ಯವನ್ನು ಬಳಸಿ.',
    micPermissionError:
      'ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ ಅಥವಾ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾದರಿ ವಾಕ್ಯವನ್ನು ಬಳಸಿ.',
    transcriptLabel: 'ಏನಾಯಿತು (ಮಾತನಾಡಿದ ಅಥವಾ ಟೈಪ್ ಮಾಡಿದ ವಿವರ)',
    transcriptPlaceholder:
      'ಉದಾಹರಣೆ: ಯಾರೋ ನಕಲಿ ಬ್ಯಾಂಕ್ ಕರೆ ಮಾಡಿ PhonePe UPI ಮೂಲಕ 30 ನಿಮಿಷಗಳ ಹಿಂದೆ ಹಣ ಕಡಿತವಾಗಿದೆ...',
    trySampleLabel: 'ಅಥವಾ ಮಾದರಿ ಘಟನೆಯನ್ನು ಪ್ರಯತ್ನಿಸಿ:',
    samples: {
      upi: '30 ನಿಮಿಷಗಳ ಹಿಂದೆ UPI ಹಣ ಕಡಿತ',
      otp: 'ನಕಲಿ ಕರೆಗೆ OTP ಹಂಚಿಕೊಂಡಿದ್ದೇನೆ',
      app: 'ಅಪರಿಚಿತ APK ಸ್ಕ್ರೀನ್-ಶೇರ್ ಆ್ಯಪ್',
      threat: 'ಹಣ ಕೇಳಿ ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್ ಸಂದೇಶಗಳು',
    },
    sampleTexts: {
      upi: 'ಯಾರೋ ನಕಲಿ ಪಾವತಿ ಲಿಂಕ್ ಕಳುಹಿಸಿ 30 ನಿಮಿಷಗಳ ಹಿಂದೆ ನನ್ನ PhonePe UPI ನಿಂದ ಹಣ ಕಡಿತವಾಗಿದೆ. ನಾನು ಇನ್ನೂ ಬ್ಯಾಂಕ್‌ಗೆ ಕರೆ ಮಾಡಿಲ್ಲ.',
      otp: 'ನಾನು ಆಕಸ್ಮಿಕವಾಗಿ ಬ್ಯಾಂಕ್ ಕಸ್ಟಮರ್ ಸಪೋರ್ಟ್ ಎಂದು ಹೇಳಿಕೊಂಡ ಕರೆ ಮಾಡಿದವರಿಗೆ OTP ಹಂಚಿಕೊಂಡಿದ್ದೇನೆ.',
      app: 'WhatsApp ಲಿಂಕ್‌ನಿಂದ ಅಪರಿಚಿತ APK ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಅನುಮತಿ ನೀಡಿದ್ದೇನೆ. ಈಗ ಫೋನ್ ಹ್ಯಾಂಗ್ ಆಗುತ್ತಿದೆ.',
      threat: 'ಯಾರೋ WhatsApp ನಲ್ಲಿ ಬೆದರಿಕೆ ಸಂದೇಶಗಳನ್ನು ಕಳುಹಿಸಿ ಹಣಕ್ಕಾಗಿ ಒತ್ತಾಯಿಸುತ್ತಿದ್ದಾರೆ.',
    },
    analyzeBtn: 'ವಿವರಗಳನ್ನು ಪತ್ತೆಮಾಡಿ ಮತ್ತು ಪ್ರಶ್ನೆಗಳನ್ನು ತುಂಬಿ',
    analyzingBtn: 'AI ಮೂಲಕ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
    clearBtn: 'ತೆರವುಗೊಳಿಸಿ',
    continueManuallyBtn: 'ಕೈಯಾರೆ ಮುಂದುವರಿಸಿ',
    draftCardTitle: 'ಪತ್ತೆಮಾಡಿದ ಘಟನೆ ಸಾರಾಂಶ ಮತ್ತು ಕರಡು ಉತ್ತರಗಳು',
    detectedCategoryLabel: 'ಗುರುತಿಸಲಾದ ವರ್ಗ',
    manualSelectionTitle: 'ದಯವಿಟ್ಟು ಘಟನೆಯ ವರ್ಗವನ್ನು ಕೈಯಾರೆ ಆಯ್ಕೆಮಾಡಿ',
    manualSelectionDesc:
      'ನಿಮ್ಮ ವಿವರಣೆಯಿಂದ ನಿಖರವಾದ ಘಟನೆ ವರ್ಗವನ್ನು ಖಚಿತವಾಗಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸೂಕ್ತ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    reviewSummaryBanner:
      'ಮುಂದುವರಿಸುವ ಮೊದಲು ಪ್ರಶ್ನಾವಳಿಯಲ್ಲಿ ತುಂಬಲಾದ ಪ್ರತಿಯೊಂದು ಉತ್ತರವನ್ನು ಪರಿಶೀಲಿಸಿ. ಉಲ್ಲೇಖಿಸದ ಪ್ರಶ್ನೆಗಳು ಖಾಲಿ ಇರುತ್ತವೆ.',
    prefilledCount: '{{count}} ತುಂಬಲಾಗಿದೆ',
    unansweredCount: '{{count}} ಉತ್ತರಿಸಲು ಬಾಕಿ ಇದೆ',
    replaceExistingLabel: 'ನನ್ನ ಪ್ರಸ್ತುತ ಪ್ರಶ್ನಾವಳಿ ಉತ್ತರಗಳನ್ನು ಈ ಧ್ವನಿ-ಆಧಾರಿತ ಉತ್ತರಗಳಿಂದ ಬದಲಾಯಿಸಿ',
    reviewAndCompleteBtn: 'ಪ್ರಶ್ನಾವಳಿ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಪೂರ್ಣಗೊಳಿಸಿ',
    officialSubmissionHint:
      'ಅಧಿಕೃತವಾಗಿ ದೂರು ನೀಡಲು ಸಿದ್ಧರಿದ್ದೀರಾ? 1930 ಗೆ ಕರೆ ಮಾಡುವಾಗ ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ಸಲ್ಲಿಸುವಾಗ ಈ ಸಾರಾಂಶವನ್ನು ಬಳಸಿ.',
    applyPlanBtn: 'ಪ್ರತಿಕ್ರಿಯಾ ಯೋಜನೆ ತೆರೆಯಿರಿ',
    reviewQuestionsBtn: 'ತುಂಬಿದ ಪ್ರಶ್ನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
    openSummaryBtn: 'ಮುದ್ರಿಸಬಹುದಾದ ದೂರು ಕರಡು ತೆರೆಯಿರಿ',
  },
};

const hi: TranslationDict = {
  brand: {
    name: 'SAHAYA (सहाया)',
    subtitle: 'साइबर अपराध के खिलाफ आपकी पहली प्रतिक्रिया',
    shortTag: 'साइबर अपराध प्राथमिक सहायता मार्गदर्शिका',
  },
  nav: {
    home: 'होम',
    selectIncident: 'घटना चुनें',
    questionnaire: 'प्रश्नावली',
    responsePlan: 'कार्य योजना',
    summary: 'सारांश',
    call1930: '1930 पर कॉल करें',
    startAgain: 'फिर से शुरू करें',
    languageLabel: 'भाषा',
  },
  common: {
    back: 'पीछे',
    continue: 'आगे बढ़ें',
    required: 'आवश्यक',
    optional: 'वैकल्पिक',
    stepOf: 'चरण {{current}} / {{total}}',
    answeredOf: '{{total}} आवश्यक प्रश्नों में से {{answered}} के उत्तर दिए गए',
    openOfficialLink: 'आधिकारिक संसाधन खोलें',
    callNumber: '{{number}} पर कॉल करें',
    privacyNoteTitle: 'आपकी गोपनीयता सुरक्षित है',
    privacyNoteBody:
      'कृपया पासवर्ड, OTP, PIN, CVV या पूरा बैंक खाता नंबर दर्ज न करें। सभी जानकारी केवल आपके इसी ब्राउज़र सत्र में रहती है।',
  },
  emergency: {
    title: 'आपातकालीन सूचना',
    financialNotice:
      'वित्तीय धोखाधड़ी हुई है? तुरंत 1930 पर कॉल करें और अपने बैंक के आधिकारिक संपर्क माध्यमों से संपर्क करें।',
    helpline1930Title: 'राष्ट्रीय साइबर अपराध हेल्पलाइन',
    helpline1930Number: '1930',
    helpline1930Desc: 'वित्तीय साइबर धोखाधड़ी की रिपोर्ट करने और तुरंत बैंक कार्रवाई के लिए 24/7 हेल्पलाइन।',
    portalTitle: 'राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल',
    portalUrlLabel: 'cybercrime.gov.in',
    portalDesc: 'साइबर अपराध की शिकायत दर्ज करने के लिए भारत सरकार का आधिकारिक पोर्टल।',
    emergency112Title: 'आपातकालीन पुलिस एवं सुरक्षा सहायता',
    emergency112Number: '112',
    emergency112Desc: 'यदि कोई तत्काल शारीरिक खतरा या आपात स्थिति हो, तो तुरंत 112 पर कॉल करें।',
    bankTitle: 'आपके बैंक के आधिकारिक माध्यम',
    bankDesc: 'केवल अपने डेबिट/क्रेडिट कार्ड के पीछे लिखे नंबर या बैंक के आधिकारिक ऐप/वेबसाइट का उपयोग करें।',
  },
  disclaimer: {
    title: 'स्वतंत्र सहायता प्रोटोटाइप',
    text: 'SAHAYA एक स्वतंत्र सहायता प्रोटोटाइप है और यह कोई आधिकारिक सरकारी या बैंकिंग सेवा नहीं है।',
    noActionClaim:
      'SAHAYA केवल चरण-दर-चरण मार्गदर्शन देता है। यह आपकी ओर से आधिकारिक शिकायत दर्ज नहीं करता, बैंक खाता ब्लॉक नहीं करता या पैसे वापस नहीं दिलाता।',
  },
  landing: {
    heroEyebrow: 'शांत, चरण-दर-चरण साइबर प्राथमिक सहायता',
    heroHeading: 'जब कोई घोटाला हो, तो जानें कि आगे क्या करना है।',
    heroDesc:
      'साइबर अपराध का जवाब देने, खुद को सुरक्षित रखने और महत्वपूर्ण सबूत संभालकर रखने के लिए स्पष्ट, चरण-दर-चरण मार्गदर्शन प्राप्त करें।',
    getHelpNow: 'अभी सहायता प्राप्त करें',
    howItWorksBtn: 'यह कैसे काम करता है',
    howItWorksTitle: 'SAHAYA कैसे काम करता है',
    howItWorksSubtitle:
      'तुरंत सुरक्षा कदम उठाने और अपने सबूत व्यवस्थित करने के लिए चार सरल चरणों का पालन करें।',
    steps: {
      step1Title: '1. चुनें कि क्या हुआ',
      step1Desc: 'आपके साथ हुई साइबर घटना से सबसे अधिक मेल खाने वाली श्रेणी चुनें।',
      step2Title: '2. संक्षिप्त प्रश्नों के उत्तर दें',
      step2Desc: 'केवल बुनियादी जानकारी दें — पासवर्ड, OTP, PIN या खाता संख्या कभी न डालें।',
      step3Title: '3. अपनी कार्य योजना देखें',
      step3Desc: 'प्राथमिकता वाले तुरंत कदम और सत्यापित आधिकारिक रिपोर्टिंग माध्यम देखें।',
      step4Title: '4. सबूत जांचें और सारांश लें',
      step4Desc: 'इंटरैक्टिव चेकलिस्ट का उपयोग करें और रिपोर्टिंग के लिए सारांश प्रिंट या सेव करें।',
    },
    categoriesTitle: 'चार साइबर घटना श्रेणियाँ',
    categoriesSubtitle:
      'अपनी स्थिति के अनुसार मार्गदर्शन शुरू करने के लिए किसी भी श्रेणी को चुनें।',
    startCategoryCta: 'इस श्रेणी से शुरू करें',
    whyTitle: 'SAHAYA का उपयोग क्यों करें?',
    whySubtitle: 'साइबर घटना के बाद के शुरुआती महत्वपूर्ण मिनटों में घबराहट कम करने के लिए बनाया गया है।',
    whyPoints: {
      clarityTitle: 'घबराहट के बिना स्पष्ट प्राथमिकताएँ',
      clarityDesc:
        'जानें कि पहले क्या करें — 1930 पर कॉल करने और बैंक को सूचित करने से लेकर डिवाइस सुरक्षित करने तक।',
      privacyTitle: 'कोई संवेदनशील जानकारी आवश्यक नहीं',
      privacyDesc:
        'हम कभी भी आपका OTP, UPI PIN, पासवर्ड या बैंक लॉगिन नहीं मांगते। आपका डेटा ब्राउज़र में ही रहता है।',
      multilingualTitle: 'English, ಕನ್ನಡ और हिन्दी में उपलब्ध',
      multilingualDesc:
        'अपने प्रश्नों के उत्तर या चेकलिस्ट प्रगति खोए बिना किसी भी चरण में भाषा बदलें।',
      evidenceTitle: 'रिपोर्ट के लिए तैयार सबूत चेकलिस्ट',
      evidenceDesc:
        'कॉल करने या ऑनलाइन शिकायत दर्ज करने से पहले UTR, स्क्रीनशॉट, समय और फोन नंबर व्यवस्थित करें।',
    },
    emergencySectionTitle: 'आधिकारिक आपातकालीन संपर्क एवं संसाधन',
    emergencySectionSubtitle:
      'हमेशा संपर्क विवरण सत्यापित करें और केवल आधिकारिक सरकारी या बैंकिंग माध्यमों का उपयोग करें।',
  },
  incidents: {
    pageTitle: 'किस प्रकार की साइबर घटना हुई है?',
    pageSubtitle:
      'जो विकल्प आपकी वर्तमान स्थिति से सबसे अधिक मेल खाता हो, उसे चुनें। आप इसे बाद में बदल सकते हैं।',
    selectedBadge: 'चयनित',
    selectionHint: 'आगे बढ़ने के लिए कृपया ऊपर किसी एक घटना कार्ड को चुनें।',
    financialFraud: {
      title: 'वित्तीय धोखाधड़ी / UPI स्कैम',
      desc: 'अनधिकृत UPI ट्रांसफर, नकली भुगतान अनुरोध, कार्ड धोखाधड़ी या भ्रामक धन अंतरण।',
      urgencyHint: 'समय महत्वपूर्ण है: तुरंत अपने बैंक और 1930 से संपर्क करें।',
    },
    otpPinShared: {
      title: 'OTP या PIN साझा हो गया',
      desc: 'आपने गलती से किसी कॉलर या लिंक पर OTP, UPI PIN, ATM PIN या खाता पासवर्ड साझा कर दिया है।',
      urgencyHint: 'खातों को सुरक्षित करने और पासवर्ड बदलने के लिए तुरंत कदम उठाएं।',
    },
    suspiciousApp: {
      title: 'संदिग्ध ऐप / हैक हुआ डिवाइस',
      desc: 'कोई अनजान APK/ऐप इंस्टॉल हो गया, स्क्रीन-शेयरिंग या एक्सेसिबिलिटी अनुमति दी गई, या फोन असामान्य व्यवहार कर रहा है।',
      urgencyHint: 'डिवाइस का इंटरनेट बंद करें और जोखिम भरी अनुमतियाँ हटाएं।',
    },
    onlineThreats: {
      title: 'ऑनलाइन धमकी या ब्लैकमेल',
      desc: 'धमकी भरे संदेश, सेक्स्टॉर्शन, पहचान की नकल या ऑनलाइन पैसे की वसूली की मांग आ रही है।',
      urgencyHint: 'सबूत सुरक्षित रखें और किसी भी मांग पर पैसे न भेजें।',
    },
  },
  questions: {
    pageTitle: 'हमें बताएं कि क्या हुआ',
    pageSubtitle:
      'अपनी स्थिति के अनुसार कार्य योजना देखने के लिए इन संक्षिप्त प्रश्नों के उत्तर दें।',
    generatePlanBtn: 'कार्य योजना देखें',
    assessingBtn: 'कार्य योजना बन रही है...',
    validationBanner: 'आगे बढ़ने से पहले कृपया चिह्नित आवश्यक प्रश्नों को पूरा करें।',
    voicePrefilledBadge: 'वॉइस से भरा गया — कृपया जांचें',
    backendErrorTitle: 'मूल्यांकन सर्वर से संपर्क नहीं हो सका',
    retryBtn: 'पुनः प्रयास करें',
    common: {
      selectPlaceholder: 'एक विकल्प चुनें...',
    },
    financialFraud: {
      whenHappened: {
        label: 'यह घटना कब हुई?',
        options: {
          within2Hours: 'पिछले 2 घंटों के भीतर',
          today: 'आज (2 से 24 घंटे पहले)',
          oneToThreeDays: '1 से 3 दिन पहले',
          moreThanThreeDays: '3 दिन से अधिक समय पहले',
        },
      },
      moneyTransferred: {
        label: 'क्या पैसे ट्रांसफर हुए?',
        options: {
          yes: 'हाँ, मेरे खाते से पैसे कट गए हैं',
          no: 'नहीं, प्रयास विफल रहा या रुक गया',
          notSure: 'अभी निश्चित नहीं है',
        },
      },
      paymentMethod: {
        label: 'किस भुगतान माध्यम का उपयोग हुआ?',
        options: {
          upi: 'UPI (GPay, PhonePe, Paytm, BHIM आदि)',
          card: 'डेबिट या क्रेडिट कार्ड',
          netBanking: 'नेट बैंकिंग',
          impsNeft: 'IMPS / NEFT / RTGS बैंक ट्रांसफर',
          walletOther: 'डिजिटल वॉलेट या अन्य माध्यम',
        },
      },
      contactedBank: {
        label: 'क्या आपने अपने बैंक से संपर्क किया है?',
        options: {
          yes: 'हाँ, मैंने पहले ही बैंक को सूचित कर दिया है',
          trying: 'संपर्क करने की कोशिश कर रहा हूँ',
          no: 'अभी नहीं',
        },
      },
      hasTransactionId: {
        label: 'क्या आपके पास लेन-देन आईडी (Transaction ID / UTR) है?',
        options: {
          yes: 'हाँ, मेरे पास Transaction ID या UTR है',
          no: 'नहीं, अभी मेरे पास नहीं है',
          notSure: 'पता नहीं यह कहाँ मिलेगा',
        },
      },
      bankOrAppNote: {
        label: 'बैंक या पेमेंट ऐप का नाम',
        helper: 'वैकल्पिक। अपना खाता नंबर, कार्ड नंबर, PIN या OTP दर्ज न करें।',
        placeholder: 'जैसे: SBI, HDFC, PhonePe (कोई गुप्त संख्या न लिखें)',
      },
    },
    otpPinShared: {
      credentialType: {
        label: 'क्या आपने OTP, PIN या पासवर्ड साझा किया?',
        options: {
          otp: 'हाँ, मैंने OTP साझा किया',
          pinOrPassword: 'हाँ, मैंने PIN या पासवर्ड साझा किया',
          bothOrUnsure: 'दोनों या निश्चित नहीं हूँ',
        },
      },
      serviceInvolved: {
        label: 'इसमें कौन-सी सेवा शामिल थी?',
        options: {
          bankUpi: 'बैंक खाता या UPI ऐप',
          card: 'डेबिट या क्रेडिट कार्ड',
          email: 'ईमेल खाता',
          socialMedia: 'सोशल मीडिया या मैसेजिंग खाता',
          otherService: 'अन्य ऑनलाइन सेवा',
        },
      },
      contactedProvider: {
        label: 'क्या आपने सेवा प्रदाता से संपर्क किया है?',
        options: {
          yes: 'हाँ, मैंने संपर्क कर लिया है',
          trying: 'सहायता केंद्र से संपर्क करने की कोशिश कर रहा हूँ',
          no: 'अभी नहीं',
        },
      },
      serviceNameNote: {
        label: 'विशिष्ट ऐप या सेवा का नाम',
        helper: 'वैकल्पिक। यहाँ कभी भी पासवर्ड, OTP या PIN न लिखें।',
        placeholder: 'जैसे: Gmail, Instagram, बैंक ऐप',
      },
    },
    suspiciousApp: {
      installedUnfamiliarApp: {
        label: 'क्या आपने कोई अनजान ऐप इंस्टॉल किया है?',
        options: {
          yesLinkApk: 'हाँ, किसी लिंक, WhatsApp या APK फ़ाइल से',
          yesStore: 'हाँ, ऐप स्टोर से',
          notSure: 'निश्चित नहीं हूँ',
          no: 'नहीं, मैंने कोई नया ऐप इंस्टॉल नहीं किया',
        },
      },
      grantedPermissions: {
        label: 'क्या आपने एक्सेसिबिलिटी (Accessibility) या स्क्रीन-शेयरिंग की अनुमति दी?',
        options: {
          yes: 'हाँ, मैंने एक्सेसिबिलिटी या स्क्रीन-शेयरिंग अनुमति दी है',
          notSure: 'निश्चित नहीं हूँ',
          no: 'नहीं',
        },
      },
      unusualBehavior: {
        label: 'क्या आपका डिवाइस असामान्य व्यवहार कर रहा है?',
        options: {
          yes: 'हाँ (स्क्रीन अटकना, पॉप-अप, अनजान SMS/कॉल, बैटरी जल्दी खत्म होना)',
          slightly: 'थोड़ा धीमा या असामान्य नोटिफिकेशन आ रहे हैं',
          no: 'कोई असामान्य व्यवहार नहीं दिखा',
        },
      },
      appSourceNote: {
        label: 'संदिग्ध ऐप का नाम या लिंक कहाँ से आया',
        helper: 'वैकल्पिक। रिपोर्ट करते समय विवरण याद रखने में मदद करता है।',
        placeholder: 'जैसे: SMS से आया नकली कूरियर ऐप',
      },
    },
    onlineThreats: {
      receivingThreats: {
        label: 'क्या आपको धमकी भरे संदेश मिल रहे हैं?',
        options: {
          yesRepeated: 'हाँ, बार-बार या कई नंबरों/खातों से',
          yesRecent: 'हाँ, हाल ही में शुरू हुए हैं',
          no: 'अभी कोई सीधी धमकी नहीं है',
        },
      },
      demandingMoney: {
        label: 'क्या कोई पैसे की मांग कर रहा है?',
        options: {
          yes: 'हाँ, वे पैसे की मांग कर रहे हैं',
          implied: 'उन्होंने पैसे मांगने का संकेत या धमकी दी है',
          no: 'पैसे की कोई मांग नहीं है',
        },
      },
      hasScreenshots: {
        label: 'क्या आपके पास स्क्रीनशॉट या अन्य सबूत हैं?',
        options: {
          yes: 'हाँ, मैंने स्क्रीनशॉट या रिकॉर्डिंग सहेज ली है',
          partial: 'केवल कुछ विवरण हैं',
          no: 'अभी नहीं',
        },
      },
      immediateSafetyConcern: {
        label: 'क्या तत्काल सुरक्षा को लेकर कोई चिंता है?',
        options: {
          yes: 'हाँ, तत्काल शारीरिक सुरक्षा का खतरा है',
          concerned: 'मैं असुरक्षित महसूस कर रहा हूँ या स्थिति बिगड़ने की चिंता है',
          no: 'कोई तत्काल शारीरिक खतरा नहीं है',
        },
      },
      platformNote: {
        label: 'वह प्लेटफॉर्म या ऐप जहाँ संपर्क हुआ',
        helper: 'वैकल्पिक। संवेदनशील व्यक्तिगत जानकारी न लिखें।',
        placeholder: 'जैसे: WhatsApp, Instagram, फोन कॉल',
      },
    },
  },
  validation: {
    required: 'कृपया इस आवश्यक प्रश्न का उत्तर चुनें या दर्ज करें।',
    tooLong: 'कृपया यह टिप्पणी 160 अक्षरों से कम रखें।',
    noSensitiveNumbers:
      'आपकी सुरक्षा के लिए, कृपया यहाँ कार्ड, खाता या फोन नंबर जैसी लंबी अंक संख्याएं दर्ज न करें।',
  },
  plan: {
    pageTitle: 'आपकी उदाहरण कार्य योजना',
    pageSubtitle: 'आपकी चुनी गई घटना और उत्तरों के आधार पर प्राथमिकता वाले अगले कदम।',
    selectedScenarioLabel: 'चयनित घटना',
    editAnswers: 'उत्तर बदलें',
    continueToSummary: 'प्रिंट करने योग्य सारांश देखें',
    actionLabel: 'कदम {{number}}',
    whyItMatters: 'यह क्यों महत्वपूर्ण है',
    priority: {
      URGENT: 'अति आवश्यक (URGENT)',
      HIGH: 'उच्च प्राथमिकता (HIGH)',
      RECOMMENDED: 'सुझाव (RECOMMENDED)',
    },
    emptyTitle: 'कोई सुझाव तैयार नहीं हो सका',
    emptyDesc: 'सही कदम देखने के लिए कृपया कोई घटना चुनें और प्रश्नावली भरें।',
    loadingTitle: 'आपकी कार्य योजना तैयार हो रही है...',
    incompleteTitle: 'पहले प्रश्नावली पूरी करें',
    incompleteDesc:
      'आपकी स्थिति के अनुसार कार्य योजना तैयार करने के लिए कृपया प्रश्नावली की समीक्षा करके सबमिट करें।',
    goToQuestionsBtn: 'प्रश्नावली पर जाएं',
    retryBtn: 'पुनः प्रयास करें',
  },
  recommendations: {
    links: {
      call1930: '1930 पर कॉल करें (साइबर हेल्पलाइन)',
      call112: '112 पर कॉल करें (आपातकालीन)',
      cybercrimePortal: 'cybercrime.gov.in',
      rbiSachet: 'RBI सचेत पोर्टल',
      sancharSaathi: 'संचार साथी पोर्टल',
      stopNcii: 'StopNCII.org',
    },
    financialFraud: {
      contactBank: {
        title: 'तुरंत अपने बैंक से संपर्क करें',
        desc: 'अपने बैंक के आधिकारिक संपर्क माध्यम (कार्ड के पीछे दिए नंबर या आधिकारिक ऐप) से तुरंत संपर्क करें और संदिग्ध लेन-देन की रिपोर्ट करके खाता/कार्ड अस्थायी रूप से ब्लॉक करने का अनुरोध करें।',
        why: 'आपका बैंक सुरक्षात्मक कदम उठा सकता है और संबंधित लेन-देन को चिह्नित कर सकता है।',
      },
      followUpBank: {
        title: 'बैंक शिकायत संदर्भ संख्या प्राप्त करें',
        desc: 'बैंक कॉल से मिली शिकायत या टिकट संदर्भ संख्या सुरक्षित रखें और जांचें कि कार्ड, UPI या नेट बैंकिंग सीमाएं अस्थायी रूप से कम करनी हैं या नहीं।',
        why: 'बैंक संदर्भ संख्या आपके बैंक विवाद को आधिकारिक साइबर शिकायत से जोड़ने में मदद करती है।',
      },
      report1930: {
        title: 'वित्तीय साइबर धोखाधड़ी की रिपोर्ट करें',
        desc: 'तुरंत भारत की साइबर अपराध हेल्पलाइन 1930 पर कॉल करें और अपने लेन-देन विवरण के साथ आधिकारिक साइबर अपराध पोर्टल पर घटना की रिपोर्ट करें।',
        why: 'वित्तीय धोखाधड़ी में शीघ्र रिपोर्ट करने से भुगतान मध्यस्थों को तेजी से सतर्क करने में मदद मिलती है।',
      },
      filePortal: {
        title: 'राष्ट्रीय साइबर अपराध पोर्टल पर विवरण दर्ज करें',
        desc: 'अपने Transaction ID/UTR, तिथि, समय और प्राप्तकर्ता विवरण के साथ cybercrime.gov.in पर वित्तीय धोखाधड़ी की शिकायत दर्ज करें।',
        why: 'इससे एक आधिकारिक पावती संख्या मिलती है जिसका उपयोग आपका बैंक और पुलिस कर सकते हैं।',
      },
      preserveEvidence: {
        title: 'लेन-देन के सबूत संभालकर रखें',
        desc: 'अपना UTR / संदर्भ संख्या, बैंक SMS अलर्ट, लेन-देन के स्क्रीनशॉट, कॉलर नंबर, चैट संदेश और सटीक समय बिना कुछ हटाए सुरक्षित रखें।',
        why: 'बैंक जांच और साइबर अपराध जांच के लिए सटीक सबूत अत्यंत आवश्यक हैं।',
      },
      secureMethod: {
        title: 'अपने पेमेंट ऐप और कार्ड सुरक्षित करें',
        desc: 'सक्रिय UPI मैंडेट जांचें, उपयोग में न आने वाले ऑनलाइन/अंतरराष्ट्रीय कार्ड चैनल बंद करें और सुनिश्चित करें कि कोई अनधिकृत अनुमति नहीं है।',
        why: 'दोबारा अनधिकृत लेन-देन होने का जोखिम कम होता है।',
      },
    },
    otpPinShared: {
      contactProvider: {
        title: 'तुरंत अपने बैंक या सेवा प्रदाता को सूचित करें',
        desc: 'आधिकारिक सहायता माध्यम से अपने बैंक या सेवा प्रदाता को कॉल करें, साझा की गई जानकारी के बारे में बताएं और खाता/लेन-देन अस्थायी रूप से फ्रीज कराएं।',
        why: 'तुरंत सूचना देने से अनधिकृत ट्रांसफर या खाता कब्जे को रोकने में मदद मिलती है।',
      },
      changeCredentials: {
        title: 'सुरक्षित डिवाइस से पासवर्ड और PIN बदलें',
        desc: 'किसी विश्वसनीय डिवाइस से तुरंत अपना खाता पासवर्ड, UPI PIN और अन्य जगह उपयोग किए गए समान पासवर्ड बदलें। कॉलर द्वारा भेजे गए लिंक का उपयोग न करें।',
        why: 'पुराना OTP, PIN या पासवर्ड रखने वाले व्यक्ति को दोबारा प्रवेश करने से रोकता है।',
      },
      checkActivity: {
        title: 'हालिया लेन-देन जांचें और पैसे कटने पर 1930 पर कॉल करें',
        desc: 'अपने हालिया बैंक स्टेटमेंट, UPI इतिहास और SMS अलर्ट जांचें। यदि कोई अनधिकृत राशि कटी है, तो तुरंत 1930 पर कॉल करें।',
        why: 'शीघ्र पहचान और रिपोर्टिंग से समय पर कार्रवाई की संभावना बढ़ती है।',
      },
      secureAccount: {
        title: 'टू-फैक्टर ऑथेंटिकेशन (2FA) चालू करें और रिपोर्ट करें',
        desc: 'ऐप-आधारित 2FA चालू करें, लॉग-इन किए गए सभी अनजान डिवाइस हटाएं और धोखाधड़ी होने पर cybercrime.gov.in पर रिपोर्ट करें।',
        why: 'हमलावरों को आपके खाते में लगातार लॉग-इन रहने से रोकता है।',
      },
      monitorSim: {
        title: 'सक्रिय SIM और मोबाइल सुरक्षा की जांच करें',
        desc: 'अचानक मोबाइल नेटवर्क गायब होने (SIM स्वैप का संकेत) पर ध्यान दें और संचार साथी पोर्टल पर अपने नाम से जुड़े नंबर जांचें।',
        why: 'SMS अलर्ट और बैंकिंग रिकवरी माध्यमों की सुरक्षा करता है।',
      },
    },
    suspiciousApp: {
      disconnectNetwork: {
        title: 'तुरंत डिवाइस का इंटरनेट बंद करें',
        desc: 'रिमोट स्क्रीन-शेयरिंग या बैकग्राउंड डेटा एक्सेस रोकने के लिए प्रभावित फोन पर तुरंत एयरप्लेन मोड (Airplane Mode) चालू करें या Wi-Fi और मोबाइल डेटा बंद करें।',
        why: 'दुर्भावनापूर्ण ऐप द्वारा किए जा रहे रिमोट नियंत्रण को तुरंत रोकता है।',
      },
      revokePermissions: {
        title: 'एक्सेसिबिलिटी अनुमति हटाएं और अनजान ऐप अनइंस्टॉल करें',
        desc: 'फोन की Settings → Accessibility / Device Admin Apps में जाकर अनजान ऐप की अनुमति बंद करें और संदिग्ध ऐप हटाएं (जरूरत पड़ने पर व्यक्तिगत फ़ाइलों का बैकअप लेकर विश्वसनीय तकनीशियन से फ़ैक्टरी रीसेट कराएं)।',
        why: 'नकली APK ऐप OTP पढ़ने और स्क्रीन नियंत्रित करने के लिए एक्सेसिबिलिटी अनुमति का दुरुपयोग करते हैं।',
      },
      alertBank: {
        title: 'बैंक को सतर्क करें और वित्तीय जोखिम होने पर 1930 पर कॉल करें',
        desc: 'किसी दूसरे सुरक्षित फोन से अपने बैंक को कॉल करके UPI/नेट बैंकिंग अस्थायी रूप से लॉक कराएं और कोई अनधिकृत लेन-देन होने पर 1930 पर कॉल करें।',
        why: 'संभावित रूप से निगरानी वाले फोन से बैंकिंग कार्य करने से बचाता है।',
      },
      changePasswords: {
        title: 'किसी अन्य सुरक्षित डिवाइस से महत्वपूर्ण पासवर्ड बदलें',
        desc: 'एक अलग, साफ डिवाइस से अपने मुख्य ईमेल, बैंकिंग ऐप और सोशल खातों के पासवर्ड अपडेट करें।',
        why: 'यह सुनिश्चित करता है कि नए पासवर्ड प्रभावित डिवाइस पर रिकॉर्ड न हों।',
      },
      reportPortal: {
        title: 'ऐप का विवरण सहेजें और साइबर अपराध पोर्टल पर रिपोर्ट करें',
        desc: 'ऐप हटाने से पहले ऐप का नाम, डाउनलोड लिंक, भेजने वाले का नंबर और SMS/कॉल लॉग नोट कर लें और cybercrime.gov.in पर रिपोर्ट करें।',
        why: 'जांचकर्ताओं को दुर्भावनापूर्ण APK लिंक और नंबर ट्रैक करने में मदद मिलती है।',
      },
    },
    onlineThreats: {
      immediateSafety: {
        title: 'शारीरिक सुरक्षा को प्राथमिकता दें — खतरे में 112 पर कॉल करें',
        desc: 'यदि कोई शारीरिक नुकसान की धमकी दे रहा है या आपका पता जानता है, तो तुरंत 112 आपातकालीन सेवा पर कॉल करें और किसी भरोसेमंद परिजन या मित्र को सूचित करें।',
        why: 'आपकी व्यक्तिगत शारीरिक सुरक्षा हमेशा सबसे पहले आती है।',
      },
      doNotPay: {
        title: 'ब्लैकमेल या वसूली की मांग पर पैसे न दें',
        desc: 'ब्लैकमेलर से बातचीत बंद करें और पैसे न भेजें। पैसे देने से मांगें शायद ही कभी रुकती हैं और अक्सर बार-बार वसूली की कोशिश होती है।',
        why: 'बातचीत और भुगतान बंद करने से हमलावर का दबाव समाप्त होता है।',
      },
      preserveEvidence: {
        title: 'स्क्रीनशॉट, प्रोफ़ाइल और कॉल लॉग सुरक्षित सहेजें',
        desc: 'ब्लॉक करने या कुछ भी हटाने से पहले प्रोफ़ाइल URL, यूज़रनेम, फोन नंबर, धमकी भरे संदेश और समय दिखाते हुए स्पष्ट स्क्रीनशॉट लें।',
        why: 'ब्लॉक किए जाने के बाद हमलावर अक्सर चैट या खाता हटा देते हैं।',
      },
      reportPortal: {
        title: 'ऑनलाइन उत्पीड़न या ब्लैकमेल की आधिकारिक रिपोर्ट करें',
        desc: 'सहेजे गए सबूतों के साथ cybercrime.gov.in पर शिकायत दर्ज करें या अपने नजदीकी साइबर पुलिस स्टेशन जाएं।',
        why: 'आधिकारिक रिपोर्ट से कानूनी कार्रवाई और प्लेटफॉर्म से सामग्री हटवाने में सहायता मिलती है।',
      },
      blockAndPrivacy: {
        title: 'खाते ब्लॉक करें, गोपनीयता बढ़ाएं और निजी छवियों की रक्षा करें',
        desc: 'सबूत सहेजने के बाद भेजने वाले को ब्लॉक करें, सोशल मीडिया प्राइवेसी सेटिंग सख्त करें और यदि निजी तस्वीरों की धमकी है तो StopNCII.org का उपयोग करने पर विचार करें।',
        why: 'आगे के संपर्क को रोकता है और सहभागी प्लेटफॉर्म पर तस्वीर साझा होने से रोकने में मदद करता है।',
      },
    },
  },
  evidence: {
    sectionTitle: 'सबूत संकलन चेकलिस्ट',
    sectionSubtitle:
      'जैसे-जैसे आप जानकारी इकट्ठा करें, यहाँ स्थानीय रूप से टिक करें। कोई भी फ़ाइल या निजी डेटा कहीं अपलोड नहीं किया जाता।',
    uploadTitle: 'सबूत फ़ाइलें चुनें',
    uploadDescription: 'अंतिम रिपोर्ट में सूचीबद्ध करने के लिए कोई भी फ़ाइलें चुनें।',
    bytesLabel: 'बाइट',
    unknownFileType: 'फ़ाइल प्रकार उपलब्ध नहीं',
    removeFile: '{{name}} हटाएँ',
    uploadPrivacyNote:
      'फ़ाइलें SAHAYA को नहीं भेजी जातीं और रिपोर्ट में जोड़ी नहीं जातीं। रिपोर्ट में केवल उनके नाम और विवरण होंगे; शिकायत दर्ज करते समय मूल फ़ाइलें अलग से संलग्न करें।',
    completedCount: '{{completed}} पूर्ण',
    remainingCount: '{{remaining}} शेष',
    percentComplete: '{{percent}}% तैयार',
    items: {
      transactionUtr: {
        label: 'लेन-देन आईडी / UTR',
        hint: 'आपके बैंक SMS या पेमेंट रसीद में मौजूद 12-अंकीय UTR या रेफरेंस नंबर।',
      },
      bankScreenshot: {
        label: 'बैंक लेन-देन का स्क्रीनशॉट',
        hint: 'काटी गई राशि, तिथि, समय और प्राप्तकर्ता की UPI ID या खाता दिखाने वाला स्क्रीनशॉट।',
      },
      suspiciousPhone: {
        label: 'संदिग्ध फोन नंबर',
        hint: 'धोखेबाज द्वारा इस्तेमाल किए गए कॉलर नंबर, WhatsApp नंबर या SMS सेंडर ID।',
      },
      chatScreenshots: {
        label: 'संदेश या चैट के स्क्रीनशॉट',
        hint: 'SMS, WhatsApp, Telegram, ईमेल या सोशल मीडिया बातचीत के पूरे स्क्रीनशॉट।',
      },
      suspiciousUrl: {
        label: 'संदिग्ध वेबसाइट URL',
        hint: 'सटीक फ़िशिंग लिंक, नकली कस्टमर-केयर पेज या APK डाउनलोड लिंक (इसे दोबारा न खोलें)।',
      },
      timestamps: {
        label: 'संबंधित समय (Timestamps)',
        hint: 'कॉल, संदेश, ऐप इंस्टॉल और अनधिकृत कटौती का अनुमानित समय।',
      },
      emailCommunication: {
        label: 'ईमेल संवाद',
        hint: 'भेजने वाले के पते और विषय के साथ संदिग्ध ईमेल या बैंक अलर्ट ईमेल।',
      },
      otherEvidence: {
        label: 'अन्य संबंधित सबूत',
        hint: 'कॉल रिकॉर्डिंग, संदिग्ध ऐप का नाम, नकली चालान या बैंक शिकायत संदर्भ संख्या।',
      },
    },
  },
  summary: {
    pageTitle: 'घटना प्रतिक्रिया एवं सबूत सारांश',
    pageSubtitle:
      'रिपोर्ट करने से पहले घटना, पीड़ित का विवरण, प्रश्नावली के उत्तर, कार्य योजना और सबूत की समीक्षा करें।',
    printBtn: 'सारांश प्रिंट करें',
    downloadBtn: 'सारांश डाउनलोड करें (.txt)',
    startAgainBtn: 'फिर से शुरू करें',
    confirmReset: 'क्या नया सत्र शुरू करें? इससे आपके वर्तमान चयन और चेकलिस्ट साफ़ हो जाएंगे।',
    incidentSection: '1. चयनित घटना',
    victimStatementSection: '2. पीड़ित का विवरण (क्या हुआ)',
    noVictimStatement: 'कोई बोला या लिखा हुआ विवरण नहीं दिया गया।',
    victimStatementNote: 'बोली गई बात को पहचाने गए पाठ के रूप में दिखाया गया है।',
    answersSection: '3. प्रश्नावली के आपके उत्तर',
    noOptionalNote: 'प्रदान नहीं किया गया',
    recommendationsSection: '4. उदाहरण कार्य योजना',
    evidenceSection: '5. सबूत चेकलिस्ट की स्थिति',
    uploadedEvidenceSection: 'चुनी गई सबूत फ़ाइलें',
    noUploadedEvidence: 'कोई सबूत फ़ाइल नहीं चुनी गई।',
    collectedLabel: 'एकत्रित',
    pendingLabel: 'अभी आवश्यक',
    emergencySection: '6. आपातकालीन संपर्क और आधिकारिक संसाधन',
    generatedNote: 'स्थानीय रूप से तैयार: {{date}}',
  },
  errors: {
    noIncidentTitle: 'अभी कोई घटना चयनित नहीं है',
    noIncidentDesc:
      'संबंधित प्रश्न, सुझाव या सारांश देखने के लिए कृपया पहले यह चुनें कि किस प्रकार की घटना हुई है।',
    goToIncidentSelection: 'घटना चुनें',
    goHome: 'होम पर लौटें',
    notFoundTitle: 'पृष्ठ नहीं मिला',
    notFoundDesc: 'आपने जो पृष्ठ माँगा है वह उपलब्ध नहीं है। आप होम पर जा सकते हैं या नई जांच शुरू कर सकते हैं।',
    unexpectedTitle: 'कुछ गलत हो गया',
    unexpectedDesc: 'एक अनपेक्षित त्रुटि हुई। आप सुरक्षित रूप से सत्र रीसेट कर सकते हैं।',
    resetSession: 'रीसेट करें और होम पर जाएं',
  },
  footer: {
    builtFor: 'SAHAYA (सहाया) — जनहित साइबर अपराध प्राथमिक-प्रतिक्रिया प्रोटोटाइप',
    quickLinks: 'त्वरित नेविगेशन',
    officialHelp: 'आधिकारिक माध्यम',
    copyright: 'फ्रंटएंड हैकाथॉन प्रोटोटाइप • बिना संवेदनशील डेटा सहेजे स्थानीय रूप से काम करता है।',
  },
  voice: {
    heroBtnTitle: 'बोलकर बताएं कि क्या हुआ',
    heroBtnSubtitle: 'AI वॉइस इनटेक',
    heroBtnHelper: 'शिकायत का मसौदा और कार्य योजना तैयार करने के लिए अपने शब्दों में घटना बताएं।',
    modalTitle: 'वॉइस घटना सहायक',
    modalSubtitle:
      'सहजता से बोलें कि क्या हुआ। SAHAYA स्थानीय रूप से घटना की श्रेणी पहचानकर शिकायत का मसौदा और कार्य योजना तैयार करेगा।',
    demoNotice:
      'पुष्ट किया गया विवरण स्थायी रूप से सहेजे बिना SAHAYA API को भेजा जाता है। SAHAYA केवल मसौदा उत्तर और मार्गदर्शन तैयार करता है; यह अपने आप शिकायत दर्ज नहीं करता।',
    privacyWarning:
      'कृपया पासवर्ड, OTP, PIN या पूरा बैंक खाता/कार्ड नंबर न बोलें और न लिखें।',
    tapToSpeak: 'बोलने के लिए टैप करें',
    listening: 'सुन रहा है... रोकने के लिए टैप करें',
    unsupportedVoice:
      'इस ब्राउज़र में लाइव वॉइस पहचान समर्थित नहीं है। कृपया नीचे लिखें कि क्या हुआ या कोई उदाहरण चुनें।',
    micPermissionError:
      'माइक्रोफ़ोन अनुमति अवरुद्ध या अनुपलब्ध है। कृपया नीचे विवरण लिखें या किसी उदाहरण वाक्य का उपयोग करें।',
    transcriptLabel: 'क्या हुआ (बोला गया या लिखा गया विवरण)',
    transcriptPlaceholder:
      'उदाहरण: किसी ने बैंक अधिकारी बनकर कॉल किया और 30 मिनट पहले PhonePe UPI से ₹5,000 कट गए...',
    trySampleLabel: 'या एक उदाहरण घटना आज़माएं:',
    samples: {
      upi: '30 मिनट पहले UPI से पैसे कटे',
      otp: 'नकली कॉलर को OTP साझा किया',
      app: 'अनजान APK स्क्रीन-शेयर ऐप इंस्टॉल',
      threat: 'पैसे मांगने वाले ब्लैकमेल संदेश',
    },
    sampleTexts: {
      upi: 'किसी ने नकली भुगतान लिंक भेजा और 30 मिनट पहले मेरे PhonePe UPI से पैसे कट गए। मैंने अभी तक बैंक को कॉल नहीं किया है।',
      otp: 'मैंने गलती से बैंक कस्टमर केयर होने का दावा करने वाले कॉलर के साथ OTP साझा कर दिया।',
      app: 'मैंने WhatsApp लिंक से एक अनजान APK ऐप इंस्टॉल किया और स्क्रीन-शेयरिंग अनुमति दे दी। अब मेरा फोन अटक रहा है।',
      threat: 'कोई WhatsApp पर धमकी भरे संदेश भेज रहा है और तुरंत पैसे की मांग कर रहा है।',
    },
    analyzeBtn: 'विवरण निकालें और प्रश्न भरें',
    analyzingBtn: 'AI द्वारा विश्लेषण हो रहा है...',
    clearBtn: 'साफ़ करें',
    continueManuallyBtn: 'मैन्युअल रूप से आगे बढ़ें',
    draftCardTitle: 'निकाला गया घटना सारांश और मसौदा उत्तर',
    detectedCategoryLabel: 'पहचानी गई श्रेणी',
    manualSelectionTitle: 'कृपया घटना श्रेणी मैन्युअल रूप से चुनें',
    manualSelectionDesc:
      'आपके विवरण से घटना की श्रेणी निश्चित रूप से नहीं पहचानी जा सकी। कृपया सबसे उपयुक्त श्रेणी चुनें।',
    reviewSummaryBanner:
      'आगे बढ़ने से पहले प्रश्नावली में भरे गए प्रत्येक उत्तर की समीक्षा करें। अनकहे प्रश्न खाली रहेंगे।',
    prefilledCount: '{{count}} भरे गए',
    unansweredCount: '{{count}} उत्तर शेष',
    replaceExistingLabel: 'मेरे मौजूदा प्रश्नावली उत्तरों को इन वॉइस उत्तरों से बदलें',
    reviewAndCompleteBtn: 'प्रश्नावली की समीक्षा करें और पूरा करें',
    officialSubmissionHint:
      'आधिकारिक शिकायत दर्ज करने के लिए तैयार हैं? 1930 पर कॉल करते समय या cybercrime.gov.in पर इस सारांश का उपयोग करें।',
    applyPlanBtn: 'कार्य योजना खोलें',
    reviewQuestionsBtn: 'भरे हुए प्रश्नों की समीक्षा करें',
    openSummaryBtn: 'प्रिंट करने योग्य शिकायत मसौदा खोलें',
  },
};

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  en,
  kn,
  hi,
};

export const LANGUAGE_OPTIONS: { code: Language; nativeLabel: string; englishLabel: string }[] = [
  { code: 'en', nativeLabel: 'English', englishLabel: 'English' },
  { code: 'kn', nativeLabel: 'ಕನ್ನಡ', englishLabel: 'Kannada' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishLabel: 'Hindi' },
];

/**
 * Resolves a dot-separated translation key (e.g. 'landing.heroHeading')
 * and interpolates {{variable}} placeholders.
 */
export function translate(
  language: Language,
  key: string,
  vars?: Record<string, string | number>
): string {
  const dict = TRANSLATIONS[language] ?? TRANSLATIONS.en;
  const parts = key.split('.');
  let current: unknown = dict;

  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      current = undefined;
      break;
    }
  }

  let result = typeof current === 'string' ? current : key;

  if (vars) {
    for (const [varKey, varVal] of Object.entries(vars)) {
      result = result.replace(new RegExp(`\\{\\{${varKey}\\}\\}`, 'g'), String(varVal));
    }
  }

  return result;
}
