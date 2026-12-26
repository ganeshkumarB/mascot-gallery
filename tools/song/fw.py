# floating worlds for the Mascot Gallery, made with the entry page's own kit (read only). blender -b --factory-startup -P fw.py -- <name> <out> <width> <samples>
import sys, os
_a=sys.argv[sys.argv.index('--')+1:]; NAME=_a[0]; HERE=os.path.dirname(os.path.abspath(__file__)); KIT=os.environ['KIT']+'/'   # folder with the entry page's kit.py and finish.py
sys.argv=['x','--','still',_a[1],_a[2],_a[3]]; exec(compile(open(KIT+'kit.py').read(),'kit','exec'),globals())
top_=root; cnt=[]
def here(x,y,z,s=1,rz=0,up=None):
    global g,root; root=top_; g=grp(x,y,z,s,rz,up); root=g; return g
def mas(name,x,y,z=0,rz=0,s=.62,up=None):
    n0=set(D.objects); bpy.ops.import_scene.gltf(filepath=f'{HERE}/posed/{name}.glb'); e=grp(x,y,z,s,rz,up); cnt.append(name.split('_')[0])
    for o in [o for o in D.objects if o not in n0 and o is not e]:
        if o.type!='MESH': continue
        bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bm.to_mesh(o.data); bm.free(); [setattr(p,'use_smooth',True) for p in o.data.polygons]
        for m in o.data.materials:
            b=m and m.node_tree and m.node_tree.nodes.get('Principled BSDF')
            if b and 'eye' not in m.name.lower() and not b.inputs['Roughness'].is_linked: b.inputs['Roughness'].default_value=.8
        w=o.matrix_world.copy(); o.parent=e; o.matrix_parent_inverse=Matrix(); o.matrix_basis=w
    return e
def cloud(x,y,z,s,k=0):
    B=(((-1.35,0,-.05,.52),(-.65,.05,.25,.74),(.25,0,.32,.80),(1.05,.05,.10,.62),(1.62,0,-.12,.40),(-.2,-.30,-.10,.55),(.70,-.28,-.12,.50)),((-1.45,0,-.10,.45),(-.85,.05,.10,.62),(.05,0,.30,.84),(.90,.05,.22,.66),(1.50,0,-.06,.46),(-.35,-.35,-.10,.52),(.50,-.35,-.10,.54)))[k%2]
    e=grp(x,y,z,s,0,top_); bm=bmesh.new(); [bmesh.ops.create_uvsphere(bm,u_segments=40,v_segments=24,radius=r_,matrix=Matrix.Translation((a,b,h))) for a,b,h,r_ in B]
    me=D.meshes.new('c'); bm.to_mesh(me); bm.free(); me.materials.append(mat('fdfaff')); o=D.objects.new('c',me); S.collection.objects.link(o); o.parent=e; m=o.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=.05; m.use_smooth_shade=True; m=o.modifiers.new('s','SMOOTH'); m.factor=.5; m.iterations=6
def cone(e,x,y,z,r,h,cs,n=16,lip=.16):   # a striped round roof
    for k in range(n):
        a=[2*pi*(k+q/3)/n for q in range(4)]; v=[(r*cos(t),r*sin(t),0) for t in a]+[(r*.52*cos(t),r*.52*sin(t),h*.42) for t in a]+[(.05*cos(t),.05*sin(t),h) for t in a]; o=obj(e,v,[(i*4+q,i*4+q+1,i*4+q+5,i*4+q+4) for i in range(2) for q in range(3)],cs[k%len(cs)],0,loc=(x,y,z)); s_=o.modifiers.new('s','SOLIDIFY'); s_.thickness=.06
        t=2*pi*(k+.5)/n; ball(e,x+r*cos(t),y+r*sin(t),z-.02,r*pi/n*.98,cs[k%len(cs)],(1,1,.72))
def lathe(e,pr,c,n=40,loc=(0,0,0),rot=(0,0,0),bev=0): o=obj(e,[(r*cos(2*pi*k/n),r*sin(2*pi*k/n),z) for r,z in pr for k in range(n)],[(i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k) for i in range(len(pr)-1) for k in range(n)],c,bev,loc=loc,rot=rot); s_=o.modifiers.new('s','SOLIDIFY'); s_.thickness=.05; return o
def ringt(e,r,z,t,c,x=0,y=0,n=48,emit=0): tube(e,[(x+r*cos(2*pi*k/n),y+r*sin(2*pi*k/n),z) for k in range(n+1)],t,c,emit)
def shootw(cx=-2.0,az=.35,ang=.64,cz=5.6,dy=-25):
    global ONE,MODE; import time
    exec(compile(open(KIT+'finish.py').read().split("T0 = time.time()")[0],'fin','exec'),globals())
    cam.location=(cx,dy,cz); cam.rotation_euler=(Vector((cx,0,az))-cam.location).to_track_quat('-Z','Y').to_euler(); cam.data.angle=ang; cam.data.clip_end=400
    S.view_settings.view_transform='Khronos PBR Neutral'; r.film_transparent=True; r.resolution_x=W; r.resolution_y=round(W*.625); r.resolution_percentage=100; r.filepath=OUT; r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGBA'; bpy.ops.render.render(write_still=True); print('OK',NAME,len(set(cnt)),len(cnt))
ONE=2; exec(compile(open(f'{HERE}/f_{NAME}.py').read(),NAME,'exec'),globals())
