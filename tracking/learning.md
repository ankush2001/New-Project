# Learning notes (one entry per daily run)

## 2026-11-22
- Won: English streamer clips with one wildlife/karma idea (Jerma gator 1,483 views, 76% viewed; caseoh 496). Lost: TT-008 Stormfall boat (5 views in 11 h), Hinglish clip (2), long videos (1 each); best Hindi is TT-006 price (60). No part-2 or mission Shorts yet, so no series-vs-single comparison.
- Change today: momentum on Jerma (2 follow-ups), first mission moment (dirt bike race activity, slot B), first Hindi side-mission guide (Skunk Ape) instead of news. Judge these three at 24 h against the 35-view median.
- 23 Nov 00:30 IST: Ankush asked for viral style. Switched to top title banner + punch-in (no slow-mo), streamer-name sentence titles, story + question descriptions; focus side missions, girl streamers, big streamers, curiosity. Compare banner Shorts vs old style at 24 h.

## 2026-11-23 voice test (Ankush asked after an Instagram reel with a Hindi AI narrator)
- OmniVoice (k2-fsa, 16.8K stars, Apache-2.0, 600+ languages incl. Hindi) runs on the Mac (MPS fp16): ~10-16 s per line after the first load; same script 15.8 s vs Edge Madhur 26 s (faster storyteller pace). Tool: clipper/scripts/omni_say.py. VoxCPM2 (42.9K) is too heavy for the 8 GB Mac (float32 on MPS, ~1 h per Short on CPU). Never clone another creator's voice; --ref only with Ankush's own recording.

## 2026-11-23 channel rules (Ankush: "ok implement", from vidIQ "How to Escape EVERY YouTube Shorts View Jail", 335K views)
1. Never a plain repost and never mass AI content: every Short adds our own story/title card/captions/edit or narration (reposts and AI slop sit in 0-view jail and get demonetised).
2. One clear channel premise: this channel is ENGLISH GTA 6 streamer moments only. No Hindi uploads here any more (Hindi avg 65 views vs English gags 879); Hindi builds stay banked for a possible separate Hindi channel.
3. Moving gameplay on screen all the time; no static still-image Shorts.
4. Hooks a non-gamer cares about: a mystery, a problem, a payoff promise or nostalgia (GTA 5 vs GTA 6) in the title card and first second.
5. Retention: find the second people leave (averageViewPercentage, retention) and cut it; Shorts just end on the payoff (no spoken "comment/subscribe/thanks" at the end; the question lives in the description). Long videos may ask at the end.
- 23 Nov 20:50 IST: all 4 uploads went through at once when the rolling window opened (5 uploads in 24 h is the real limit). Judge tomorrow: TT-014 curiosity vs 316 median (2x = 630), and LONG-003 (first narrated long video) views + avg % viewed.
- 24 Nov: last night's 32-33 s Speed Shorts (UFO curiosity, gator story) had 2 views each after 9-15 h while 13-17 s gags from mid-size/girl streamers had hundreds by then; the old lowercase pool Short got 2,426 in 19 h. Until the 24 h numbers say otherwise: keep Shorts 12-15 s, avoid the most-reposted streamer (IShowSpeed).
- 24 Nov: 6 uploads in a rolling 24 h went through (4 at 20:50 IST 23 Nov + 2 at 15:07 IST 24 Nov); try uploads early in the run and queue only if refused.
- 26 Nov: first "Guides + secrets" Short TT-020 (UFO how-to, narrated, 32.5 s) went out at 00:15 IST while the channel was stalled. If it beats the post-stall clip Shorts (0-14 views) at 24 h, guides are the way out of the repost competition.
- 26 Nov 00:14: hold still on (+0 views in 9 min, +12 in 17 h). Banked 2 more guides (jet ski dog, Bigfoot). Jet ski dog Shorts by other pages hit 1.3-1.55M in 2-4 days, so secret how-tos have real demand; our blocker is distribution, not the topic.
- Game-only 1080p footage works in a 9:16 crop if the crop pans per scene (ffmpeg crop x as a function of t) - keeps both the player and the subject in frame.
- 27 Nov: UFO guide (TT-020) got 1 view in 26 h, so even a narrated, original guide is not shown - the channel itself is held back, not one format. Ankush's new reference: clean split-screen "If you did X / If you didn't X" reels (no facecam, yellow labels) - try as format I when we have 2 clips of one choice.
- 27 Nov: channel views went DOWN 39 (10,047 -> 10,008) and the Shorts feed has sent ~0 views since 24 Nov (it was 94% of traffic). 5 checks without recovery; guides and clips both get 0-16 views, so the block is channel-level (Studio check needed), not the format.
- 27 Nov: secret-location how-tos are the biggest live lane (gold guns 2.1M, hidden secrets 2.1M) and tiny easter-egg finds win at 8-15 s; Twitch clips almost never name the secret in the title, so guide footage must be searched in streamer Clips tabs, not the category page.
- 28 Nov: the stall broke with guides - Bigfoot guide 1,135 and jet ski dog guide 955 views within hours, while clip Shorts sat at 0-16. Narrated how-to guides are the format; keep them 16-28 s.
- 28 Nov: guides keep working after the stall (Bigfoot 1,135 in ~9 h). Car secrets with keypad codes / hidden garages have many YouTube guides but none with a streamer reaction - our angle. Search words people use (Bugatti, Porsche) go in the title, the in-game names in the description.
- 28 Nov: streamer clips often show burned game subtitles with swears and button prompts; scan the crop at 2-4 fps before choosing keep ranges, and crop the subtitle band off (495x880 from 1080p is still sharp).
- 29 Nov: every guide lands at ~1,000-1,200 views and then flattens (7 guides, 988-1,212) - the feed gives each one test batch. Next lever is breaking that ceiling: payoff object in frame one, pop-culture/nostalgia hooks (TMNT, real Easter egg), and watch % viewed once analytics catch up.
- 29 Nov: the fastest way to guide footage is the GTA VI 24 h clips page scrolled deep (120+ clips): clip titles like 'finds tmnt' or 'gta-6-tower-easter-egg' appear there hours after a find; big streamer Clips tabs rarely name secrets.
- 30 Nov: first guide retention numbers: Bigfoot 62.7% of 22.7 s, jet ski dog 67.8% of 27.5 s - viewers leave around second 14-19, so steps after ~18 s are seen by under half; aim 18-22 s.
- 30 Nov: news Shorts over driving footage must mute the streamer audio (in-game radio = real copyrighted songs); music.py's original synth bed under the narrator replaces it.
- 30 Nov: first guide past the ~1.2K ceiling was the pun/real-world one (real Easter egg 1,662 in 17 h) while the TMNT nostalgia guide stalled at ~760; hooks a non-gamer gets (real birdwatchers, a literal egg) look stronger than gamer nostalgia.
- 30 Nov: streamer clips with their own live subtitles need a shorter crop (540x960 from 1080p) for the talking seconds; a WASTED card is wider than a 608 crop, show it 720 wide over a blurred fill.
- 30 Nov: guides plateau at ~1,000-1,660 views with 63-68% viewed and 0 comments; growth pack added (payoff-first 12-18 s, numbered series + playlist, weekly long video, first comments, Instagram). Judge it by % viewed (target 80%+) and PLAYLIST/RELATED_VIDEO traffic.
- 1 Dec: first retention rows for the 28-29 Nov guides: SOS 95.8% (16.6 s), Bugatti 84.3%, Porsche 82.2%, Gary 53.3% (slow walk-up start). High % viewed alone did not break the ~1.1-1.4K ceiling; the real-world/pun hook (real Easter egg, 2,501 and still climbing) did.
- 1 Dec: dark night clips: pre-render with eq=gamma=1.5 and overlay the original facecam back; ffmpeg delogo with enable='between(t,a,b)' cleanly removes moving button prompts (OPEN) on dark footage.
- 1 Dec: OmniVoice silently returns noise on some lines (4 of 16 in the long video); always run long002/chk.py (faster-whisper, no VAD, numpy input) on every narration wav - garbage shows up as 'Thanks for watching!' or empty text. Regenerate (rephrasing helps) until each line transcribes.
- 1 Dec: long video at 2400k came out 136 MB for 7:48; 1350k video + 192k audio = 85 MB and still clean at 1080p. Rule: vbitrate = 95 MB * 8 / seconds - 200k.
- 2 Dec: twitch clip AV1 sources: concat with -c copy dropped the first segment and concat filter failed on SAR - pre-render each 9:16 segment with setsar=1 and join with the concat filter (mk_alien.sh). Crop height 940 keeps burned stream captions out.
- 2 Dec: footage, not facts, is the bottleneck for guides: 3 checked ideas (alien rescue, Mile Zero fighter jet, cheats) had no streamer footage in 7 d clip tabs; search streamer tabs by topic earlier in the run.
- 4 Dec: check every second of a 'rescue' clip at full size before using it - the polar bear clip hid a mauling (bear on a man inside the truck) that the 1 fps sheet made look like a tarp. Payoff-first cut to 13.1 s by dropping those seconds; loop = last shot ends where the first starts.
- 4 Dec: Ankush capped uploads at 2 per IST day (usage). Mac git push of media branches can fail with 'unexpected disconnect' - retry with git -c http.version=HTTP/1.1.

- 2026-12-05 morning: the 13.1 s polar-bear guide (culture-war news topic, HasanAbi) got 85 views in ~15 h vs ~1,000 for every earlier guide - the first push did not come. Keep guides on neutral secrets; the GTA VI Twitch clip pool is drying up (24 h page ~45 clips), so footage, not facts, is now the bottleneck.
- Payoff-first + loop still holds the best % viewed (VC portal 86.9%, Thrax 83.1%).
- 2026-12-05 afternoon: the GTA VI clip pool is now thin (7 d page 161 clips, nothing named a fresh secret; 20 clips opened, 0 guide footage). When no guide footage exists, an official-news Short (2 outlets + Rockstar Newswire) over generic club/drive footage keeps the daily upload going.
- 2026-12-05: zsh reads $V[v] as an array subscript - write ${V}[v] in ffmpeg filter strings. 16:9 club shots over a blurred 9:16 fill keep performers tiny (no body framing) where a 9:16 crop would zoom in on them.
- 2026-12-06: news Shorts are now 3 for 3 at guide level (1,212 / 1,006 / 1,074) while guide footage has dried up; on no-footage days a 15 s official/ranking news Short over clean 9:16 driving crops keeps the daily upload going. Check Elina-style big facecams: a 506x900 crop between chat and facecam still upscales cleanly.
- 2026-12-06: the weekly long video gets no traffic (LONG-004: 2 views, PLAYLIST+RELATED 15/week) - skipped the rebuild; a '#1-#N' long only makes sense with 8+ new secrets.

- 2026-12-08: official patch notes = a same-day news Short over clean driving crops (drawbridge jump as frame 1, last shot = the approach -> seamless loop). Fanfan-style emotional facecam works as a small inset over a game-only crop; keep captions at cap_y 0.60 when the subject (a small dog) sits in the lower third.
- 2026-12-08: chip text with an emoji renders as a box (font has no emoji) - keep emojis out of chips.
- 2026-12-09: news is 5 for 5 (~1,000-1,300 each) and the ranking news held 79.7% viewed - same-day 'what changed for players' news with a non-gamer hook keeps beating plateaued guides. A fighter jet over open water is a clean, striking frame 1 for news with no matching footage; crop 506x900 from the top to drop burned subtitles.
- 2026-12-09 afternoon: a hot unsolved community mystery (radio voice, 3 outlets + a 706K Short) can be told as news over moody non-matching footage (stormy lake + marsh) without claiming the footage is the place. When a just-pushed media file 404s on the branch raw URL, the commit-SHA raw URL works at once.
- 2026-12-09: whisper-venv python has no PIL - run clip.py and narrate.py with python3 (transcribe.py stays on whisper-venv).
- 2026-12-12: 'Access' tech news (Samsung TV, TT-043) got 13 views - the Shorts feed gave it no first push; stick to news with a mystery/award/ranking hook. Missing 2 days of uploads drops the channel to ~50 views/day, so a late run still beats no run.
- 2026-12-12: With a female streamer whose camera frames the character from behind, cut the guide from shots where the character is out of frame (car, decor, the card in hand) - a 9:16 crop beside her plus a first-person card shot made a full 14.8 s guide with no body framing.

- 2026-12-23: award news TT-045 hit 1,496 views at 85.6% viewed (best news so far) and the looped pink garage guide held 113.8%. Ten days without uploads took the channel from 2,417 views/day to about 10: consistency matters more than any edit.
- 2026-12-23: Twitch clip titles almost never name a fresh secret; two streamers' clips of the same mission (catsen + Samwitch, Sisters of the Sea) combined into one guide gave every step real footage. When a clip shows violence after the payoff, cut before it and tease it in the last line instead of showing it.
- 2026-12-23: Streamers' photo-mode clips are guide gold: a free camera gives a clean close-up of the secret with no HUD or character, so frame 1 can be the secret itself (TT-048 chihuahua). Search Clips tabs for titles naming a character or object ('little Arthur Morgan'), not 'secret'.

- 25 Dec: title-search the 30-day top Clips of ~80 streamers at once (first page only) - it found the Christmas boat clip that the category pages never showed. Clip titles rarely name the secret; chat lines in the frame ('you stole the christmas boat?') confirm what it is.
- 25 Dec: youtube_upload_video can refuse with 429 then 'throttled without retry' even 34 h after the last upload; changing the file host does not help - queue it and retry after 13:30 IST.

- 27 Dec: Zapier YouTube uploads fail with 429 before the 13:30 IST quota reset (25 Dec 02:00 and 27 Dec 08:00 IST) and worked after it (23 Dec 14:55) - upload in the afternoon run, build + queue in the morning.
- 27 Dec: retention is solved (orca 88%, chihuahua 96%) but views still stop at ~1,200 - topic/frame-1 reach is the lever, plus not missing days (no video = ~130 views/day).
- 27 Dec: the Zapier upload throttle lasts all morning IST (08:00-09:45 refused); morning runs should build + queue and leave a follow-up for just after 13:30 IST. Category clip titles rarely name the secret, but a 30 s clip titled with the thing itself ('Whale Explosion') turned a 3-week-old idea into a guide in one run - search the 7 d page for nouns from the ideas list.

- 27 Dec afternoon: old banked footage can unlock a guide once the facts catch up (Cohh tiger clip from 28 Nov was dropped for "no matching facts"; games.gg now explains the location differences = random encounter). Re-check bank.md footage against new guide articles before scouting from zero.
- 27 Dec: TT-052 is the shortest guide yet (10.2 s, payoff-first pounce, loop). Compare its 24 h views and % viewed with the 13 s whale/chihuahua guides.

- 28 Dec morning: the Zapier upload throttle hit again at 10:14 IST (429) - build + queue in the morning, upload in the 14:43 run. Twitch's gql user-clips query (run from the twitch.tv page) lists 30-day clip titles for ~170 streamers in one call; titles that name an action ('how to steal from a money truck:') map straight onto how-to articles.
- 28 Dec: when no guide footage exists, a stat-news Short with a question chip ('HAVE YOU FINISHED IT?') is the fallback; it tests whether a self-answer question gets our first real comments.
