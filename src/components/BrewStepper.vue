<template>
  <div data-shuffle role="group" :aria-label="label" class="text-center">
    <p class="text-[0.875rem] text-muted mb-[0.4rem]" aria-hidden="true">{{ label }}</p>
    <div class="flex items-center">
      <button type="button" class="round" :aria-label="lessLabel" :aria-disabled="!canLess" @click="canLess && emit('step', -1)">&minus;</button>
      <p class="w-[4.1rem] whitespace-nowrap text-[0.9rem] max-sm:not-[:lang(en)]:text-[0.8rem] sm:w-[6rem] sm:text-[1rem]" aria-live="polite">
        <span :key="value" class="inline-block motion-safe:animate-fade-quick">{{ value }}</span>
      </p>
      <button type="button" class="round" :aria-label="moreLabel" :aria-disabled="!canMore" @click="canMore && emit('step', 1)">+</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: String, required: true },
  lessLabel: { type: String, required: true },
  moreLabel: { type: String, required: true },
  canLess: { type: Boolean, default: true },
  canMore: { type: Boolean, default: true },
});
const emit = defineEmits(['step']);
</script>

<style scoped>
.round {
  position: relative;
  flex: none;
  width: 2.5rem;
  height: 2.5rem;
  border: 1px solid var(--color-moss);
  border-radius: 50%;
  color: var(--color-moss);
  font-size: 1.4rem;
  line-height: 1;
  transition: background-color 0.5s, color 0.5s, opacity 0.5s;
}

@media (hover: hover) {
  .round:not([aria-disabled="true"]):hover {
    background: var(--color-moss);
    color: var(--color-paper);
  }
}

/* Keeps a 44px touch area around the 40px circle. */
.round::after {
  content: '';
  position: absolute;
  inset: -3px;
}

.round[aria-disabled="true"] {
  opacity: 0.35;
  cursor: default;
}
</style>
