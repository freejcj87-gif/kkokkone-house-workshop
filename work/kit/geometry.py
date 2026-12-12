"""Small faceted modeling and glTF 2.0 export helpers, in Y-up coordinates."""
import json
import math
import struct

import numpy as np


def unit(value):
    value = np.asarray(value, dtype=float)
    return value / np.linalg.norm(value)


def rgb(paint):
    return np.frombuffer(bytes.fromhex(paint.lstrip('#')),dtype=np.uint8).astype(float)/255


class Part:
    def __init__(self, name):
        self.name = name
        self.triangles = []

    def solid(self, rings, paint):
        rings = np.array(rings, dtype=float)
        center = rings.mean(axis=(0, 1))
        faces = [rings[0], rings[-1]]
        for a, b in zip(rings[:-1], rings[1:]):
            for i in range(len(a)):
                j = (i + 1) % len(a)
                faces.append([a[i], a[j], b[j], b[i]])
        for face in faces:
            face = np.asarray(face)
            n = np.cross(face[1]-face[0], face[2]-face[0])
            if np.linalg.norm(n) < 1e-9:
                continue
            if np.dot(n, face.mean(axis=0)-center) < 0:
                face, n = face[::-1], -n
            for i in range(1, len(face)-1):
                self.triangles.append((face[[0, i, i+1]], unit(n), paint))

    def box(self, pos, size, paint, bevel=0):
        w, h, d = np.array(size, dtype=float)/2
        b = min(bevel, w*.5, h*.55, d*.5)
        ring = [(-w,-d),(w,-d),(w,d),(-w,d)] if not b else [(-w+b,-d),(w-b,-d),(w,-d+b),(w,d-b),(w-b,d),(-w+b,d),(-w,d-b),(-w,-d+b)]
        self.solid([[(pos[0]+x, pos[1]+y, pos[2]+z) for x,z in ring] for y in (-h,h)], paint)

    def moulding(self, pos, size, paint, bevel):
        """A routed edge with a narrow bevel around the top and bottom."""
        w,h,d=np.array(size)/2
        r=min(bevel,w*.35,h*.46,d*.35)
        rings=[]
        for y,inset in ((-h,r),(-h+r,0),(h-r,0),(h,r)):
            a,b=w-inset,d-inset
            corner=r*.42
            edge=[(-a+corner,-b),(a-corner,-b),(a,-b+corner),(a,b-corner),
                  (a-corner,b),(-a+corner,b),(-a,b-corner),(-a,-b+corner)]
            rings.append([(pos[0]+x,pos[1]+y,pos[2]+z) for x,z in edge])
        self.solid(rings,paint)

    def cylinder(self, a, b, r0, r1, paint, sides=10):
        a, b = np.array(a), np.array(b)
        axis = unit(b-a)
        right = unit(np.cross(axis,(0,0,1) if abs(axis[2]) < .9 else (1,0,0)))
        up = np.cross(axis,right)
        ring = [right*math.cos(2*math.pi*i/sides)+up*math.sin(2*math.pi*i/sides) for i in range(sides)]
        self.solid([[p+r*v for v in ring] for p,r in ((a,r0),(b,r1))],paint)

    def beam(self, a, b, width, paint, depth=None):
        a, b = np.array(a), np.array(b)
        axis = unit(b-a)
        right = unit(np.cross(axis,(0,0,1) if abs(axis[2])<.9 else (1,0,0))) *width/2
        up = unit(np.cross(axis,right)) *(width if depth is None else depth)/2
        self.solid([[p-right-up,p+right-up,p+right+up,p-right+up] for p in (a,b)],paint)

    def facade(self, points, z1, z2, paint):
        self.solid([[(x,y,z) for x,y in points] for z in (z1,z2)],paint)

    def gem(self, pos, scale, paint, sides=7):
        x,y,z = pos
        w,h,d = scale
        self.solid([[(x+w*r*math.cos(2*math.pi*i/sides),y+h*dy,z+d*r*math.sin(2*math.pi*i/sides)) for i in range(sides)] for dy,r in ((-.95,.23),(-.45,.82),(.12,1),(.7,.65),(1,.16))],paint)


def write_model(path, parts):
    payload = bytearray()
    views, accessors, meshes, nodes = [], [], [], []

    def append(array, component, kind, target, normalized=False, bounds=False):
        payload.extend(bytes(-len(payload)%4))
        views.append(dict(buffer=0,byteOffset=len(payload),byteLength=array.nbytes,target=target))
        payload.extend(array.tobytes())
        acc = dict(bufferView=len(views)-1,componentType=component,count=len(array),type=kind)
        if normalized:
            acc['normalized'] = True
        if bounds:
            acc.update(min=array.min(axis=0).tolist(), max=array.max(axis=0).tolist())
        accessors.append(acc)
        return len(accessors)-1

    for part in parts:
        vertices, normals, colors, ids, lookup = [], [], [], [], {}
        for face, normal, paint in part.triangles:
            col = rgb(paint)
            linear = np.where(col <= .04045,col/12.92,((col+.055)/1.055)**2.4)
            c = tuple(np.round(linear*255).astype(int))+(255,)
            n = tuple(np.round(normal,6))
            for corner in face:
                v = tuple(np.round(corner,6))
                key = (v,n,c)
                if key not in lookup:
                    lookup[key] = len(vertices)
                    vertices.append(v)
                    normals.append(n)
                    colors.append(c)
                ids.append(lookup[key])
        attrs = dict(POSITION=append(np.asarray(vertices,dtype='<f4'),5126,'VEC3',34962,bounds=True),NORMAL=append(np.asarray(normals,dtype='<f4'),5126,'VEC3',34962),COLOR_0=append(np.asarray(colors,dtype='u1'),5121,'VEC4',34962,normalized=True))
        indices = append(np.asarray(ids,dtype='<u2'),5123,'SCALAR',34963)
        nodes.append(dict(name=part.name,mesh=len(meshes)))
        meshes.append(dict(name=part.name,primitives=[dict(attributes=attrs,indices=indices,material=0)]))
    payload.extend(bytes(-len(payload)%4))
    data = dict(asset=dict(version='2.0',generator='Cottage workshop mesh builder'),scene=0,scenes=[dict(nodes=list(range(len(nodes))))],nodes=nodes,meshes=meshes,materials=[dict(name='Matte painted wood and clay',pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.92))],buffers=[dict(byteLength=len(payload))],bufferViews=views,accessors=accessors)
    doc = json.dumps(data,separators=(',',':')).encode('utf8')
    doc += b' '*(-len(doc)%4)
    path.write_bytes(struct.pack('<4sII',b'glTF',2,28+len(doc)+len(payload))+struct.pack('<I4s',len(doc),b'JSON')+doc+struct.pack('<I4s',len(payload),b'BIN\0')+payload)
