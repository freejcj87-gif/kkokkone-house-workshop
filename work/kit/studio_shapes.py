"""One-unit original low-poly studio collection, Y up, front +Z."""
from math import cos, pi, sin
import numpy as np
from geometry import Part, unit
from extension import flower, leaf, ROSE, CREAM, FERN

OAK='#af7c52'; HONEY='#d9aa75'; DARK='#795943'; CREAM_WALL='#f1deb3'; TEAL='#538e81'; IVORY='#ffeece'; GOLD='#e5b55a'; IRON='#667678'; GLASS='#9fd9cd'; GREEN='#709669'


def rb(m,pos,size,color,yaw=0,bevel=0):
    """A block pivoted about its own center, primarily for trim and spines."""
    first=len(m.triangles);m.box((0,0,0),size,color,bevel)
    c,s=cos(yaw),sin(yaw);rot=np.array([[c,0,-s],[0,1,0],[s,0,c]])
    for i in range(first,len(m.triangles)):
        pts,n,p=m.triangles[i];m.triangles[i]=(pts@rot+pos,n@rot,p)


def ring(cx,cz,y,r,n,offset=0,aspect=1):
    return [(cx+cos(2*pi*i/n+offset)*r,y,cz+sin(2*pi*i/n+offset)*r*aspect) for i in range(n)]


def pot(m,x,y,z,r,h,tone='#bc795e'):
    m.cylinder((x,y,z),(x,y+h*.87,z),r*.63,r,tone,9)
    m.cylinder((x,y+h*.83,z),(x,y+h,z),r*1.05,r*1.06,tone,9)
    m.cylinder((x,y+h,z),(x,y+h+.004,z),r*.87,r*.87,'#685443',9)


def floor(kind):
    m=Part('Flush_surface_'+kind)
    # Foundation meets neighboring cells exactly. Finish lies at grade, y=0.
    m.box((0,-.038,0),(1,.064,1),'#927961' if kind=='oak' else '#adab97')
    if kind=='oak':
        for j in range(5):
            cut=(-.14,.20,-.30,.076,-.02)[j]
            for k,(a,b) in enumerate(((-.5,cut),(cut,.5))):
                m.box(((a+b)/2,-.007,(j-2)*.2),(b-a-.008,.014,.191),('#f2ca90','#d2a675','#e1b680','#e9c18b')[(k*2+j)%4],.004)
            for x in (-.442,.442): m.cylinder((x,-.002,(j-2)*.2+.064),(x,.0002,(j-2)*.2+.064),.008,.008,'#a17d59',6)
    elif kind=='stone':
        shades=('#bac0b4','#afbaae','#c8c3ad','#a3ada5','#c1bda9')
        for j,edges in enumerate(([-.5,-.12,.22,.5],[-.5,-.29,.06,.5],[-.5,-.04,.24,.5])):
            for i,(a,b) in enumerate(zip(edges,edges[1:])):
                m.moulding(((a+b)/2,-.008,(j-1)/3),(b-a-.012,.016,.323),shades[(i+j*3)%5],.006)
    else:
        n=3 if kind=='tile' else 4
        for i in range(n):
            for j in range(n):
                x=(i+.5)/n-.5;z=(j+.5)/n-.5
                p=(('#8fb9b0','#a5c8bc','#7eaaa2')[(i+2*j)%3] if kind=='tile' else ('#e6bb75','#fbebc9')[(i+j)%2]);m.box((x,-.007,z),(1/n-.008,.014,1/n-.008),p,.013 if kind=='tile' else .005)
                if kind=='tile':
                    rb(m,(x,.001,z),(.074,.004,.073),'#e1d7ad',pi/4)
                    rb(m,(x,.003,z),(.032,.005,.032),TEAL,pi/4)
    return [m]


def wall(kind):
    m=Part('Edge_frame_'+kind);parts=[m];height=.72; thick=.074
    if kind not in ('window','door'):
        m.box((0,height/2,0),(1,height,thick),CREAM_WALL if kind!='brick' else '#d2b39a')
    if kind=='cream':
        for z in (-.043,.043):
            m.box((0,.12,z),(1,.24,.016),'#cbb58c');m.box((0,.235,z),(1,.034,.025),HONEY)
            for x in (-.39,-.20,0,.20,.39):m.box((x,.114,z*1.19),(.012,.203,.01),'#b4a581')
    if kind=='brick':
        shades=('#d69476','#bd7962','#dba185','#c7866f','#ca8a71')
        for j in range(5):
            edges = [-.5,-.25,0,.25,.5] if j%2==0 else [-.5,-.37,-.12,.12,.37,.5]
            for i,(a,b) in enumerate(zip(edges,edges[1:])):
                m.box(((a+b)/2,.07+j*.134,0),(b-a-.014,.119,.092),shades[(i+j*3)%5],.009)
    if kind=='timber':
        for x in (-.454,.454,0):
            m.moulding((x,.356,0),(.082,.71,.118),'#986b45',.010)
            m.moulding((x,.085,0),(.094,.154,.126),'#8b684b',.008)
        for z in (-.061,.061):
            for sign in (-1,1):
                m.beam((sign*.045,.16,z),(sign*.421,.58,z),.060,DARK,.030)
                for x,y in ((sign*.054,.172),(sign*.405,.565)):
                    m.cylinder((x,y,z),(x,y,z*1.31),.012,.011,'#554a3a',9)
        m.moulding((0,.148,0),(1,.060,.126),OAK,.006)
        m.moulding((0,.662,0),(1,.062,.117),'#a07550',.008)
    if kind=='window':
        for x in (-.39,.39):m.box((x,.36,0),(.22,.72,thick),CREAM_WALL)
        m.box((0,.114,0),(.59,.228,thick),'#e4cfa5'); m.box((0,.655,0),(.59,.13,thick),CREAM_WALL)
        pane=Part('Clear_window_glass');pane.box((0,.41,0),(.535,.35,.009),GLASS);parts.append(pane)
        for x in (-.277,0,.277):m.box((x,.41,0),(.045 if x else .023,.415,.095),TEAL if x else HONEY)
        for y in (.22,.60,.412):m.box((0,y,0),(.60,.043 if y!=.412 else .022,.095),TEAL if y!=.412 else HONEY)
        m.box((0,.198,0),(.695,.043,.153),HONEY,.012)
        # Recess the glazing between panelled shutters. They read from either side of a room.
        for sign in (-1,1):
            for x in (-.368,.368):
                m.box((x,.407,sign*.059),(.122,.357,.033),'#3d776e',.008)
                for y in (.29,.355,.420,.485,.55):
                    m.box((x,y,sign*.079),(.095,.022,.014),'#78a693',.003)
        m.box((0,.625,0),(.664,.034,.137),'#e2b37e',.006)
        for x in (-.152,.125):m.beam((x-.06,.456,.009),(x+.018,.532,.009),.011,'#e9f3d4',.004)
    if kind=='door':
        for x in (-.40,.40):m.box((x,.36,0),(.20,.72,thick),CREAM_WALL)
        m.box((0,.684,0),(.62,.072,thick),CREAM_WALL)
        for x in (-.28,.28):m.box((x,.328,0),(.052,.656,.11),DARK)
        m.box((0,.639,0),(.62,.052,.11),HONEY)
        for i in range(5):m.box(((i-2)*.1005,.307,0),(.099,.60,.061),('#559487','#559084','#609c8e')[i%3],.004)
        for z in (-.043,.043):
            m.box((0,.46,z),(.186,.155,.022),HONEY,.008);m.box((0,.46,z*1.31),(.15,.12,.016),'#a8cab8');m.box((0,.46,z*1.56),(.015,.12,.010),IVORY)
            m.gem((.164,.302,z*1.4),(.024,.024,.021),GOLD,7)
            for y in (.15,.52):m.box((-.195,y,z),(.089,.022,.014),IRON)
            for x in (-.100,.100):
                m.box((x,.177,z),(.135,.164,.015),'#367669',.008)
                m.box((x,.177,z*1.18),(.111,.132,.010),'#659b86',.005)
        m.box((0,.02,0),(.63,.04,.19),'#b18b65',.009)
    for y,h,p in ((.018,.036,'#a18e73'),(.701,.038,HONEY if kind!='brick' else '#d1a089')):m.box((0,y,0),(1,h,.10),p,.005)
    return parts


def hip(m,lo,hi,half0,half1,paint):
    def square(y,r):return [(-r,y,-r),(r,y,-r),(r,y,r),(-r,y,r)]
    m.solid([square(lo,half0),square(hi,half1)],paint)


def roof_unit(kind):
    m=Part('Hipped_'+kind);parts=[m]
    base=.709;span=.50;rise=.37
    palettes={'tile':('#c97e5d','#df9270','#ecaa7f','#d58a68'),'slate':('#667888','#758999','#8397a1','#627984'),'green':('#71906c','#83a480','#769273','#96ae86'),'floral':('#7c9864','#9bb57b','#82a46b','#a6bd82')};pal=palettes[kind]
    m.box((0,.71,0),(.995,.055,.995),DARK,.012)
    # Each of the four hips is subdivided into staggered, tapered shingles.
    for row in range(4):
        r0=span*(1-row*.24);r1=span*(1-(row+1)*.24);y0=base+rise*row*.24+.024;y1=base+rise*(row+1)*.24+.024
        hip(m,y0-.02,y1,r0,r1,pal[(row+1)%4]);n=4-row
        for side in range(4):
            for j in range(n):
                f0=-1+2*j/n+.011;f1=-1+2*(j+1)/n-.011
                ring0=[(r0*f0,y0,r0),(r0*f1,y0,r0),(r1*f1,y1,r1),(r1*f0,y1,r1)]
                rot=np.array([[cos(side*pi/2),0,-sin(side*pi/2)],[0,1,0],[sin(side*pi/2),0,cos(side*pi/2)]])
                ring0=np.array(ring0)@rot;m.solid([ring0,ring0+[0,.021,0]],pal[(side+j*3+row)%4]);
    if kind=='tile':
        for sx,sz in ((1,1),(1,-1),(-1,1),(-1,-1)):m.cylinder((sx*.487,.735,sz*.487),(sx*.023,1.10,sz*.023),.023,.016,'#edac80',7)
        m.gem((0,1.112,0),(.039,.039,.039),GOLD,7)
    if kind=='slate':m.box((.16,1.028,-.105),(.107,.221,.105),'#aab0a8',.01);m.box((.16,1.143,-.105),(.14,.034,.14),'#626f73',.01)
    if kind in ('green','floral'):
        p=Part('Roof_garden_flowers');parts.append(p)
        pts=[(-.39,.26),(-.33,.15),(-.27,.06),(-.22,-.04),(-.16,-.13)]
        for i,(x,z) in enumerate(pts):
            y=base+rise*(1-max(abs(x),abs(z))/span)+.06
            if kind=='floral':p.gem((x,y,z),(.078,.038,.061),FERN[i%4],6)
            else:
                for j,(dx,dz) in enumerate(((-.062,-.047),(.061,.020))):
                    end_y=base+rise*(1-max(abs(x+dx),abs(z+dz))/span)+.081
                    leaf(p,(x,y,z),(x+dx,end_y,z+dz),(-.54,.84,0),.023,FERN[(i+j)%4])
            if kind=='floral':flower(p,(x,y+.030,z),.066,(-.45,.85,.16),ROSE if i%2==0 else CREAM,False,i*.37)
        if kind=='floral':
            for i,(x,z) in enumerate(((-.17,.38),(.035,.32),(.22,.26),(.29,.11),(.32,-.08))):
                y=base+rise*(1-max(abs(x),abs(z))/span)+.071
                flower(p,(x,y,z),.064,(.17,.82,.54),CREAM if i%2 else ROSE,False,i*.61)
    return parts


def garden(kind):
    m=Part(kind.replace('-','_'));parts=[m]
    if kind=='fence-picket':
        for y in (.14,.32):m.box((0,y,-.032),(.977,.053,.045),'#ae8b62',.006)
        for i in range(7):
            x=(i-3)*.141;w=.047;h=.445 if i%2 else .473
            m.facade([(x-w,.025),(x+w,.025),(x+w,h-.069),(x,h),(x-w,h-.069)],-.024,.028,'#f7e5bf' if i%2 else '#e8d5ad')
            m.gem((x,.309,.029),(.009,.009,.006),'#bba178',5)
    elif kind=='gate-wood':
        for x in (-.434,.434):
            m.box((x,.324,0),(.11,.648,.143),OAK,.015);m.box((x,.621,0),(.143,.065,.164),HONEY,.013);m.gem((x,.688,0),(.075,.07,.080),HONEY,5)
        for i in range(6):
            x=(i-2.5)*.120;h=.485+.095*cos(x/.4*pi/2)
            m.facade([(x-.056,.063),(x+.056,.063),(x+.056,h-.029),(x,h),(x-.056,h-.029)],-.035,.019,('#cca16b','#ddb17b')[i%2])
        for y in (.139,.410):m.box((0,y,.035),(.712,.057,.033),'#966c48',.005)
        m.beam((-.318,.147,.055),(.312,.404,.055),.054,'#b48657',.031);m.box((.303,.408,.067),(.118,.036,.029),'#536864',.005)
    elif kind=='pond-lily':
        pts=[(-.45,-.12),(-.30,-.34),(-.06,-.39),(.21,-.33),(.385,-.20),(.43,.045),(.324,.249),(.074,.353),(-.19,.305),(-.398,.19)]
        m.solid([[(x,y,z) for x,z in pts] for y in (0,.065)],'#a49c86');m.solid([[(x*.87,y,z*.85) for x,z in pts] for y in (.065,.080)],'#6aada8')
        for i,(x,z) in enumerate(pts):m.gem((x,.063,z),(.100,.052,.087),('#c4b89e','#b1b39a','#d3c6a8')[i%3],6)
        for i,(x,z,r) in enumerate(((-.15,.065,.093),(.038,.163,.068),(.205,-.053,.074))):
            m.cylinder((x,.080,z),(x,.087,z),r,r,('#72a184','#87ad83')[i%2],9)
        flower(m,(-.15,.105,.058),.068,(-.14,1,.2),ROSE,False,.35)
        for i in range(4):m.beam((-.21+i*.04,.09,-.20),(-.22+i*.055,.22+i%2*.077,-.21),.012,('#86a36c','#a3b879')[i%2])
    elif kind=='tree-apple':
        m.cylinder((0,0,0),(-.011,.62,.01),.10,.063,'#9f7650',8)
        for x,y,z in ((-.24,.65,.02),(.23,.75,-.06),(.08,.86,.11)):
            m.cylinder((-.006,.40,.01),(x,y,z),.056,.03,OAK,7)
        clusters=[(-.20,.72,.018,.24),(.185,.77,-.06,.248),(.006,.915,-.067,.282),(.044,.75,.172,.235),(-.16,.865,-.126,.194)]
        for i,(x,y,z,r) in enumerate(clusters):m.gem((x,y,z),(r,r*.9,r*.9),('#77996a','#809e65','#9db576','#84a66f','#91a96b')[i],8)
        for i,(x,y,z) in enumerate(((-.371,.736,.145),(-.276,.866,.163),(-.175,.684,.214),(.006,.886,.266),(.145,.764,.331),(.315,.796,.115),(.17,1.02,.088),(-.125,.977,-.247),(-.176,.986,.094))):
            m.gem((x,y,z),(.052,.050,.05),('#cc6658','#de775e','#bc5e51')[i%3],7)
            m.gem((x-.013,y+.018,z+.026),(.011,.012,.009),'#fac3a3',5)
    elif kind=='hedge-flower':
        m.box((0,.058,0),(.89,.116,.37),'#bf9572',.045);m.box((0,.107,0),(.92,.055,.401),'#d4b08e',.043)
        for i,x in enumerate((-.272,-.01,.269)):
            m.gem((x,.278,0),(.186,.174+(i%2)*.043,.18),('#7c9a70','#8eaa78','#769570')[i],8)
        for i,(x,y,z) in enumerate(((-.32,.32,.116),(-.22,.403,.03),(-.12,.265,.159),(.018,.406,.097),(.16,.29,.119),(.30,.37,.099),(.36,.245,.102))):
            flower(m,(x,y,z),.049,(-.18,.51,.94),ROSE if i%3 else CREAM,False,i)
    elif kind=='swing':
        for x in (-.37,.37):
            for z in (-.254,.254):m.beam((x,.010,z),(x,.833,0),.054,HONEY)
            m.beam((x,.339,-.164),(x,.339,.164),.036,OAK)
        m.cylinder((-.432,.835,0),(.432,.835,0),.045,.045,'#b98855',9)
        for x in (-.177,.177):
            m.cylinder((x,.82,.002),(x,.258,.041),.012,.012,'#c3a16b',6)
            m.cylinder((x,.831,0),(x,.831,.018),.036,.036,TEAL,8)
        m.box((0,.249,.040),(.439,.054,.203),TEAL,.014);m.box((0,.279,.040),(.416,.012,.185),'#91b6a1',.009)
    elif kind=='path-stones':
        for i,(x,z,rx,rz,yaw) in enumerate(((-.264,-.285,.156,.098,.36),(-.05,-.15,.177,.106,-.2),(.057,.060,.18,.11,.22),(.239,.237,.165,.105,-.45))):
            pts=[(x+rx*cos(k*pi/4+yaw)*(1+.06*sin(3*k)),z+rz*sin(k*pi/4+yaw)) for k in range(8)];m.solid([[(a,h,b) for a,b in pts] for h in (0,.052+i%2*.011)],('#c8bda6','#b3b4a4','#d4c7ad','#aaa99c')[i]);
            if i%2==0:rb(m,(x-.055,.056,z-.002),(.064,.006,.036),'#dbcfb7',yaw,.01)
    elif kind=='fountain':
        for y0,y1,r0,r1,c in ((0,.048,.371,.41,'#a0a393'),(.048,.106,.41,.396,'#c9c6ad'),(.105,.122,.352,.356,'#85bbb0'),(.119,.389,.086,.066,'#a5a995'),(.31,.375,.087,.166,'#bdbea6'),(.368,.424,.164,.201,'#ccceb4'),(.421,.436,.174,.171,'#82b6ad'),(.427,.57,.055,.042,'#b4baa3')):
            m.cylinder((0,y0,0),(0,y1,0),r0,r1,c,12)
        m.gem((0,.59,0),(.052,.058,.052),GOLD,8)
        for a in (0,pi/2,pi,3*pi/2):
            pts=[(cos(a)*r,y,sin(a)*r) for r,y in ((.022,.553),(.074,.66),(.12,.652),(.163,.552),(.153,.439))]
            for p,q in zip(pts,pts[1:]):m.cylinder(p,q,.010,.009,'#a6d9c8',5)
    elif kind=='greenhouse':
        m.box((0,.054,0),(.801,.108,.704),'#c2b49a',.018);w,d=.38,.324;eave=.58;peak=.79
        glass=Part('Clear_greenhouse_glass');parts.append(glass)
        for z in (-d,d):
            glass.box((0,.339,z),(.73,.466,.009),'#b2d7bd');glass.facade([(-w,eave),(w,eave),(0,peak)],z-.004,z+.004,'#b2d7bd')
            for x in (-w,0,w):m.box((x,.337,z),(.030,.474,.034),TEAL)
            for y in (.11,eave):m.box((0,y,z),(.78,.032,.036),TEAL)
            for x in (-w,w):m.beam((x,eave,z),(0,peak,z),.035,TEAL)
        for x in (-w,w):
            glass.box((x,.347,0),(.009,.47,.63),'#b2d7bd');m.box((x,eave,0),(.04,.037,.68),TEAL);m.box((x,.34,0),(.035,.46,.033),TEAL)
            pts=np.array([(x,eave,-d),(x,eave,d),(0,peak,d),(0,peak,-d)]);glass.solid([pts,pts+[0,.008,0]],'#c5e1c8')
        m.box((0,peak,0),(.042,.036,.70),TEAL);m.box((0,.317,d+.014),(.168,.374,.019),'#d0cfab');m.box((0,.365,d+.025),(.122,.19,.019),'#9cc5b3');m.gem((.045,.223,d+.05),(.012,.012,.013),GOLD,7)
        for i,x in enumerate((-.27,.23)):
            pot(m,x,.107,-.032,.077,.10);m.gem((x,.270,-.03),(.085,.119,.079),FERN[(i+1)%4],7)
    return parts


def material(kind):
    m=Part('Collected_'+kind);parts=[m]
    if kind=='glass':
        pane=Part('Clear_recovered_bottle_and_shards');parts.append(pane)
        x,z=-.097,-.05
        heights=((.017,.133),(.074,.175),(.255,.174),(.327,.121),(.354,.066),(.439,.064))
        pane.solid([ring(x,z,y,r,9) for y,r in heights],'#89c4bb')
        m.cylinder((x,.009,z),(x,.031,z),.135,.149,'#76aaa5',9)
        m.cylinder((x,.432,z),(x,.462,z),.080,.081,'#8dbab2',9);m.cylinder((x,.463,z),(x,.464,z),.049,.049,'#668e8c',9)
        m.beam((x-.131,.093,z+.069),(x-.139,.234,z+.074),.017,'#dff4df',.008)
        for i,(cx,y,cz,w) in enumerate(((.116,.006,.124,.112),(.193,.009,-.02,.096))):
            shape=np.array([[-w*.7,0,w*.8],[w,0,w*.60],[w*.48,.08+i*.085,-w*.50],[-w*.25,.10+i*.15,-w*.62]])+[cx,y,cz]
            pane.solid([shape,shape+[0,.014,0]],'#91c8b6');
            for a,b in zip(shape,np.roll(shape,1,axis=0)):m.beam(a,b,.011,'#95beb4')
    elif kind=='metal':
        for i,(x,y,z) in enumerate(((-.14,0,.066),(.17,0,.066),(.013,.127,-.019))):
            def rect(w,h,d):return [(x-w,h,z-d),(x+w,h,z-d),(x+w,h,z+d),(x-w,h,z+d)]
            m.solid([rect(.128,y,.221),rect(.105,y+.122,.189)],('#8da2a4','#b2bfbc','#c1cac4')[i]);m.box((x-.025,y+.122,z+.061),(.114,.005,.047),'#d8dcd0',.007)
    elif kind=='cloth':
        for i,(x,y,z,p) in enumerate(((0,.047,.012,'#6d9e91'),(-.026,.12,-.001,'#e6b579'),(.003,.186,-.035,'#d5998d'))):
            m.box((x,y,z),(.52-i*.026,.085,.378-i*.016),p,.034);m.box((x,y-.013,z+.187-i*.009),(.426-i*.022,.016,.012),('#a2c2a3','#f7d597','#ecc1a5')[i]);
        m.box((.139,.23,-.037),(.052,.008,.326),'#f2cdb0',.006)
        for z in np.linspace(-.17,.091,6):m.box((-.155,.232,z),(.014,.006,.020),'#ffdec1')
    elif kind=='leaf':
        for i,(x,y,z,w) in enumerate(((-.24,.39,.01,.101),(.22,.45,-.014,.12),(.034,.56,-.047,.123),(-.18,.28,.19,.108),(.175,.259,.183,.108))):
            start=(.012,.035,.112);tip=(x,y,z);n=(-.23,.61,1);leaf(m,start,tip,n,w,FERN[(i+1)%4]);m.cylinder(start,(x*.80,y*.8,z*.80+.022),.010,.004,'#b6bb7b',5)
        m.cylinder((.025,0,.17),(.012,.11,.089),.018,.01,OAK,6)
    return parts


def furniture(kind):
    m=Part(kind.replace('-','_'));parts=[m]
    if kind=='bed-quilt':
        for x in (-.275,.275):
            for z in (-.38,.38):m.box((x,.132,z),(.07,.265,.075),OAK,.012)
        m.box((0,.196,0),(.61,.092,.86),HONEY,.023)
        m.box((0,.43,-.39),(.623,.38,.066),OAK,.032)
        for x in (-.295,.295):m.gem((x,.64,-.39),(.052,.053,.052),HONEY,7)
        m.box((0,.284,.016),(.58,.12,.77),IVORY,.051)
        m.box((0,.371,-.215),(.446,.087,.188),'#eed5a9',.041)
        for x in (-.15,.15):m.box((x,.418,-.215),(.014,.009,.138),'#c6ad89')
        for i in range(3):
            for j in range(4):
                m.box(((i-1)*.186,.35,.01+j*.095),(.182,.050,.094),('#cc7a72','#eeae90','#79a6a0','#f4cc9c')[(j+i*3)%4],.006)
        m.box((0,.384,-.030),(.569,.028,.069),'#f5c392',.010)
        m.box((0,.225,.415),(.63,.177,.061),HONEY,.015)
    elif kind=='table-round':
        for a in (pi/3,pi,5*pi/3):m.beam((cos(a)*.22,0,sin(a)*.22),(cos(a)*.12,.35,sin(a)*.12),.062,OAK)
        m.cylinder((0,.326,0),(0,.383,0),.359,.366,'#ae7e55',16);m.cylinder((0,.383,0),(0,.402,0),.366,.348,'#e3b87f',16)
        rb(m,(.124,.427,.085),(.16,.035,.118),'#789b93',-.37,.008);rb(m,(.122,.449,.08),(.151,.011,.107),IVORY,-.37)
        pot(m,-.084,.405,-.067,.058,.098,'#bc7961');m.cylinder((-.087,.49,-.065),(-.090,.61,-.062),.007,.005,GREEN,5);flower(m,(-.087,.62,-.065),.046,(-.2,.6,1),CREAM,False)
    elif kind=='bookshelf':
        for x in (-.33,.33):m.box((x,.398,0),(.064,.795,.27),OAK,.012)
        m.box((0,.39,-.123),(.66,.76,.035),'#b7946b');
        for y in (.047,.302,.55,.791):m.box((0,y,0),(.702,.045,.285),HONEY,.009)
        colors=('#65968b','#db9875','#debd79','#7b8a9d','#c37e78','#e9d5a5')
        for j,base in enumerate((.07,.324,.573)):
            for i in range(6 if j!=1 else 4):
                w=(.046,.057,.048)[i%3];x=-.249+i*.080;h=(.155,.197,.166,.183)[(j+i)%4];p=colors[(j*3+i)%6]
                m.box((x,base+h/2,.007),(w,h,.175),p,.005);m.box((x,base+h*.7,.097),(w*.70,.013,.008),IVORY)
            if j==1:
                for k in range(3):m.box((.163,base+.019+k*.034,.045),(.169,.031,.119),colors[k+1],.006)
    elif kind=='rug-woven':
        m.box((0,.009,0),(.73,.018,.90),'#c27c6c',.012);m.box((0,.021,0),(.657,.009,.83),'#e6bc88',.006);m.box((0,.029,0),(.608,.007,.77),'#688f84',.008)
        for j,z in enumerate((-.235,0,.235)):
            rb(m,(0,.035,z),(.15,.007,.15),IVORY,pi/4);rb(m,(0,.040,z),(.083,.006,.083),'#c77e70',pi/4)
            for x in (-.205,.205):rb(m,(x,.036,z),(.052,.007,.052),'#dbb776',pi/4)
        for x in np.linspace(-.31,.31,12):
            for s in (-1,1):m.box((x,.010,s*.466),(.022,.012,.047),IVORY)
    elif kind=='sofa-mint':
        for x in (-.332,.332):
            for z in (-.157,.157):m.box((x,.072,z),(.065,.145,.075),OAK,.011)
        m.box((0,.177,0),(.825,.172,.476),'#6d9d8e',.036);m.box((0,.344,-.165),(.824,.316,.133),'#79ac9c',.056)
        for x in (-.329,.329):m.box((x,.306,.023),(.153,.23,.425),'#90bba7',.050)
        for x in (-.139,.139):m.box((x,.257,.045),(.276,.109,.307),'#aed0b3',.039)
        m.box((-.172,.375,-.062),(.15,.158,.06),'#e6ac86',.029);m.box((.17,.365,-.061),(.124,.135,.064),'#efcc91',.027)
    elif kind=='lamp-shade':
        m.cylinder((0,0,0),(0,.045,0),.166,.173,'#8f7556',12);m.cylinder((0,.045,0),(0,.065,0),.15,.119,HONEY,12)
        m.cylinder((0,.058,0),(0,.644,0),.022,.018,'#c69860',9);m.gem((0,.59,0),(.052,.07,.052),TEAL,8)
        for h,lo,hi,c in ((.62,.222,.218,'#c89260'),(.642,.218,.127,'#f2d7a5'),(.818,.127,.124,'#d8aa75')):
            length=.177 if h==.642 else .022;m.cylinder((0,h,0),(0,h+length,0),lo,hi,c,12)
        for a in np.linspace(0,2*pi,7)[:-1]:m.beam((.211*cos(a),.656,.211*sin(a)),(.129*cos(a),.812,.129*sin(a)),.009,'#d4b68c')
        m.gem((0,.851,0),(.026,.027,.026),GOLD,7)
    return parts
