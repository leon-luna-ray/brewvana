import { computed, reactive, watch } from 'vue';
import { methods, methodsFor, servings } from '@/lib/data';
import { useLanguage } from '@/composables/useLanguage';

const { language, t } = useLanguage();

const STORAGE_KEY = 'brewvana';
const MAX_ML = 9999;

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    return {};
  }
};

const saved = load();

const savedMl = (unit) => {
  const ml = saved.amounts?.[unit];
  return Number.isFinite(ml) && ml >= 1 && ml <= MAX_ML ? ml : servings[unit].initialMl;
};

const savedRatio = ({ id, ratio, notch }) => {
  const value = saved.ratios?.[id];
  return [ratio - notch, ratio, ratio + notch].includes(value) ? value : ratio;
};

// Everything here is saved. Cups, small cups and shots keep separate amounts, and each brewer its own ratio.
const state = reactive({
  methodId: methods.some((m) => m.id === saved.methodId) ? saved.methodId : null,
  amounts: Object.fromEntries(Object.keys(servings).map((unit) => [unit, savedMl(unit)])),
  ratios: Object.fromEntries(methods.map((m) => [m.id, savedRatio(m)])),
});

watch(state, () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be blocked. The app still works, it just won't remember.
  }
});

const orderedMethods = computed(() => methodsFor(language.value));
const method = computed(() => methods.find((m) => m.id === state.methodId) ?? orderedMethods.value[0]);
const serving = computed(() => method.value.serving);
const ratio = computed(() => state.ratios[method.value.id]);
const servingMl = computed(() => serving.value.ml ?? serving.value.grams * ratio.value);

// Kept unrounded, so changing strength back and forth always returns to the same amount.
const amount = computed({
  get: () => state.amounts[serving.value.unit],
  set: (value) => {
    state.amounts[serving.value.unit] = Math.min(MAX_ML, Math.max(1, value));
  },
});

const ml = computed({
  get: () => Math.round(amount.value),
  set: (value) => {
    amount.value = Math.round(value);
  },
});

const grams = computed({
  get: () => Math.round(amount.value / ratio.value),
  set: (value) => {
    amount.value = Math.round(value) * ratio.value;
  },
});

const count = computed({
  get: () => amount.value / servingMl.value,
  set: (value) => {
    const { min, max } = serving.value;
    amount.value = Math.min(max, Math.max(min, value)) * servingMl.value;
  },
});

const countLabel = computed(() => {
  const n = Math.round(count.value * 10) / 10;
  return t.value.count(n, serving.value.unit);
});

// Moves to the next whole step, even from an in-between amount that was typed in.
const stepBy = (direction) => {
  const { step } = serving.value;
  const steps = count.value / step;
  count.value = (direction > 0 ? Math.floor(steps + 1e-6) + 1 : Math.ceil(steps - 1e-6) - 1) * step;
};

// Positive is stronger. Less water per gram of coffee, so the ratio number goes down.
const strength = computed(() => method.value.ratio - ratio.value);
const strengthLabel = computed(() => {
  if (strength.value === 0) return t.value.standard;
  return strength.value > 0 ? t.value.stronger : t.value.weaker;
});
const canStrengthen = computed(() => strength.value <= 0);
const canWeaken = computed(() => strength.value >= 0);

const stepStrength = (direction) => {
  if (direction > 0 ? !canStrengthen.value : !canWeaken.value) return;
  const servingsBefore = count.value;
  state.ratios[method.value.id] -= direction * method.value.notch;
  amount.value = servingsBefore * servingMl.value;
};

export const useBrew = () => ({
  isReturning: Boolean(state.methodId),
  method,
  orderedMethods,
  serving,
  ratio,
  ratios: state.ratios,
  ml,
  grams,
  count,
  countLabel,
  stepBy,
  strengthLabel,
  canStrengthen,
  canWeaken,
  stepStrength,
  selectMethod: (id) => {
    state.methodId = id;
  },
});
