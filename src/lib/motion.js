// The page's movement when the language changes. It works on everything marked `data-shuffle`.
const SOFT = 'cubic-bezier(0.22, 0.8, 0.24, 1)';
const GLIDE = 'cubic-bezier(0.3, 0, 0.15, 1)';

let running = [];

const isReduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const visiblePieces = () => [...document.querySelectorAll('[data-shuffle]')].filter((el) => el.getClientRects().length);

const middle = (el) => {
  const box = el.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
};

const stopRunning = () => {
  running.forEach((animation) => animation.cancel());
  running = [];
};

// The old text drifts away. Wait for this before changing the language.
export const fadeAway = async (opacity = 0) => {
  if (isReduced()) return;
  const leaving = visiblePieces().map((el) => el.animate({ opacity }, { duration: 220, easing: 'ease-in', fill: 'forwards' }));
  running.push(...leaving);
  await Promise.allSettled(leaving.map((animation) => animation.finished));
};

// The new text rises gently into place, one piece after another.
export const settle = () => {
  stopRunning();
  if (isReduced()) return;
  running = visiblePieces().map((el, i) => el.animate(
    [{ opacity: 0, transform: 'translateY(0.6rem)' }, { opacity: 1, transform: 'none' }],
    { duration: 700, delay: i * 25, easing: SOFT, fill: 'backwards' },
  ));
};

// Slides everything from where it was to where it is now. Call it before the layout changes,
// then call the function it returns afterwards.
export const prepareShuffle = () => {
  const pieces = visiblePieces();
  const before = new Map(pieces.map((el) => [el, middle(el)]));

  return () => {
    stopRunning(); // a slide that is still going would throw off the new positions
    if (isReduced()) return;
    const moves = pieces.map((el) => ({ el, from: before.get(el), to: middle(el) }));
    running = moves.map(({ el, from, to }, i) => el.animate(
      [{ transform: `translate(${from.x - to.x}px, ${from.y - to.y}px)`, opacity: 0.25 }, { transform: 'none', opacity: 1 }],
      { duration: 800, delay: i * 20, easing: GLIDE, fill: 'backwards' },
    ));
  };
};

// Slides one element from where it was to where it is now, used like prepareShuffle.
// Resolves when it arrives, or right away if the element is now hidden.
export const prepareGlide = (el) => {
  const from = el.getBoundingClientRect();

  return async () => {
    if (isReduced() || !el.getClientRects().length) return;
    const to = el.getBoundingClientRect();
    await el.animate(
      [{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` }, { transform: 'none' }],
      { duration: 900, easing: GLIDE },
    ).finished;
  };
};
