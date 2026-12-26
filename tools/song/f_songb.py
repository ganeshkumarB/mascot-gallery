# the gramophone island for the live page: no mascots, a smaller player so all twenty can stand around it. Parts: disc, arm, horn, tree1-3, bulbs stay in the base
P.update(rim='d9a9c4',wall='f3d3d6',wallB='e0b0c0',deep='b98cc0',deepB='a583c4',deepC='8f7cc2')
here(0,0,0); root['part']='base'; island(4.85,9)
EX,EY=0,.95; e=grp(EX,EY,0)
box(e,0,0,-.02,5.9,4.75,.28,'woodD',.15); box(e,0,0,.24,5.66,4.5,.42,'wood',.13); [box(e,a*2.62,-2.06,-.02,.5,.5,.32,'yellow',.09) for a in (-1,1)]; [disc(e,x,-2.18,.45,.12,.10,'yellow',.03) for x in (-.95,-.5,.5,.95)]; pill(e,0,-2.18,.45,.42,.08,.18,'cream',.03)
cyl(e,-.2,0,.63,2.36,.07,'yellow',bev=.02,n=72)
d=grp(EX-.2,EY,.70,1,0,None,'disc'); cyl(d,0,0,0,2.27,.10,'navy',bev=.03,n=72); [ringt(d,r_,.104,.011,'3d467c') for r_ in (.95,1.18,1.42,1.66,1.9,2.12)]; cyl(d,0,0,.09,.74,.03,'coral',bev=.01,n=48); cyl(d,0,0,.115,.46,.018,'cream',bev=.005); cyl(d,0,0,.10,.05,.20,'yellow',bev=.015); [box(d,.60*cos(t),.60*sin(t),.115,.16,.05,.012,'cream',.004,(0,0,t+pi/2)) for t in (0,pi/2,pi,3*pi/2)]
bs=(EX+2.32,EY+1.55); cyl(g,*bs,.63,.42,.20,'yellow',.36,.04); tube(g,[(*bs,.75),(bs[0]+.06,bs[1]+.10,1.65),(bs[0]-.22,bs[1]+.18,2.4),(bs[0]-.72,bs[1]-.02,2.86)],.14,'yellow')
h=grp(bs[0]-.70,bs[1]-.0,2.84,1,0,None,'horn'); pr=[(.15,0),(.21,.45),(.34,.95),(.60,1.40),(1.02,1.78),(1.58,2.02),(1.94,2.10)]; hd=(Vector((-.60,-1.05,.62))).to_track_quat('Z','Y').to_euler()
for k in range(12):
    n=5; v=[(r_*(1+.05*sin(pi*q/(n-1))*(i/6))*cos(2*pi*(k+q/(n-1))/12),r_*(1+.05*sin(pi*q/(n-1))*(i/6))*sin(2*pi*(k+q/(n-1))/12),z) for i,(r_,z) in enumerate(pr) for q in range(n)]; o=obj(h,v,[(i*n+q,i*n+q+1,(i+1)*n+q+1,(i+1)*n+q) for i in range(6) for q in range(n-1)],('coral','coralD')[k%2],0,rot=tuple(hd)); s_=o.modifiers.new('s','SOLIDIFY'); s_.thickness=.05
bar(g,(EX+2.52,EY-.55,.63),(EX+2.52,EY-.55,1.30),.11,'yellow',20)
a=grp(EX+2.52,EY-.55,1.26,1,0,None,'arm'); bar(a,(0,0,0),(-.86,-.72,-.10),.05,'yellow'); box(a,-.94,-.79,-.36,.30,.22,.24,'cream',.05,(0,0,.70)); ball(a,0,0,.05,.155,'yellow')
tree(-3.75,1.75,0,1.35,'tree1','e58fb0','pink','ffd3d8'); tree(4.05,1.1,0,1.0,'tree2','e58fb0','pink','ffd3d8'); pine(-3.0,3.0,0,1.15,'tree3'); bush(3.6,2.6,0,.8,fl='white'); bush(-4.2,.55,0,.6)
[flower(x,y,0,c,1.1) for x,y,c in ((-2.9,-3.95,'pink'),(2.95,-3.85,'white'),(4.35,-.2,'yellow'),(-4.45,-.45,'white'))]
ONE=2; cam_src=open(KIT+'finish.py').read(); MODE='bake' if W>=2048 else 'still'
if MODE=='bake': exec(compile(cam_src.replace("t.nodes['Background']","t.nodes['Background']"),'fin','exec'),globals())
else: shootw(-.0,.75,.60)
