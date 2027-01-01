# Changelog

What changed and why, newest first.

## 2027-01-02

- **Hand tracking loads one matched model.** The installed MediaPipe package was 0.10.35 while the app still downloaded the 0.10.18 runtime. The version now comes from the installed package, so the two cannot drift apart. Every page shares one model instead of building a new one per letter, and phones without WebGL2 fall back to the CPU.
