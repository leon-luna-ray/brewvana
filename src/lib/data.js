// A serving is what the dial counts in. A cup is a fixed amount of water. A shot is a
// fixed dose of coffee, so a stronger shot means less espresso from the same dose.
// `initialMl` is the liquid shown on a first visit.
const cup = { unit: 'cup', ml: 240, min: 1, max: 8, step: 0.5, initialMl: 480 };
// Turkish, Arabic and jebena coffee are served in tiny cups.
const small = { unit: 'small', ml: 70, min: 1, max: 8, step: 1, initialMl: 140 };
const shot = { unit: 'shot', grams: 9, min: 1, max: 4, step: 1, initialMl: 36 };

export const servings = { cup, small, shot };

// `ratio` is the standard strength. Stronger is one `notch` below it, weaker one above.

// Pour over first, then roughly from most to least common worldwide.
// The first one shows until you pick.
export const methods = [
  { id: 'pour-over', ratio: 16, notch: 1, serving: cup },
  { id: 'drip', ratio: 17, notch: 1, serving: cup },
  { id: 'french-press', ratio: 17, notch: 1, serving: cup },
  { id: 'espresso', ratio: 2, notch: 0.5, serving: shot },
  { id: 'moka-pot', ratio: 10, notch: 1, serving: cup },
  { id: 'cold-brew', ratio: 8, notch: 1, serving: cup },
  { id: 'aeropress', ratio: 15, notch: 1, serving: cup },
  { id: 'turkish', ratio: 10, notch: 1, serving: small },
  { id: 'arabic', ratio: 12, notch: 1, serving: small },
  { id: 'jebena', ratio: 11, notch: 1, serving: small },
  { id: 'phin', ratio: 8, notch: 1, serving: cup },
  { id: 'siphon', ratio: 15, notch: 1, serving: cup },
];

// Languages that start the list with their own coffee tradition instead.
const localFirst = { am: 'jebena', ar: 'arabic', it: 'moka-pot', tr: 'turkish', vi: 'phin' };

export const methodsFor = (language) => {
  const first = methods.find((m) => m.id === localFirst[language]);
  return first ? [first, ...methods.filter((m) => m !== first)] : methods;
};
