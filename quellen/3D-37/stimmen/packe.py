# fertige Sätze → MP3 → ton/st_<sprache>.json   (python -I werk/packe.py <sprache> [kbit])
import sys,json,glob,subprocess,base64,os,re
B='/tmp/ftf/tts/';l=sys.argv[1];kb=int(sys.argv[2]) if len(sys.argv)>2 else 48
F=sorted(glob.glob(B+'fertig/%s_*.json'%l),key=lambda p:int(re.search(r'_(\d+)\.json',p).group(1)));L=[];n=0
os.makedirs(B+'aus',exist_ok=True)
for p in F:
    z=json.load(open(p,encoding='utf-8'));o=B+'aus/_p_%s.mp3'%l
    subprocess.run(['ffmpeg','-v','error','-y','-i',p[:-5]+'.wav','-ac','1','-ar','32000','-c:a','libmp3lame','-b:a',str(kb)+'k','-write_xing','0','-id3v2_version','0',o],check=True)
    m=open(o,'rb').read();n+=len(m);a=[[round(t,2),c] for t,c in z['a']]
    L.append({'w':z['wer'],'t':z['t'],'s':z['s'],'d':round(z['d'],2),'a':a,'m':base64.b64encode(m).decode()})
json.dump({'v':1,'l':L},open(B+'ton/st_%s.json'%l,'w',encoding='utf-8'),separators=(',',':'),ensure_ascii=False)
print(l,len(L),'Sätze',round(sum(z['d'] for z in L)),'s',round(n/1024),'kB MP3 →',round(os.path.getsize(B+'ton/st_%s.json'%l)/1024),'kB JSON')
