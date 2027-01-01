# Changelog

What changed and why, newest first.

## 2027-01-02

- **Certificates no longer need an account or a database.** The Supabase project behind them had stopped answering: claiming one ended in "fetch failed", and every certificate link took seven seconds to become a 404. A certificate is now a link that carries the name and date (`/cert?name=…&date=…`), so it is issued at once, costs nothing to keep and cannot expire. The trade-off: anyone can type such a link, so it is a keepsake rather than proof. (The old flow never checked the Challenge either.) Links from before this change show a page that explains what happened. Supabase, the sign-in email, the middleware and all environment variables are gone; the Supabase project itself was left untouched.
- **A 404 page that belongs to the site**, in both languages.
- **Hand tracking loads one matched model.** The installed MediaPipe package was 0.10.35 while the app still downloaded the 0.10.18 runtime. The version now comes from the installed package, so the two cannot drift apart. Every page shares one model instead of building a new one per letter, and phones without WebGL2 fall back to the CPU.
