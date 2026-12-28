# Daily plan (newest day on top)

Each run: trends with proof, yesterday's experiment result, then one line per slot (format, theme, why) and ONE experiment with its success measure. Mix about 70% exploit / 30% explore. Formats: story, gag, curiosity, series, countdown, hindi-guide, hindi-news.

## STANDING RULES (updated 23 Dec 2026 - every run reads this first; keep this section on top)
Ankush asked on 23 Dec to improve and restart this task. Where the task prompt has older numbers or limits, use these. The safety rules in the prompt (NEVER list, no spoilers, 2 sources, private + publishAt) stay as they are.

1. ONE RUN AT A TIME: start with `find ~/faceless-shorts/.run.lock -maxdepth 0 -mmin +90 -exec rmdir {} \; 2>/dev/null; mkdir ~/faceless-shorts/.run.lock && echo GO || echo BUSY`. BUSY = another copy is working: end quietly, build nothing. When finished: `rmdir ~/faceless-shorts/.run.lock`. (6 Dec had two copies at once.)
2. CAP (Ankush, 4 Dec): max 2 Shorts per IST day, both runs together, counted by publish day. This replaces "max 2 morning / max 3 afternoon / 5 uploads". Keep runs lean: at most 2 search.list calls and about 10 downloaded clips.
3. SLOTS: 21:30 and 05:30 IST first; 19:30 or 23:30 only as replacements.
4. STAY AHEAD: missed runs are the biggest loss (10-11 Dec and 13-23 Dec: nothing went out, views fell from 2,417 on 12 Dec to about 10 a day). Time-bound news takes the nearest slot; an evergreen guide takes the next free slot after it, up to 48 h ahead. Bank any extra finished guide in tracking/queue-YYYYMMDD.json with its MP4 on a media branch, so a run without the Mac can still upload it. Aim for 2 banked guides. A banked guide is not an upload, so it does not count toward the cap.
5. STALL CHECK: "stalled" needs at least 2 Shorts that are 24 h+ old, published in the last 72 h, and all under 50 views. No recent uploads = a gap, not a stall: publish normally.
6. NO WEEKLY LONG VIDEO for now: LONG-003 and LONG-004 got 9 and 6 views. Skip format G and the related-video step.
7. TOPICS (YouTube Analytics 27 Nov-20 Dec, views / % viewed):
   - Best: real Easter egg 2,625 / 108%, birdwatching 1,782 / 76%, pet alligator 1,581 / 57%, Game of the Year news 1,496 / 86%, Bugatti 1,380 / 83%, update news 1,328 / 84%.
   - Failed: Samsung TV access news 13, polar bear 449 (13 Dec onward: no more news about where or how to buy/stream the game).
   - Pick subjects a non-gamer understands at once: a real animal, a real-world joke, a famous award or record, a mystery. News and guides perform about the same (~1,000-1,500), so use news when there is no guide footage.
8. LOOP: the Shorts whose last shot runs into frame 1 hold 108-153% viewed (egg, pet the dogs, pink garage, palm hunt, alien dream). Make every Short loop, 13-18 s. A high % alone did not lift views, so the topic and frame 1 matter most.
9. SUBSCRIBERS are the weak spot: 7 on 40,893 views. In the description, right before the playlist line, add: "New GTA 6 secrets and news almost every day - subscribe so you don't miss the next one." Not on screen and not spoken. Report subscribers per 1,000 views.
10. NEXT NUMBER: take it from scoreboard.csv (on 23 Dec the next guide is #20, the next ID is TT-047). Ignore "#13" in the prompt.
11. KNOWN TOOL TRAPS: run clip.py and narrate.py with python3 (whisper-venv has no PIL), transcribe.py with whisper-venv; this ffmpeg has no drawtext; in zsh write ${V}[v]; if the branch raw URL is 404 use the commit-SHA raw URL; if a push drops use `git -c http.version=HTTP/1.1 push`; transcribe every OmniVoice line, it sometimes returns noise.
12. FIRST RUN AFTER THE GAP: check news and finds since 13 Dec, not only the last 48 h, and re-check that older banked facts still hold after any game update. Start with the strongest non-gamer hook. Ideas with demand: Tommy Vercetti's grave (630K Short), Scoop containers (1.26M), exploding whale (facts checked 5 Dec). Each still needs footage and 2 sources checked that day.
13. REPORT: put missed runs and the Mac's state in the first line.

## 2026-12-28 morning (09:43 IST scheduled MORNING firing, on time; Mac online) - TT-053 NEWS + TT-054 GUIDE #25 built + QUEUED (upload refused: 429 throttle)
Run lock GO. Channel 43,374 views (+15 since 27 Dec 14:50 - the API figure lags; TT-049 has 1,121 views in ~12 h and TT-050 635 in ~4 h), 7 subscribers (0.16 per 1,000 views). Not stalled (first new videos since 24 Dec went public 21:30 IST 27 Dec and 05:30 IST 28 Dec).
First comments posted: TT-049 (9utjcfzrIDY), TT-050 (BVT2stFP6T8).
Trends (2 search.list, Shorts since 26 Dec, views 28 Dec):
- 'Onde ACHAR o HULK VERMELHO no GTA 6' (Red Hulk location) 1.47M (100 s, Portuguese) - where-to-find-a-character guides still explode.
- 'GTA 6 Secret Treasure' 257K, 'Wer beim Abspann... Jasons Sohn' 250K (credits spoiler - never), 'Did You Know About These 2 Secret Locations' 191K (50 s), 'When The Developers Are They Live Fans' 182K (15 s - the CONSUME neon signs!), 'A BRUXA SECRETA' (swamp witch) 179K, '7 Hidden Secrets' 116K, 'Hidden Luxury Car' 113K (24 s), 'Hidden $100K+ Loot' 87K. Loot/money and real-world references keep winning.
News and community (Google News RSS x6 from the Mac + WebSearch):
- Trophy data: ~90% of tracked PS5 players haven't earned the final story trophy, ~1 in 7 beat Chapter 4 (Dexerto 21 Dec, TweakTown 23 Dec, Beebom, games.gg; GTA BOOM 27 Dec 'fewer than 1 in 5 after five weeks') -> TT-053 NEWS (comment bait: 'have you finished it?').
- Armored money trucks: KeenGamer (10 Dec) + games.gg (upd. 26 Dec) agree on the Ocean Beach / Downtown bank routes, stop it, sticky bomb on the rear doors, marked bills, 'A Classic Blitz Play' trophy -> TT-054 GUIDE #25 with Loserfruit's 'how to steal from a money truck:' clip (15 Dec).
- New ideas: older Jason/Lucia doubles in Port Gellhorn (Dexerto wiki, Indiatimes, games.gg - knife attack, skipped: violence), ghost ship + lighthouse + cursed knife (VGC, VICE, KeenGamer, GTA BOOM - needs footage; DVAU lighthouse clip shows only him jumping off), pet cemetery / ghost cat Gomez (VULKK 24 Dec + Hold to Reset agree - still no footage), purple/gang panther (VGC, Gfinity - you must kill it: skipped), CONSUME/They Live signs (cut.pro, criticalhits, vgtimes - needs footage), Christine car (Dexerto wiki, DreadCentral).
- Skipped: ER doctors' letter about hospital missions (IGN; violence topic), Nexus Mods PC countdown (not announced by Rockstar), 'reduce vignetting' datamine (hidden setting, weak hook), Story DLC rumours (rumour), NY Game Awards nominations (15 Dec, old).
Scouting note: Twitch's gql 'user clips' query (from the twitch.tv page) lists every streamer's 30-day clips with titles in one call - much faster than scrolling Clips tabs. The game-wide clips query is blocked (integrity check) - not used.
Today:
- TT-053 NEWS 'Almost 90% of GTA 6 players still haven't beaten the story 🤯' -> 21:30 IST 29 Dec (29 Dec: TT-052 05:30 + this = cap full). 13.8 s, frame 1 = airliner over the clouds with a fighter jet, dive to the sea, bail-out, parachute over a marina, ends on the airliner = loop. Chip 'HAVE YOU FINISHED IT?'. Footage Samwitch (banked 2 Dec, unused).
- TT-054 GUIDE #25 'GTA 6 Secret #25: how to rob the armored money truck 💰' -> 05:30 IST 30 Dec. 9.6 s, frame 1 = fireball on the truck doors, steps, ends on the sticky-bomb throw = loop. Chip 'WOULD YOU ROB IT?'. Footage Loserfruit.
- Upload: one try for TT-053 at 10:14 IST -> 429 Too Many Requests (same morning throttle as 25-27 Dec). Both are in tracking/queue-20261228.json with their MP4s on media-20261228. THE 14:43 RUN: check the uploads playlist, upload TT-053 (publishAt 2026-12-29T16:00:00Z) and TT-054 (2026-12-30T00:00:00Z), add TT-054 to the playlist. Then 30 Dec 21:30 is the next free slot.
Experiment: a 'stat news' Short built to get comments (question chip + question in the description) - success = 3+ comments and 1,000+ views at 24 h. And the money guide tests a loot/money hook (trend) - success = 1,500+ views at 24 h.
Retention: analytics rows for 21-28 Dec only show orca 88.1% and chihuahua 96.2% so far; frame-1-payoff + loop kept for both new Shorts.

## 2026-12-27 afternoon (14:43 IST scheduled AFTERNOON firing, on time; Mac online) - TT-052 GUIDE #24 built + SCHEDULED 05:30 IST 29 Dec
Channel 43,359 views (+28 since 09:45; no video public since 24 Dec), 7 subscribers (0.16 per 1,000 views). Last 7 days by video: orca 1,219 / 88.3%, chihuahua 1,208 / 95.8%; daily views 23 Dec 2,157, then ~130/day with nothing new.
Trends (search.list 'gta 6 secret' Shorts since 25 Dec, views 27 Dec): 'How GTA 3 Actors SECRETLY Worked on GTA 6' 1.28M (20 s), Stormfall33 'The Secret Character' 843K, DarkViperAU 'Secret Mansion With Crazy Loot' 762K (29 s), 'Another INSANE PS5 Controller Feature' 784K (11 s), 'You Can Find DINOSAUR' 538K, 'The Gold In This Mine Isn't In The Mine' 306K. Real-world links, loot and animals keep winning; 11-20 s Shorts do as well as 60-70 s ones.
News and community (Google News RSS 1-2 d):
- Bulletproof cars everywhere (SVG 'All 4 Bulletproof Vehicles', VICE 'Batmobile', Insider Gaming, KeenGamer, The Tab) = biggest how-to demand right now -> guide idea, needs footage of the car.
- Easter-egg roundups (Insider Gaming 'Every Easter Egg', Indy100 '80 best', GamesRadar 'best secrets and hidden missions', VICE '6 Christmas Easter Eggs'); Olivia Rodrigo hidden car (Khel Now, small outlets), Lee Everett / Walking Dead reference (EGW.News), Jurassic Park T-Rex junk sculpture (Vandal, gamingdeputy, magicgameworld) -> ideas, need footage.
- Tiger in the van (games.gg guide: random encounter, push or open; Nerdschalk: Bushwack Rd steps) -> TT-052, with CohhCarnage's banked 28 Nov tiger chase.
- Skipped: January 4 / 15 'mark your calendars' (speculation), SixM / GTA Online trademark (rumour), PC ports and mods (not our audience), ER doctors vs hospital violence (violence), actor's comments on gaming (not a game secret).
Today:
- TT-052 GUIDE #24 'GTA 6 Secret #24: free the tiger locked in a van 🐯' -> 05:30 IST 29 Dec (7 PM New York). https://youtu.be/9rtOLYidfFI. 10.2 s: tiger pounces on Jason (frame 1) -> tiger chasing on the mud road (steps) -> Jason runs, the tiger leaps in = runs into frame 1. Chip 'WOULD YOU OPEN IT?'. Footage CohhCarnage.
Experiment: shortest guide yet (10.2 s) with a real-animal attack as frame 1. Success = 1,500+ views at 24 h and 100%+ viewed.
For the next runs: 29 Dec has 1 slot left (21:30 IST). Quota day 27 Dec has room for 1 more upload before 13:30 IST 28 Dec, but morning uploads get throttled - the 28 Dec morning run should build + queue a guide for 21:30 IST 29 Dec and the 28 Dec afternoon run uploads it. Bank is EMPTY: top footage hunts = a bulletproof car (Insider Gaming/SVG/VICE locations), the T-Rex junk sculpture, the ghost cat. First comments due: TT-049 (public 21:30 IST 27 Dec), TT-050 (05:30 IST 28 Dec).

## 2026-12-27 morning 2 (09:43 IST scheduled MORNING firing, on time; Mac online) - TT-051 GUIDE #23 built + QUEUED; uploads still throttled
Run lock GO (the 07:58 run had finished). Channel 43,331 views (same as 08:00), 7 subscribers (0.16 per 1,000 views). No video went public since 24 Dec -> no first comments due.
Upload: one youtube_upload_video try for TT-049 at ~09:45 IST -> "This action has been throttled without retry." Scheduled an in-session follow-up at 13:50 IST (after the 13:30 reset) that uploads TT-049, TT-050 and TT-051 from queue-20261227.json, checks the playlist first, adds playlist items and logs. The 14:43 run must check the uploads playlist before uploading anything from the queue.
Trends (search.list 'gta 6 secret' Shorts since 24 Dec 12:00 UTC): '5 Secret Outfits Rockstar Hid' 988K (69 s), '2 Hidden Legendary Weapons at Black Eagle' 921K, 'Cows decompose' 818K (38 s, Spanish), Stormfall33 'The Secret Character' 797K (68 s), DarkViperAU 'Secret Mansion With Crazy Loot' 739K (29 s), 'Python Ate This Influencer' 727K (24 s), 'You Can Find DINOSAUR' 479K (71 s), pet cemetery 286K. Real-world/animal hooks + loot spots win. Stranger Things cave already has 25+ Shorts since 15 Dec (446K top) -> late, skipped for now.
News and community (Google News RSS 1-2 d + WebSearch):
- Exploding beached whale (GTA BOOM + Hold to Reset, both 26 Dec copies agree: north tip of the beach north of Capri, SW of Gellhorn Raceway, no marker, walk up to the belly; nod to Florence, Oregon 1970) + WhatifJulia Twitch clip 5 days old -> TT-051.
- Stranger Things cave / Max's cave in Manifest Canyon (Gfinity 17 Dec + games.gg 20 Dec agree: crack in the red rock north of Port Gellhorn, bike, tally marks, purple Chrissie card, flickering 'Upside Down' light) -> guide idea, needs footage; heavily covered already.
- Jurassic Park eggs (Vandal: T-Rex junk sculpture NE of Dawson Dam, Dino Golf, 'RAWWRR' Explorer-style car in Millport, fossil footprints, mosasaur skeleton) -> idea, needs a 2nd source + footage (dinosaur Short 479K).
- 'CONSUME' neon signs flashing a They Live message (IMDb/cut.pro) -> idea, needs footage + 2 sources.
- Skipped: ER doctors vs hospital violence (Forbes; violence topic), PC ports/mods (not our audience), SixM/'mark January' speculation, cat house (dead body inside), DVAU zombie-cat stream clips (dark, burned captions, a dog fight).
Today:
- TT-051 GUIDE #23 'GTA 6 Secret #23: the whale that explodes when you get close 💥' -> 21:30 IST 28 Dec (16:00 UTC; 27 Dec and 28 Dec 05:30 are taken by TT-049/TT-050 under the 2-a-day cap). QUEUED. 13.1 s: burst (frame 1) -> torn whale from the dunes ('Oregon, 1970') -> the walk up the beach, which runs into frame 1. Chip 'WOULD YOU GET CLOSE?'. Footage WhatifJulia.
Experiment: real-world history hook (Oregon 1970 dynamite whale) on an animal secret, 13 s loop. Success = 1,500+ views at 24 h and 90%+ viewed.
UPDATE 14:13 IST: TT-049 https://youtu.be/9utjcfzrIDY, TT-050 https://youtu.be/BVT2stFP6T8, TT-051 https://youtu.be/MyujpX-itwE uploaded + scheduled + in the playlist (13:52 still throttled, 14:13 worked). For the 27 Dec AFTERNOON run (14:43): do NOT upload more for 27-28 Dec. 27 Dec and 28 Dec are then full (cap 2/day). Build 1-2 bank guides (Stranger Things cave, T-Rex sculpture or ghost cat if footage turns up).

## 2026-12-27 morning (the 26 Dec 14:43 IST AFTERNOON firing, fired ~17 h late at 07:58 IST 27 Dec -> run as the MORNING run; Mac online) - 0 uploads verified (Zapier YouTube upload 429 x4); TT-049 + TT-050 QUEUED in queue-20261227.json
Missed runs: no run between 25 Dec 01:13 IST and now (25 Dec morning + afternoon, 26 Dec morning + afternoon). Nothing went out 24 Dec 05:30 -> now.
Channel: 43,331 views (+266 since 25 Dec 01:15 - about 130 a day with no new video), 7 subscribers (0.16 per 1,000 views). Gap, not a stall.
Last experiments: TT-047 orca twist-tease -> 1,223 views / 88.3% viewed / 1 comment (ours) = MISS on views (target 1,500), hit on retention. TT-048 chihuahua 13.1 s -> 1,196 / 95.8% = MISS on views, hit on retention. Every guide/news still stops at ~1,200 after the first push, whatever the retention.
UPLOAD FINDING: Zapier youtube_upload_video returns "429 Too Many Requests" before the 13:30 IST quota reset (25 Dec 02:00-02:25 IST x5, 27 Dec 08:00-08:45 IST x4) and worked right after it (23 Dec 14:55). Likely Zapier's shared YouTube project running out of quota late in the Pacific day. RULE: upload after 13:30 IST (afternoon run); morning runs build + queue. A retry task could not be created (needs Ankush's approval in chat).
News and community (Google News RSS 2-3 d):
- Circana: GTA 6 = biggest video game launch in US history in dollar sales; US spending record $7.1B in November (+31%). GamesBeat + The Next Web (17 Dec; The Hype Magazine 25-26 Dec, GTA BOOM, gaming.net) -> TT-050.
- Bulletproof cars everywhere (VICE 'Batmobile', SVG, Insider Gaming) = strong how-to demand; needs footage.
- Pet Sematary / ghost cat Gomez (KeenGamer steps: ghost cat twice in Grayson, Benson Real Estate after 9 PM, follow the cat to the cemetery off SR-73 south of Grayson, light the last candle at night; Mobalytics, Hold to Reset, games.gg, Dexerto) = guide with 2+ sources; still no footage (aikobliss aiko4 cemetery is a churchyard by a road, not the woods clearing - not used).
- Ghost ship cursed knife (Polygon), Vicki's secret dance (VICE), Snapmatic legendary animals (Insider Gaming), 'got GTA 6 for Christmas' starter guides (ComicBook, Beebom) = new-player demand this week.
- Skipped: SixM trademark (rumour), VODKA PC port shutdown (not our audience), 'mark January 4/15/19' (speculation), vignette setting (datamined/'catch'), actor death threats.
Twitch scouted: GTA VI 7 d page (~80 clips) + 7 d Clips tabs of fuzhpuzy, lunity, aryssa614, samwitch, catsen. Downloaded 11 in clips20261227; nothing passed for a guide (see log.md).
Today:
- TT-049 GUIDE #22 'GTA 6 Secret #22: steal the Christmas boat from Key Lento 🎄' -> 21:30 IST 27 Dec (11 AM New York, holiday week; the boat is a permanent part of the Christmas House). QUEUED.
- TT-050 NEWS 'GTA 6 just became the biggest game launch in US history 💰' -> 05:30 IST 28 Dec (7 PM New York). QUEUED. 17.4 s: seaplane over the Vice City skyline at dusk (frame 1) -> parachute over the bay -> top-down over the islands -> parachute facing the skyline -> the plane again, which runs into frame 1. Chip 'DID YOU BUY IT?'. Footage aikobliss (aiko6).
Experiment: record news with a non-gamer money hook (biggest launch in US history) at US prime time. Success = 1,500+ views at 24 h (beats GOTY news 1,496) and 85%+ viewed.
For the 27 Dec AFTERNOON run (14:43): FIRST upload TT-049 and TT-050 from queue-20261227.json (after the 13:30 IST reset; check the playlist for the titles first; add TT-049 to playlist PLfnpr5tx7Dbs). That fills 27 Dec (21:30) and 28 Dec (05:30), so 28 Dec has 1 slot left (21:30 28 Dec). Then build + bank a guide: bulletproof car or ghost cat if footage turns up (search Clips tabs for 'bulletproof', 'batmobile', 'armored', 'cat', 'cemetery', 'candle', 'ghost ship').

## 2026-12-25 run (the 24 Dec 14:43 IST AFTERNOON run, fired ~10.5 h late at 01:13 IST 25 Dec; Mac online) - 0 uploads (YouTube upload THROTTLED; TT-049 queued for 21:30 IST 25 Dec); NO 24 Dec morning run
Channel: 43,065 views (+2,172 since 40,893 on 23 Dec 14:45), 7 subscribers (0.16 per 1,000 views). Not stalled.
Last experiments: TT-047 orca twist-tease (target 1,500 / 85% / 1 comment) -> 1,194 views at ~33 h, 0 comments = MISS. TT-048 chihuahua 13.1 s (target 1,500 / 95%) -> 937 at ~25 h = MISS on views (analytics rows not in yet for % viewed). Both stopped after the usual first push (~1,000-1,200).
Retention: analytics 17-24 Dec has no rows yet for TT-047/048; TT-046 pink garage still 224% on its late views (loop).
Trends (2 search.list, Shorts since 21 Dec, views 25 Dec):
- 'NEVER Swim Past This Sign in GTA 6 (Hidden Cave Location)' 1.92M (65 s), 'You Must Loot This Clothing Store' 889K, 'Cal Reveals the SECRET He Kept for 6 Years' 615K, 'SECRET BAG Unlocks a PERFECT DISGUISE' 478K, 'A BRUXA DO PANTANO' (swamp witch) 372K, 'The World Snake' 333K, DarkViperAU 'Secret Garage Stash' 233K (20 s), 'Which Santa Is Hiding?' 152K (10 s).
- Christmas Shorts are small but present: 'SECRET Christmas Item Unlocks The RAREST REWARD' 59K, 'Free Christmas Gift from Rockstar Spot' 49K (24 s).
News and community (Google News RSS 2-3 d):
- Christmas House everywhere: GamesRadar ('no snow but you can still celebrate Christmas'), TheGamer ('Time To Find The Christmas House'), Times of India, EGamersWorld, KeenGamer, Digital Boom; Dot Esports 'fans convinced of a Christmas surprise' (rumour - skipped); 'no snow update' (Mashable/OpenCritic) = no news. -> TT-049.
- Ghost cats / pet cemetery (Polygon, TheGamer, VULKK), four horses mystery (Polygon), 1010 murals -> Grotti Cheetah + free garage (GamesRadar), permanent stat boosts (Insider Gaming), Wyman's classic cars questline (The Tab), Ford Bronco/Riata restore (HotCars), Scoop containers (VICE, HotCars). All guide ideas, need footage.
- VODKA unofficial PC port taken down (PC Guide, Beebom, Notebookcheck) - not game news for our audience, skipped. 'Actor gets death threats' (Forbes) skipped. Metal songs cut (VICE) - possible news, one outlet seen.
Today:
- TT-049 GUIDE #22 'GTA 6 Secret #22: steal the Christmas boat from Key Lento 🎄' - built for 05:30 IST 25 Dec (Christmas Eve 7 PM New York) but the upload was refused (Zapier 429 x5, then 'throttled without retry'); QUEUED in queue-20261225.json for 21:30 IST 25 Dec (11 AM New York, Christmas Day) - the next run uploads it first (no retry task: creating one needs Ankush's approval in chat). Chip 'WOULD YOU STEAL IT?'. Footage: Lunity stole the Rudolph Tao (chat: 'you stole the christmas boat?', 'Happy Holidays' on the hull) and took it to sea, then a shark chased her on a dive. Facts: Gfinity + KeenGamer + games.gg agree (Sunset Drive, Key Lento, SW of Badger R&D Tower near the Fleeca; tow with a hitch; alarm, no tracker).
Edit: 17.0 s, frame 1 = candy canes + antlers on the lit boat, steps over the snowman deck, twist line 'Just don't go diving next to it' lands on the shark lunge, streamer line 'The big fish just wants... Merry Christmas' at full volume, last shot = her swimming up to the boat 1 frame before frame 1 (seamless loop, audio too).
Experiment: holiday-timed guide (Christmas Day) with a shark twist. Success = 1,500+ views at 24 h and 85%+ viewed.
- For the 25 Dec MORNING run (09:43): FIRST upload TT-049 from queue-20261225.json (check the playlist for the title first; publish 21:30 IST 25 Dec). If it is throttled again, try once more after 10 min, then leave it for the 14:43 afternoon run (after the 13:30 IST quota reset). 25 Dec has 1 slot left under the cap (05:30 IST 26 Dec counts for 26 Dec) - build + bank a guide for 05:30 IST 26 Dec. Christmas House itself has no footage yet (searched 30-day Clips tabs of ~80 streamers by title). Ideas with footage on the Mac (clips20261225): kyr_sp33dy 'shut the door so the cats can't get out' (Jason in a house full of cats - check if it is a known cat-lady location), aikobliss cemetery with a teddy bear on a grave (aiko4.mp4 - maybe the pet cemetery; Lucia body framing, crop the scenery only).

## 2026-12-23 second afternoon run (14:43 IST; Mac online) - 1 upload (05:30 IST 24 Dec)
Channel: 40,893 views, 7 subscribers (unchanged since 13:12). TT-047 goes out 21:30 IST today.
Research (Google News RSS 1-3 d): Christmas House guides (GTA BOOM, Eurogamer, Insider Gaming, Techloy), ghost cats / pet cemetery (Polygon, TheGamer, destroy all fanboys), Scoop container Vice City throwback (GAMINGbible) + 17 Scoop vehicles (HotCars), 'Rockstar has not announced a snow update' (finchannel - no news to report), Xbox network outage (WKRC/KEYE - not about the game itself, skipped), 'why no post-game' (VICE, Forbes - touches the ending, skipped as spoiler-adjacent). Tiny Arthur Morgan chihuahua (Beebom, Hold to Reset, ofzenandcomputing, Red Bull list) -> TT-048.
Today:
- TT-048 GUIDE #21 'GTA 6 Secret #21: the tiny cowboy riding a chihuahua 🤠' - 05:30 IST 24 Dec (US prime time 23 Dec) - https://youtu.be/qwBGFiob6eY. Chip 'DID YOU KNOW THIS?'. Why: animal + RDR2 nostalgia + a real-world joke (cowboy on a dog) a non-gamer gets in frame 1; dog guides did 1,000-1,600 before (jet ski dog, pet the dogs).
Edit: 13.1 s, 4 lines, frame 1 = photo-mode close-up of the dog and rider, last shot is the same camera move 1 frame before frame 1 (seamless loop), no character on screen.
Experiment: shortest guide since TT-027 (13.1 s) with a nostalgia twist line. Success = 1,500+ views at 24 h and 95%+ viewed.
For the 24 Dec morning run: ONE slot left on 24 Dec (cap). Christmas House still the top pick if any footage appears (search Clips tabs for 'christmas', 'santa', 'poodle', 'lights'); else build a bank guide (ghost cats, Scoop containers, Tommy Vercetti's grave) for 21:30 IST 24 Dec or 05:30 25 Dec.

## 2026-12-23 afternoon (fired 13:10 IST, first run after the 10-day gap; Mac online) - 1 upload (21:30 IST 23 Dec); 05:30 IST 24 Dec left empty
Channel: 40,893 views, 7 subscribers (0.17 per 1,000 views). Gap, not a stall. Days without uploads: ~10 views/day.
Last experiments (12 Dec): award news TT-045 = 1,496 / 85.6% (MISS on 1,500 by 4 views, hit on retention, best news so far); card guide TT-046 = 1,222 / 113.8% (MISS on 1,300, hit on retention - the loop works).
Retention finding: loops keep winning (TT-046 114%, TT-042 189% on few views). Today's edit: frame 1 = the orca sliding out of the truck (eye patch visible, captions moved below it), 4 steps in 15.7 s, last shot = the truck bed one frame before frame 1.
Trends (2 search.list since 16 Dec, views 23 Dec):
- 'GTA 6 Developers Didn't Expect Players to Be This Creative' 7.0M (16 s), 'The Dark Secret Behind GTA 6's Meteorites' 2.8M, 'GTA 6's Biggest Unsolved Mystery' 1.9M, 'What's Hidden Under The GTA 6 Map?' 1.7M, 'NEVER Help Rosebud Free The Orca (Secret Mission)' 1.5M (64 s) -> today's topic, 'Swap Hides A Terrifying Secret' 1.4M, 'Drunk Fisherman Can Make You Filthy Rich' 1.1M, '3 Secret Outfits' 1.1M, 'Swamp Witch Wanted to Be Young Forever' 870K, '7 Strangest Mutant Animals' 702K.
- Mystery / dark-secret framing and animals lead; short single finds still work.
News and community (Google News RSS 7 d + WebSearch):
- Orca side mission 'Sisters of the Sea' went viral (The Tab 14 Dec 'viral GTA 6 side mission'; PowerPyx walkthrough) -> TT-047.
- Christmas House in Key Lento (Insider Gaming, Gfinity, GTA BOOM 'scan it all year') -> top pick for 24 Dec, no footage yet.
- Pet Cemetery / ghost cats (VICE, Polygon), meteorites + immortality (GameSpot), Wishing Well + Christmas House (Eurogamer), Indy100 '78 best Easter eggs' -> guide ideas, need footage.
- Real news checked: 'GTA 6 still 55% of players' gaming time' (GamesIndustry.biz only - no 2nd outlet, skipped); snow = modded files (skipped); sales '60M copies / $5B' = 'reportedly' (skipped).
Today:
- TT-047 GUIDE #20 'GTA 6 Secret #20: rescue a real orca from the aquarium 🐋' - 21:30 IST 23 Dec (16:00 UTC) - https://youtu.be/zv2iwgN_Txs. Chip 'WOULD YOU DO THIS?'. Why: real animal + Free Willy hook a non-gamer gets at once, 1.5M trending Short on the same mission, animals = our best topic group.
- 05:30 IST 24 Dec: EMPTY. Nothing else passed (19 clips checked, see log.md); no bank.
Experiment: twist-tease ending ('Just don't stay for what it does next.') on an animal guide. Success = 1,500+ views at 24 h, 85%+ viewed and at least 1 comment.
For the 24 Dec morning run: build the Christmas House guide if any footage turns up (search streamers who play near Key Lento / Jason's first house; try the GTA VI 24 h page again), schedule it 17:30-21:30 IST 24 Dec (Christmas Eve morning in the US).

## 2026-12-12 afternoon (14:43 IST run, fired ~15:55 IST; Mac online) - 2 uploads (21:30 IST 12 Dec + 05:30 IST 13 Dec) under the 4 Dec 2-per-IST-day cap; NO runs on 10-11 Dec
Channel: viewCount 37,988 (+2,486 since the 9 Dec afternoon run, ~3 days). Subscribers 6 (0.16 per 1,000 views). Not stalled by the rule, but nothing went out for ~58 h; days without a new video get ~50 views (7 Dec: 54), so every missed run costs ~1,000 views.
Yesterday's experiments: TT-044 radio mystery news (success = 1,500+ at 24 h, 80%+ viewed) -> 1,161 views, 79.98% viewed = MISS on views, hit on retention. TT-043 Samsung TV access news (success = 1,300+) -> 13 views = FAIL (no first push at all; 'tech access' news does not interest our Shorts audience). TT-041 patch news 84.1% viewed, TT-042 dog guide 122.5% (loop) = best retention lately.
Retention (analytics 5-12 Dec): dog guide 122.5%, polar bear 95.0%, patch news 84.1%, radio news 80.0%, Metacritic news 79.5%, album news 62.1%. Loop endings keep winning.
Trends (2 search.list, Shorts since 9 Dec, views 12 Dec):
- 'Best Scoop Containers in GTA6' 1.26M (96 s), '3 Weird Ways to Get Secret Rewards' 697K (39 s), 'Tommy Vercetti's Grave - GTA VI Easter Egg' 630K (21 s, nostalgia), 'Creepiest Secret: The Man You Can't Kill' 503K, '5 Hidden Item Locations' 413K, 'Capri Cops Secret Cage House' 245K, '99% Missed This Detail' 255K (8 s), '2 Hidden Combat Shortcuts' 193K (13 s), 'Sea monster' 126K.
- Loot/item locations + nostalgia eggs lead; very short single finds (8-21 s) still reach 200-600K.
News and community (Google News RSS 2-3 d + WebSearch):
- REAL NEWS: GTA 6 won Game of the Year at The Game Awards (10 Dec), 8 of 9 nominations (Wccftech https://wccftech.com/grand-theft-auto-vi-wins-goty-tga-2026-most-awarded-game/ + New Game Network https://www.newgamenetwork.com/gta-vi-game-of-year/ ; Guardian, Variety, NBC, Polygon, IGN headlines). Record claim disputed (Forbes, GameSpot asterisk) -> left out. -> TT-045.
- Pink 'Barbie' house / Harold Toye card (Gfinity 7-9 Dec; Beebom + Noobfeed card guides; 'A CASA DA BARBIE escondida no GTA 6' Short) -> TT-046 with Fuzhpuzy footage.
- How-to demand from big outlets: DSLR camera (Polygon), Dog Island (Mashable), ghost girl (Radio Times), secret anime car (IGN India), Peewees billboards prize (VICE), Scarface + Mario & Luigi eggs (Insider Gaming), Ghostbusters car + Pet Cemetery + Fountain of Youth (Eurogamer). All need footage.
- New infinite money glitch after the 8 Dec patch (ScreenRant, VICE, DualShockers) - skipped (exploit, may be patched). Leak recap / PC release / GTA Online timing - skipped (rumour).
Today:
- TT-045 NEWS "GTA 6 just won Game of the Year 🏆" - 21:30 IST 12 Dec (16:00 UTC) - https://youtu.be/Tov84MBbeCk. 16.4 s: drawbridge jump (frame 1) -> landing with the skyline -> Elina highway -> cones -> causeway run-up that loops into the jump. Chip 'DID YOU WATCH IT?'.
- TT-046 GUIDE #19 "GTA 6 Secret #19: the all-pink garage hiding a rare card 🦩" - 05:30 IST 13 Dec (00:00 UTC) - https://youtu.be/wh01yhA47Qo. 14.8 s: card in hand (frame 1) -> pink car fins / car / flamingos -> card flip -> card rising loops into frame 1. Chip 'FOUND IT YET?'. Crops keep the character out (body-framing rule).
Experiment: award news with the biggest non-gamer hook so far (Game of the Year). Success = 1,500+ at 24 h and 80%+ viewed. Guide #19 tests a collectible/card topic with a card-in-hand payoff frame: success = 1,300+ at 24 h, 85%+ viewed.
Next guide ideas with fresh demand: Tommy Vercetti's grave (630K), Scoop containers (1.26M), exploding whale (facts ready), Paul Walker Eclipse garage (facts ready).

## 2026-12-09 afternoon (14:43 IST run, on time; Mac online) - 1 upload (05:30 IST 10 Dec) under the 4 Dec 2-per-IST-day cap
Channel: viewCount 35,502 (channel total not refreshed since the morning read). Subscribers 5 (0.14 per 1,000 views). Not stalled. TT-042 dog guide 1,142 at ~15 h (on the guide curve, below the 1,500 target), TT-041 patch news 1,300 at ~23 h.
Yesterday's experiments: TT-041 patch news -> SUCCESS (1,300 at 24 h). TT-042 emotional-reaction guide (target 1,500+ at 24 h) -> 1,142 at ~15 h, likely MISS on views (judge % viewed when the analytics row lands).
Retention (analytics 2-9 Dec): Metacritic news 79.7%, polar bear 92.2%, cow 69.2%, album news 62.2%, palm 121.5% and alien 153% (loops). No rows yet for TT-041/042.
Trends (2 search.list since 7 Dec, views 9 Dec):
- Long 'secret' compilations dominate: 'Hidden Secrets Found On GTA 6 Part 8' 3.98M (60 s) + 'Part 9' 275K, '3 Secret Bulletproof Cars You Missed' 1.13M (2:08), 'I Tested GTA 5's secret trick in GTA 6' 919K (74 s), 'SECRET Cutscenes If You Fail the Prologue' 504K (80 s), 'The secret to the shooting range' 497K (61 s).
- Short winners: '3 Hidden Fighting Moves' 431K (13 s), 'Hidden Car Controls' 169K (10 s), 'GTA V Legends saying goodbye' egg 112K (14 s), sunken treasure ship 291K (29 s).
- RADIO MYSTERY is hot: BTwomey 'THERE IS A HIDDEN MESSAGE IN A SONG ON GTA 6' 706K in 2 days (2:42) + 'Hollow Earth mystery' follow-up 58K -> TT-044.
News and community (Google News RSS 1-2 d + WebSearch):
- Hidden voice in 'Rhythm of the Night' (Michael Bibi) on CircoLoco Records Radio: town you should not see, lighthouse burning at sea, city under the grass; YouTuber P0LTERGEIST isolated the vocals; unsolved. EW https://www.aol.com/articles/gta-vi-players-discover-creepy-180945000.html , GAMINGbible https://www.gamingbible.com/news/gta-6-hidden-radio-message-mysterious-town-easter-egg-918850-20261208 , Notebookcheck https://www.notebookcheck.net/GTA-6-Mysterious-radio-message-sparks-search-for-hidden-city.1471621.0.html (+ Polygon, IGN, NME, GameSpot headlines). Left out: the timestamp (1:48 vs 'near the end'), the laugh (EW only), the theories (Tenebrae Lux, Dalton Island, Grassrivers). -> TT-044.
- Guard dogs can be distracted with a treat instead of shot (GamePro.de, GameTyrant, Shazoo 2 Dec; Lifehacker 'Strategic Dog Treats') - follow-up to the #18 dog guide; needs footage.
- 'Gliding Man' alien conspiracy (IGN, GAMINGbible) - next mystery Short once footage fits.
- GTA 6 tops the 2027 BAFTA Games Awards longlist with 12 nods (Variety) - needs a 2nd outlet. The Game Awards 2026 show is due this week (GTA 6 nominated for GOTY, abc7ny) - if it wins, that is same-day news for the next run.
- Skipped: GTA 6 Online cost (rumour), PC 'rumors' (PCMag), Diddy mission (VICE; controversy + story).
Today:
- TT-044 NEWS (mystery) "GTA 6 just hid a creepy voice inside a radio song 📻" - 05:30 IST 10 Dec (00:00 UTC) - https://youtu.be/hqakRQ9xLdA. 17.4 s: seaplane gliding over a dark stormy lake (frame 1) -> reeds -> marsh walk past the wreck -> back over the lake, which runs into frame 1 (seamless loop). Captions at cap_y 0.52 (plane in the lower third). Question chip 'DID YOU HEAR THIS?' (no emoji).
- Bank: no guide footage passed (10 clips checked, see log).
Experiment: unsolved-mystery news (non-gamer hook: a creepy voice hidden in a song) at US prime time. Success = 1,500+ at 24 h (beats the news average ~1,200) and 80%+ viewed.

## 2026-12-09 morning (09:43 IST run, fired ~12:48 IST; Mac online) - run as the MORNING run (it is the 09:43 firing), 1 upload under the 4 Dec 2-per-IST-day cap (05:30 TT-042 already counts for 9 Dec)
Channel: viewCount 35,502 at ~12:50 IST (34,159 at the 8 Dec afternoon run ~18:30 IST = +1,343 in ~18 h - faster than 6-8 Dec's ~765/day). Subscribers 5 (0.14 per 1,000 views). Not stalled.
Shorts now: TT-027 Easter egg 2,625, TT-031 birds 1,779, TT-041 patch news 1,298 (~15 h), TT-040 Metacritic news 1,269, TT-039 album news 1,112, TT-042 pet the dogs 1,103 (~7 h), TT-037 cow 1,036, TT-036 palm 1,020, TT-035 alien 651, TT-038 polar bear 441.
Yesterday's experiments: TT-041 patch news (success = news at guide level) 1,298 at ~15 h -> SUCCESS (news now 5 for 5 at ~1,000-1,300). TT-042 dog guide (success = 1,500+ at 24 h, 75%+ viewed) 1,103 at ~7 h -> on track, judge at 24 h in the afternoon run.
Retention (analytics 2-9 Dec): Metacritic news 79.7% (best news so far: ranking hook + loop), polar bear 92.2%, cow 69.2%, album news 62.2%; loops still >100% (alien 153%, palm 122%).
Trends (1 search.list 'gta 6 secret' since 6 Dec): 'Hidden Secrets Part 8' (numbered series), '5 Secrets & Easter Eggs You Didn't Know', '3 Secret Bulletproof Cars You Missed', 'Hidden Cave Beneath the Map', 'Red Hulk Easter Egg', 'SECRET cutscenes if you fail the prologue', 'Sunken Treasure Ship', 'HIDDEN Lucia outfit 99% miss'. Lists + 'you missed' shapes keep leading.
News and community (Google News RSS 1-2 d):
- REAL NEWS (8 Dec): GTA 6 streams on select Samsung smart TVs (2021+) via the Xbox app / Xbox Cloud Gaming, no console; Bluetooth controller; own the game; GTA 5 + RDR2 also added. Xbox Wire https://news.xbox.com/en-us/2026/12/08/grand-theft-auto-6-xbox-cloud-samsung-tvs-gta/ + Samsung Newsroom + The Verge, IGN, CNET, Kotaku, Windows Central, PCMag headlines; SamMobile (Oct) on 2020 TVs losing support backs the 2021+ line. Left out: free-with-ads / pay-as-you-go details (official page only). -> TT-043.
- 'Gliding Man' alien/abduction conspiracy (IGN, GAMINGbible 'two days hunting', Gfinity clues) - mystery hook for a community Short once footage exists.
- Rita the Psychic fortune teller (VICE how-to) + GameSpot fortune teller (4-5 Dec) = 2 sources now for the fortune-teller guide idea; needs footage.
- Radio message mystery continues (Polygon 'biggest secret yet', EW, NME, GameSpot 'Rhythm of the Night') - still no agreed answer.
- Bulletproof cars (Polygon how-to + 944K '3 Secret Bulletproof Cars' Short) and 'how to unlock hurricanes' (Rock Paper Shotgun) = search demand; need footage + a 2nd source.
- Skipped: 'GTA 6 Online' cost/launch (rumour), PC release (unconfirmed), Diddy mission story (VICE; story + controversy), satanic ritual egg (violence).
Twitch scouted: GTA VI 24 h (16 shown). Downloaded 4 in clips20261209. Dropped: andersonjph PS5-controller DoorDash (dark indoor, likely story cutscene), Joe_Bartolozzi new car (NPC lying on the ground at 9-12 s), muvaellaivy after 6 s (body framing).
Today:
- TT-043 NEWS "GTA 6 just came to Samsung TVs - no console needed 📺" - 21:30 IST 9 Dec (16:00 UTC) - https://youtu.be/e6Z9U3L98bg. 15.8 s: MissMikkaa jet over turquoise water (frame 1) -> jet takeoff (2021+ line) -> muvaellaivy rain drive (controller line) -> jet roll that runs into frame 1 (seamless loop). Streamer audio muted, music.py bed seed 31, cap_y 0.80 (captions under the jet).
- 05:30 IST 10 Dec left for the afternoon run (cap: 2 per IST day - TT-042 05:30 + TT-043 21:30 = 2 for 9 Dec).
Experiment: 'you can now play it on X' access news with a non-gamer hook (TV, no console). Success = 1,300+ at 24 h (beats TT-041) and 75%+ viewed.

## 2026-12-08 afternoon (14:43 IST run, fired ~18:27 IST; Mac online, on battery 54%) - no 7 Dec runs and no 8 Dec morning run happened
Channel: viewCount 34,159 at ~18:30 IST (32,630 at the 6 Dec afternoon run = +1,529 in ~2 days, ~765/day - slowing). Subscribers 5 (0.15 per 1,000 views). Not stalled (TT-040 1,265 at ~45 h). Nothing was published on 7 Dec (no runs).
Shorts now: TT-027 Easter egg 2,625, TT-031 birds 1,778, TT-024 gator 1,491, TT-025 Bugatti 1,380, TT-040 Metacritic news 1,265, TT-034 VC portal 1,265, TT-033 ghost 1,254, TT-029 music news 1,212, TT-022 Bigfoot 1,208, TT-039 album news 1,112, TT-037 cow 1,035, TT-036 palm 1,016, TT-038 polar bear 435, LONG-004 2.
Yesterday's experiment (TT-040 ranking news with a non-gamer hook, success = 1,200+ at 24 h and 70%+ viewed): 1,265 at ~45 h -> SUCCESS on views (no % row yet). News Shorts are now 4 for 4 at ~1,000-1,265.
Retention (analytics 1-8 Dec): VC portal 87.1%, polar bear 91.6%, ghost 72.4%, cow 69.2%, album news 61.4%; loops push past 100% (alien 152.7%, palm 121.8%). PLAYLIST/RELATED still ~0.
Trends (search.list Shorts since 5 Dec, 2 calls, views 8 Dec):
- Long 60 s 'secret' compilations lead now: 'Hidden Secrets Found On GTA 6 Part 8' 3.67M (numbered series, 60 s), 'Seriously Creepy Snake Secrets' 2.48M, 'Bandeira Secreta' 1.31M, '5 Secrets & Easter Eggs You Didn't Know' 1.11M (62 s), '3 Secret Bulletproof Cars' 944K. Short single finds still work: 'Most Insane Detail You Missed' 723K (25 s), 'Hidden Cave Beneath the Map' 762K (31 s), 'Red Hulk Easter Egg' 437K (27 s), DarkViperAU underwater egg 127K (14 s).
- Easter-egg winners: RDR2 princess 388K, Super Mario 326K, Lance Vance 238K, sunken treasure ship 176K, drain-the-lake (PT) 196K.
News and community (Google News RSS 2-3 d + WebSearch):
- REAL NEWS: GTA 6 update 1.003.001 / Rockstar 930.087.001 out 8 Dec on PS5 + Xbox: 3 mission blockers fixed, autosaves improved, wanted levels applied correctly, heat haze, LOD pop-in, merged/invisible player models, stuck in Joey's Mod Shop, phone clipping (Kotaku https://kotaku.com/stuck-in-a-broken-gta-6-mission-latest-patch-fix-rockstar-grand-theft-auto-2001006155 + GamesRadar https://www.gamesradar.com/games/grand-theft-auto/gta-6-update-patch-notes/). Left out: download size (sources differ), money glitch (Insider Gaming 'patched, it seems' vs GamesRadar 'still unpatched'), mission names. -> TT-041.
- Mysterious radio message / hidden mystery in a song (IGN, NME, Notebookcheck, Diario AS) - players hunting an undiscovered secret; good non-gamer mystery hook for a later news/community Short once 2 outlets agree on what the message says.
- Kalaga Reservoir drain -> Patriarch DRX pistol + bucket hat + meteorite (GameSpot + holdtoreset agree on the dam control room lever, set LOW, sleep ~6-7 in-game days). Still needs footage (the PatStaresAt 'waterfall' clip is night + too dark).
- Skipped: 'GTA 6 ~60 million sales / $5B' (TweakTown - estimate, not official), illegal PC port (piracy), Taiwan flag story (politics).
Twitch scouted: GTA VI 7 d (97 clips) + 24 h (71). Downloaded 8 clips in clips20261208. Dropped: PatStaresAt waterfall (night, dark, swearing), NickEh30 'vacuumed up' (cheat + wasted, unclear), MissMikkaa heli switch (missiles at a helicopter).
Today:
- TT-041 NEWS (patch) "GTA 6 just got a new update that fixes stuck missions 🔧" - 21:30 IST 8 Dec (16:00 UTC) - https://youtu.be/_7Iu_DVdO3U. 16.1 s: Stormfall33 drawbridge jump (frame 1) -> Maximilian_DOOD sunny highway (heat haze line) -> MissMikkaa police roadblock flip (wanted levels line) -> Stormfall33 bridge approach that loops into frame 1. Streamer audio muted, music.py bed seed 23.
- TT-042 GUIDE #18 "GTA 6 Secret #18: how to pet the dogs 🐶" - 05:30 IST 9 Dec (00:00 UTC) - https://youtu.be/A8NjpdBTw84. 17.7 s, fanfan (Jason pets the dog Arugula; she cries) - game-only crop + her facecam as a small inset, payoff-first (petting), steps with the on-screen PET prompt, her 'Oh my god' at full volume, ends on Jason standing by the dog -> loops into the petting. Wholesome non-gamer hook.
- 2 uploads this run (21:30 8 Dec + 05:30 9 Dec). If the 4 Dec 2-per-IST-day cap still holds, the 9 Dec morning run should schedule at most 1 (05:30 counts for 9 Dec).
Experiment: emotional streamer reaction as the 'twist' of a how-to guide (wholesome animal topic, facecam inset). Success = 1,500+ views at 24 h (beats the guide plateau) and 75%+ viewed.
Next guide ideas with fresh demand: Kalaga Reservoir drain (needs daylight footage of the dam or the dry lake bed), hidden cave beneath the map (762K Short; find facts), sunken treasure ship, radio-message mystery (news), exploding whale (facts ready 5 Dec, needs footage).

## 2026-12-06 afternoon (14:43 IST run, scheduled; Mac online) - SUNDAY = long-video day, long video SKIPPED (see below)
Channel: viewCount 32,630 at ~14:45 IST (31,164 at the 5 Dec afternoon run = +1,466 in ~24 h - up from +812 the day before). Subscribers 5 (0.15 per 1,000 views). Not stalled. No 6 Dec morning run happened (no upload, no tracking).
Shorts now: TT-027 real Easter egg 2,621, TT-031 birds 1,776, TT-034 VC portal 1,265, TT-033 ghost 1,230, TT-039 music news 1,074 (~23 h), TT-032 jet 1,040, TT-037 cow 1,034, TT-036 palm 1,006, TT-035 alien 652, TT-038 polar bear 386 (recovered from 103 at 17 h, still far below the curve), LONG-004 2.
Yesterday's experiment (official music news #2, success = 800+ at 24 h and 70%+ viewed): 1,074 at ~23 h -> SUCCESS on views (no % viewed row yet). News Shorts now 3 for 3 near the guide level (1,212 / 1,006 / 1,074).
Retention (analytics 29 Nov-6 Dec): VC portal 86.9%, TMNT 77.1%, birds 75.9%, ghost 71.6%, cow 69.3%, parachute 68.9%, music-history news 62.7%. Loops push past 100%: alien 153%, palm news 122%, jet 118%, Easter egg 108%. Short + loop still wins.
Traffic 29 Nov-6 Dec: SHORTS 13,040, YT_SEARCH 750, YT_OTHER_PAGE 166, EXT_URL 90, RELATED_VIDEO 12, PLAYLIST 3. The long video and playlist still feed almost nothing.
Trends (search.list Shorts since 3 Dec, views not pulled - 2 calls only):
- Top 'gta 6 secret' Shorts: Hidden American Flag egg, 'Hidden Secrets Part 7' (numbered series), '6 SECRET Legendary Item Locations', '4 Secret Legendary Locations & $91,000', Secret Final Boss, 'NEW BEST LOOT SPOT', '5 Secret Gold Cars You Can Steal', 'Secret Garage Makes Millions'. Money/loot locations + numbered lists keep leading.
- 'gta 6 easter egg': Super Mario egg (DarkViperAU's own channel), exploding whale (Hungarian channel, 2 Shorts), Red Hulk secret loot, Breaking Bad pizza egg, RDR2 princess / Arthur Morgan eggs, Pennywise, DOOM-style satanic ritual, 'President & White House' egg (ZacCoxTV).
News and community (Google News RSS 1-2 d + WebSearch):
- REAL NEWS: Zelda: Ocarina of Time (1998) is back at No. 1 on Metacritic's all-time list, GTA 6 now No. 2, both still show 99 (Men's Journal 5 Dec, CBR 5 Dec, playstationinfo.de 5 Dec, pro-gamer.gg). Men's Journal says a late Cubed3 8/10 review pushed it down; playstationinfo says the cause is not confirmed -> cause left out. -> TT-040.
- Players draining the Kalaga Reservoir to find the Patriarch DRX pistol at the bottom (viral X post in Google News; Dexerto + gtaboss wikis have the pistol) - guide idea, needs footage + 2 sources on the drain steps.
- Forbes 'You have a secret private jet and speedboat', TVLine/IMDb 'Jason Sudeikis has a secret role', GameSpot underwater Burg facilities + Four Horses monument puzzle, VICE 1010 murals -> secret Grotti Cheetah, Insider Gaming permanent stat boosts. All need footage.
- Skipped: 'GTA 6 snow' clips (Insider Gaming, Khelnow) - modded/datamined and unconfirmed = rumour; 'GTA 6 Online $40' (leak); PC release 'confirmed' (DMCA reading, unconfirmed); satanic ritual egg (human sacrifice - violence).
Twitch scouted: GTA VI 24 h (~80 clips) + 7 d (97), Clips tabs of DarkViperAU, sophiesnazz, Aryssa614. Downloaded 11 clips in clips20261206. Dropped: DarkViperAU 'GTA SA Reference' (Lucia fails to follow the train - 'damn train' nod to San Andreas, but it is the story mission Crosstown Traffic -> spoiler rule), DarkViperAU devil/alien egg hunt (weapon locker + map only), Nixstah 'secret mechanic' (store robbery, gun at clerks), sophiesnazz (tank, people on the ground), Max_Fewtrell bridge flip (night, dark), Lucah (VTuber, other game), Aryssa 'DID YOU FIND THE REINDEER?' (no reindeer facts on any guide site).
Today:
- TT-040 NEWS (Metacritic) "GTA 6 just lost its 'best game ever' crown 👑" - 21:30 IST 6 Dec (16:00 UTC) - https://youtu.be/gZMGlAkuNJU. 15.2 s, 1080x1920 60 fps: Elina's orange supercar (frame 1) -> erobb221 purple car drift under the overpass -> Elina on the highway into Vice City, which loops into frame 1. Streamer audio muted, music.py bed. Non-gamer hook (greatest game ever vs a 1998 classic).
- Second slot (05:30 IST) left EMPTY: no guide footage passed and the bank is empty. 1 upload today (in line with Ankush's 4 Dec 2-per-day cap).
- LONG VIDEO SKIPPED this Sunday: LONG-004 has 2 views in 5 days, PLAYLIST + RELATED_VIDEO = 15 views in a week, and a new '#1-#17' would repeat 14 of LONG-004's 17 secrets. Rebuild when there are 8+ new secrets or when LONG-004 shows traffic. Asked Ankush in the report.
Experiment: rivalry/ranking news with a non-gamer hook (GTA 6 vs a 1998 classic). Success = 1,200+ views at 24 h (beats TT-039) and 70%+ viewed.

## 2026-12-05 afternoon (14:43 IST run, scheduled; Mac online, battery 21% -> 15%, unplugged)
Channel: viewCount 31,164 (+812 in ~24 h, +151 since the morning run). Subscribers 5 (0.16 per 1,000 views). Stall rule not met, but the trend is down: ~800/day vs ~2,200/day on 2-4 Dec. TT-038 polar bear #17 = 103 views at ~17 h -> experiment FAILED (13 s viral-news guide got no first push).
Retention (analytics to ~3 Dec): VC portal #14 86.9%, Thrax 83.1%, Porsche 82.3%, birds 75.8%, ghost 71.1%, cow 68.9%, parachute 69.3%, Gary 56.4%. Traffic 28 Nov-5 Dec: SHORTS 16,593, YT_SEARCH 1,089 (2nd source), RELATED_VIDEO 10, PLAYLIST 5 (long video + playlist still not feeding).
Trends (search.list Shorts since 2 Dec, views 5 Dec):
- 'Find This Hidden American Flag Easter Egg' 2.23M (27 s) + copies 58K; 'SECRET Monster Truck' 874K; 'Someone is stalking us' 467K; 'Secret Final Boss' 317K (21 s); 'Hidden $130K Treasure' 253K; 'go to HELL secret boss' 220K.
- Exploding whale demand proven: 'GTA 6's Exploding Whale Has a Surprise Inside' 102K (11 s), Hungarian copy 76K (28 s). Mushroom permanent stamina 103K (drugs - skip). Red Hulk secret ending 80K (side mission ending - check spoilers).
News and community (Google News RSS 1-2 d + WebSearch):
- REAL NEWS: Vice City Dreamin' album, CircoLoco Records Radio songs, streaming March 2027 (Rockstar Newswire 4 Dec; Polygon; Console & PC Gaming) -> TT-039.
- How-to demand: Fortune Teller who knows your secrets (GameSpot), Black Cat + Pet Cemetery mystery (GameSpot), Gang Panther unique animal (VGC), Giant Crab mission (VGC), Kraken easter egg (Dexerto wiki, xboxplay, noobfeed), Frampton Islands bunker code (VGC), Jason's Ganado car + garage free (Mobalytics), Illegal Operations locations (Insider Gaming), all gold vehicles (GameSpot). No streamer footage for any of them.
- Skipped: PC-release 'confirmed' headlines (PCMag via a DMCA complaint; IBTimes/Techloy say unconfirmed - rumour, not news), endings guides (spoilers), DC crime spree (real crime).
Twitch scouted: GTA VI 24 h (64 clips) + 7 d (161), Clips tabs of cohhcarnage, dansgaming, stormfall33, missmikkaa. Opened 20 clips in clips20261205b, all dropped: Loserfruit 'premonition' (Lucia with baby Tomas, story), Fuzhpuzy Simpsons TV (sexual cartoon), MissMikkaa 'actual easter egg' (TV-tower egg = our #9 topic), Moosebrother Mile Zero (soldiers shoot, wasted, no jet), DarkViperAU 'Obama' (dark photo, political), Swagg 'immortal' (sniping a person), Jill (body framing), Cohh bike (dark crash), MissMikkaa 'Good kitty' (white tiger in a heist mission, failed), Stormfall 'mysteries' (body framing, mission), lizard/bomb/friend (other games), Dans 'thief trap' (Thief), Lilypichu (VTuber).
Today:
- TT-039 NEWS (music) "GTA 6 just turned its club radio into an album 🎧" - 21:30 IST 5 Dec (16:00 UTC) - https://youtu.be/1cIImOo8rlQ. 16 s: club wide shots (Joe_Bartolozzi, 16:9 over blurred fill, performers tiny) -> Vice City drive (Stormfall33) -> crowd -> stage beams loop back to frame 1; original synth bed, streamer audio muted.
- 05:30 IST left EMPTY: no guide topic had footage. Next run: look for whale / kraken / gang panther / fortune teller footage first (search streamer Clips tabs for 'whale', 'beach', 'squid', 'panther', 'fortune').
Experiment: official music news #2 (TT-029 Billboard No.1 got 1,210). Success = 800+ views at 24 h and 70%+ viewed (16 s, loop).

## 2026-12-05 morning (09:43 IST run fired late at 12:44 IST; treated as the MORNING run because the 14:43 run is the afternoon run; Mac online)
Channel: viewCount 31,013 at ~12:45 IST (30,352 at the 4 Dec 15:25 run = +661 in ~21 h - slowest day so far). Subscribers 5 (0.16 per 1,000 views). Stall rule not met (cow #16 1,028, palm 1,004), but WARNING: TT-038 polar bear #17 has only 85 views ~15 h after going public (every earlier guide had ~1,000 within hours). The first push did not come. Judge at 24 h in the afternoon run.
Retention (analytics to ~3 Dec): VC portal #14 86.9% (payoff-first works), Thrax 83.1%, ghost #13 71.1%, cow #16 68.9%, birds #11 75.8%, Gary 56.4%. Real Easter egg 108% (loops). Payoff-first + loop still the best edit.
Trends (search.list Shorts since 2 Dec, views 5 Dec):
- 'Find This Hidden American Flag Easter Egg' 2.23M (27 s), 'Can I Find Aliens and Travel to Space' 2.10M (3 min), '5 Secret Legendary Locations' 1.35M, '6 SECRET Legendary Item Locations' 1.27M, 'Hidden Secrets Part 6' 989K, 'Favorite Hidden Controls' 988K (11 s), monster truck 869K, immortal NPC 671K, 'Someone is stalking us' 456K, '3 secret side missions' 442K, secret final boss 309K (21 s), 'go to HELL - secret boss fight' 197K.
- Google News 1-2 d: GameSpot 'Fortune Teller who knows all your secrets', GameSpot 'Black Cat and Pet Cemetery mystery', GameSpot 'Scarface easter egg', Eurogamer 'Bonnie and Clyde easter egg', Mobalytics 'Satan fight easter egg', VGC 'Gang Panther unique animal', Mashable 'actor asks fans to find him' (Guy A. Fortt, Dexerto 23 Nov - not fresh), PCMag birdwatching (our #11 topic), IGN '11 MORE things you didn't know'.
- Reddit-via-news: X post 'swim beyond the map boundaries - international waters' (GameSpot-style roundup), exploding whale easter egg (gtaboom + xboxplay.games guides).
Twitch scouted: GTA VI 24 h + 7 d + 30 d, Clips tabs of cohhcarnage, aryssa614, typicalgamer, lirik, ohnepixel, catsen, vinesauce, samwitch, dansgaming. The category is quieter (24 h page ~45 clips). Downloaded + checked 10 clips in clips20261205: none passed (Vinesauce 'Alien Doggo' = alien frenchie but dark + body framing; DansGaming bear = same polar bear as #17; Dans 'Julia's card' = strip-club dancer card - sexualised; MissMikkaa tunnel chase = unknown mission, maybe story; Aryssa clips = body framing; Cohh bike crash, Vinesauce rock dog / glitch = no payoff).
Decision: no Short scheduled this run - nothing passed and the bank is empty (17:30 and 19:30 left empty). The afternoon run should look for footage of the exploding whale (facts verified below) first.
Next guide ready to build when footage exists: EXPLODING WHALE (non-gamer hook: real 1970 Oregon whale explosion). Facts agree 5 Dec (gtaboom + xboxplay.games): beach southwest of Port Gellhorn Raceway (gtaboom: northern tip of the beach north of Capri, South Kelly County; no map icon), just walk up to it - no button, it bursts as you get close (shooting or ramming also works per gtaboom only), loot flies out incl. a meteorite collectible and a wheelchair. Leave out: cocaine (contraband), exact $ values (one source).
Experiment carried over: TT-038 = shortest guide (13.1 s) on a viral-news topic. Early read: FAILED (85 views at ~15 h). Hypothesis: the culture-war polar-bear topic or the HasanAbi face got it held back; keep guides on neutral secrets.

## 2026-12-04 afternoon (15:22 IST run, scheduled; Mac online, 99% battery)
NEW RULE (Ankush, 4 Dec): max 2 uploads per IST day across both runs, to cut usage. So: morning run = research + build + bank (upload only if the afternoon run would have nothing); afternoon run = schedule the best 1-2 (21:30 IST and 05:30 IST, the two best US slots so far). Keep runs lean (2 search.list, few screenshots).
Channel: viewCount 30,352 (+4,777 since 25,575 on 2 Dec morning; ~2,200/day). Subscribers 5 (0.16 per 1,000 views - still the bottleneck). Not stalled. Runs on 2 Dec afternoon (palm news + cow #16, untracked), 3 Dec and 4 Dec morning left no tracking.
Shorts (24 h+): guide median ~1,160; best TT-027 real Easter egg 2,621, TT-031 birdwatching 1,763. Newest: palm news 964, cow #16 925 (~34 h), alien #15 628 (~46 h, below the guide curve - the sequel hook did NOT beat new secrets; experiment failed).
Trends (search.list Shorts since 1 Dec, views 4 Dec):
- '4 Secret Legendary Weapon Locations in GTA 6' 4.0M (85 s), '5 Secret Legendary Locations' 1.15M, 'Find This Hidden American Flag Easter Egg' 1.25M (27 s), 'GTA 6 Has a SECRET Monster Truck!' 817K (29 s), '4 Creepy Underwater Secrets' 789K, 'Favorite Hidden Controls' 785K (11 s), 'Rarest Watches' 669K (16 s), 'Hidden Secrets Found Part 6' 498K. Numbered lists (3-6 secrets) and locations of rare items win now.
- Google News (RSS 1-2 d): Giant Crab easter egg guide (Mobalytics), GTA 3's iconic car returns as a trophy (IGN), Hyde Island SAW quest (VICE), Tenebrae Lux secret ending (Kotaku - spoiler, skip), first patch 1.003 fixes (Mashable, Press Start), Take-Two DMCA wave vs PC ports (TechPowerUp). Polar bear event is a culture-war topic (IBTimes UK: 3.1M-view X clip) -> TT-038.
Today:
- TT-038 GUIDE (animals) "GTA 6 Secret #17: free the polar bear locked in a truck" - 21:30 IST 4 Dec - https://youtu.be/riTlx2oCHc4. 13.1 s (our shortest guide), frame 1 = the bear among protesters, loops.
- 05:30 slot empty: no second topic with clean footage.
Experiment: shortest guide yet (13.1 s) with a viral-news topic. Success = 1,500+ views at 24 h and 80%+ viewed.
Next idea to try: a numbered countdown Short ('3 GTA 6 secrets ...') built from our own guide clips - matches the top trend shape and needs no new footage.

## 2026-12-02 morning (09:44 IST run, scheduled; Mac online, on AC, 100%)
Channel: viewCount 25,575 at ~09:50 IST (23,764 at the 1 Dec afternoon run = +1,811 in ~19 h). Subscribers 5 (0.20 per 1,000 views). Not stalled.
Shorts now: TT-027 real Easter egg 2,605, TT-031 birdwatching 1,727, TT-025 Bugatti 1,373, TT-024 Gary 1,276, TT-034 VC portal 1,244 (~14 h), TT-022 Bigfoot 1,206, TT-029 news 1,205, TT-026 Porsche 1,151, TT-023 SOS 1,134, TT-033 ghost lady 1,112 (~16 h), TT-032 jet 1,034, TT-030 parachute 1,028, TT-028 TMNT 998, TT-021 dog 992. LONG-004 (public since 23:30 IST) 1 view.
Retention: analytics rows still lag (to ~29 Nov): real Easter egg 85.1%, Bugatti 83.2%, Porsche 82.2%, SOS 95.5%, TMNT 78.4%, dog 67.7%, Bigfoot 63.6%, Gary 54.8%. No rows yet for #10-#14, so yesterday's payoff-first 16 s edits cannot be judged on % viewed yet.
Yesterday's experiments: payoff-first 16 s guides (#13 ghost 1,112 at ~16 h, #14 VC portal 1,244 at ~14 h) = on the normal guide curve, judge at 24 h. Long video: 1 view in ~10 h (no push yet; judge in 7 days).
Trends (search.list Shorts since 29-30 Nov, views ~10:00 IST):
- "Hidden Secrets Found On GTA 6 Part 5" 1.91M (57 s) - numbered secret series is the top format; ours is the same idea.
- Location how-tos keep winning: Hidden Vice City car 803K, 3 legendary gun locations 387K, secret Ferrari spawn 214K, motorcycle hidden in a tree 108K (30 s), giant anaconda 83K (23 s), fishing easter egg 95K.
- Michael/Trevor/Franklin nostalgia: houses challenge 2.72M (earlier), 'secret door' 79K.
News and community (Google News RSS 1-2 d + WebSearch):
- Alien abduction -> egg dream (VICE 29 Nov, GamesRadar upd. 27 Nov, Into Indie Games 25 Nov) + catsen clip 'THE ALIEN EGGS ARE HATCHING???' 16 h old -> TT-035.
- Alien rescue (sequel: South Point Airfield south of Hamlet, dream keypad code, milk into the machine, UFO takes the alien, permanent max Health/Stamina/Focus) - gta6info wiki + Into Indie Games agree; GameSpot's 'permanent buffs' guide shows demand. No rescue footage found -> banked idea.
- Steal a fighter jet at Mile Zero Air Station (BGR 18 Nov + Destructoid: ram the main gate, hangars, P-996 Lazer, instant 5 stars per BGR) -> banked idea, no footage.
- Cheats: 61 cheats, unlocked after the story, entered on the phone, disable trophies + saving (TweakTown + Mobalytics) -> banked idea, no clean footage (NickEh30's 'IAA Black Site' clip may be a story mission - skipped).
- Real news not built: new first-person glitch found <24 h after patch 1.003 (IGN, Eurogamer, Kotaku, Indy100), PC-port DMCA takedown (XDA), Ironman race in GTA 6 (PC Gamer), first nonlethal run (Polygon). Skipped: Killer Karen (violence), endings/plot explainers (spoilers).
Twitch scouted: GTA VI 24 h (~75 clips) + 7 d, Clips tabs of vinesauce, cohhcarnage, nickeh30, catsen, ohnepixel, typicalgamer, samwitch, aryssa614, lirik, dansgaming, loserfruit, joe_bartolozzi. Dropped: Cohh 'Florida Man' (gunshot, blood), NickEh30 'ISS' (IAA Black Site, maybe story; ends wasted), DansGaming 'Free Willy' orca release with Rosebud (no mission facts, maybe story), SnapsCube radio, EpicVoyages binoculars, 1DJDITTO (not gameplay), Samwitch fighter-jet chase (follow-up to #12 only).
Today:
- TT-035 GUIDE (UFO/aliens) "GTA 6 Secret #15: get abducted and dream of alien eggs 👽" - 17:30 IST 2 Dec (12:00 UTC) - https://youtu.be/CCxaUptXf9Q. 16.4 s, 1080x1920 60 fps, game-only 9:16 crops (catsen eggs + UFO, Vinesauce woods), frame 1 = Lucia among bursting alien eggs, ends on an egg burst -> loops into frame 1; question chip 'Found it yet?'.
- 19:30 left EMPTY: no second topic had footage + two-source facts (bank empty). Afternoon run fills 21:30 / 23:30 / 05:30.
Experiment: does a sequel-to-a-known-secret hook (abduction -> dream) beat brand-new secrets? Success = 1,500+ views at 24 h and 80%+ viewed.

## 2026-12-01 afternoon (14:43 IST run, scheduled; Mac online, 79% battery, unplugged) - LONG-VIDEO DAY
Channel: viewCount 23,764 at ~14:45 IST (19,707 at the morning run). The jump is mostly the channel counter catching up: the per-video counts moved ~+300 since the morning (guides 15,021 -> 15,309). Subscribers 5 (0.21 per 1,000 views). Not stalled.
Shorts now: TT-027 real Easter egg 2,588 (37 likes, still the best), TT-031 birdwatching 1,520 (~23 h), TT-025 Bugatti 1,371, TT-024 Gary 1,270, TT-022 Bigfoot 1,206, TT-029 news 1,177, TT-026 Porsche 1,151, TT-023 SOS 1,131, TT-030 parachute 1,026 (~25 h), TT-021 dog 991, TT-032 jet 967 (~9.5 h), TT-028 TMNT 911. TT-033 ghost (17:30) and TT-034 VC portal (19:30) processed, private + publishAt.
Format scores (24 h+): guide median ~1,150; news 1,177 (1 Short); clip/gag/story since 23 Nov 2-29. Momentum (3x median = ~3,450): nothing yet; the Easter egg is at 2.2x.
Retention: analytics rows still end on 28 Nov (no new % viewed since the morning: SOS 95.8%, Bugatti 84.3%, Porsche 82.2%, dog 67.8%, Bigfoot 63.6%, Gary 53.3%). Traffic 24 Nov-1 Dec: SHORTS 6,263, YT_SEARCH 577 (search is the 2nd source - guide titles get searched), PLAYLIST 2, RELATED_VIDEO 0 (playlist and related video only started 30 Nov).
Yesterday's experiment (hook types, success = 1,500+ at 24 h): real-world birds 1,520 at ~23 h = SUCCESS; fail-twist parachute 1,026 = no; GTA-fantasy jet 967 at ~9.5 h (judge tomorrow). Third win in a row for the non-gamer / real-world hook.
Trends (YouTube search.list Shorts since 29 Nov, 3 calls, views ~15:00 IST):
- "What happens if you eat TOO MUCH in GTA 6?" 2.10M (53 s, zpNvWyKI2wE) - the San Andreas weight system is back (Kotaku + Notebookcheck 19 Nov confirm: burgers/tacos without exercise -> body fat up, gym -> muscle; max weight = belly, puffed cheeks, double chin). Big guide idea; no streamer footage of a heavy Jason found yet.
- "Can my brother find Michael, Franklin & Trevor's GTA 6 houses" 2.72M (challenge format, 3 min), "Find all 3 missing tourists" 501K (story, involves bodies - skip).
- Location/how-to lane still huge: Hidden Vice City car 732K, max-health upgrade lab 470K, rarest bike free 211K (14 s), legendary animals + giant crab 143K (hunting - skip).
- Easter eggs: "GTA 6 Artwork Easter egg" 429K in 12 s, "Coolest Easter Eggs" 354K, Mario & Luigi 209K, serial killer Karen 104K (violence - skip), Easter egg at the highest point 104K.
News and community (Google News RSS 1-2 d, WebSearch):
- REAL NEWS still: patch 1.003 (30 Nov) - weather fixed so rain + hurricanes return, first-person phone glitch and Xbox 60 fps glitch removed (VICE, IGN, Polygon, Forbes, The Verge, Digital Foundry). Not built: no rain/hurricane streamer footage found.
- How-to demand: Saw trap egg + sniper (Polygon, IGN video 27.8K, DualShockers), secret radio stations (Eurogamer), alien dream building (Eurogamer), Spider-Man Corvette code (Eurogamer), fastest motorcycle (Forbes), Randy's wishlist Buckingham Jubilee (PC Gamer), track every cat and dog (GameByte), president's bunker tank (GameByte).
- Skipped: Saw trap (captive-woman horror with a threat of violence - same call as 30 Nov), Terminator NPC + second serial killer (violence), Asmongold 'freeway flasher' egg (sexual), endings lists (spoilers).
Twitch: GTA VI 24 h (50 clips), 7 d (165), 30 d top 49, TypicalGamer / CohhCarnage / LIRIK 7 d tabs. Big streamers have moved to other games (ohnePixel 'zap' + 'arrow', TypicalGamer 'Oatley', LIRIK 'biathlon' are other games). Opened and dropped: ItsSky high beams (crash), kattpaccino seaplane crash (gag, no facts), Cohh 'Saved this for Sophie' (swearing, dog), TypicalGamer 'Jason is a fat chud' (no weight on screen, insult title), DansGaming 'GTA6 Becomes Horror' (container of dolls - sexualised), Aryssa614 Silent Hill fog (no two-source facts), lilypichu 'Hold Square' (fist fight).
Today:
- LONG-004 LONG (format G, first weekly long video) "Every GTA 6 Secret So Far (#1-#14) - how to find them all" - 23:30 IST 1 Dec (18:00 UTC) - https://youtu.be/Pl_vaORxR0c. 7:48, 1920x1080, 85 MB: cold open on the 2002 portal, title card, then 14 numbered cards (fresh OmniVoice narration with the steps) + the horizontal Twitch source clips cropped clean of facecams/chat, swear auto-mute, music.py bed under cards only, chapters in the description, every streamer + 2 sources per secret credited. Added to the top of the playlist; "Watch every secret in one video" line added to all 14 guide descriptions.
- 21:30 and 05:30 left EMPTY: no Short passed (no fresh secret footage with two-source facts; bank empty). Afternoon cap on a long-video day was 2 Shorts + the long.
Experiment: does a long compilation feed the Shorts? Success = PLAYLIST + RELATED_VIDEO traffic over 50 views in 72 h and the long itself 300+ views in 7 days. Ankush sets it as Related video on the 14 guides in Studio.
Next guide topics to chase (need footage): weight system (heavy Jason clip), Spider-Man Corvette, Michael/Franklin/Trevor easter egg, hurricane footage for a news Short.

## 2026-12-01 morning (09:44 IST run, scheduled; Mac online)
Channel: viewCount 19,707 at ~09:50 IST (18,294 at the 30 Nov afternoon run = +1,413 in ~19 h). Subscribers 5 (was 6; 0.25 per 1,000 views). Not stalled.
Shorts now: TT-027 real Easter egg 2,501 (still climbing, 37 likes - first guide well past the ceiling), TT-031 birdwatching 1,440 (~12 h), TT-025 Bugatti 1,369, TT-024 Gary 1,270, TT-022 Bigfoot 1,206, TT-029 news 1,152 (24 likes), TT-026 Porsche 1,149, TT-023 SOS 1,131, TT-030 parachute 1,020 (~14 h), TT-021 dog 991, TT-028 TMNT 898, TT-032 jet 894 (~4 h).
Retention (first rows for 28-29 Nov guides): SOS island 95.8% of 16.6 s, Bugatti 84.3% of 24.8 s, Porsche 82.2% of 21.3 s, dog 67.8%, Bigfoot 63.6%, Gary 53.3% (20 s, slow yard-sale walk-up). High % viewed alone did not lift views (SOS 95.8% -> 1,131); the egg's real-world hook did. Gary's walk-up start is the weakest -> frame 1 must be the thing itself (done in both builds today).
Trends (search.list "gta 6 secret", Shorts since 29 Nov, views ~10:00 IST): "Hidden Vice City Car Location" 708K (30 s), "FREE Permanent Max Health Upgrade" 446K (61 s), "MORE Hidden Car Controls" 188K (10 s), "I've actually been here IRL" egg 74K, free drift car 56K, Spider-Man Corvette 31.5K in 13 h.
News and community (Google News RSS 1-2 d + WebSearch):
- REAL NEWS (not used): patch 1.003 / 930.087.001 on 30 Nov - weather glitch fixed so rain and hurricanes return (VICE), first-person phone glitch and Xbox 60 fps glitch removed (IGN, Digital Foundry), 100+ fixes (TechPowerUp 117, destroy all fanboys 'over 100'). Rockstar says the map is built for future updates / 'sideways expansion' (IGN, Polygon, Forbes). Candidate for a news Short in the afternoon if rain footage is found.
- Ghost Lady / La Llorona (GameRant 24 Nov, GameBoost 27 Nov, GTA BOOM 30 Nov; IGN 'Terrifying Haunted Car Easter Egg' 30 Nov) + aikobliss clip 19 h old -> TT-033.
- Vice City 2002 portal / Tommy's shirt (VICE + The Based Otaku 23 Nov, TechPowerUp, thegta6news, leonidaplayers) + Aryssa614 clips 11 h old -> TT-034.
- More fresh how-to demand without footage yet: Saw trap egg + secret sniper (Polygon, IGN), Spider-Man car code (Eurogamer + Schlayer Short), Silent Hill egg (Rely on Horror, earlier Radio Times/DualShockers; Aryssa614 'Welcome to silent hill' clip exists but body framing), president's bunker tank (GameByte), track every cat and dog (GameByte), Randy's wishlist cars (PC Gamer, Radio Times), Asmongold on a wanted poster (Dexerto). Skipped: mushroom trip (drugs), nutria hunting (shooting animals), crime-spree news (real crime), endings lists (spoilers).
- Viewer comment on TT-029: says Undertale/Deltarune soundtracks were top 20 before (our 'no game soundtrack reached the top 20' came from Complex/Inquisitr). Told Ankush.
Twitch: GTA VI 24 h page (140 clips) + aikobliss 7 d tab. Dropped: Ironmouse ghost (VTuber), Aryssa614 Silent Hill + 'WHAT IS THAT' (body framing, no clear payoff), aikobliss other clips (no ghost), Samwitch 'chased by fighter jets' (follow-up to #12 only if the jet wins).
Yesterday's experiment (hook types): birds (real-world) 1,440 at ~12 h = leading; parachute (twist) 1,020 at ~14 h; jet (GTA fantasy) 894 at ~4 h. Judge at 24 h in the afternoon run.
Today:
- TT-033 GUIDE (creatures/mystery) "GTA 6 Secret #13: the ghost lady who haunts your car 👻" - 17:30 IST 1 Dec (12:00 UTC) - https://youtu.be/HYA0yCbKEQM. 16.6 s, stack layout (aikobliss covering her face on top), frame 1 = the ghost lunging out of the trunk, game brightened (gamma 1.5), OPEN prompts removed, ends on her opening the trunk -> loops into the lunge. Why: fresh horror find from 3 sites + IGN, creepy hook a non-gamer gets (like SOS island 95.8%).
- TT-034 GUIDE (easter eggs / nostalgia) "GTA 6 Secret #14: the portal back to 2002 Vice City 🌴" - 19:30 IST 1 Dec (14:00 UTC) - https://youtu.be/OrSf3XrVIt0. 15.9 s, game-only 9:16, frame 1 = the purple portal, ends in the PS2-style Malibu Club. Why: biggest GTA nostalgia hook (Vice City car location 708K today), facts on 2 sites, fresh clip.
Experiment: payoff-first + 16 s on both (GROWTH PACK 1) and question chips ('Would you open it?' / 'Did you know this?'). Success = 75%+ viewed and 1,500+ views at 24 h for either one.

## 2026-11-30 afternoon (14:43 IST run, scheduled; Mac online, 70% battery, unplugged)
Channel: viewCount 18,294 at ~14:45 IST (16,951 at the morning run = +1,343 in ~5 h). Subscribers 6 (0.33 per 1,000 views). Not stalled.
Guides now: TT-027 real Easter egg 1,662 (~17 h, 36 likes) = first guide past the ~1.2K ceiling; TT-025 Bugatti 1,364, TT-024 Gary 1,248, TT-022 Bigfoot 1,208, TT-026 Porsche 1,145, TT-023 SOS 1,117, TT-021 dog 991, TT-028 TMNT 760 (~9 h, flat since 750 at 4 h), TT-020 UFO 12. TT-029 news goes out 17:30 IST.
Format scores (24 h+): guide median ~1,160; clip/gag/story since 23 Nov 2-101. Momentum line (3x median = 3,500) not hit.
Retention (rule 5): analytics rows still end on 27 Nov, no new % viewed (last: Bigfoot 62.7% of 22.7 s, dog 67.8% of 27.5 s). Today's builds 16.7-22.4 s, payoff object in frame one, steps by second 5, no dead walking seconds, impact/gore frames cut.
Trends (YouTube search.list Shorts since 28 Nov, 3 calls, views at ~15:00 IST):
- Pop-culture easter eggs keep the biggest numbers: "Messi's hidden GTA 6 Easter egg" 842K (Rj2zJLbExd0, 32 s), "HOW TO FIND TONY MONTANA" 776K (41 s), "GTA6 HAS AN 18 YEARS EASTER EGG" 318K, "Coolest Easter Eggs" 87K; TypicalGamer's own Mario & Luigi 130K and Pennywise 76K.
- Location how-tos: "3 Secret Upgrades Locations" 820K (87 s), "Hidden BMW Location" 380K (30 s), "Hidden Vice City Car Location" 255K (30 s), "Where to find the UFO abduction event" 287K (63 s), "Rarest Rose Gold Rolex" 104K.
- Planes/flying are a live streamer theme (Twitch 7 d: BanksAtkin "random plane in the street" 3.3K, Chloeyummyyy "plane" 2.1K, AleksLeVO plane fins; 24 h: Samwitch "stealing a commercial jet").
News and community (Google News RSS 1-2 d + WebSearch):
- Real birdwatchers buying GTA 6 for its 62 bird species + wildlife logbook (IBTimes UK 18 Nov, Dexerto 16 Nov, r/birding post 1,700+ upvotes via Dexerto) -> TT-031 birds guide (non-gamer hook).
- Airport jets: PC Gamer + GamerBlurb agree (VCIA west of Vice-Dale County, jets parked along both runways, reverse away from support trucks) -> TT-032 jet guide.
- Parachutes: PC Gamer, Beebom, Insider Gaming agree (rooftop boxes / Ammu-Nation, equip from item wheel, press the on-screen button) -> TT-030 parachute guide.
- How-to demand without footage yet: free R32 Skyline clone / Drifter Elegy (Traxion.GG, HotCars), Tallaloko Knife (IGN), Paul Walker Eclipse (Jalopnik + Gfinity agree today), Stephen King/Pennywise homage (ScreenRant). Player talk, not news: PS5 refunds/crashes (Notebookcheck), patch "graphics downgrade" (GameGPU, Nacionale - unconfirmed), 100% in nine days (GAMINGbible, one outlet). Weather-fix update is from 23 Nov (Complex, PC Gamer) - old, no news Short.
Twitch: GTA VI 24 h page (167 clips) + 7 d page (255) + Clips tabs (TypicalGamer, KaiCenat, NickEh30, CohhCarnage, Lacy, Stormfall33, Jynxzi, caseoh_). Dropped: 0072Gaming (story mission), sashagrey/blau "earthquake" (IRL), Anjelica_Asa (VTuber avatar), parkenharbor (failed drug drop mission), Chloeyummyyy (pink Porsche, covered), Cohh truck flip / floating stranger (no facts), NickEh30 "new trick" (hits pedestrians, fire), MissMikkaa/Granny (body framing), Jynxzi "reference" (football talk), TypicalGamer "pirate token" (his own giveaway hunt, not verifiable).
Yesterday's experiment (pop-culture egg guides, success = 1,500+ at 24 h): real Easter egg 1,662 at ~17 h -> SUCCESS; TMNT 760 and flat -> the pun/real-world hook beat the nostalgia hook.
Today:
- TT-030 GUIDE (useful how-tos) "How to get a free parachute in GTA 6 🪂" - 19:30 IST 30 Nov (14:00 UTC) - https://youtu.be/dS4j0EgV2oQ. DansGaming rooftop box + jump; ends on his fail ("Unless you forget") and WASTED. Why: parachute how-tos on 3 big sites, twist ending = loop/rewatch test.
- TT-031 GUIDE (animals / real-world hook) "How to go birdwatching in GTA 6 🦅" - 21:30 IST 30 Nov (16:00 UTC) - https://youtu.be/BfB0AimpPFo. ohnePixel binoculars on a bald eagle + gulls, his "How cool is this game?". Why: non-gamer story (birders buying GTA 6), same lever that made the real Easter egg win.
- TT-032 GUIDE (vehicles) "How to steal a passenger jet in GTA 6 ✈️" - 05:30 IST 1 Dec (00:00 UTC, prime) - https://youtu.be/S__SQrV80Cs. Samwitch (girl streamer) jet from VCIA, her "I think this plane will fly." Why: freshest clip (2 h old), classic GTA fantasy, planes are a live theme.
- 23:30 IST left empty (3-upload cap for the afternoon run; quota day now has 3 uploads, the 1 Dec morning run may add 2).
Experiment: three hook types on the same guide format - real-world/non-gamer (birds) vs classic GTA fantasy (jet) vs fail-twist ending (parachute). Success = any of them 1,500+ at 24 h; the twist one also judged on % viewed vs the other two once analytics catch up.

## 2026-11-30 morning (09:44 IST run, scheduled; Mac online)
Channel: viewCount 16,951 at ~09:50 IST (15,486 at the 29 Nov afternoon run = +1,465 in ~19 h). Subscribers 6 (+2; 0.35 per 1,000 views). Not stalled.
Guides now: TT-027 real Easter egg 1,409 (~12 h, 33 likes - most likes we ever had), TT-025 Bugatti 1,350, TT-024 Gary 1,237, TT-022 Bigfoot 1,207, TT-026 Porsche 1,144, TT-023 SOS 1,108, TT-021 dog 989, TT-028 TMNT 750 (~4 h), TT-020 UFO 12.
Retention (rule 5): analytics finally have guide rows - Bigfoot 62.7% of 22.7 s, jet ski dog 67.8% of 27.5 s (old 13-17 s clips 67-97%). So the average guide viewer leaves around second 14-19: the last step + payoff after ~18 s is seen by fewer than half. Keep guides near 18-22 s and put the payoff object in the first second.
Trends (search.list Shorts since 27 Nov, views at ~10:00 IST):
- Upgrades/loot locations lead: "3 Secret Upgrades Locations In GTA 6" 762K (87 s), "How to find the SECRET Cabin with INSANE Loot" 413K, "Secret Weapon Locations" 317K, "BEST FULL Diamond Watch" 184K.
- Pop-culture how-to: "HOW TO FIND TONY MONTANA IN GTA 6" 736K (41 s) - Scarface is in our ideas list, needs footage.
- Car locations: "Hidden BMW Location" 371K (30 s), "Hidden Vice City Car Location" 92K, "Secret Garage Code Unlocks a FREE Custom Car" 135K.
- Tricks: "hidden Taxi Secret fast travel Trick" 208K, "Lucia SECRET Outfit Glitch" 159K, "Secret First Person Mode" 108K.
News and community (Google News RSS 1-2 d + WebSearch):
- REAL NEWS: "Grand Theft Auto VI: The Album" is the first video game soundtrack to hit No. 1 on the Billboard 200 (Billboard, Rolling Stone, Pitchfork, Complex, Inquisitr, 29-30 Nov). 165,000 units in the week ending 26 Nov, 57,000 vinyl; no game soundtrack had reached the top 20 before. -> TT-029 NEWS Short.
- How-to demand from big outlets: free R32 Skyline clone (Traxion.GG), police Lamborghini / Valiant Tempesta (GameRant, Indiatimes, Beebom, TechStory), Paul Walker Eclipse (Mobalytics, Gfinity, games.gg + 29 Nov sources), Undead Nightmare easter egg in a Leonida garage (destroy all fanboys), Dexter's apartment (DualShockers), Brainwashing questline permanent Focus boost (VGC walkthrough 29 Nov), BuckMe bank limit (VICE). All need streamer footage.
- Player talk (not news): stash-bag money glitch (several outlets), weather stuck sunny after the patch (VICE, IGN, Indiatimes - Yahoo Tech says Rockstar announced a weather fix; only one outlet, so no news Short), clone-bunker theory (X post, story spoiler - skip), sheriff warning to parents (The Independent - not for this channel).
Twitch: 24 h page (138 clips) and 7 d / 30 d pages searched for secret titles; opened 12 clips. Nothing showed a covered-by-two-sources secret: ohnePixel "Saw horror"/"kidnapped" (captivity horror, dark), kyootbot "creepy girl" (body framing), PaigeTheWitch (static), blau (IRL), Aryssa614 alien = a deer + swears, spirit animal (white void with cows, unclear), NickEh30 trick (fire near pedestrians), JakeyTV car showroom (mission). TypicalGamer, LIRIK, Cohh 7 d tabs: no secret clips.
Yesterday's experiment (pop-culture egg guides, success = 1,500+ at 24 h): real Easter egg 1,409 at ~12 h with 33 likes - on track; TMNT 750 at ~4 h. Judge in the afternoon run.
Today:
- TT-029 NEWS (music record) "GTA 6 just made music history 🎵" - 17:30 IST 30 Nov (12:00 UTC) - https://youtu.be/ieVh26o1w0M. 24.5 s: night highway (Maximilian_DOOD), radio wheel (LanceSavali), country drive (CohhCarnage); streamer audio muted (radio songs = copyright), our own music.py synth bed under the narrator. Why: biggest real GTA 6 story of the day, non-gamer hook (music charts), first English news Short.
- 19:30 IST left EMPTY: no guide footage passed and the bank is empty. The afternoon run may fill 19:30 (it is in the next quota day).
Experiment: first N news Short. Success = 1,000+ views at 24 h (guide level) and 60%+ viewed.

## 2026-11-29 afternoon (14:43 IST run, scheduled; Mac online; no morning run happened today - the morning schedule starts tomorrow)
Channel: viewCount 15,486 at ~14:50 IST (10,914 at the 28 Nov run = +4,572 in 24 h). Subscribers 4 (0.26 per 1,000 views). Not stalled.
Guides at ~14:50 IST: TT-025 Bugatti 1,212 (~9 h), TT-022 Bigfoot 1,206, TT-024 Gary 1,170, TT-026 pink Porsche 1,141, TT-023 SOS island 1,099, TT-021 dog 988, TT-020 UFO 12. Likes 9-21 each. Every guide lands at ~1,000-1,200 and then flattens - the feed gives each guide one test batch and none breaks out yet.
Format scores (older than 24 h): guide median ~1,150 (6 of 7 guides 988-1,212); clip/gag/story since 23 Nov 0-16. Momentum rule (3x median) not hit by anything.
Retention (rule 5): analytics rows still end on 26 Nov (7 views that day), so no % viewed for the guides yet (jet ski dog early row: 56% of 27.5 s). Today's builds 18.4 s and 20.0 s, the payoff visual in the first frame (egg / turtle + pizza box), steps start by 5 s, no title card.
Trends (YouTube search.list Shorts since 26 Nov, views at ~15:00 IST):
- Easter-egg finds are the biggest lane right now: TMNT easter egg 2.53M (0lg-G34y3MQ, 20 s), Mario easter egg 1.19M (30 s), Leviathan location 675K (20 s, Spanish), Messi easter egg 776K.
- Car/control tips: "GTA 6 Has Hidden Car Controls" 3.90M (11 s). Secret island / dog Chop 1.14M, "Secrets you missed part 1" 994K, 3 secret golden gun locations 687K, "How to find Tony Montana" 352K (Scarface).
Google News / Reddit-via-news (29 Nov): Scarface easter egg + Little Friend SMG (RockstarINTEL, IMDb), Paul Walker / Fast and Furious Mitsubishi Eclipse in a Vespucci Island garage (Jalopnik, BGR, Insider Gaming - all agree), Silent Hill reference at the Marbelle Hotel (Radio Times, DualShockers), Ghost Ship easter egg (Eurogamer), Brainwashing questline = permanent Focus boost (Polygon, VGC), Michael/Trevor/Franklin easter egg (SVG), patch 01.002.002 "graphics downgrade" player complaints (Notebookcheck, TweakTown - player claims, Rockstar silent -> no news Short), literal egg on a TV tower first posted by xGarbett on X (IBTimes).
Twitch: GTA VI 24 h clips page had two fresh secret finds with good footage: ohnePixel's tower egg clips (17 h old) and NickEh30 "finds tmnt" (82 views). The 7 d page (300 clips) still rarely names a secret.
Yesterday's experiment (car guides with brand words Bugatti / Porsche, success = 500+ at 24 h): Porsche 1,141 at ~17 h, Bugatti 1,212 at ~9 h -> success, same level as creature guides (brand word did not lift above the ~1.2K ceiling).
Today:
- TT-027 GUIDE (easter eggs) "How to find the real Easter egg in GTA 6 🥚" - 21:30 IST 29 Nov (16:00 UTC) - https://youtu.be/NkHyIRqBG1o. ohnePixel footage (clip 17 h old, nest + painted egg, his "My god, you can throw it"). Why: fresh community find (xGarbett via IBTimes), easter-egg Shorts are the top lane, pun title a non-gamer gets.
- TT-028 GUIDE (easter eggs / nostalgia) "How to find the Ninja Turtles in GTA 6 🐢" - 05:30 IST 30 Nov (00:00 UTC, prime) - https://youtu.be/FoSyDHXPVFY. NickEh30 footage (turtles, pizza boxes, glowing drain, "That's the Easter egg, guys"). Why: TMNT egg 2.53M in 3 days = proven demand; big streamer; 90s nostalgia hook.
- 23:30 IST left empty: no third Short passed. Scouted and dropped: ohnePixel tower influencer clip (kills the influencer), ohnePixel cult/yoga clip (body framing), Cohh "Olympic diver" (NPC swear subtitle on the payoff, weak clip format), Quin69 clown escape (no clown on screen), Chloe pink car (already covered), Distortion2 scuba (no payoff on screen), TypicalGamer "finds the car" (Fortnite), Kwoli/Hasan polar bear (no bear moment / protest scene), news Short (no official Rockstar patch notes found, only player claims).
Experiment: two pop-culture easter-egg guides (TMNT nostalgia vs pun "real Easter egg") with the payoff object in frame one. Success = either one passes the ~1.2K guide ceiling (1,500+ at 24 h).

## 2026-11-28 run (14:44 IST, scheduled; Mac online, 65% battery, unplugged)
Channel: viewCount 10,914 at ~14:50 IST (10,008 at the 27 Nov run = +906; 10,012 at 12:05 IST today). Subscribers 4 (0.5 per 1,000 views on the 7-day analytics, which still end on 25 Nov). Recovered: TT-022 Bigfoot guide 1,135 (~9 h public), TT-021 jet ski dog guide 969 (~1.5 d), TT-020 UFO 11. Not stalled (rule: no stall action).
Format scores (Shorts older than 24 h): guide TT-021 969, TT-020 11 (TT-022 1,135 at ~9 h, judge tomorrow); clip/gag/story/curiosity since 23 Nov 2-17 each. Old winners still on the channel: _mW3hkISco0 2,382 (97% viewed), Lacy 1,426, Jerma 1,222. Guide median is far above clip median -> guides stay the main format.
Retention (rule 5): analytics rows still end on 25 Nov, so no % viewed for the guides yet. Last data: 13-17 s clips 83-97% viewed, 32-33 s Shorts 28-55%. Today's builds: 21.3 s and 24.8 s, steps start in the first 5 s, every dead second (black loading frame, static kneeling, button prompts) cut.
Trends (search.list, Shorts since 25 Nov, views at ~14:55 IST 28 Nov):
- Car / money how-tos are the biggest English lane now: "4 Secret Gold Gun Locations" 2.96M, "GTA 6 Has Hidden Car Controls" 2.51M (11 s), "Get $20,000 + max health + shotgun" 561K, "FREE TANK from the President's bunker" 514K, "Fastest sport bikes for free" 314K; "How to Get the Bugatti for FREE" / "Thrax (no tracker)" and "Free pink Porsche / Vanessa's garage" each have 10+ guide videos (search demand, nobody with streamer reaction).
- Hidden pets/islands still pull: Franklin's dog Chop on a secret island 967K, "I found a SECRET DOG" 787K.
- Easter eggs: Mario & Luigi block 635K (needs a bong step - skipped), secrets you missed 602K, Vice City portal 388K (Indonesian), Satan boss fight 343K.
- Clip pages: NickEh30 compilation 2.13M, "POV side mission" 9.58M. Avoid IShowSpeed still.
Yesterday's experiment (Bigfoot guide with a big streamer name, success = 200+ views at 24 h): already 1,135 at ~9 h -> success; guides with a creature/secret + big-streamer credit work.
Today (2 guides, both scheduled; bank was empty):
- TT-026 GUIDE (money and vehicle tips / girl streamer) "How to unlock the secret pink Porsche in GTA 6 🔑" - 21:30 IST 28 Nov (16:00 UTC) - https://youtu.be/tYqnUEFtL9E. Loserfruit footage (finds Vanessa's Growler, keypad 92665). Why: free-car guides are a top search lane; code facts agree on 4 sites.
- TT-025 GUIDE (money and vehicle tips) "How to get the secret Bugatti in GTA 6 🏎️" - 05:30 IST 29 Nov (00:00 UTC, prime slot) - https://youtu.be/G0CV-e78wNo. TypicalGamer footage (Andrew Node's Thrax, stats panel, his line "this is the most expensive car"). Why: Bugatti/Thrax is the most searched car secret; title uses the word people search (Bugatti).
- Skipped: Mario hats (bong step), money glitch (cocaine fencing), polar bear (political protest scene + bear attacks NPCs), Leviathan skeleton and Vice City portal (facts OK, no streamer footage found), tiger encounter (location differs between sources; Cohh's tiger clip has no van).
Experiment: car-secret guides with a real-brand search word in the title (Bugatti / Porsche) vs the creature guides. Success = 500+ views at 24 h each.

## 2026-11-27 run (14:44 IST, scheduled)
Recovery check: channel viewCount 10,008 at ~14:50 IST 27 Nov = DOWN 39 since 10,047 at 02:18 IST (and -36 vs 10,044 at 19:35 IST 26 Nov) - YouTube removed views, nothing new came in. No Short published on/after 23 Nov has 200+ views (best TT-015 16, TT-019 6, TT-021 jet ski dog 4 at ~12 h, TT-020 UFO 1 at ~38 h, TT-018 0). NOT recovered. UPLOAD HOLD stays on. This is the 5th check without recovery since 25 Nov (25 Nov 23:35, 26 Nov 00:14, 26 Nov 19:35, 27 Nov 02:18, now) -> Ankush asked again to check YouTube Studio (Restrictions, Channel status, copyright / reused-content notices) first.
Analytics: still only rows to 24 Nov. Daily views 20 Nov 1,340 / 22 Nov 5,276 / 23 Nov 2,694 / 24 Nov 21. Traffic 20-24 Nov: Shorts feed 8,819 of ~9,350 - the feed simply stopped sending views on 24 Nov. Subscribers 4 (0.4 per 1,000 views). _mW3hkISco0 (duplicate pool clip) reads PUBLIC (2,379 views) again; not touched.
Trends (YouTube search.list, Shorts since 24 Nov, views at ~14:55 IST 27 Nov):
- Secret-location how-tos are the biggest lane: "4 Secret Gold Gun Locations in GTA 6" 2.12M (uTRXwj49rlc, 63 s), "3 Secret Gold Gun Locations" 1.38M, "Hidden Secrets Found On GTA 6 Part 3" 2.08M, "The PERFECT Heist Guide" 1.51M, "How to Permanently BUFF All Stats" 1.40M, "Secret Bugatti GLITCH" 1.15M.
- Short easter-egg finds win with very short Shorts: TMNT easter egg 470K in 9 s (ngjaAQQUYbA), Breaking Bad easter egg 138K in 8 s, Leviathan skeleton 159K in 15 s, RDR2 easter eggs 551K.
- Mystery/creepy islands pull: "Island full of bodies" 368K, "Franklin's dog Chop on secret island" 670K, "I found a SECRET DOG" 661K. Nostalgia: Vice City time-travel / Tommy's shirt 284K (Tamil).
- Gags still the biggest single numbers: "POV: One Of The Best Side Missions" 9.0M (14 s), "Can I Pet a Lion at the GTA 6 Zoo" 3.4M, "NEVER FEED THIS GATOR" 2.5M.
- Twitch GTA VI 7 d (235 clips scanned): almost no clip is titled with a secret; only TypicalGamer "finds unknown island with a lost phone on it" (SOS Island) fit a guide.
Yesterday's experiment (two guides, dog vs Bigfoot): dog went out on Ankush's request (02:45 IST 27 Nov), 4 views at ~12 h; Bigfoot scheduled today. No result while the channel gets no feed traffic.
Retention finding: no new analytics rows since 24 Nov; last data says 13-17 s Shorts 83-96% viewed vs 28-55% for 32-33 s ones -> today's build is 16.6 s and opens on the island, steps in the middle, ends on the streamer's reaction.
Today:
- SCHEDULED (the one guide while the hold is on): TT-022 GUIDE (creatures, Kai Cenat) "How to find Bigfoot in GTA 6 🦶" - 05:30 IST 28 Nov (00:00 UTC) - https://youtu.be/dRNodA7eunQ. Why: banked + QA-passed, Bigfoot 8.0M topic, big-streamer name; facts from GTABase/eGamers (checked 26 Nov); both guides still online today, nothing changed.
- BANKED: TT-023 GUIDE (hidden places / mystery) "How to find the creepy SOS island in GTA 6 🏝️" - TypicalGamer footage, 16.6 s, media-20261127. Intended slot: 05:30 IST on the next free day. Why: creepy-island Shorts 368-670K, short easter-egg finds win, nobody pairs it with a streamer reaction.
- Not built: Tommy Vercetti / Vice City 2002 time-travel guide - facts checked (Dexerto, Destructoid, The Based Otaku agree) but no Twitch footage found in the 7 d category list. Next run: look in streamer Clips tabs for "vice city" / "malibu" / "portal".
Experiment: Bigfoot guide with a big-streamer name (Kai Cenat) in the description vs the dog/UFO guides. Success = 200+ views at 24 h (that would also count as recovery).

## 2026-11-26 run (00:12 IST, scheduled task - fired 9 h late, 7 min after the live-chat recovery check)
Recovery check: channel viewCount 10,038 at 00:14 IST 26 Nov = +0 since 00:05 IST (+12 since the 10,026 baseline at 07:21 IST 25 Nov). No Short published since 23 Nov has 200+ views (TT-019 4, TT-018 0, TT-015 14, TT-016 2, TT-014 2, LONG-003 1). NOT recovered - UPLOAD HOLD stays on (hold runs so far: 25 Nov 23:35 manual check + this run = 2). TT-020 UFO guide (8siY-SO0fLM) goes public 00:15 IST on Ankush's own "upload one now" - it is the real test, judge at 24 h.
Duplicate pool Short _mW3hkISco0 reads PUBLIC again at 00:14 IST (2,419 views) although it read private at 00:05 IST. Not touched (a flip within 9 minutes looks like a manual change in Studio); asked Ankush.
Trends (YouTube search.list, Shorts since 21-23 Nov, views at 00:20 IST 26 Nov):
- Jet ski dog ("Cool Dog") is the biggest secret right now: "Get Stranded At Sea In GTA 6 And A Dog Saves You" 1.55M (21 s, Vg08gb6DKCY), "...a Dog on a Jet Ski Saves You" 1.30M (37 s, 24 Nov, 5AlfaKtYEDo), "There's A Real GTA 6 Jet Ski Dog" 351K, "What Happens When You Swim Too Far" 271K. None of the top ones gives the $1,200 stash steps -> our guide angle.
- Secret-location Shorts keep pulling: secret bunker + tank 871K (93 s), secret Bugatti glitch 581K, Moses's secret reward car 514K, creepiest place under water 486K, original Vice City easter egg 369K, 2 secret gold guns 297K. Most are 55-120 s narrated guides - narrated how-to is the winning shape.
- Analytics still lag (rows only to 22 Nov), so no retention data for the stall period. Retention finding (22 Nov data): 13-17 s clip Shorts 83-96% viewed; UFO guide TT-020 is our first 32 s narrated test.
Yesterday's experiment: guides+secrets (TT-020) - live only from 00:15 IST today, no result yet.
Built today (hold on, so BANKED, not uploaded):
- TT-021 GUIDE (dogs/secrets): "How to find the secret jet ski dog in GTA 6" - LIRIK footage (Cool Dog rescue), narrated steps, $1,200 stash payoff. Why: biggest live secret (1.55M/1.30M), no other page gives the stash steps. Intended slot: 05:30 IST (strongest) on the first day after the hold lifts.
- TT-022 GUIDE (creatures): "How to find Bigfoot in GTA 6" - Kai Cenat chasing Mr. Mangrove (Skunk Ape), Kirk's first mission steps, $1,000 payoff. Why: Bigfoot 8.0M trend + Kai Cenat big-streamer pull; English version of the topic our Hindi TT-012 covered (Hindi is off this channel). Intended slot: 21:30 IST.
Experiment (when they go out): two guides with different hooks - dog (cute/wholesome) vs Bigfoot (creature/mystery). Success = either one 300+ views and 60%+ viewed at 24 h.

## 2026-11-24 run (14:44 IST, scheduled) - decided before uploading
Trends (YouTube search since 21 Nov, views at ~15:00 IST 24 Nov):
- Curiosity/secrets still biggest: "GTA 6 Hidden Facts" 11.8M (6kL_SHjZ6YI), "Get $50,000 AND a LEGENDARY AR (Secret Location)" 1.9M, "Found the secret Satan boss" 1.8M, "Secret Scuba Gear Glitch" 1.4M. Arthur Morgan's hat (RDR2 nostalgia) is a proven topic: 2.4M (7eL5BYF8XhQ), 745K, 682K, 638K, 488K - but 5 pages already, so only with a new angle (streamer + where to find it).
- Big streamer + full sentence: "Joe Bart Talks About NickEh30 Getting Out of Character" 6.5M, Kai Cenat "Checked Lucia's Phone" 613K, "Lacy Restarts His 90 Hour Marathon Because A Viewer Asked" 608K (20 s), Stormfall33's own Lucia Short 948K.
- Short gags win: "Bro, You Need An Eye Checkup" 11.5M (10 s). Side-mission Shorts still small (Red Hulk 46K, "Leave Lucia Waiting" 29K) - open lane, low demand.
- Dahlia bike crashes are a known type on other pages (29K, 14K, 1-1.5K) - different clips from 21 Nov; ours (23 Nov) is new.
- Twitch GTA VI 24 h: 75 clips looked at + Lacy/Kai/Stormfall33/TheBella26 tabs. Top: Tminnzy plane jump 44K (story mission + drugs, skip), caseoh road rage 15K (gun at NPC, skip), Cohh UFO 14K (body joke about the woman dropped by the UFO, skip), LIRIK 9K (no facecam).
Our channel (12 public Shorts older than 24 h): median about 380 views (English clip Shorts alone ~1,200). Momentum (3x = 1,140+): Jerma gator, Lacy, Stormfall boat, TheBella, pool v2, and above all the old pool Short _mW3hkISco0 "lucia hit the pool and still got wasted" 2,426 in 19 h (lowercase friend-voice title, same clip as r0mFMghNB7Q 1,215). Others: Jerma gator 1,488 (83% viewed), Lacy 1,425, Stormfall boat 1,253, TheBella 1,202, caseoh 497 (74%), dirt bike 263, Hindi 10-142.
Subscribers 4 (+0 this week): 0.4 per 1,000 views. Analytics lag: retention only up to 22 Nov.
Yesterday's experiment (TT-014 curiosity, Speed UFO, 32.7 s): 2 views after 15 h; TT-016 Speed gator story 32.4 s: 2 views after 9 h; LONG-003: 1 view after 11 h. Judge at 24 h, but every 13-17 s gag had hundreds of views by this age. Early read: the 32 s story look + IShowSpeed (the most reposted streamer) is not getting pushed. Today: no Speed, no 30 s+ Shorts.
Retention finding: our best % viewed are 13-17 s gags (83%, 74%); no data yet for 30 s stories. Cut setup to the brag + payoff, end on the reaction; target 12-15 s.

Slots:
- 19:30 IST 24 Nov - TT-015 gag (already scheduled yesterday, Stormfall33 train).
- 21:30 IST - left free (no third clip passed the checks; Mikkaa ramp, DSP swamp, Cohh UFO banked/rejected).
- 23:30 IST - TT-019 CURIOSITY/NOSTALGIA (EXPLORE): "MissMikkaa found Arthur Morgan's hat in GTA 6" - title card + word captions, 13.4 s, ends on "where you can find Arthur Morgan's hat in Kelly County". Why: RDR2 nostalgia topic has millions of views; girl streamer; new angle = streamer + location.
- 05:30 IST 25 Nov (strongest) - TT-018 GAG (EXPLOIT): "Dahlia called GTA 6 drivers crazy and crashed 2 seconds later" - banner + teaser + punch-in + her own words as captions, 12.7 s. Why: instant karma brag-then-crash = our best format (gags 13-17 s); girl streamer pillar.
Experiment today: short story look (13 s) on a proven nostalgia topic. Success = TT-019 630+ views and 70%+ viewed at 24 h.

## 2026-11-23 update 20:10 IST (Ankush: implement the view-jail rules)
- Hindi uploads stop on this channel: TT-013 (Hindi UFO guide, 21:30) and TT-017 (Hindi narrated reel) are NOT uploaded; files stay on media-20261123b / media-voicetest-20261123.
- Tonight's upload batch (20:48 IST): TT-016 Speed gator 05:30, TT-014 Speed UFO 23:30, LONG-003 countdown 03:30, TT-015 Stormfall train 19:30 24 Nov.
- The 21:30 slot becomes an English clip slot from 24 Nov.

## 2026-11-23 run (14:44 IST, scheduled) - decided before building
Trends (YouTube search, uploads since 20-21 Nov, views at 14:50 IST):
- Curiosity/secrets keep winning: "The CREEPIEST Secret in GTA 6 (Snake Secret)" 3.3M (SDu9JP1mBlk), "Found the secret Satan boss" 1.6M, "GTA 6 vs GTA 5 car mirror damage" 3.2M, "NPC paling berbahaya" 2.5M.
- Big streamer + full sentence: "Kai Cenat & IShowSpeed Got The Same GTA 6 Ending" 10.2M (story spoiler - not for us), "RaKai Spent 5 Hours in GTA 6 and Never Met Lucia" 242K, "Speed Wasn't Ready..." 271K.
- Girl streamers own their numbers: Emiru "GTA 6 Is Too Funny" 247K, Nieuczesana vs bear 189K. Side-mission Shorts still small: Red Hulk 34K-59K (open lane).
- UFO easter egg ("The Truth Is Out There" trophy) is in every guide site since 19 Nov (PowerPyx, Beebom, GamesFuze); Speed's alien clip 2.6K views on Twitch.
- Twitch GTA VI 24 h (91 clips looked at): xQc endings/story (skip), Jerma "friendship denied" 2.7K (static), Lacy end screen (spoiler), Stormfall33 train wasted 198, Spite (VTuber, skip), MissMikkaa road rage (NPC fight, skip).
Our channel (24 h+ Shorts): median 316 views. Momentum (3x = 948+): Jerma gator 1,485 (83% viewed), Stormfall33 boat 1,206, TheBella26 plane wheelie 1,201 (woke up from 1 view). Under 24 h: Lacy 1,380 (14 h), pool v2 banner+punch 1,160 (9 h). Format averages (24 h+): gag/stack-clip 879; Hindi voice-stills 65.
Yesterday's experiment (banner + punch-in gag vs old gag): pool v2 1,160 in 9 h vs old-style gags 496-1,485 at 24 h+ -> on track, judge tomorrow.
Upload block: 5 uploads in the rolling 24 h; slots free from about 20:47 IST, so 19:30 today is lost. All 4 uploads are queued for 20:48 IST (send_later into this session).

Slots:
- 21:30 IST - TT-013 hindi-guide: "GTA 6 UFO" secret (Kelly County, Starlet Motel, 2 AM, The Truth Is Out There trophy). Why: curiosity trend + 3 guide sites agree; pairs with the 23:30 Speed UFO Short.
- 23:30 IST - TT-014 curiosity (EXPLORE): "IShowSpeed Finds a UFO and an Alien in GTA 6" - story look, teaser of "we just found the alien in GTA, baby" (no flash), 32.7 s. Why: curiosity + big streamer = the two biggest trend types; first curiosity Short.
- 05:30 IST 24 Nov - TT-016 story (EXPLOIT, strongest): "IShowSpeed Gets Attacked by an Alligator in GTA 6" (ready since this morning). Why: wildlife + big streamer, our best theme (Jerma gator 1,485).
- 19:30 IST 24 Nov - TT-015 gag (EXPLOIT, girl streamer + momentum): "Stormfall33 tried train surfing in GTA 6 and forgot to duck" - banner + punch-in, 12.1 s. Why: Stormfall33 boat 1,206 = momentum; girl-streamer pillar.
- 21:30 IST 24 Nov - TT-017 hindi-narrated (NEW format, Ankush's request after an Instagram reel): OmniVoice Hindi narrator over Speed's UFO/alien clip, Speed's own line at full volume, Hinglish captions + label chips, 39 s. Upload after 00:35 IST.
Experiment today: curiosity format. Success = TT-014 beats our 316 median by 2x (630+) at 24 h and gets 70%+ viewed.

## 2026-11-23 (seed written by hand at 09:45 IST, before the 14:43 run)
Trends (YouTube search 19-23 Nov, views):
- Curiosity / discovery wins biggest: "Bigfoot in GTA 6" 8.0M, "What happens if you leave the GTA 6 map?" 4.4M, "GTA 6 vs RDR2 animals" 4.9M, "GTA 4 has better physics than GTA 6?!" 4.8M.
- Big streamer + full-sentence title: Kai Cenat/Rakai 5.1M, Speed kindness 3.0M, Jynxzi 2.7M.
- Story reels in the Instagram look (title card + word captions), e.g. "Mrbeast Gaming Steals a JET!!" - Ankush's reference.
- Side-mission streamer clips by other pages 1K-35K: open lane. Twitch today: ishowspeed "speed finds ALIEN in gta" 1.8K views in 11 h.
- Avoid: AI-made fake GTA 6 videos (pulling millions, but fake).
Our channel: best = quick gag clips (Jerma gator 1,483; caseoh 496; Stormfall boat 451). Story format untested; banner/punch gag style first live 23 Nov 05:30 (pool dive, r0mFMghNB7Q).

Update 10:25 IST (23 Nov):
- Upload tried for "IShowSpeed gets attacked by an alligator in GTA 6 🐊" (05:30 IST 24 Nov): refused, "throttled without retry". 5 uploads since 15:16 UTC 22 Nov; the rolling window frees from about 15:17 UTC = 20:47 IST today. Upload the Speed Short then (still unuploaded, media-20261123/STORY-speed-gator.mp4), best slot 05:30 IST 24 Nov.
- Old Lacy Short 0yQ_RF24_8Q is PUBLIC (since 19:03 UTC 22 Nov), so do NOT upload TT-011v2 (same clip). The 14:10 IST follow-up in the live chat will skip it.
- Old pool Short _mW3hkISco0 (same clip as the live r0mFMghNB7Q) is scheduled again for 24 Nov 08:00 IST by someone other than these runs - asked Ankush; do not touch it unless he says.
- Early numbers: pool v2 (banner + punch-in) 831 views in 5 h; dirt bike 157.

Suggested for the 14:43 run (it decides):
- Strongest slot (05:30): story Short "IShowSpeed Gets Attacked by an Alligator in GTA 6" (ready, media-20261123/STORY-speed-gator.mp4) - experiment: does the story look beat our gag median at 24 h?
- 23:30: curiosity - Speed alien/UFO (banked) or a side-mission story.
- 19:30 is taken by Lacy v2 (gag, banner) if the 14:10 upload worked.
- 21:30: Hindi side-mission guide (next mission not in missions.md).
