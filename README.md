# Spellhand

> Learn the American Sign Language alphabet with your phone camera. A mobile-first remake of [fingerspelling.xyz](https://fingerspelling.xyz), powered by MediaPipe. No account, no server-side data.

**Live:** [spellhand.vercel.app](https://spellhand.vercel.app) · **License:** [MIT](LICENSE)

---

## Why

[fingerspelling.xyz](https://fingerspelling.xyz) is a beautifully made ASL trainer, but desktop-only. Phones are where most casual learners are. Spellhand is the same idea, built mobile-first, with a shareable completion certificate.

## What ships today

- **24 static ASL letters** with public-domain SVG references (J and Z need motion, deferred to a future phase)
- **4 progressive levels** + a final memory-mode Challenge
- **Real-time hand tracking** via MediaPipe `HandLandmarker` (21 keypoints, runs entirely in the browser)
- **Rule-based classifier**: one TypeScript function per letter; no trained model; checked against real hands with `npm test`
- **Per-finger sub-check overlay**: when you're off, you see *which finger* is wrong
- **Right- / left-handed** toggle that mirrors detection logic, not just the video
- **Shareable certificate** with its own page, link preview and downloadable image. It lives entirely in its link, so there is no sign-up and nothing is stored
- **Localized** in English and Bahasa Indonesia (`next-intl`)
- **Installable** as a PWA (manifest + adaptive icons; offline support deferred)
- **Accessibility**: `prefers-reduced-motion` respected, live regions for hints, AA-passing contrast
- **Skip-letter escape hatch** after sustained struggle, and arrow-key navigation on the practice page

## Quickstart

Prerequisite: **Node.js ≥ 22.18**. There is nothing to configure.

```bash
git clone https://github.com/luthfidi/spellhand.git
cd spellhand
npm install
npm run dev                       # http://localhost:3000
```

`npm test` runs the unit tests with Node's built-in runner.

`getUserMedia` needs HTTPS off `localhost`. To test on a phone over LAN, run Next with `--experimental-https`.

## Stack

| Layer | Choice |
|---|---|
| Framework | **Next.js 16** (App Router, Turbopack) + TypeScript |
| Styling | **Tailwind CSS v4** (CSS-first `@theme`) |
| Hand tracking | **`@mediapipe/tasks-vision`** (`HandLandmarker`) |
| Classification | Custom rule-based module (pattern inspired by [`fingerpose`](https://github.com/andypotato/fingerpose)) |
| Animation | **Motion** (`motion/react`) |
| i18n | **`next-intl`** (English, Bahasa Indonesia) |
| Hosting | Vercel |

## How it works

MediaPipe `HandLandmarker` returns 21 landmark points per frame. For each of the 24 static ASL letters, [`lib/recognition/asl/implemented.ts`](lib/recognition/asl/implemented.ts) defines a function that decomposes the handshape into independent per-finger sub-checks (curled, extended, angle, tip distance). Each sub-check is a boolean; confidence is `passed / total`. A letter "locks in" when every check passes for a few consecutive frames.

This is rule-based on purpose: no model bundle beyond MediaPipe's hand tracker, and every letter can be read and debugged in plain TypeScript. Add `?debug=1` to see each check pass or fail live.

The thresholds were set by measuring real hands from three public datasets ([sid220/asl-now-fingerspelling](https://huggingface.co/datasets/sid220/asl-now-fingerspelling), [EitanG98/asl_letters](https://huggingface.co/datasets/EitanG98/asl_letters), [ronibandini/AmericanSignLanguage](https://huggingface.co/datasets/ronibandini/AmericanSignLanguage)). On the half that was kept aside, the rules accept 89% of correct webcam signs and 91% of correct photos. P, Q and M are the weakest letters. `npm test` replays 192 of those hands.

`J` and `Z` are dynamic (the pinky traces a J, the index traces a Z), so they need a short landmark sequence rather than a still frame and are deferred.

## Project structure

```
app/                          # Next.js App Router
  _stages/                    # hero, level-select, level-intro, play, challenge
  _actions/                   # server action (locale)
  levels/ play/ practice/     # progression + practice modes
  challenge/                  # final exam
  cert/                       # certificate page + its PNG (next/og)
  manifest.ts robots.ts       # PWA + SEO file-based metadata
  sitemap.ts apple-icon.tsx
components/
  camera/ feedback/           # video, overlay, gate, confidence ring
  reference/ specimen/        # in-game refs + landing cards
  onboard/                    # hand-preference modal (first-visit)
  motion-provider.tsx         # MotionConfig (respects reduced-motion)
  error-boundary.tsx          # render-error recovery UI
  debug/                      # ?debug=1 sub-check panel
lib/
  mediapipe/                  # camera + HandLandmarker lifecycle
  recognition/rules.ts        # one rule per letter
  certificate.ts              # reads and writes a certificate link
  i18n/                       # next-intl messages + hint translator
  hooks/                      # use-hand-preference, use-warm-mediapipe
  letters.ts levels.ts        # static catalogue
  letter-display.ts           # per-letter mirror/rotation hints
  timings.ts                  # shared gameplay timing constants
public/letters/asl/           # a.svg .. y.svg (Wikimedia, PD)
```

## Privacy

All hand tracking runs in the browser; no video frame ever leaves the device. The server stores nothing. The name on a certificate exists only in the link its owner shares.

## Roadmap

- **Phase 4**: `J` and `Z` (motion classification, ~30-frame landmark sequence)
- **Phase 5**: 3D rigged hand reference (React Three Fiber) replacing the SVGs
- **Phase 6**: Offline-capable PWA (service worker via Serwist). *Install + adaptive icons already ship.*
- **Phase 7**: BISINDO support (two-hand tracking)

## Acknowledgments

- [fingerspelling.xyz](https://fingerspelling.xyz) by [DEPT®](https://www.deptagency.com/case/a-pioneering-approach-to-teaching-the-sign-language-alphabet/) and the American Society for Deaf Children: the inspiration
- [MediaPipe](https://developers.google.com/mediapipe): hand tracking
- [`fingerpose`](https://github.com/andypotato/fingerpose): gesture-rule pattern
- [Motion](https://motion.dev)
- ASL letter SVGs from [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:American_manual_alphabet), public domain

## License

[MIT](LICENSE)
