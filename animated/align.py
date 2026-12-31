import sys,json,re,numpy as np
from pathlib import Path
from scipy.io import wavfile
from scipy.signal import resample_poly
from pocketsphinx import Decoder
P=Path(sys.argv[1]);L=json.loads((P/'data/lines.json').read_text())['lines'];S=json.loads((P/'script.json').read_text())['lines']
sr,x=wavfile.read(P/'data/narration.wav');x=resample_poly(x.astype(float),2,3);x=np.clip(x,-32767,32767).astype(np.int16)
d=Decoder(samprate=16000,bestpath=False,loglevel='FATAL')
extra={'mri':'EH M AA R AY'}
norm=lambda w:re.sub(r"[^a-z']",'',w.lower()); out=[];bad=[]
for i,ln in enumerate(S):
    toks=ln['text'].split(); a=max(0,L[i]['start']-0.12); b=L[i]['end']+0.12; seg=x[int(a*16000):int(b*16000)]
    ws=[norm(t) for t in toks]; miss=[w for w in ws if d.lookup_word(w) is None]
    if miss: print('missing',miss); d.add_word(miss[0],{'windpipe':'W IH N D P AY P'}[miss[0]],True)
    d.set_align_text(' '.join(ws)); d.start_utt(); d.process_raw(seg.tobytes(),full_utt=True); d.end_utt()
    got=[(s.word,s.start_frame/100+a,s.end_frame/100+a) for s in d.seg() if not s.word.startswith('<') and s.word!='(NULL)' and not s.word.startswith('[')]
    got=[(re.sub(r'\(\d+\)','',w),s,e) for w,s,e in got]
    assert [g[0] for g in got]==ws,(ws,got)
    out+=[{'w':t,'line':i,'s':round(g[1],3),'e':round(g[2],3)} for t,g in zip(toks,got)]
(P/'data/words.json').write_text(json.dumps(out,indent=1))
print(P,' '.join(f"{o['w']}@{o['s']:.2f}" for o in out))
