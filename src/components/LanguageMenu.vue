<template>
  <div ref="menu" class="relative" @keydown.escape="handleEscape" @focusout="handleFocusOut">
    <button ref="toggle" type="button" :aria-label="`${currentOption.short}, ${t.language}: ${currentOption.label}`" :aria-expanded="isOpen"
      aria-controls="language-options"
      class="min-h-[2.75rem] flex items-center gap-[0.4rem] whitespace-nowrap text-[0.875rem] text-moss"
      @click="isOpen = !isOpen">
      {{ currentOption.short }}
      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"
        stroke-linejoin="round" aria-hidden="true" class="size-[0.75rem] motion-safe:transition-transform motion-safe:duration-300"
        :class="{ 'rotate-180': isOpen }">
        <path d="M2.5 4.5L6 8l3.5-3.5" />
      </svg>
    </button>
    <Transition enter-active-class="motion-safe:transition motion-safe:duration-300 ease-out"
      leave-active-class="motion-safe:transition motion-safe:duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-[0.35rem]" leave-to-class="opacity-0 -translate-y-[0.35rem]">
      <div v-show="isOpen" id="language-options"
        class="absolute end-0 top-full z-10 border border-line rounded-[2px] bg-paper py-[0.25rem]">
        <!-- Always left to right, so each language stays in the same place. -->
        <div dir="ltr" class="grid grid-flow-col grid-rows-7">
          <button v-for="option in languageOptions" :key="option.code" type="button" :lang="option.htmlLang"
            :aria-label="`${option.short}, ${option.label}`" :aria-current="option.code === language"
            class="w-full min-h-[2.75rem] px-[1rem] flex items-center gap-[0.5rem] whitespace-nowrap text-[0.95rem] hover:text-moss motion-safe:transition-colors motion-safe:duration-500"
            :class="option.code === language ? 'text-moss font-[500]' : 'text-muted'" @click="handleSelect(option)">
            <span class="w-[1rem]" aria-hidden="true">{{ option.code === language ? '✓' : '' }}</span>
            {{ option.short }}
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { languageOptions } from '@/lib/content';
import { fadeAway } from '@/lib/motion';
import { useLanguage } from '@/composables/useLanguage';

const { language, currentOption, t, selectLanguage } = useLanguage();

const isOpen = ref(false);
const menu = ref(null);
const toggle = ref(null);

// The options disappear on close, so focus goes back to the button first.
const close = () => {
  toggle.value.focus();
  isOpen.value = false;
};

let chosen = null;

const handleSelect = async (option) => {
  close();
  chosen = option;
  if (option.code === language.value) return;
  // When the layout flips sides, the text stays faintly visible so you can see it slide.
  await fadeAway(option.dir === currentOption.value.dir ? 0 : 0.25);
  if (chosen === option) selectLanguage(option.code); // unless another was picked meanwhile
};

const handleEscape = () => {
  if (isOpen.value) close();
};

// Tabbing past the last option closes the menu.
const handleFocusOut = (event) => {
  if (event.relatedTarget && !menu.value.contains(event.relatedTarget)) isOpen.value = false;
};

const handlePointerDown = (event) => {
  if (!menu.value.contains(event.target)) isOpen.value = false;
};

onMounted(() => document.addEventListener('pointerdown', handlePointerDown));
onUnmounted(() => document.removeEventListener('pointerdown', handlePointerDown));
</script>
