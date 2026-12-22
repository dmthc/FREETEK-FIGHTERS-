// ---------- Laden: das Spiel wartet, bis alle Figuren da sind (äußerste Hülle um step und render) ----------
{const f=step;step=function(){if(C32N.rest>0&&c32Wait())return;return f.apply(this,arguments);};}
{const f=render;render=function(){if((C32N.rest>0||C32N.el)&&c32Wait())return;return f.apply(this,arguments);};}
