import { LANGUAGE_LIST } from '../data/languages.js';

export function getLanguages(_req, res) {
  res.json({
    success: true,
    languages: LANGUAGE_LIST,
  });
}
