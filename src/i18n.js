import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import id from './locales/id.json';
import ja from './locales/ja.json';

export const SUPPORTED_LANGUAGES = ['en', 'id', 'ja'];
export const LANGUAGE_STORAGE_KEY = 'language';

const getInitialLanguage = () => {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return 'en';
};

const initialLng = getInitialLanguage();

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    id: { translation: id },
    ja: { translation: ja },
  },
  lng: initialLng,
  fallbackLng: 'en',
  supportedLngs: SUPPORTED_LANGUAGES,
  interpolation: {
    escapeValue: false,
  },
});

if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLng;
}

i18n.on('languageChanged', (lng) => {
  const safeLng = SUPPORTED_LANGUAGES.includes(lng) ? lng : 'en';
  if (typeof document !== 'undefined') {
    document.documentElement.lang = safeLng;
  }
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, safeLng);
  } catch {
    // Ignore storage errors
  }
});

export default i18n;
