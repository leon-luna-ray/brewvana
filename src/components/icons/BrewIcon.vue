<template>
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"
    stroke-linejoin="round" aria-hidden="true">
    <path :d="paths[name]" />
  </svg>
</template>

<script setup>
defineProps({ name: { type: String, required: true } });

const paths = {
  'pour-over': 'M8 5h16l-6 9h-4z M11 14h10 M12 17c-3 3-4 5-4 8 0 2 1 3 3 3h10c2 0 3-1 3-3 0-3-1-5-4-8z',
  drip: 'M6 4h20v6H6z M6 10v18h20v-3H11V10 M18.5 10v2 M14 15h9l-1 7h-7z M23 16.5h3v4h-3.5',
  'cold-brew': 'M9 4h14l-2 24H11z M10 11h12 M13 14h4v4h-4z M16 20h4v4h-4z',
  'french-press': 'M9 9h12v19H9z M21 13h4v9h-4 M15 9V3 M12 3h6 M9 17h12 M8 9h14',
  aeropress: 'M12 3h8 M13 3v8 M19 3v8 M11 11h10v13H11z M8 24h16 M12 28h8',
  siphon: 'M10 3h11 M11 3v7c0 2 1.5 3 3 3h3c1.5 0 3-1 3-3V3 M14.5 13v4.3 M16.5 13v4.3 M15.5 17a5 5 0 1 0 .01 0 M20 9h5v19 M8 28h19 M11 22.5h9',
  espresso: 'M8 12h13v6c0 4-2 6-5 6h-3c-3 0-5-2-5-6z M21 14h2a2.5 2.5 0 0 1 0 5h-2 M5 28h20 M13 4v4 M17 4v4',
  'moka-pot': 'M11 16h10l2 12H9z M11 16L9 6h13l-1 10 M9 6l3-2h8l2 2 M22 8h4v7 M16 4V2',
  phin: 'M16 3v2 M9 5h14 M11 5v8h10V5 M7 13h18 M16 15v3 M10 17v11h12V17 M10 23h12',
  arabic: 'M12 12c-3 4-5 7-5 11 0 3 2 5 5 5h7c3 0 5-2 5-5 0-4-2-7-5-11z M12 12h7 M13 12l2-6h1l2 6 M12 14L5 9 M19 13c6-1 8 3 6 8',
  turkish: 'M7 12h13 M9 12c0 3-3 5-3 10 0 3 2 5 4 5h7c2 0 4-2 4-5 0-5-3-7-3-10 M19 13l10-6',
  jebena: 'M13 4h5 M14 4v7c-4 1-7 5-7 9 0 5 3.5 8 9 8s9-3 9-8c0-4-3-8-7-9V4 M17 6.5c6-1 9 3 6.5 8 M8 16L4 10',
};
</script>
