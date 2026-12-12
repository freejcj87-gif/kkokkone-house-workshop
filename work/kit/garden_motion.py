"""Bake the existing garden toy meshes into registered, articulated sprite sheets."""
from pathlib import Path
from math import pi, sin, cos
import json
import numpy as np
from PIL import Image
from estate_garden import dog, actor
from geometry import rgb
from studio_pack import VIEW, SUN

OUT = Path(__file__).resolve().parents[2] / 'outputs/assets/motion'
W, H, PPU, SS = 140, 136, 128, 2
ANCHOR = (70, 108)


def yaw(angle):
    c, s = cos(angle), sin(angle)
    return np.array([[c, 0, -s], [0, 1, 0], [s, 0, c]])


def pitch(points, pivot, angle):
    c, s = cos(angle), sin(angle)
    points -= pivot
    y, z = points[..., 1].copy(), points[..., 2].copy()
    points[..., 1], points[..., 2] = y*c - z*s, y*s + z*c
    points += pivot


def pose(joints, breed, action, phase):
    faces, colors = [], []
    hip = .23 if breed == 'corgi' else .305
    amount = (1-cos(2*pi*phase))/2
    for name, (original, pigment) in joints.items():
        mesh = original.copy()
        if action == 'walk':
            # During stance the paw travels backwards at a constant rate relative
            # to the body. In swing it lifts, advances, then meets the ground.
            if '-' in name:
                diagonal = name in ('left-front', 'right-rear')
                p = (phase + .5*diagonal + .055*name.endswith('rear')) % 1
                stance = .55
                if p < stance:
                    forward, lift = .102*(1-2*p/stance), 0
                else:
                    swing = (p-stance)/(1-stance)
                    forward, lift = -.102*cos(pi*swing), .085*sin(pi*swing)
                influence = np.clip((hip+.015-mesh[..., 1])/(hip-.044), 0, 1)
                mesh[..., 1] += lift*influence
                mesh[..., 2] += forward*influence
            else:
                mesh[..., 1] += .009*(1-cos(4*pi*phase))
            if name == 'head':
                pitch(mesh, (0,hip+.08,.13), .055*sin(4*pi*phase))
        elif action == 'feed' and name == 'head':
            pitch(mesh, (0,hip+.045,.10), .19+.57*amount)
        elif action == 'paw' and name == 'right-front':
            pitch(mesh, (.10,hip+.01,.15), -(.12+1.04*amount))
        elif action == 'pet' and name == 'head':
            pitch(mesh, (0,hip+.10,.13), -.10-.18*amount)
        if name == 'tail' and action != 'idle':
            pivot = np.array((.025, hip+.014, -.206))
            mesh = (mesh-pivot)@yaw(.78*sin(2*pi*phase)) + pivot
        faces.append(mesh)
        colors.append(pigment)
    return np.concatenate(faces), np.concatenate(colors)


def frame(faces, pigment, angle):
    # True supersampled z-buffer. Vectorize similarly sized bounding boxes so
    # tiny fur facets and large train panels can share the same renderer.
    faces = faces @ yaw(angle)
    normals = np.cross(faces[:,1]-faces[:,0], faces[:,2]-faces[:,0])
    norms = np.linalg.norm(normals,axis=1)
    keep = normals @ VIEW[:,2] > 1e-10
    normals = normals[keep]/norms[keep,None]
    colors = np.clip(pigment[keep] * (.75+.29*np.maximum(0,normals@SUN)+.045*np.maximum(0,normals[:,1]))[:,None],0,255)
    v = faces[keep] @ VIEW
    v[:,:,:2] = (v[:,:,:2]*PPU + ANCHOR)*SS
    assert v[:,:,:2].min() >= 0 and np.all(v[:,:,:2].max(axis=(0,1)) < np.array([W,H])*SS)
    lo = np.floor(v[:,:,:2].min(axis=1)).astype(int)
    hi = np.ceil(v[:,:,:2].max(axis=1)).astype(int)
    bins = np.ceil(np.log2(np.maximum(1,hi-lo))).astype(int)
    depth = np.full(H*W*SS*SS,-np.inf)
    hits = []
    for group in np.unique(bins,axis=0):
        ids = np.flatnonzero(np.all(bins==group,axis=1))
        xoff,yoff = np.meshgrid(np.arange(2**group[0]),np.arange(2**group[1]))
        x = lo[ids,0,None] + xoff.ravel()
        y = lo[ids,1,None] + yoff.ravel()
        a,b,c = v[ids,0], v[ids,1]-v[ids,0], v[ids,2]-v[ids,0]
        dx,dy = x+.5-a[:,0,None],y+.5-a[:,1,None]
        den = (b[:,0]*c[:,1]-b[:,1]*c[:,0])[:,None]
        u = (dx*c[:,1,None]-dy*c[:,0,None])/den
        t = (dy*b[:,0,None]-dx*b[:,1,None])/den
        i,j = np.nonzero((u>=0)&(t>=0)&(u+t<=1))
        pixel = y[i,j]*W*SS + x[i,j]
        z = a[i,2]+b[i,2]*u[i,j]+c[i,2]*t[i,j]
        np.maximum.at(depth,pixel,z)
        hits.append((pixel,z,ids[i]))
    pixels = np.zeros((len(depth),4),dtype=np.uint8)
    for pixel,z,ids in hits:
        front = z>=depth[pixel]-1e-9
        pixels[pixel[front],:3]=colors[ids[front]]
        pixels[pixel[front],3]=255
    return Image.fromarray(pixels.reshape(H*SS,W*SS,4)).resize((W,H),Image.Resampling.LANCZOS)


def bake(name):
    joints = {}
    is_dog = name.startswith('pet-dog-')
    if is_dog:
        dog(name,joints)
    else:
        joints['body'] = actor(name)
    mesh = {}
    for joint, part in joints.items():
        xyz = np.stack([f for f,_,_ in part.triangles])
        paint = np.stack([rgb(color)*255 for _,_,color in part.triangles])
        mesh[joint] = (xyz,paint)
    counts = {'idle':1,'walk':8,'feed':6,'paw':6,'pet':6} if is_dog else {'idle':1}
    directions = 16 if is_dog else 48
    # Pack long single train rows across three rows, keeping every texture below 4096px.
    columns = 16
    sheet = Image.new('RGBA',(W*columns,H*(sum(counts.values())*directions//columns)))
    poses = {}
    n = 0
    for action,count in counts.items():
        poses[action] = [n,count]
        for phase in range(count):
            # Portray an entire care action with six different poses, including
            # a smooth return. Tail angles distinguish the two halves.
            faces,paint = pose(mesh,name.removeprefix('pet-dog-'),action,phase/count)
            for direction in range(directions):
                i = n*directions+direction
                sheet.paste(frame(faces,paint,2*pi*direction/directions),(W*(i%columns),H*(i//columns)))
            n += 1
    path = OUT/(name+'.webp')
    sheet.save(path,'WEBP',quality=84,method=4,alpha_quality=97)
    print(f'{name}: {n*directions} frames, {path.stat().st_size:,} bytes',flush=True)
    return dict(file=path.name, directions=directions,columns=columns, poses=poses, cell=[W,H],anchor=ANCHOR,pixelsPerUnit=PPU)


if __name__ == '__main__':
    OUT.mkdir(parents=True,exist_ok=True)
    names = ['rail-engine','rail-carriage',*['pet-dog-'+b for b in ('corgi','golden','poodle','dalmatian')]]
    manifest = {name:bake(name) for name in names}
    (OUT/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n',encoding='utf8')
