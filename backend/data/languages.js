export const SUPPORTED_LANGUAGES = ['en', 'kn', 'hi'];

export const LANGUAGE_LIST = [
  {
    code: 'en',
    name: 'English',
    nativeLabel: 'English',
    speechLocale: 'en-IN',
  },
  {
    code: 'kn',
    name: 'Kannada',
    nativeLabel: 'ಕನ್ನಡ',
    speechLocale: 'kn-IN',
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeLabel: 'हिन्दी',
    speechLocale: 'hi-IN',
  },
];

export function isSupportedLanguage(lang) {
  return typeof lang === 'string' && SUPPORTED_LANGUAGES.includes(lang);
}

export function normalizeLanguage(lang) {
  return isSupportedLanguage(lang) ? lang : 'en';
}
