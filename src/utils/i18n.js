export const LANGUAGES = [
  {
    code: 'hinglish',
    nativeLabel: 'Hinglish',
    englishLabel: 'Simple Hindi (English script)',
    speechLang: 'hi-IN',
    stepWord: 'Step',
  },
  {
    code: 'en',
    nativeLabel: 'English',
    englishLabel: 'English',
    speechLang: 'en-IN',
    stepWord: 'Step',
  },
  {
    code: 'hi',
    nativeLabel: 'हिन्दी',
    englishLabel: 'Hindi (Devanagari)',
    speechLang: 'hi-IN',
    stepWord: 'चरण',
  },
  {
    code: 'gu',
    nativeLabel: 'ગુજરાતી',
    englishLabel: 'Gujarati',
    speechLang: 'gu-IN',
    stepWord: 'પગલું',
  },
  {
    code: 'ta',
    nativeLabel: 'தமிழ்',
    englishLabel: 'Tamil',
    speechLang: 'ta-IN',
    stepWord: 'படி',
  },
  {
    code: 'te',
    nativeLabel: 'తెలుగు',
    englishLabel: 'Telugu',
    speechLang: 'te-IN',
    stepWord: 'దశ',
  },
  {
    code: 'mr',
    nativeLabel: 'मराठी',
    englishLabel: 'Marathi (Devanagari)',
    speechLang: 'mr-IN',
    stepWord: 'पायरी',
  },
];

export function getLanguageMeta(lang) {
  return LANGUAGES.find((item) => item.code === lang) || LANGUAGES[0];
}

export function pickLang(entry, lang) {
  if (!entry) return {};
  if (entry[lang]) return entry[lang];
  if (lang === 'hi' || lang === 'mr') {
    return entry.hinglish || entry.en || {};
  }
  return entry.en || entry.hinglish || {};
}
