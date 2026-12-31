#!/bin/bash
# gang37.sh <ziel> <art> <gruppen> <tempo je Schritt> <bilder> <abstand> <hoehe> <entfernung> <blickhoehe> <start>
v=$(python3 -c "
import json,sys
n,d,h,e,b,s=int(sys.argv[1]),float(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4]),float(sys.argv[5]),int(sys.argv[6])
print(json.dumps([{'t':s+int(round(i*d)),'n':'','r':0,'e':[0,h,e],'a':[0,b,0],'f':26,'nr':e*.72} for i in range(n)]))" $5 $6 $7 $8 $9 ${10:-60})
DPR=1 B=${B:-400} SP=${SP:-6} timeout 118 node tier37.js $1 "const o=neu20('$2','$3');G3.scene.add(o.grp);ZZ.push({o,x:P.x+40,z:20,yaw:0,vx:$4,w:(i,q)=>{if('$2'.startsWith('pferd')){const W=wunsch20(q.o);W.oh=.3;return W;}return hund20(q.o,'run',{lieb:1});}});" "" "$v" 3 2>&1 | grep -v "GL Driver" | cut -c1-1200
