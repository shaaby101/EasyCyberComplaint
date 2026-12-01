import { en } from '../translations/en.js';
import { kn } from '../translations/kn.js';
import { hi } from '../translations/hi.js';
import { normalizeLanguage } from '../data/languages.js';

const DICTIONARIES = { en, kn, hi };

function lookupPath(obj, dotKey) {
  if (!obj || typeof dotKey !== 'string') return undefined;
  const parts = dotKey.split('.');
  let current = obj;
  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = current[part];
    } else {
      return undefined;
    }
  }
  return typeof current === 'string' ? current : undefined;
}

/**
 * Translates a dot-separated key into the requested language with safe English fallback.
 */
export function t(language, key) {
  const lang = normalizeLanguage(language);
  const dict = DICTIONARIES[lang] || DICTIONARIES.en;
  return lookupPath(dict, key) ?? lookupPath(DICTIONARIES.en, key) ?? key;
}

export { DICTIONARIES };
