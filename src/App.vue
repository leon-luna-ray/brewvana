<template>
  <div class="min-h-svh flex flex-col">
    <Header />
    <!-- Phones show one step at a time. Wider screens show the brewers as a side list, except on
         a first visit, where the list sits alone in the middle until a brewer is picked. -->
    <main class="container flex-1 flex flex-col md:pt-[3rem]"
      :class="[step === 'pick' ? 'pt-[1.75rem]' : 'pt-[2rem]', stage === 'intro' ? 'md:items-center md:justify-center md:pb-[3rem]' : 'md:grid md:grid-cols-[14rem_minmax(0,1fr)] md:gap-[3.5rem] lg:gap-[6rem] md:items-start']">
      <div ref="picker" :class="{ 'max-md:hidden': step !== 'pick', 'md:w-[14rem]': stage === 'intro' }">
        <MethodPicker :ratios="ratios" :selected="isReturning || hasPicked ? method.id : null" @pick="handlePick" />
      </div>

      <section :aria-label="t.brewSection" class="flex-1 flex flex-col md:h-full motion-safe:animate-fade"
        :class="{ 'max-md:hidden': step !== 'brew', 'md:hidden': stage !== 'ready' }">
        <div data-shuffle class="flex items-center gap-[0.75rem] border-b border-line pb-[0.75rem]">
          <BrewIcon :key="method.id" :name="method.id" class="size-[2.5rem] text-moss motion-safe:animate-fade" />
          <h2 :key="method.id" class="motion-safe:animate-fade flex-1 font-serif text-[min(1.6rem,6.2vw)] leading-[1.2]">{{ t.methods[method.id] }}
            <span :key="ratio" class="font-sans text-[1rem] text-muted motion-safe:animate-fade-quick">1:{{ ratio }}</span>
          </h2>
          <button ref="change" type="button" :aria-label="t.changeLabel"
            class="md:hidden min-h-[2.75rem] text-[0.95rem] text-moss underline underline-offset-4"
            @click="handleChange">{{ t.change }}</button>
        </div>
        <BrewDial class="my-auto py-[2rem]" />
        <BrewTimer />
      </section>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue';
import { useHead } from '@unhead/vue';
import { useBrew } from '@/composables/useBrew';
import { languageOptions } from '@/lib/content';
import { prepareGlide, prepareShuffle, settle } from '@/lib/motion';
import { SITE, pathFor, useLanguage } from '@/composables/useLanguage';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import MethodPicker from '@/components/MethodPicker.vue';
import BrewDial from '@/components/BrewDial.vue';
import BrewTimer from '@/components/BrewTimer.vue';
import BrewIcon from '@/components/icons/BrewIcon.vue';

const { isReturning, method, ratio, ratios, selectMethod } = useBrew();
const { currentOption, language, t } = useLanguage();

const step = ref(isReturning ? 'brew' : 'pick');
const hasPicked = ref(false);
// Wide screens only: 'intro' is the centered list, 'moving' is its slide to the side, 'ready' shows the calculator.
const stage = ref(isReturning ? 'ready' : 'intro');
const picker = ref(null);
const change = ref(null);

// Swapping steps hides the button that was just used, so focus moves along with it.
// On wide screens "Change" is hidden, which makes focus() do nothing.
const handlePick = async (id) => {
  selectMethod(id);
  hasPicked.value = true;
  if (step.value === 'brew') return;
  const glide = stage.value === 'intro' ? prepareGlide(picker.value) : null;
  step.value = 'brew';
  if (glide) stage.value = 'moving';
  await nextTick();
  change.value.focus();
  await glide?.();
  stage.value = 'ready';
};

const handleChange = async () => {
  step.value = 'pick';
  await nextTick();
  picker.value.querySelector('[aria-pressed="true"]')?.focus();
};

const isRtl = computed(() => currentOption.value.dir === 'rtl');
let shuffle = null;

// When the layout flips for Arabic or back, everything slides to its new side.
watch(language, () => {
  shuffle = prepareShuffle();
}, { flush: 'pre' });

watch([language, isRtl], (_, [, wasRtl]) => {
  // useHead sets these too, but a moment later, and the new positions are needed now.
  document.documentElement.lang = currentOption.value.htmlLang;
  document.documentElement.dir = isRtl.value ? 'rtl' : 'ltr';

  if (isRtl.value !== wasRtl) shuffle();
  else settle();
}, { flush: 'post' });

// Loaded only for the languages the main fonts don't fully cover.
const extraFonts = {
  zh: 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500&family=Noto+Serif+SC:wght@400;600&display=swap',
  ar: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500&family=Noto+Naskh+Arabic:wght@400;600&display=swap',
  ko: 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500&family=Noto+Serif+KR:wght@400;600&display=swap',
  vi: 'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500&family=Noto+Serif:wght@400;600&display=swap',
  am: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;500&family=Noto+Serif+Ethiopic:wght@400;600&display=swap',
};

useHead({
  link: () => (extraFonts[language.value] ? [{ rel: 'stylesheet', href: extraFonts[language.value] }] : []),
});

const pageUrl = () => SITE + pathFor(language.value);

useHead({
  htmlAttrs: { lang: () => currentOption.value.htmlLang, dir: () => currentOption.value.dir ?? 'ltr' },
  title: () => t.value.title,
  meta: [
    { name: 'description', content: () => t.value.description },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Brewvana' },
    { property: 'og:url', content: pageUrl },
    { property: 'og:title', content: () => t.value.title },
    { property: 'og:description', content: () => t.value.description },
    { property: 'og:image', content: `${SITE}/images/share.png` },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: 'Brewvana showing a pour over with 30 grams of coffee and 480 ml of water' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'msapplication-TileColor', content: '#F4F4EF' },
    { name: 'msapplication-TileImage', content: '/favicons/ms-icon-144x144.png' },
    { name: 'msapplication-config', content: '/favicons/browserconfig.xml' },
    { name: 'theme-color', content: '#F4F4EF' },
  ],
  link: [
    { rel: 'canonical', href: pageUrl },
    // Tells search engines about the same page in the other languages.
    ...languageOptions.map((o) => ({ rel: 'alternate', hreflang: o.htmlLang.split('-')[0], href: SITE + pathFor(o.code) })),
    { rel: 'alternate', hreflang: 'x-default', href: `${SITE}/` },
    { rel: 'icon', type: 'image/x-icon', href: '/favicons/favicon.ico' },
    { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicons/favicon-16x16.png' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicons/favicon-32x32.png' },
    { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicons/favicon-96x96.png' },
    { rel: 'apple-touch-icon', sizes: '57x57', href: '/favicons/apple-icon-57x57.png' },
    { rel: 'apple-touch-icon', sizes: '60x60', href: '/favicons/apple-icon-60x60.png' },
    { rel: 'apple-touch-icon', sizes: '72x72', href: '/favicons/apple-icon-72x72.png' },
    { rel: 'apple-touch-icon', sizes: '76x76', href: '/favicons/apple-icon-76x76.png' },
    { rel: 'apple-touch-icon', sizes: '114x114', href: '/favicons/apple-icon-114x114.png' },
    { rel: 'apple-touch-icon', sizes: '120x120', href: '/favicons/apple-icon-120x120.png' },
    { rel: 'apple-touch-icon', sizes: '144x144', href: '/favicons/apple-icon-144x144.png' },
    { rel: 'apple-touch-icon', sizes: '152x152', href: '/favicons/apple-icon-152x152.png' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicons/apple-icon-180x180.png' },
    { rel: 'icon', type: 'image/png', sizes: '36x36', href: '/favicons/android-icon-36x36.png' },
    { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicons/android-icon-48x48.png' },
    { rel: 'icon', type: 'image/png', sizes: '72x72', href: '/favicons/android-icon-72x72.png' },
    { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicons/android-icon-96x96.png' },
    { rel: 'icon', type: 'image/png', sizes: '144x144', href: '/favicons/android-icon-144x144.png' },
    { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicons/android-icon-192x192.png' },
    { rel: 'manifest', href: '/favicons/manifest.json' },
  ],
});
</script>
