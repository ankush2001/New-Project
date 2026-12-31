# Animated body Shorts (new direction, 31 Dec 2026)

Ankush asked on 31 Dec to change direction: GTA streamer-clip Shorts are not getting views, look at how AI/animated channels do it, start making animated videos, and do not stay limited to GTA. The old twice-daily GTA task (trig_01QP5P2b3dSVpAeZrYRLuMNc) is switched off.

## Why
- Theft Talk: 49,394 views, 9 subscribers; almost every Short stops at 1,000-1,500 views. That is the normal trial push: 24 of 31 scam/hoax Shorts from other small channels stopped in the same range.
- 1 Oct 2026 (Rene Ritchie, YouTube Creator Insider): recommendations favour original Shorts and cut reach for channels that mostly re-upload others' clips. "VO descriptions of what's happening on screen, minor technical edits, or template-based bulk changes" are not enough.
- New animated channels, all videos checked on 31 Dec: Beneath the Skin (from 13 Dec, 16 videos, median ~187K), Podpiwas (from 25 Nov, 28 videos, median ~66K), Lore Konnect (from 22 Nov, 19 videos, median ~50K). Against: Wait That's Real (game history, animated) 1.3-2.2K; retold famous scams ~1.3K.
- So: original animation + a question everyone has about their own body. Not famous stories that many channels already retell.

## Correction, 31 Dec evening (read this)
The first sample was picked from most-viewed results, so it flattered the niche. A plain channel search for this format returned 50 channels: only 2 average more than 5,000 views per video (InsideX ~69K from a few big hits, polypop ~7K); most sit at 200-3,000. So this is a cheap test, not a proven winner. Do not set up daily posting until the first 3-5 videos have 48 h of numbers.
Second idea to test: ANIMATED TRUE GTA STORIES (not clips), for Theft Talk. polypop's best Short is its GTA one (55K, most of its others 1-2K) and Lore Konnect's CEO/GTA 6 story has 2.9M (its median is ~50K).

## Channel
X-Ray Gary (@xraygary was free on 31 Dec). Ankush chose a new channel. Gary = brown quiff, yellow shirt, half human half x-ray. Voice: OmniVoice from the Mac (omni_say.py), joined with omni_join.py. Queue: animated/queue.json.

## Format
"What actually happens when ..." 25-35 s, 9:16, 3D: real person -> glass x-ray body -> inside -> back. Frame 1 is the strongest picture with the caption already on it. No fade in or out. A cut every 2-4 s. One surprising true fact in the middle, a light last line. No gore, no scary misinformation, rare risks are called rare. Every fact on 2 reliable health sources, listed in the description. MRI or scan looks are labelled "recreation".

## Build
1. Start from the faceless-shorts skill, style deep-dive (`new_video.sh deep-dive <name>`). Copy `engine/main.js` to src/ and `engine/captions.js` + `body.js` to src/core/ (first caption visible at frame 1, no fades).
2. `script.json` -> `voice.py` (Kokoro am_michael x1.08; on the Mac use OmniVoice, the voice Ankush picked) -> `align.py <project>` (pocketsphinx word timing, works offline without Whisper).
3. `src/shots.js`: one shot per line; see videos/*/shots.js.
4. Preview: `QS='&res=0.45&aa=0&shadow=1024' SOFTWARE_GL=1 node tools/capture.mjs sheet review/all.jpg 0.9 8`. Final: `render.sh <name>`. The cloud needs no GPU: roughly 1 s per frame.

body.js gives: glassHead, brain, airway + air particles, windpipe interior with a tear, finger joint with a bubble, xrayHand, face nerve, iceCream, park and study sets, closedEyes, flushable (red face), dimBones.

Traps: additive x-ray materials wash out with bloom above ~0.35, so dim the ribs. In vessel() turn the light down when the tube is scaled small. Solve arm poses with ik.mjs, mirror the left arm by flipping the y angle.

## Test
Check after 3-5 videos, decide at 10. If most do not pass 5,000 views, change the topic. Compare each with the 1,000-1,500 trial push, after 48 h.

## Next ideas (check facts first)
Foot falls asleep, hiccups, ears pop on a plane, eye twitch, stomach growl, paper cut, goosebumps, a muscle cramp at night, why you yawn, spicy food.
