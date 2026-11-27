# Local Audio Assets

- **Background Playlist (Dynamic Music Island, `30%` default volume with gentle fade-in, auto-advancing loop, auto-pauses when switching browser tabs via `visibilitychange`):**
  1. `lighthouse-ncs.mp3` — **JJD & Azertion - Lighthouse (feat. PhiloSofie)** · Music provided by NoCopyrightSounds · https://ncs.io/lighthouse
  2. `somebody-like-me-ncs.mp3` — **JJD, Halvorsen, Division One (KR) - Somebody Like Me [NCS Release]** · Music provided by NoCopyrightSounds · https://ncs.io/jjdsomebody
- **Controls:** Header-anchored Deep Navy Dynamic Music Island (`src/components/MusicIsland.tsx`) with animated aqua EQ bars, track switcher, Play/Pause, Prev/Next, live scrubber, `0–100%` volume slider (default `30%`), and NCS credit links.
- **UI Sound Effects:** Synthesized locally via Web Audio API (`src/audio/audioEngine.ts`), enabled by default with header toggle.
