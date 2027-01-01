import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-http-backend';
import en from './public/locales/en/translation.json';

type Lang = 'en' | 'fr' | 'ch';
const STORE_KEY = 'i18nextLng';

// English is bundled so first paint NEVER shows raw keys (instant t()).
// French/Chinese (~200KB) load lazily in the background via backend.
//
// The site always starts in English, because that is what the server sends.
// The visitor's own language is applied right after the page has loaded
// (startVisitorLang). Starting in French straight away made React find
// different text from the server's and rebuild every page from nothing.
i18n
  .use(Backend)
  .use(initReactI18next)
  .init({
    lng: 'en',
    resources: { en: { translation: en } },
    partialBundledLanguages: true,
    // Synchronous init: English is ready before first paint — no delay,
    // no raw keys, no splash flash for the default language.
    initImmediate: false,
    supportedLngs: ['en', 'fr', 'ch'],
    fallbackLng: 'en',
    debug: false,
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
    backend: { loadPath: '/locales/{{lng}}/translation.json' },
  });

/** Browser and stored codes ("fr-FR", "zh-CN") to the site's three languages */
function toLang(code?: string | null): Lang | null {
  const c = (code || '').toLowerCase();
  if (c === 'ch' || c.startsWith('zh')) return 'ch';
  if (c.startsWith('fr')) return 'fr';
  if (c.startsWith('en')) return 'en';
  return null;
}

/** ?lng= in the address, then the visitor's last choice, then the browser's languages */
function visitorLang(): Lang {
  const asked = toLang(new URLSearchParams(window.location.search).get('lng'));
  if (asked) return asked;
  try {
    const saved = toLang(localStorage.getItem(STORE_KEY));
    if (saved) return saved;
  } catch {}
  for (const code of navigator.languages ?? [navigator.language]) {
    const match = toLang(code);
    if (match) return match;
  }
  return 'en';
}

// Fetch the visitor's language file now, so it is ready when the page is
if (typeof window !== 'undefined') {
  const lng = visitorLang();
  if (lng !== 'en') i18n.loadLanguages(lng).catch(() => {});
}

let started = false;

/** Call once, after the first render: switches to the visitor's language and remembers changes */
export function startVisitorLang() {
  if (started || typeof window === 'undefined') return;
  started = true;
  i18n.on('languageChanged', (lng) => {
    // Screen readers and browser translation read this tag
    document.documentElement.lang = lng === 'ch' ? 'zh-Hans' : lng;
    try {
      localStorage.setItem(STORE_KEY, lng);
    } catch {}
  });
  const lng = visitorLang();
  if (lng !== i18n.language) i18n.changeLanguage(lng);
}

// Warm up the other languages after first paint so switching is instant.
if (typeof window !== 'undefined') {
  const warm = () => {
    (['fr', 'ch'] as const).forEach((lng) => {
      if (!i18n.hasResourceBundle(lng, 'translation')) {
        i18n.loadLanguages(lng).catch(() => {});
      }
    });
  };
  if (document.readyState === 'complete') setTimeout(warm, 1000);
  else window.addEventListener('load', () => setTimeout(warm, 1000), { once: true });
}

export default i18n;
