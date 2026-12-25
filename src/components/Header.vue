<template>
  <header class="container pt-[2.25rem] flex items-center gap-[0.6rem] min-[380px]:gap-[1rem]">
    <h1 data-shuffle class="font-serif font-[600] text-[1.2rem] leading-[1.15] tracking-[0.16em] [&:lang(ar)]:tracking-normal uppercase whitespace-nowrap text-moss"
      :aria-label="t.logoLabel">
      <span v-for="line in t.logo" :key="line" class="block" aria-hidden="true">{{ line }}</span>
    </h1>
    <p data-shuffle class="border-s border-line ps-[0.6rem] min-[380px]:ps-[1rem] text-[0.875rem] leading-[1.35] whitespace-nowrap text-muted">{{ t.tagline[0] }}<br>{{ t.tagline[1] }}</p>
    <LanguageMenu data-shuffle class="ms-auto" />
  </header>
</template>

<script setup>
import { useLanguage } from '@/composables/useLanguage';
import LanguageMenu from '@/components/LanguageMenu.vue';

const { t } = useLanguage();
</script>
