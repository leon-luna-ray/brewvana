# Brewvana

[![Deploy](https://github.com/leon-luna-ray/brewvana/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/leon-luna-ray/brewvana/actions/workflows/deploy.yml)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Fbrewvana.rayluna.app&label=website)](https://brewvana.rayluna.app/)
[![Last commit](https://img.shields.io/github/last-commit/leon-luna-ray/brewvana/main)](https://github.com/leon-luna-ray/brewvana/commits/main)
[![Node version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fleon-luna-ray%2Fbrewvana%2Fmain%2Fpackage.json&query=%24.engines.node&label=node&color=339933)](./package.json)

A coffee ratio calculator: pick a brewer, dial in how much you want, and start the timer.

[🚀 https://brewvana.rayluna.app/](https://brewvana.rayluna.app/)

![Brewvana](./docs/images/brewvana.png)

| | |
| :---: | :---: |
| ![Brewvana in Arabic, laid out right to left](./docs/images/brewvana-ar.png) العربية | ![Brewvana in Japanese](./docs/images/brewvana-jp.png) 日本語 |
| ![Brewvana in Korean](./docs/images/brewvana-ko.png) 한국어 | ![Brewvana in Amharic](./docs/images/brewvana-am.png) አማርኛ |

## Features

- **Twelve brewers:** pour over, drip machine, French press, espresso, moka pot, cold brew, AeroPress, Turkish coffee, Arabic coffee, jebena, phin and siphon, each with its own ratio. In Amharic, Arabic, Italian, Turkish and Vietnamese, the local tradition comes first.
- **Dial:** drag the ring or use the buttons to set the amount in cups, in small cups for Turkish, Arabic and jebena coffee, or in shots for espresso.
- **Exact amounts:** type the grams of coffee or milliliters of water, and the other one follows.
- **Strength:** make each brewer one notch stronger or weaker.
- **Timer:** start, pause and reset. It keeps the right time in the background.
- **Languages:** Amharic, Arabic, Chinese (Simplified), English, French, German, Italian, Japanese, Korean, Portuguese (Brazil), Spanish, Swedish, Turkish and Vietnamese. Switch in the header, or link straight to one, like `/jp/`.

Your last brewer, amounts, strengths and language are saved in your browser's local storage. They stay on your device and don't sync between browsers.

## Setup

You need the Node version in `.nvmrc`. [Corepack](https://github.com/nodejs/corepack) provides pnpm.

```sh
nvm install
npm install -g corepack
corepack enable
pnpm install
pnpm dev
```

`pnpm build` also prerenders one HTML page per language, so search engines and link previews get the right text.

## Technologies

- Vue.js
- JavaScript
- Vite
- Tailwind CSS
- Cloudflare Pages
- GitHub Actions

## Links

- URL: [https://brewvana.rayluna.app/](https://brewvana.rayluna.app/)
- App: [https://coffee-ratio.pages.dev/](https://coffee-ratio.pages.dev/)
- Repo: [https://github.com/leon-luna-ray/brewvana](https://github.com/leon-luna-ray/brewvana)
- About: [https://rayluna.dev/projects/brewlab](https://rayluna.dev/projects/brewlab)

## Contact

Author: Ray Luna

- E-Mail: leon.luna.ray@gmail.com
- GitHub: [leon-luna-ray](https://github.com/leon-luna-ray)
- Website: [https://www.rayluna.dev/](https://www.rayluna.dev/)
