import json, os
F = "/Users/ankushchoudhary/faceless-shorts/"
os.chdir(F + "long002")
# key, src, credit, game crop, keep (source seconds, in order), card sub
C = [
 ("s01", "clips20261125/cohh_ufo2.mp4", "CohhCarnage", [500,30,1420,799], [[0.5,17.0],[36.0,52.0]], "THE REAL UFO"),
 ("s02", "clips20261125/lirik_egg.mp4", "LIRIK", [0,0,1760,990], [[0.5,7.5],[20.6,34.5],[36.0,42.6]], "THE JET SKI DOG"),
 ("s03", "clips20261125/kai_skunk.mp4", "Kai Cenat", [400,0,1320,742], [[0.0,22.7]], "BIGFOOT"),
 ("s04", "clips20261127/cohh_dog.mp4", "CohhCarnage", [430,0,1230,692], [[8.6,10.4],[14.0,25.6],[29.6,36.2]], "GARY THE GATOR"),
 ("s05", "clips20261128/fruit_car.mp4", "Loserfruit", [0,0,1420,799], [[3.5,8.85],[10.05,12.5],[17.0,20.8],[21.5,24.4],[28.0,29.2],[33.0,37.5],[38.9,40.0]], "THE PINK GROWLER"),
 ("s06", "clips20261127/tg_island.mp4", "TypicalGamer", [300,0,980,551], [[0.0,0.45],[1.0,3.9],[5.6,10.5],[18.5,22.6],[23.5,27.7]], "THE SOS ISLAND"),
 ("s07", "clips20261128/tg_bugglitch.mp4", "TypicalGamer", [300,0,980,551], [[0.0,3.2],[7.2,9.6],[16.0,20.0],[41.4,51.4],[53.6,57.05],[57.8,59.55]], "THE SECRET BUGATTI"),
 ("s08", "clips20261129/px_egg1.mp4", "ohnePixel", [380,0,1290,726], [[0.8,2.9],[12.0,14.7],[21.6,22.7],[23.6,25.7],[26.0,26.9],[30.35,31.35],[38.2,41.75]], "THE REAL EASTER EGG"),
 ("s08b", "clips20261129/px_throw.mp4", "ohnePixel", [400,0,1300,731], [[0.3,2.6],[47.63,48.73],[51.53,53.03]], None),
 ("s09", "clips20261129/nick_tmnt.mp4", "NickEh30", [380,0,1240,698], [[1.0,4.8],[6.2,8.0],[8.85,10.85],[12.6,15.0],[15.6,16.8],[23.7,28.3],[30.6,34.85]], "THE NINJA TURTLES"),
 ("s10", "clips20261130/dans_base.mp4", "DansGaming", [0,0,1440,810], [[0.45,4.35],[6.3,19.45],[21.6,23.4]], "FREE PARACHUTES"),
 ("s11", "clips20261130/px_bird.mp4", "ohnePixel", [580,0,1340,754], [[11.4,25.3],[30.4,31.75],[39.05,40.6]], "BIRDWATCHING"),
 ("s12", "clips20261130/sam_jet.mp4", "Samwitch", [0,0,1520,855], [[0.0,5.9],[8.6,12.4],[19.8,21.5],[30.3,31.8],[37.6,48.6]], "A PASSENGER JET"),
 ("s13", "long002/ghost_bright.mp4", "aikobliss", [430,0,1490,838], [[1.0,5.6],[5.85,11.6],[14.5,18.0],[19.2,22.0]], "THE GHOST LADY"),
 ("s14", "clips20261201/ary_vc1.mp4", "Aryssa614", [420,0,1300,731], [[0.0,2.7],[3.4,10.7],[11.0,16.2],[20.5,21.35]], "THE 2002 PORTAL"),
]
os.makedirs("renders", exist_ok=True)
for k, src, cr, g, keep, sub in C:
    s = dict(src=F + src, out=f"renders/{k}.mp4", credit=f"{cr} (Twitch)", handle="@thefttalk", layout="full",
             size=[1920, 1080], game=g, keep=keep, flash=False, volume=1.0)
    json.dump(s, open(f"spec_{k}.json", "w"), indent=1)
seq = [{"type": "clip", "file": "renders/s14.mp4", "a": 3.4, "b": 6.6},
       {"type": "card", "vo": "vo/l1.wav", "bg": "renders/s14.mp4", "bg_t": 4.0, "big": "EVERY GTA 6 SECRET", "sub": "#1-#14 AND HOW TO FIND THEM"}]
n = 2
for k, src, cr, g, keep, sub in C:
    if sub:
        num = int(k[1:3])
        seq.append({"type": "card", "vo": f"vo/l{n}.wav", "bg": f"renders/{k}.mp4", "bg_t": 2.0, "big": f"#{num}", "sub": sub})
        n += 1
    seq.append({"type": "clip", "file": f"renders/{k}.mp4", "auto_mute": True})
seq.append({"type": "card", "vo": f"vo/l{n}.wav", "bg": "renders/s01.mp4", "bg_t": 30.0, "big": "WHICH ONE FIRST?", "sub": "MORE SECRETS EVERY DAY"})
json.dump({"out": "LONG-004.mp4", "size": [1920, 1080], "fps": 30, "vbitrate": "2400k", "music": "music.wav", "music_db": -20,
           "whisper_py": F + "whisper-venv/bin/python", "seq": seq}, open("long.json", "w"), indent=1)
print("ok", n)
