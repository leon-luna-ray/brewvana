<template>
  <div class="flex items-center justify-between border-t border-line pt-[1.25rem]">
    <p data-shuffle class="font-serif text-[2.4rem] leading-none tabular-nums" role="timer" :aria-label="t.timerLabel">{{ time }}</p>
    <div data-shuffle class="flex gap-[0.5rem]">
      <button type="button" class="min-h-[2.75rem] px-[0.25rem] min-[380px]:px-[0.75rem] whitespace-nowrap text-[0.95rem] text-muted hover:text-ink motion-safe:transition-colors motion-safe:duration-500" @click="reset">{{ t.reset }}</button>
      <button type="button" class="h-[3.5rem] min-w-[5.5rem] min-[380px]:min-w-[6.5rem] whitespace-nowrap rounded-[2px] bg-moss text-paper text-[1.06rem] font-[500] hover:bg-ink motion-safe:transition-colors motion-safe:duration-500"
        @click="toggle">
        <span :key="isRunning" class="inline-block motion-safe:animate-fade-quick">{{ isRunning ? t.pause : t.start }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, onUnmounted, ref } from 'vue';
import { useLanguage } from '@/composables/useLanguage';

const { t } = useLanguage();
const elapsed = ref(0); // milliseconds
const isRunning = ref(false);
let startedAt = 0;
let interval = null;

const time = computed(() => {
  const seconds = Math.floor(elapsed.value / 1000);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`;
});

// Measured from the clock, so it stays right when the phone locks or the tab is in the background.
const tick = () => {
  elapsed.value = Date.now() - startedAt;
};

const stop = () => {
  clearInterval(interval);
  isRunning.value = false;
};

const toggle = () => {
  if (isRunning.value) {
    tick();
    stop();
    return;
  }
  startedAt = Date.now() - elapsed.value;
  interval = setInterval(tick, 200);
  isRunning.value = true;
};

const reset = () => {
  stop();
  elapsed.value = 0;
};

onUnmounted(stop);
</script>
