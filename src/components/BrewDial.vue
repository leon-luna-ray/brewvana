<template>
  <div>
    <div data-shuffle class="relative mx-auto w-full max-w-[20rem] aspect-square @container">
      <svg ref="dial" viewBox="0 0 320 320" fill="none" class="block size-full rounded-full" :class="{ glide: !isDragging }" role="slider" tabindex="0"
        :aria-label="t.amount" :aria-valuemin="serving.min" :aria-valuemax="serving.max" :aria-valuenow="sliderValue"
        :aria-valuetext="t.dialValue(countLabel, grams)" @keydown="handleKey">
        <g transform="rotate(135 160 160)">
          <circle cx="160" cy="160" r="140" pathLength="360" stroke-dasharray="270 360" stroke-width="2"
            class="stroke-line" />
          <circle cx="160" cy="160" r="140" pathLength="360"
            :stroke-dasharray="`${fraction * SWEEP} 360`" stroke-width="5" class="arc stroke-moss" />
        </g>
        <circle cx="300" cy="160" r="15" class="knob fill-moss" :style="{ transform: `rotate(${START + fraction * SWEEP}deg)` }" />
        <!-- wide invisible ring, so only the edge of the dial can be dragged -->
        <circle cx="160" cy="160" r="138" stroke="transparent" stroke-width="44"
          class="cursor-grab active:cursor-grabbing touch-none" @pointerdown="startDrag" @pointermove="drag"
          @lostpointercapture="isDragging = false" />
      </svg>

      <div :key="method.id"
        class="motion-safe:animate-fade absolute inset-0 flex flex-col items-center justify-center pb-[6%] pointer-events-none font-serif">
        <label class="flex items-baseline pointer-events-auto cursor-text text-[min(5.75rem,28.75cqw)] leading-none">
          <span class="sr-only">{{ t.coffeeLabel }}</span>
          <span class="field">
            <input type="number" inputmode="numeric" min="1" step="1" :value="grams" class="amount"
              :style="{ width: `${String(grams).length}ch` }" @focus="$event.target.select()"
              @input="handleInput($event, 'grams')" @change="tidy($event, 'grams')">
          </span>
          <span class="text-[1.75rem]" aria-hidden="true">{{ t.gramUnit }}</span>
        </label>
        <span class="font-sans text-muted -mt-[0.35rem]">{{ t.coffee }}</span>
        <label class="flex items-baseline gap-[0.35rem] mt-[0.5rem] text-[min(1.45rem,7.25cqw)] [:lang(ja)_&]:text-[min(1.2rem,6cqw)] pointer-events-auto cursor-text">
          <span class="sr-only">{{ t.liquidLabel(t.liquid(method.id)) }}</span>
          <span class="field">
            <input type="number" inputmode="numeric" min="1" step="1" :value="ml" class="amount"
              :style="{ width: `${String(ml).length}ch` }" @focus="$event.target.select()"
              @input="handleInput($event, 'ml')" @change="tidy($event, 'ml')">
          </span>
          <span aria-hidden="true">{{ t.mlUnit }} {{ t.liquid(method.id) }}</span>
        </label>
      </div>
    </div>

    <div class="flex flex-wrap justify-center gap-x-[0.5rem] min-[380px]:gap-x-[1.5rem] gap-y-[1rem] sm:gap-x-[2.5rem]">
      <BrewStepper :label="t.amount" :value="countLabel" :less-label="t.less" :more-label="t.more"
        :can-less="count > serving.min" :can-more="count < serving.max" @step="stepBy" />
      <BrewStepper :label="t.strength" :value="strengthLabel" :less-label="t.weaker" :more-label="t.stronger"
        :can-less="canWeaken" :can-more="canStrengthen" @step="stepStrength" />
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useBrew } from '@/composables/useBrew';
import { useLanguage } from '@/composables/useLanguage';
import BrewStepper from '@/components/BrewStepper.vue';

const START = 135; // degrees, bottom left
const SWEEP = 270;

const {
  method, serving, ml, grams, count, countLabel, stepBy, strengthLabel, canStrengthen, canWeaken, stepStrength,
} = useBrew();
const { t } = useLanguage();
const dial = ref(null);
const isDragging = ref(false); // the ring glides to a new amount, but follows a finger exactly

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

const sliderValue = computed(() => clamp(count.value, serving.value.min, serving.value.max));
const fraction = computed(() => (sliderValue.value - serving.value.min) / (serving.value.max - serving.value.min));

const fractionAt = (event) => {
  const box = dial.value.getBoundingClientRect();
  const x = event.clientX - box.left - box.width / 2;
  const y = event.clientY - box.top - box.height / 2;
  const turned = ((Math.atan2(y, x) * 180) / Math.PI - START + 720) % 360;
  if (turned <= SWEEP) return turned / SWEEP;
  return turned > SWEEP + (360 - SWEEP) / 2 ? 0 : 1;
};

const setFraction = (value) => {
  const { min, max, step } = serving.value;
  count.value = Math.round((min + value * (max - min)) / step) * step;
};

const startDrag = (event) => {
  event.currentTarget.setPointerCapture(event.pointerId);
  setFraction(fractionAt(event));
};

const drag = (event) => {
  if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
  isDragging.value = true;
  const next = fractionAt(event);
  // Don't let the knob jump across the gap between most and least.
  if (Math.abs(next - fraction.value) < 0.5) setFraction(next);
};

const handleKey = (event) => {
  const actions = {
    ArrowRight: () => stepBy(1),
    ArrowUp: () => stepBy(1),
    ArrowLeft: () => stepBy(-1),
    ArrowDown: () => stepBy(-1),
    Home: () => setFraction(0),
    End: () => setFraction(1),
  };
  if (!actions[event.key]) return;
  event.preventDefault();
  actions[event.key]();
};

const amounts = { grams, ml };

const handleInput = (event, key) => {
  const value = Number(event.target.value);
  if (value >= 1) amounts[key].value = value;
};

// When you finish typing: at least 1 g, and an emptied field goes back to the last amount.
const tidy = (event, key) => {
  if (grams.value < 1) grams.value = 1;
  event.target.value = amounts[key].value;
};
</script>

<style scoped>
.knob {
  transform-origin: 160px 160px;
}

@media (prefers-reduced-motion: no-preference) {
  .glide .knob {
    transition: transform 0.8s var(--ease-soft);
  }

  .glide .arc {
    transition: stroke-dasharray 0.8s var(--ease-soft);
  }
}

.field {
  position: relative;
}

/* Sits just under the digits. A border would fall below the font's tall line box. */
.field::after {
  content: '';
  position: absolute;
  inset: auto 0 0.1em;
  border-bottom: 1px dashed var(--color-muted);
}

.field:hover::after,
.field:focus-within::after {
  border-bottom: 1px solid var(--color-moss);
}

.amount {
  box-sizing: content-box;
  padding: 0 0.04em;
  line-height: 1;
  text-align: center;
}
</style>
