# Spellhand

> Learn the American Sign Language alphabet with your phone camera. A mobile-first remake of [fingerspelling.xyz](https://fingerspelling.xyz), powered by MediaPipe. No account, no server-side data.

**Live:** [spellhand.vercel.app](https://spellhand.vercel.app) · **License:** [MIT](LICENSE)

![Three phone screens: the homepage with a hand spelling FLOW, a drill where the wrong fingers are gray, and the letters of level 2](.github/screens.webp)

## Why

[fingerspelling.xyz](https://fingerspelling.xyz) is a beautifully made ASL trainer, but desktop-only. Phones are where most casual learners are. Spellhand is the same idea, built mobile-first, with a shareable completion certificate.

## What ships today

- **24 static ASL letters** with public-domain SVG references (J and Z need motion, deferred to a future phase)
- **4 progressive levels** + a final memory-mode Challenge
- **Real-time hand tracking** via MediaPipe `HandLandmarker` (21 keypoints, runs entirely in the browser)
- **Rule-based classifier**: one TypeScript function per letter; no trained model; checked against real hands with `npm test`
- **Per-finger feedback**: the wrong finger turns grey, and one line says what to change ("Bend your index finger")
- **Practice any letter** on its own; the camera keeps running while you move between letters
- **Progress on your device**: matched letters and best results are kept in `localStorage`, nowhere else
- **Right- and left-handed**: the drawings and the framing turn to match
- **Shareable certificate** with its own page, link preview and downloadable image. It lives entirely in its link, so there is no sign-up and nothing is stored
- **Localized** in English and Bahasa Indonesia (`next-intl`)
- **Installable** as a PWA (manifest + adaptive icons; offline support deferred)
- **Light and dark**, following the device until you choose
- **Accessibility**: AA contrast in both themes, hints announced to screen readers, 44px touch targets, `prefers-reduced-motion` respected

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
| i18n | **`next-intl`** (English, Bahasa Indonesia) |
| Hosting | Vercel |

## How it works

MediaPipe `HandLandmarker` returns 21 landmark points per frame. For each of the 24 static ASL letters, [`lib/recognition/rules.ts`](lib/recognition/rules.ts) has a function that splits the handshape into small yes/no checks (how far a finger reaches, how much it curls, how close the thumb is). Lengths are measured in palms, so hand size, distance and left or right cancel out. Each check names its fingers and the hint to show when it fails. [`coach.ts`](lib/recognition/coach.ts) turns the noisy per-frame answers into one steady instruction, and the letter counts once the whole shape is held for 0.6 seconds.

This is rule-based on purpose: no model bundle beyond MediaPipe's hand tracker, and every letter can be read and debugged in plain TypeScript.

The thresholds were set by measuring real hands from three public datasets ([sid220/asl-now-fingerspelling](https://huggingface.co/datasets/sid220/asl-now-fingerspelling), [EitanG98/asl_letters](https://huggingface.co/datasets/EitanG98/asl_letters), [ronibandini/AmericanSignLanguage](https://huggingface.co/datasets/ronibandini/AmericanSignLanguage)). On the half that was kept aside, the rules accept 89% of correct webcam signs and 91% of correct photos. P, Q and M are the weakest letters. `npm test` replays 192 of those hands.

`J` and `Z` are dynamic (the pinky traces a J, the index traces a Z), so they need a short landmark sequence rather than a still frame and are deferred.

## Project structure

```
app/
  page.tsx                    # home, with a demo that plays itself
  levels/ play/ challenge/    # pick a level, spell its words, take the exam
  practice/                   # one letter at a time
  cert/                       # certificate page + its PNG (next/og)
components/
  camera/                     # video, hand drawing, instruction bar, camera errors
  drill/                      # the full-screen layout the three drills share
  home/
lib/
  mediapipe/                  # camera + HandLandmarker lifecycle
  recognition/                # pose.ts measures, rules.ts judges, coach.ts instructs
  spelling.ts progress.ts     # position in a word list, what the device remembers
  certificate.ts              # reads and writes a certificate link
  i18n/messages/              # English and Indonesian
public/letters/asl/           # a.svg .. y.svg (Wikimedia, public domain)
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
- ASL letter SVGs from [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:American_manual_alphabet), public domain

## License

[MIT](LICENSE)
