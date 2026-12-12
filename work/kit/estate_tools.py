"""Craft primitives in a one-metre toy tile; +Z is the forward-facing direction."""
from math import cos,sin,pi
import numpy as np
from geometry import Part
from studio_shapes import rb

WOOD='#ad794f'; OAK='#dfb379'; DARK='#78563d'; WHITE='#ffedcc'; CREAM='#ead9b0'
SAGE='#78a992'; TEAL='#518d85'; BLUE='#779fad'; NAVY='#465c70'; ROSE='#cc7d84'
PINK='#e9a9ac'; GOLD='#edb958'; RED='#be6957'; PLUM='#8b799c'; METAL='#849295'
IRON='#4d6264'; STONE='#aaa797'; LIGHTSTONE='#d5ccb4'; WATER='#73b7bb'; LEAF='#81a065'
MOSS='#587b59'; SKY='#b1d4ca'; BLACK='#473e39'; ORANGE='#df985f'; IVORY='#f7f0db'
HUES=[RED,ORANGE,GOLD,LEAF,TEAL,BLUE,PLUM]

class Toy(Part):
    def block(self,x,y,z,w,h,d,c=WOOD,v=.014):
        self.box((x,y,z),(w,h,d),c,v)
    def column(self,x,y,z,r,h,c=CREAM,top=None,n=12):
        self.cylinder((x,y,z),(x,y+h,z),r,r if top is None else top,c,n)
    def oval(self,x,y,z,rx,ry,rz,c=CREAM,n=8):
        self.gem((x,y,z),(rx,ry,rz),c,n)
    def bar(self,a,b,w,c=OAK,d=None):
        self.beam(a,b,w,c,d)
    def tube(self,a,b,r,c=METAL,r2=None,n=8):
        self.cylinder(a,b,r,r if r2 is None else r2,c,n)
    def face(self,pts,z,d,c):
        self.facade(pts,z,z+d,c)
    def front_disc(self,x,y,z,r,c):
        self.tube((x,y,z),(x,y,z+.015),r,c,n=12)
    def knob(self,x,y,z,r=.027,c=GOLD):
        self.oval(x,y,z,r,r,r,c,7)
    def legs(self,w,d,h,c=WOOD,th=.045):
        for x in (-w/2,w/2):
            for z in (-d/2,d/2):self.block(x,h/2,z,th,h,th,c)
    def feet(self,w,d,r=.046):
        for x in (-w/2,w/2):
            for z in (-d/2,d/2):self.oval(x,r,z,r,r,r,DARK)
    def top(self,w,d,h,c=OAK):
        self.legs(w-.11,d-.11,h);self.block(0,h,0,w,.055,d,c,.025)
    def cabinet(self,w=.66,h=.57,d=.4,c=SAGE,x=0,z=0,base=.06):
        self.block(x,base+h/2,z,w,h,d,c,.025);self.block(x,base+.025,z,w+.026,.05,d+.02,WOOD)
        self.block(x,base+h,z,w+.035,.04,d+.035,OAK)
        for step in (-1,1):
            at=x+step*w*.238;front=z+d/2
            self.block(at,base+h*.53,front,w*.456,h*.81,.029,c,.015)
            self.block(at,base+h*.53,front+.017,w*.364,h*.63,.015,c,.015)
            self.knob(x+step*.046,base+h*.64,front+.036,.016)
    def shelves(self,w,h,d,c=WOOD,n=3):
        for x in (-w/2+.025,w/2-.025):self.block(x,h/2,0,.048,h,d,c)
        self.block(0,h/2,-d*.43,w-.06,h,.035,DARK)
        for j in range(n+1):self.block(0,.045+(h-.06)*j/n,0,w,.043,d+.012,OAK)
    def wheel(self,x,y,z,r,c=IRON):
        self.tube((x-.022,y,z),(x+.022,y,z),r,c,n=14)
        self.tube((x-.025,y,z),(x+.025,y,z),r*.64,WOOD,n=10)
        self.tube((x-.029,y,z),(x+.029,y,z),r*.20,GOLD,n=8)
    def flower(self,x,y,z,r=.055,c=PINK):
        for j in range(5):
            a=j*2*pi/5;self.oval(x+cos(a)*r*.53,y+.003,z+sin(a)*r*.53,r*.50,r*.23,r*.50,c,6)
        self.oval(x,y+.016,z,r*.32,r*.23,r*.32,GOLD)
    def sprig(self,x,y,z,h,c=MOSS):
        self.tube((x,y,z),(x+.025,y+h,z-.012),.011,c,.007)
        self.oval(x-.039,y+h*.53,z,.059,.024,.031,LEAF)
        self.oval(x+.053,y+h*.72,z-.004,.050,.025,.035,SAGE)
    def jar(self,x,y,z,r,h,c):
        self.column(x,y,z,r*.8,h*.1,c,r);self.column(x,y+h*.08,z,r,h*.64,c)
        self.column(x,y+h*.7,z,r,h*.15,c,r*.72);self.column(x,y+h*.84,z,r*.76,h*.12,OAK)
        self.block(x,y+h*.43,z+r*.93,r*1.10,h*.22,.009,WHITE)
    def book(self,x,y,z,w,h,c):
        self.block(x,y+h/2,z,w,h,.109,c,.005)
        self.block(x,y+h*.18,z+.055,w*.81,.013,.007,GOLD)
        self.block(x,y+h*.79,z+.055,w*.81,.008,.007,WHITE)
    def arch(self,cx,y,z,r,thick,c,vertical=True,steps=12):
        if vertical:
            pts=[(cx+cos(pi*i/steps)*r,y+sin(pi*i/steps)*r,z) for i in range(steps+1)]
        else:pts=[(cx+cos(pi*i/steps)*r,y,z+sin(pi*i/steps)*r) for i in range(steps+1)]
        for a,b in zip(pts,pts[1:]):self.tube(a,b,thick,c)
    def circle_xy(self,cx,y,z,rx,ry,t,c,n=16):
        pts=[(cx+cos(2*pi*i/n)*rx,y+sin(2*pi*i/n)*ry,z) for i in range(n)]
        for i in range(n):self.tube(pts[i],pts[(i+1)%n],t,c,n=6)
    def roof(self,w,h,d,base,c=RED):
        self.face([(-w/2,base),(0,base+h),(w/2,base)],-d/2,d,c)
        self.block(0,base+h,0,.044,.034,d+.027,OAK)
    def linen(self,y,w,d,c):
        self.block(0,y,0,w,.035,d,c,.025)
        for x in (-.38*w,.38*w):self.block(x,y+.019,0,.024,.004,d*.96,WHITE)
    def footprint(self,points,y,h,c):
        self.solid([[(x,yy,z) for x,z in points] for yy in (y,y+h)],c)
    def star(self,x,y,z,r,c,flat=False):
        v=[(cos(pi/2+j*pi/5)*r*(.44 if j%2 else 1),sin(pi/2+j*pi/5)*r*(.44 if j%2 else 1)) for j in range(10)]
        for a,b in zip(v,v[1:]+v[:1]):
            if flat:self.footprint([(x,z),(x+a[0],z+a[1]),(x+b[0],z+b[1])],y,.012,c)
            else:self.face([(x,y),(x+a[0],y+a[1]),(x+b[0],y+b[1])],z,.018,c)
    def turnbox(self,x,y,z,w,h,d,c,a):
        rb(self,(x,y,z),(w,h,d),c,a,.009)
