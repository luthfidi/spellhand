# Changelog

What changed and why, newest first.

## 2027-01-02

- **Help when no hand is seen**: after six seconds the instruction suggests more light instead of repeating itself.
- Lint, types, tests and the build now run on GitHub for every push. Security headers allow the camera for this site only.
- **The screen stays on during a drill.** Nobody touches the phone while signing, so it used to dim and lock.
- **Back goes back** to the page you came from, and moving through practice letters no longer fills the browser history.
- **A real app icon** in the sizes Android and iOS ask for (the old one depended on whichever serif the phone had), and a link preview that shows the tracked hand. Every page now has its own title and description in previews.
- **New interface, same look.** Play, Challenge and Practice were three copies of a 400-line camera screen; they now share one. On a phone the camera gets the larger half, the hint sits in its own bar instead of floating over the picture, and the word being spelled moved into the header.
- **Hints hold still.** They used to change on every frame. Now one stays until it is fixed, and a line fills up while a correct shape is held, so a lucky frame no longer counts and a dropped one no longer resets you.
- **Practice keeps the camera on** between letters (it used to restart each time), and all 24 letters are one tap away in a strip at the bottom.
- **Camera problems say what to do**: blocked, missing, in use by another app, or a browser that cannot open it, each with its own message and a retry button. Before, every error showed the browser's raw English text.
- **The device remembers** which letters were matched and the best result per level. After a level, skipped letters are listed with links to practise them.
- **The certificate asks for 80% of the letters.** Until now every letter could be skipped and the certificate still said "mastering".
- **No more setup pop-up.** The left or right hand question blocked the first visit; it is now a small switch that starts on right.
- **The homepage shows the product**: a recorded hand spells FLOW, judged by the same rules the camera uses. The alphabet shows how each letter is signed instead of only the letter.
- **Light theme is readable**: green text went from 3.6:1 to 5.8:1 contrast.
- Removed Motion and tailwind-merge; the app is about 1,600 lines shorter. Lint went from 17 warnings to none.
- **The app now recognises letters signed correctly.** Measured on real hands, the old rules accepted 52% of correct signs from webcams and 61% from photos, and a correct U was never accepted in a photo. The rules are rewritten around lengths measured in palms and how far each finger has turned, and tuned on one half of three public datasets. On the half kept aside they accept 89% from webcams and 91% from photos. They are still plain hand-written rules, one function per letter, no trained model. A sample of those real hands now runs with `npm test`, so a later change cannot quietly break a letter.
- **Hints say what to do.** "Index half-curled" became "Bend your index finger", in both languages.
- **Level 1 now uses U**, which it listed as a new letter but never asked for.
- **Certificates no longer need an account or a database.** The Supabase project behind them had stopped answering: claiming one ended in "fetch failed", and every certificate link took seven seconds to become a 404. A certificate is now a link that carries the name and date (`/cert?name=…&date=…`), so it is issued at once, costs nothing to keep and cannot expire. The trade-off: anyone can type such a link, so it is a keepsake rather than proof. (The old flow never checked the Challenge either.) Links from before this change show a page that explains what happened. Supabase, the sign-in email, the middleware and all environment variables are gone; the Supabase project itself was left untouched.
- **A 404 page that belongs to the site**, in both languages.
- **Hand tracking loads one matched model.** The installed MediaPipe package was 0.10.35 while the app still downloaded the 0.10.18 runtime. The version now comes from the installed package, so the two cannot drift apart. Every page shares one model instead of building a new one per letter, and phones without WebGL2 fall back to the CPU.
