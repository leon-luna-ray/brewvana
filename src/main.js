import './assets/css/main.css';
import { createApp, createSSRApp } from 'vue';
import { createHead } from '@unhead/vue/client';

import App from './App.vue';

const root = document.documentElement;
const isPrerendered = document.querySelector('#app').hasChildNodes();

// The prerendered page shows a first visit. With saved settings it would be the wrong page,
// so index.html hides it and the app is drawn from scratch instead.
const hasSavedSettings = root.style.visibility === 'hidden';

const app = isPrerendered && !hasSavedSettings ? createSSRApp(App) : createApp(App);

app.use(createHead());
app.mount('#app');
root.style.visibility = '';
