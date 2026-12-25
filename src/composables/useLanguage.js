import { computed, ref } from 'vue';
import { content, languageOptions } from '@/lib/content';

const STORAGE_KEY = 'brewvana-lang';
const DEFAULT = 'en';

const isLanguage = (code) => languageOptions.some((o) => o.code === code);

export const SITE = 'https://brewvana.rayluna.app';

// English lives at /, the others at /jp/, /fr/ and so on.
export const pathFor = (code) => (code === DEFAULT ? '/' : `/${code}/`);

const load = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const showInUrl = (code) => {
  if (location.pathname !== pathFor(code)) history.replaceState(null, '', pathFor(code) + location.search);
};

const language = ref(DEFAULT);

// A language in the URL wins, so shared links open as sent. Otherwise it's the saved choice.
// The build has no URL. It sets the language itself, in entry-server.js.
if (!import.meta.env.SSR) {
  const code = [location.pathname.split('/')[1], load()].find(isLanguage) ?? DEFAULT;
  language.value = code;
  showInUrl(code);
}

const currentOption = computed(() => languageOptions.find((o) => o.code === language.value));
const t = computed(() => content[language.value]);

const selectLanguage = (code) => {
  language.value = code;
  showInUrl(code);
  try {
    localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // Storage can be blocked. The language still changes, it just won't be remembered.
  }
};

export const useLanguage = () => ({ language, currentOption, t, selectLanguage });
