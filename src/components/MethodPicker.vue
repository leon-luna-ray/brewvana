<template>
  <!-- A lined list on phones, where this is its own step. A quiet side list on wider screens. -->
  <section aria-labelledby="picker-title">
    <h2 data-shuffle id="picker-title"
      class="motion-safe:animate-fade font-serif text-[min(2.1rem,9.5vw)] leading-[1.2] md:font-sans md:text-[0.95rem] md:text-muted">{{ t.pickerTitle }}</h2>
    <div class="flex flex-col mt-[1rem] md:mt-[0.75rem]">
      <!-- On phones the line above each row draws itself in while the icon and text rise after it.
           Keyed by position: the order differs by language, and rows should change in place, not travel. -->
      <button v-for="(item, i) in orderedMethods" :key="i" data-shuffle type="button" :aria-pressed="item.id === selected" :style="{ animationDelay: `${i * 35}ms` }"
        class="picker-row relative h-[3.5rem] flex items-center gap-[1rem] text-start motion-safe:transition-colors motion-safe:duration-500 hover:text-moss md:h-[2.75rem] md:gap-[0.75rem] md:motion-safe:animate-fade"
        :class="item.id === selected ? 'text-moss font-[500]' : 'md:text-muted'"
        @click="emit('pick', item.id)">
        <BrewIcon :name="item.id" class="picker-piece shrink-0 size-[1.75rem] text-moss md:size-[1.5rem] md:text-current" />
        <span class="picker-piece flex-1 flex justify-between gap-x-[0.75rem]">
          {{ t.methods[item.id] }}
          <span class="md:text-current" :class="{ 'text-muted': item.id !== selected }">1:{{ ratios[item.id] }}</span>
        </span>
      </button>
    </div>
  </section>
</template>

<script setup>
import { useBrew } from '@/composables/useBrew';
import { useLanguage } from '@/composables/useLanguage';
import BrewIcon from '@/components/icons/BrewIcon.vue';

defineProps({
  selected: { type: String, default: null },
  ratios: { type: Object, required: true },
});
const emit = defineEmits(['pick']);

const { t } = useLanguage();
const { orderedMethods } = useBrew();
</script>

<style scoped>
@media (width < 48rem) {
  .picker-row + .picker-row::before {
    content: '';
    position: absolute;
    inset: 0 0 auto;
    height: 1px;
    background: var(--color-line);
    transform-origin: left;
  }

  .picker-row:dir(rtl)::before {
    transform-origin: right;
  }
}

@media (width < 48rem) and (prefers-reduced-motion: no-preference) {
  .picker-row + .picker-row::before {
    animation: draw 1.1s var(--ease-soft) backwards;
    animation-delay: inherit;
  }

  .picker-piece {
    animation: flow 0.9s var(--ease-soft) backwards;
    animation-delay: inherit;
  }
}

@keyframes draw {
  from { transform: scaleX(0); }
}

@keyframes flow {
  from { opacity: 0; translate: 0 1rem; }
}
</style>
