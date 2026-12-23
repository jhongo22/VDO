"""Acorta los silencios de la locución (sin cambiar la velocidad) y recalcula los tiempos de palabra."""
import json,wave,numpy as np
w=wave.open('voz_orig.wav'); sr,ch,sw,n=w.getframerate(),w.getnchannels(),w.getsampwidth(),w.getnframes()
assert sw==2
x=np.frombuffer(w.readframes(n),np.int16).reshape(-1,ch).astype(np.float32); m=np.abs(x).max(1)
h=int(sr*.01); e=np.array([m[i:i+h].max() for i in range(0,len(m),h)])
q=e<260; runs=[];i=0
while i<len(q):
    if q[i]:
        j=i
        while j<len(q) and q[j]: j+=1
        runs.append((i*.01,min(j*.01,n/sr))); i=j
    else: i+=1
cuts=[]
for a,b in runs:
    keep=.30
    if b>=n/sr-.03: keep=.25
    elif 11.0<a<11.9 or 14.0<a<14.9: keep=.5   # pausa cómica antes de «Nada»
    elif b-a>.75: keep=.4
    if b-a>keep+.04:
        c=(a+b)/2; d=(b-a-keep)/2; cuts.append((c-d,c+d))
out=[];p=0
f=int(sr*.006)
segs=[]
for a,b in cuts: segs.append((p,a)); p=b
segs.append((p,n/sr))
y=[]
for a,b in segs:
    s=x[int(a*sr):int(b*sr)].copy(); r=np.linspace(0,1,f)[:,None]
    s[:f]*=r; s[-f:]*=r[::-1]; y.append(s)
y=np.concatenate(y)
o=wave.open('voz_recortada.wav','w'); o.setnchannels(ch); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.astype(np.int16).tobytes()); o.close()
def mp(t):
    d=0
    for a,b in cuts:
        if t>=b: d+=b-a
        elif t>a: d+=t-a
    return round(t-d,3)
T=json.load(open('timeline_orig.json',encoding='utf-8'))
def walk(v):
    if isinstance(v,dict):
        for k in v:
            if k in('s','e','start','end') and isinstance(v[k],(int,float)): v[k]=mp(v[k])
            elif k in('dur','duracion') and isinstance(v[k],(int,float)): v[k]=round(len(y)/sr,3)
            else: walk(v[k])
    elif isinstance(v,list): [walk(q) for q in v]
walk(T); json.dump(T,open('timeline.json','w',encoding='utf-8'),ensure_ascii=False)
open('timeline.js','w',encoding='utf-8').write('window.TIMELINE = '+json.dumps(T,ensure_ascii=False)+';')
print('dur',len(y)/sr,'cortes',len(cuts)); W=T['palabras'] if isinstance(T,dict) else T
open('palabras.txt','w',encoding='utf-8').write(' '.join(f"{w['w']}@{w['s']:.2f}" for w in W))
