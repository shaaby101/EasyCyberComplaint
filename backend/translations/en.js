export const en = {
  incidents: {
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

  prioritySummary: {
    financialUrgentImmediate: {
      headline: 'Time-Critical Financial Action Required',
      summary:
        'Money movement was reported or suspected recently. Contact your bank through its official channel and call 1930 immediately, then file a complaint on cybercrime.gov.in.',
    },
    financialUrgentGeneral: {
      headline: 'Immediate Financial Fraud Response',
      summary:
        'Notify your bank through official channels, report to 1930 and cybercrime.gov.in, and preserve all transaction records and messages.',
    },
    financialAttempted: {
      headline: 'Preventive Financial Action Plan',
      summary:
        'Even if money was not debited, secure your payment channels, preserve suspicious messages/links, and report the fraud attempt on cybercrime.gov.in or 1930.',
    },
    otpUrgent: {
      headline: 'Immediate Credential & Account Protection',
      summary:
        'Shared OTPs, PINs, or passwords create immediate account-takeover risk. Alert your provider via official channels and reset credentials from a clean device right away.',
    },
    suspiciousAppUrgent: {
      headline: 'Immediate Device Isolation & Permission Removal',
      summary:
        'Remote-access or accessibility permissions can expose banking apps and OTPs. Disconnect the device from the internet first and remove unsafe permissions.',
    },
    suspiciousAppModerate: {
      headline: 'Device Safety Review Recommended',
      summary:
        'Review installed applications and permissions carefully, secure sensitive accounts from another trusted device, and preserve evidence before uninstalling anything suspicious.',
    },
    threatsEmergency112: {
      headline: 'Immediate Safety Priority — Emergency Help Available',
      summary:
        'You indicated an immediate safety concern or escalation risk. Prioritise physical safety and call 112 right away, do not pay demands, and preserve all threat evidence.',
    },
    threatsHigh: {
      headline: 'Evidence Preservation & Official Reporting',
      summary:
        'Do not engage with or pay extortion demands. Capture complete screenshots with usernames, numbers, and timestamps, then report via cybercrime.gov.in.',
    },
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
        title: 'Report Financial Cyber Fraud on 1930',
        desc: 'Call India’s cybercrime helpline 1930 immediately and report the incident through the official cybercrime portal with your transaction details. SAHAYA cannot place calls or freeze accounts automatically.',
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
        why: 'Accurate evidence is essential for bank disputes and cybercrime investigations.',
      },
      preserveEvidenceFindUtr: {
        title: 'Locate & Preserve Transaction ID / UTR and Evidence',
        desc: 'Check your bank SMS alerts, mini-statement, or payment app transaction history for the 12-digit UTR/reference number, and save screenshots, caller numbers, and chats without deleting anything.',
        why: 'Your UTR, timestamps, and screenshots are needed when calling 1930 or filing on cybercrime.gov.in.',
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
      followUpProvider: {
        title: 'Confirm Account Freeze & Save Support Reference',
        desc: 'Verify with your provider that active sessions or payment channels are secured and note down the complaint or ticket reference number.',
        why: 'Confirms protective locks are active and provides a reference for official reporting.',
      },
      changeCredentials: {
        title: 'Change Passwords and PINs from a Clean Device',
        desc: 'Update your account password, UPI PIN, and any reused passwords immediately using a trusted device. Do not use links sent by the caller.',
        why: 'Stops anyone holding the old OTP, PIN, or password from re-entering your account.',
      },
      checkActivity: {
        title: 'Check Recent Transactions & Call 1930 if Debited',
        desc: 'Review your recent bank statements, UPI history, and SMS alerts. If any unauthorized amount was debited, call 1930 immediately.',
        why: 'Fast detection and reporting allow timely escalation through official banking and cybercrime channels.',
      },
      secureAccount: {
        title: 'Enable Two-Factor Authentication & Report Incident',
        desc: 'Turn on app-based two-factor authentication, review logged-in devices, and document the incident on cybercrime.gov.in if fraud or unauthorized access occurred.',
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

  emergency: {
    helpline1930Title: 'National Cybercrime Helpline',
    helpline1930Desc: '24/7 helpline to report financial cyber fraud and request urgent bank/transaction holds.',
    portalTitle: 'National Cybercrime Reporting Portal',
    portalDesc: 'Official Government of India portal to lodge cybercrime complaints.',
    emergency112Title: 'Emergency Police & Safety Support',
    emergency112Desc: 'Call 112 immediately if you face an urgent physical threat or immediate danger.',
    bankTitle: 'Your Bank’s Official Channels',
    bankDesc: 'Use only the phone number on the back of your debit/credit card or your bank’s official app/website.',
  },

  officialResources: {
    rbiSachet: {
      title: 'RBI Sachet Portal',
      desc: 'Reserve Bank of India portal to verify registered financial entities and report unauthorized deposit/lending schemes.',
    },
    sancharSaathi: {
      title: 'Sanchar Saathi Portal',
      desc: 'Department of Telecommunications portal to check mobile connections issued in your name and report suspected fraud communication.',
    },
    stopNcii: {
      title: 'StopNCII.org',
      desc: 'Free safety tool that helps prevent non-consensual sharing of intimate images across participating platforms.',
    },
  },

  errors: {
    invalidIncident: 'Invalid or missing incident category. Please choose one of the four supported incident types.',
    invalidLanguage: 'Unsupported language code. Supported languages are en, kn, and hi.',
    invalidAnswers: 'Questionnaire answers must be a valid JSON object.',
    invalidAnswerValue: 'One or more questionnaire answers contain invalid option values or sensitive digit sequences.',
    missingTranscript: 'Please provide a spoken or typed incident transcript to analyze.',
    transcriptTooLong: 'Transcript is too long. Please keep the description under 3,000 characters.',
    voiceProviderUnavailable: 'AI voice extraction is temporarily unavailable or not configured. Please select your incident and fill out the questionnaire manually.',
    voiceProviderAuth: 'The AI provider rejected its API credentials. Please contact the service operator.',
    voiceProviderModel: 'The AI provider rejected the model or request configuration. Please contact the service operator.',
    voiceProviderRateLimited: 'The AI provider rate limit or quota was reached. Please wait and try again.',
    voiceProviderNetwork: 'The backend could not reach the AI provider. Please try again later.',
    voiceProviderTimeout: 'The AI provider request timed out. Please try again.',
    voiceProviderRequest: 'The AI provider rejected the request. Please contact the service operator.',
    voiceInvalidResponse: 'Could not extract structured answers safely from the transcript. Please review and complete the questionnaire manually.',
    rateLimited: 'Too many requests. Please wait a moment and try again.',
    payloadTooLarge: 'Request payload is too large.',
    internalError: 'An unexpected server error occurred. Please try again.',
    notFound: 'The requested API endpoint does not exist.',
  },
};
