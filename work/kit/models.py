"""Original cottage and garden pieces. Front +Z, ground center (0,0,0)."""
from math import cos, sin, pi
from geometry import Part

OAK, GOLD, CREAM, TEAL, GLASS = '#966241', '#efbb59', '#ffe2a4', '#498e84', '#314f5d'
TIMBER, LIGHT_OAK = '#79543b', '#c08c59'
STONE = ['#bfb49a','#d2c2a5','#adab99','#dfcaad']
PLANK = ['#e0b079','#efc289','#d8a16e','#e7b878','#edc692']
CLAY = ['#e99467','#ed9e6e','#d48663','#e89d72','#d77f57','#eea77c']


def ground():
    m=Part('01_Foundation_and_floor')
    m.box((0,.115,0),(3.18,.22,2.46),'#a09988',.08)
    for side in (-1,1):
        for i in range(6):
            m.box(((i-2.5)*.52,.139,side*1.22),(.51,.23,.12),STONE[(i+int(side>0))%4],.044)
        for i in range(4):
            m.box((side*1.575,.139,(i-1.5)*.60),(.12,.23,.585),STONE[(i*3+1)%4],.042)
    m.box((0,.282,0),(3.27,.10,2.56),TIMBER,.06)
    for row in range(8):
        z=(row-3.5)*.311
        cut=(-.51,.28,.72,-.18)[row%4]
        for col,(left,right) in enumerate(((-1.61,cut),(cut,1.61))):
            m.box(((left+right)/2,.349,z),(right-left-.014,.065,.300),PLANK[(row+col*2)%5],.015)
    for x in (-1.44,1.44):
        for z in (-1.08,1.08):
            m.box((x,.415,z),(.18,.10,.18),OAK,.025)
    # Low stone threshold and the first plank step, centered on the future door.
    m.box((.32,.085,1.50),(1.02,.17,.38),STONE[2],.065)
    m.box((.32,.19,1.31),(.98,.18,.38),STONE[1],.05)
    return m


def wall_and_door():
    m=Part('02_Walls_door_and_windows')
    for sign in (-1,1):
        m.box((0,1.25,sign*1.045),(2.94,1.74,.13),CREAM,.035)
        m.box((sign*1.405,1.25,0),(.13,1.74,2.00),'#f5d69b',.022)
        for y in (.469,2.08):
            m.box((0,y,sign*1.06),(3.01,.105,.174),LIGHT_OAK,.02)
            m.box((sign*1.42,y,0),(.173,.105,2.12),OAK,.021)
    for x in (-1.41,1.41):
        for z in (-1.045,1.045):
            m.box((x,1.253,z),(.169,1.77,.165),OAK,.022)
    for x in (-1.28,1.28):
        for z in (-1.115,1.115):
            m.beam((x,1.78,z),(x*.81,2.07,z),.080,LIGHT_OAK,.042)
    # Open-topped plaster shell and a curved plank door with oversized brass latch.
    def arch(cx, y, w, straight, z, front, paint):
        r=w/2
        pts=[(cx-r,y),(cx+r,y)]+[(cx+r*cos(t*pi/8),y+straight+r*sin(t*pi/8)) for t in range(9)]
        m.facade(pts,z,front,paint)
    cx=.35
    arch(cx,.375,.94,.98,1.096,1.177,TIMBER)
    arch(cx,.375,.774,.984,1.17,1.198,'#4c8b81')
    for dx in (-.23,-.077,.077,.23):
        h=1.345-(.085 if abs(dx)>.1 else .018)
        m.box((cx+dx,.385+h/2,1.201),(.012,h,.016),'#397a71')
    for y in (.67,1.07):
        m.box((cx-.287,y,1.22),(.145,.046,.035),'#5d5c49',.012)
    m.cylinder((cx+.246,.90,1.218),(cx+.246,.90,1.282),.067,.059,GOLD,10)
    m.box((cx,.374,1.17),(.95,.081,.32),'#edd3ab',.033)
    # Tall paired glass panes in the facade, cozy cross-frame on a side window.
    def window(sidex):
        def block(u,y,depth,w,h,d,p):
            if sidex:
                m.box((-1.46-depth,y,-u-.06),(d,h,w),p,.014)
            else:
                m.box((u-.71,y,1.105+depth),(w,h,d),p,.014)
        block(0,1.30,.031,.74,.80,.08,TIMBER)
        block(0,1.311,.08,.621,.666,.047,GLASS)
        for u in (-.153,.153):
            block(u,1.453,.108,.253,.28,.03,'#99bbb2')
            block(u,1.165,.108,.253,.205,.03,'#7b9f9f')
        block(0,1.316,.13,.045,.657,.039,'#e8bd83')
        block(0,1.307,.136,.626,.048,.04,'#dfad72')
        block(0,.876,.104,.862,.099,.22,'#b47b4e')
        if sidex:
            for sign in (-1,1):
                block(sign*.482,1.30,.055,.158,.73,.073,TEAL)
                for y in (1.08,1.52):
                    block(sign*.482,y,.1,.159,.043,.031,'#a4c4aa')
    window(False)
    window(True)
    m.box((1.025,1.495,1.16),(.166,.24,.12),TIMBER,.022)
    m.box((1.025,1.536,1.236),(.205,.233,.116),'#f2c56f',.027)
    for y,w in ((1.400,.24),(1.661,.26)):
        m.box((1.025,y,1.236),(w,.048,.17),TIMBER,.026)
    return m


def roof(tiles=CLAY):
    m=Part('03_Gables_sun_window_and_tiled_roof')
    eave, peak = 2.17, 3.31
    # Plaster gables sit underneath the overhanging timber fascia.
    m.facade([(-1.5,2.085),(1.5,2.085),(0,3.18)],-1.111,-1.004,CREAM)
    m.facade([(-1.5,2.085),(1.5,2.085),(0,3.18)],1.004,1.111,CREAM)
    m.box((0,2.115,1.12),(3.02,.105,.10),LIGHT_OAK,.016)
    # A sun-shaped attic window gives this particular house a recognizable face.
    for z1,z2,r,p in ((1.108,1.155,.228,TIMBER),(1.152,1.175,.177,'#5c9c97'),(1.175,1.192,.112,'#e6b568')):
        m.cylinder((0,2.545,z1),(0,2.545,z2),r,r,p,12)
    m.box((0,2.547,1.207),(.023,.222,.026),'#fff1bc')
    m.box((0,2.546,1.207),(.216,.023,.026),'#fff1bc')
    w,d=1.72,1.315
    def height(ax):
        return peak-(peak-eave)*abs(ax)/w
    for sign in (-1,1):
        profile=[(0,peak),(sign*w,eave),(sign*w,eave-.086),(0,peak-.086)]
        m.facade(profile,-d,d,TIMBER)
        # Staggered tile rows are thicker at the exposed edge and overhang the next row.
        for row in range(4):
            a=max(0,w*row/4-.029)
            b=w*(row+1)/4+.013
            cuts=[-d]+[(-d+i*.437+(row%2)*.219) for i in range(7) if -d+.05<(-d+i*.437+(row%2)*.219)<d-.05]+[d]
            for col,(left,right) in enumerate(zip(cuts,cuts[1:])):
                xx0,xx1=sign*a,sign*b
                z0,z1=left+.005,right-.005
                corners=[(xx0,z0+.011),(xx1-sign*.035,z0),(xx1,z0+.033),(xx1,z1-.033),(xx1-sign*.035,z1),(xx0,z1-.009)]
                h=.031+(3-row)*.009
                m.solid([[(x,height(x)+h+level+(0.013 if abs(x)>.95*b else 0),z) for x,z in corners] for level in (0,.056)],tiles[(row*3+col*5+int(sign>0)+col//3)%len(tiles)])
        m.box((sign*1.717,eave-.045,0),(.085,.11,2.73),TIMBER,.02)
        for z in (-1.33,1.33):
            m.beam((sign*w,eave-.03,z),(0,peak-.015,z),.104,'#b27850',.092)
    for i in range(6):
        z=-1.34+i*.445
        m.cylinder((0,peak+.07,z),(0,peak+.07,z+.455),.102,.11,tiles[(i*3)%len(tiles)],8)
    # Brick seam and terracotta cap read at small scales.
    m.box((.82,2.99,-.66),(.34,.88,.34),'#c08d72',.033)
    for i,y in enumerate((3.056,3.233)):
        m.box((.82+(-.071 if i else .065),y,-.479),(.15,.045,.025),'#e3b290',.01)
    m.box((.82,3.42,-.66),(.445,.13,.434),'#bc7454',.037)
    m.box((.82,3.485,-.66),(.273,.017,.259),'#6a5146',.017)
    return m


def flower_pot():
    m=Part('Sunny_flower_pot')
    m.cylinder((0,.02,0),(0,.335,0),.155,.258,'#c17d56',10)
    m.cylinder((0,.303,0),(0,.389,0),.27,.28,'#e49c6d',10)
    m.cylinder((0,.391,0),(0,.395,0),.237,.237,'#695340',10)
    for x,y,z,scale in ((-.14,.88,.015,1),(.13,.77,.055,.82),(.04,.94,-.11,.66)):
        m.cylinder((x*.29,.38,z*.2),(x,y,z),.022,.017,'#6b8e61',7)
        m.gem((x-.06,y-.25,z),(.095,.038,.062),'#81a674',7)
        m.gem((x+.071,y-.17,z-.015),(.09,.046,.05),'#709765',7)
        for i in range(7):
            a=2*pi*i/7
            m.gem((x+cos(a)*.102*scale,y+sin(a)*.102*scale,z+.015),(.076*scale,.073*scale,.042*scale),('#f1b642','#f5ca57')[i%2],6)
        m.gem((x,y,z+.057),(.067*scale,.067*scale,.043*scale),'#a56b35',8)
    return m


def mailbox():
    m=Part('Teal_letterbox')
    m.box((0,.045,0),(.44,.09,.38),'#acaa92',.042)
    m.box((0,.377,0),(.142,.71,.154),'#bc895b',.025)
    m.box((0,.167,0),(.196,.14,.20),'#a37752',.028)
    m.box((0,.701,0),(.55,.068,.515),'#9e714e',.019)
    w=.255
    outline=[(-w,.718),(w,.718),(w,1.018)]+[(w*cos(i*pi/8),1.018+.17*sin(i*pi/8)) for i in range(1,9)]
    m.facade(outline,-.24,.23,'#4c9186')
    m.facade([(x*.87,.743+(y-.718)*.89) for x,y in outline],.229,.25,'#78ada1')
    m.box((0,.987,.263),(.29,.05,.029),'#355d5d',.012)
    m.box((0,.877,.266),(.069,.043,.03),'#f3bd67',.01)
    m.box((-.274,1.072,-.053),(.045,.294,.041),TIMBER,.008)
    m.box((-.277,1.20,.023),(.045,.109,.176),'#e3835c',.015)
    return m
