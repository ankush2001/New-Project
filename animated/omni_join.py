import json,sys,subprocess,numpy as np
from scipy.io import wavfile
n=sys.argv[1]; src=sys.argv[2]; SR=24000
S=json.load(open(f'{n}/script.json')); lines=[]; out=[np.zeros(int(.08*SR))]; t=.08
for i,l in enumerate(S['lines'],1):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{src}/{n}/l{i}.flac','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,dtype=np.float32).astype(float)
    k=np.where(np.abs(x)>.012*np.abs(x).max()+.004)[0]; x=x[max(0,k[0]-240):k[-1]+960]; x=x*(0.09/np.sqrt((x**2).mean()))
    f=int(.008*SR); x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f)
    lines.append(dict(i=i-1,text=l['text'],start=round(t,3),end=round(t+len(x)/SR,3)))
    gap=.10 if l['text'].rstrip()[-1]==',' else .17
    if i==len(S['lines']): gap=.45
    out+=[x,np.zeros(int(gap*SR))]; t+=(len(x)+int(gap*SR))/SR
y=np.concatenate(out); y=y/np.abs(y).max()*.9
wavfile.write(f'{n}/data/narration.wav',SR,(y*32767).astype(np.int16)); json.dump(dict(duration=round(len(y)/SR,3),voice='omni',lines=lines),open(f'{n}/data/lines.json','w'),indent=1); print(n,round(len(y)/SR,2))
