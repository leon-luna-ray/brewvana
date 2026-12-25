// Used by scripts/prerender.js at build time. The browser starts from main.js.
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { createHead, transformHtmlTemplate } from '@unhead/vue/server';

import App from './App.vue';
import { languageOptions } from '@/lib/content';
import { SITE, pathFor, useLanguage } from '@/composables/useLanguage';

export { SITE };

export const pages = languageOptions.map(({ code }) => ({ code, path: pathFor(code) }));

export const render = async (code, template) => {
  useLanguage().language.value = code;
  const head = createHead();
  const app = createSSRApp(App);
  app.use(head);
  const body = await renderToString(app);
  const html = await transformHtmlTemplate(head, template);
  return html.replace('<div id="app"></div>', () => `<div id="app">${body}</div>`);
};
