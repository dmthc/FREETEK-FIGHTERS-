import sys
s=open(sys.argv[1],encoding='utf-8').read();n=sys.argv[2];k=int(sys.argv[3]) if len(sys.argv)>3 else 600;v=int(sys.argv[4]) if len(sys.argv)>4 else 0
i=-1
while True:
    i=s.find(n,i+1)
    if i<0:break
    print('--',sys.argv[1]+':'+str(s.count('\n',0,i)+1),s[max(0,i-v):i+k].replace('\n','⏎\n'));print()
