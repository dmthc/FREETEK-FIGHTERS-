# mehrere Filmbögen übereinander: _st.py <ziel> <bogen…> (im Ordner s37/<runde>)
import sys
from PIL import Image
I=[Image.open(f) for f in sys.argv[2:]];w=max(i.width for i in I);B=Image.new('RGB',(w,sum(i.height for i in I)));y=0
for i in I: B.paste(i,(0,y));y+=i.height
B.save(sys.argv[1]);print(B.size)
