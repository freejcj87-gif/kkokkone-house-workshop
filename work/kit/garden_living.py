"""Run inside Blender. Articulated toys and wearable meshes, in Y-up tile units.
Posed at runtime with the same bone pivots that are stored in the Blender file.
"""
from pathlib import Path
from math import pi, cos, sin, sqrt, exp
from collections import defaultdict
import json,struct
import bpy,bmesh,numpy as np
from mathutils import Vector

OUT=Path(__file__).resolve().parents[2]/'outputs/assets/landscape'
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
parts=defaultdict(list)
skeleton={}
tau=pi*2
dyes={'skin':'f6bd94','hair':'3b2c26','suit':'344e41','trim':'f3e7ca','pet':'cd5368'}
cream='fff5dd';gold='f5ae3e';ink='24191e';coral='ec6473'
def joint(name,parent,p):
    skeleton[name]=[parent,p]
def use(name,tag=''):
    global group
    assert name in skeleton
    group=parts[name,tag]
def grid(cols,rows,fn,col,smooth=True):
    pts=[fn(j/rows,i*tau/cols) for j in range(rows+1) for i in range(cols)]
    faces=[]
    for i in range(rows):
        for j in range(cols):
            a=i*cols+j;b=i*cols+(j+1)%cols
            faces.append((a,b,b+cols,a+cols))
    faces.extend([tuple(reversed(range(cols))),tuple(range(rows*cols,(rows+1)*cols))])
    group.append((pts,faces,col,smooth))
def egg(pos,r,col,n=12,tilt=0):
    x,y,z=pos;w,h,d=r
    def fn(t,a):
        e=(t-.5)*(pi-.028);v=h*sin(e);u=w*cos(e)*cos(a)
        return (x+u*cos(tilt)-v*sin(tilt),y+v*cos(tilt)+u*sin(tilt),z+d*sin(a)*cos(e))
    grid(n,max(5,n//2),fn,col)
def profile(levels,col,n=18):
    def fn(t,a):
        x,y,z,w,d=levels[round(t*(len(levels)-1))]
        return x+w*cos(a),y,z+d*sin(a)
    grid(n,len(levels)-1,fn,col)
def tube(curve,width,col,n=9):
    p=[Vector(k) for k in curve];directions=[];side=None
    if col.startswith('hair') and len(p)>3 and isinstance(width,list) and not isinstance(width[0],tuple):
        # Round the control polygon and the strand thickness together.
        for _ in range(2):
            def smooth(a):
                return [a[0]]+[u+(v-u)*t for u,v in zip(a,a[1:]) for t in (.25,.75)]+[a[-1]]
            p,width=smooth(p),smooth(width)
    for i in range(len(p)):
        v=(p[min(len(p)-1,i+1)]-p[max(0,i-1)]).normalized()
        if side is None:side=Vector((0,0,1)) if abs(v.z)<.93 else Vector((1,0,0))
        right=v.cross(side).normalized();side=right.cross(v).normalized()
        directions.append((right,side))
    def point(t,a):
        i=round(t*(len(p)-1));r,s=directions[i];w=width if isinstance(width,(int,float)) else width[i]
        u,v=w if isinstance(w,tuple) else (w,w)
        return tuple(p[i]+cos(a)*u*r+sin(a)*v*s)
    grid(n,len(p)-1,point,col)
def block(p,r,c):
    x,y,z=p;w,h,d=[a*.5 for a in r]
    grid(4,1,lambda t,a:(x+w*(1 if cos(a+.7)>0 else -1),y+h*(2*t-1),z+d*(1 if sin(a+.7)>0 else -1)),c,False)
def ring(x,y,z,r,width,c):
    tube([(x+r*cos(i*pi/14),y+r*sin(i*pi/14),z) for i in range(29)],width,c,7)
def blossom(x,y,z,r,c):
    for i in range(6):
        a=tau*i/6
        egg((x+r*.6*cos(a),y+r*.6*sin(a),z),(r*.47,r*.4,r*.23),c,10,a)
    egg((x,y,z+r*.16),(r*.41,r*.41,r*.27),gold)
def ribbon(x,y,z,r,c):
    for s in (-1,1):
        egg((x+s*r*.55,y+.06*r,z),(r*.62,r*.52,r*.28),c,14,s*.31)
        tube([(x,y,z),(x+s*r*.3,y-r*.48,z),(x+s*r*.58,y-r*.82,z+.004)],[(.13*r,.07*r),(.25*r,.08*r),(.22*r,.07*r)],c)
    egg((x,y,z+r*.2),(r*.32,r*.34,r*.18),'ffc775')
def face():
    use('head')
    def at(t,a):
        b=(t-.5)*(pi-.015);v=sin(b);w=cos(b)*(1+.105*exp(-((v+.34)/.34)**2)-.085*max(0,-v))
        return (.148*w*sin(a),.604+.146*v,.139*cos(b)*cos(a)+.012*max(0,-v))
    grid(52,28,at,'skin')
    def skin(x,y):
        v=(y-.604)/.146;k=1+.105*exp(-((v+.34)/.34)**2)-.085*max(0,-v)
        return .139*sqrt(max(.002,1-v*v-(x/(.148*k))**2))+.012*max(0,-v)
    for s in (-1,1):
        egg((s*.145,.571,0),(.024,.034,.02),'skin',14)
        egg((s*.153,.571,.015),(.01,.019,.007),'d3856a')
        brow=[]
        for j in range(8):
            x=s*(.030+j*.008);y=.619+.008*sin(j*pi/7)
            brow.append((x,y,skin(x,y)+.002))
        tube(brow,[.002,.004,.004,.004,.0036,.003,.002,.0005],'hair')
        x=s*.057;y=.584;z=skin(x,y)
        use('head','eye=open')
        egg((x,y,z),(.023,.024,.011),cream,20)
        egg((x-s*.003,y+.001,z+.006),(.019,.024,.012),ink,20)
        egg((x-s*.003,y-.003,z+.009),(.016,.019,.011),'67351e',20)
        egg((x-s*.003,y+.003,z+.013),(.012,.016,.008),ink,18)
        egg((x-.008,y+.011,z+.020),(.006,.006,.003),'fffdf0')
        egg((x+.004,y-.009,z+.020),(.0028,.0028,.002),'ffdbac')
        tube([(x+s*t,y+v,z+k) for t,v,k in [(-.02,.008,.004),(-.012,.019,.012),(0,.023,.009),(.014,.020,0),(.025,.01,-.007),(.030,.015,-.009)]],[.001,.003,.004,.004,.003,.0004],ink)
        use('head','eye=closed')
        tube([(x+s*t,y-.006+.009*(t/.022)**2,skin(x+s*t,y-.004)+.003) for t in [-.022,-.013,0,.013,.022,.026]],[.001,.003,.003,.003,.002,.0006],'57352c')
        use('head','makeup=freckles')
        for a,b in [(.069,.551),(.083,.552),(.075,.542),(.093,.545)]:
            egg((s*a,b,skin(a,b)+.0008),(.0026,.0026,.0025),'af5b37',8)
        use('head','makeup=peachblush')
        egg((s*.087,.548,skin(.087,.548)-.003),(.022,.011,.012),'f48774',16)
        use('head','makeup=star')
        for i in range(5):
            t=i*tau/5
            tube([(s*.084,.55,skin(.084,.55)+.003),(s*(.084+.016*sin(t)),.55+.016*cos(t),skin(.084+.016*sin(t),.55+.016*cos(t))+.002)],[.006,.001],'ffb129',6)
        use('head')
    egg((0,.558,.138),(.011,.009,.009),'skin',18)
    tube([(x,.522+.006*(x/.022)**2,skin(x,.522+.006*(x/.022)**2)+.002) for x in [-.022,-.016,-.009,0,.009,.016,.022]],[.001,.002,.003,.003,.003,.002,.001],'9d493a')
    use('head','accessory=glasses')
    for s in (-1,1):
        ring(s*.058,.582,.158,.043,.004,'854c33')
        tube([(s*.100,.585,.158),(s*.119,.589,.12),(s*.156,.59,0)],.0038,'a76d34')
    tube([(-.015,.587,.158),(0,.592,.159),(.015,.587,.158)],.0038,'b27d3e')
    use('head','accessory=bow');ribbon(-.112,.719,.138,.051,coral)
    use('head','accessory=flower');blossom(-.124,.678,.143,.039,cream)
def hair():
    use('head')
    # Parted fringe and brushed locks, swept from the crown to either temple.
    def cap(t,a):
        stop=1.03+1.47*(1-cos(a))*.5+.14*sin(2*a)
        f=.016+t*stop
        return .171*sin(f)*sin(a),.608+.169*cos(f),-.013+.171*sin(f)*cos(a)
    grid(44,19,cap,'hair')
    for s in (-1,1):
        for j in range(5):
            strand=[(-.042,.744+j*.003,.032-j*.014),
                    (s*.037,.746+j*.003,.079-j*.016),
                    (s*.097,.704+j*.005,.104-j*.012),
                    (s*(.137+j*.003),.65,.085-j*.012),
                    (s*(.144+j*.004),.587,.058-j*.010),
                    (s*.147,.534,.043-j*.012)]
            if s==1:
                strand[0]=(-.051,.719,.077-j*.016);strand[1]=(.022,.713+j*.007,.121-j*.016)
            tube(strand,[.021,.029,.027,.022,.013,.001],('hair','hair+','hair','hair','hair-')[j],12)
        use('head','hair=buns')
        egg((s*.146,.716,-.065),(.073,.071,.078),'hair',20)
        egg((s*.139,.683,-.043),(.062,.023,.066),'suit',14)
        for j in range(3):
            tube([(s*.101,.705,-.016-j*.013),(s*.16,.77,-.034-j*.013),(s*.197,.739,-.08-j*.013)],[.006,.014,.005],'hair+',10)
        use('head')
    for kind in ('short','bob','long','buns'):
        use('head','hair='+kind)
        bottom={'short':.51,'buns':.501,'bob':.441,'long':.287}[kind]
        def back(t,a):
            f=(a/tau-.5)*3.84+pi
            y=bottom+(.742-bottom)*t+.011*sin(f*9)*(1-t)
            q=(.87+.13*sin(pi*t))*(1-.48*t**3)
            return (q*.17*sin(f),y,-.028+q*.154*cos(f))
        for j in range(15):
            curve=[back(t,j*tau/14) for t in (1,.81,.61,.42,.22,.06,0)]
            if kind=='long':
                curve=[(x*(1+.07*sin(i*2+j)),y,z+.012*sin(i*2+j)-.036*(i/6)) for i,(x,y,z) in enumerate(curve)]
            tube(curve,[.029,.039,.041,.039,.032,.023,.003],('hair','hair','hair+','hair','hair-')[j%5],10)
    use('head','hair=long')
    for s in (-1,1):
        tube([(s*.137,.634,.057),(s*.141,.549,.06),(s*.118,.49,.03),(s*.116,.412,.078),(s*.127,.354,.051),(s*.103,.318,.045)],
            [.028,.031,.025,.026,.016,.002],'hair+',12)

def child():
    joint('hip',None,(0,.26,0));joint('spine','hip',(0,.275,0))
    joint('head','spine',(0,.478,0))
    face();hair()
    use('spine')
    egg((0,.46,0),(.049,.076,.049),'skin')
    for kind,clr in [('stripe','fdf1da'),('overalls','suit'),('hoodie','516483'),('dress','ffefda')]:
        use('hip','outfit='+kind);egg((0,.26,0),(.092,.048,.065),clr)
    joint('skirt','hip',(0,.321,0))
    for kind in ['stripe','overalls','hoodie','dress']:
        tag='outfit='+kind
        use('spine',tag)
        body=cream if kind=='overalls' else 'suit'
        profile([(0,.269,0,.103,.074),(0,.285,0,.105,.075),(0,.344,0,.086,.067),(0,.406,0,.096,.066),(0,.429,0,.083,.059),(0,.455,0,.049,.047)],body)
        profile([(0,.437,0,.073,.056),(0,.454,0,.057,.052),(0,.46,0,.053,.05)],'trim' if kind!='stripe' else 'suit+')
        if kind=='stripe':
            for y,w,d in [(.289,.105,.076),(.325,.094,.072),(.36,.091,.069),(.392,.097,.069),(.423,.09,.064)]:
                for offset in [0,.006]:
                    profile([(0,y+offset,0,w,d),(0,y+offset+.0028,0,w,d)],cream)
        elif kind=='overalls':
            profile([(0,.249,0,.096,.072),(0,.277,0,.112,.079),(0,.34,0,.097,.073)],'suit')
            block((0,.363,.063),(.128,.084,.016),'suit')
            for s in (-1,1):
                tube([(s*.046,.373,.071),(s*.066,.446,.038),(s*.064,.454,0),(s*.046,.334,-.066)],[(.014,.006)]*4,'suit')
                egg((s*.045,.383,.074),(.009,.009,.005),gold)
            block((0,.344,.076),(.064,.036,.008),'suit+')
        elif kind=='hoodie':
            egg((0,.427,-.063),(.121,.077,.063),'suit+')
            egg((0,.324,.058),(.066,.036,.024),'suit+')
            for s in (-1,1):
                tube([(s*.029,.439,.054),(s*.027,.38,.071)],.004,cream)
                egg((s*.027,.38,.071),(.006,.009,.006),gold)
        else:
            use('skirt',tag)
            def hem(t,a):
                r=.091+.066*t+.010*t*sin(a*13)
                return r*cos(a),.341-.145*t+.006*sin(a*13)*t,r*.79*sin(a)
            grid(52,6,hem,'suit')
            for j in range(10):
                a=j*tau/10
                egg((.14*cos(a),.219,.113*sin(a)),(.012,.012,.011),'trim',8)
            use('spine',tag)
            profile([(0,.323,0,.103,.082),(0,.342,0,.097,.076)],'trim')
            blossom(.04,.4,.067,.022,cream)
    for side,s in [('L',-1),('R',1)]:
        thigh='thigh'+side;shin='shin'+side;shoe='shoe'+side
        arm='arm'+side;fore='fore'+side;hand='hand'+side
        x=s*.049
        joint(thigh,'hip',(x,.26,0));joint(shin,thigh,(x,.15,0));joint(shoe,shin,(x,.041,0))
        for kind in ('overalls','stripe','dress','hoodie'):
            tag='outfit='+kind
            paint='suit' if kind=='overalls' else 'fbefda' if kind=='stripe' else 'ffefda' if kind=='dress' else '516483'
            use(thigh,tag)
            tube([(x,.288,0),(x,.255,0),(x,.20,0),(x,.15,0),(x,.131,0)],[.035,.053,.051,.043,.032],paint,14)
            use(shin,tag)
            tube([(x,.167,0),(x,.13,0),(x,.082,0),(x,.071,0)],[.037,.046,.044,.034],paint,14)
        use(shin)
        egg((x,.058,0),(.034,.04,.032),cream)
        use(shoe)
        egg((x,.032,.014),(.041,.034,.062),cream,14)
        egg((x,.019,.016),(.041,.016,.061),'f2d6b9')
        joint(arm,'spine',(s*.089,.407,0));joint(fore,arm,(s*.089,.30,0));joint(hand,fore,(s*.089,.199,0))
        x=s*.089
        use(arm)
        tube([(x,.414,0),(x,.35,0),(x,.302,0)],[.029,.025,.022],'skin',14)
        for kind in ('overalls','stripe','dress','hoodie'):
            tag='outfit='+kind
            use(arm,tag)
            clr=cream if kind=='overalls' else 'suit'
            egg((x,.394,0),(.042,.043,.043),clr)
            tube([(x,.412,0),(x,.381,0),(x,.346,0)],[.037,.041,.036],clr,16)
            if kind=='stripe':
                for y in (.36,.368,.392):
                    tube([(x,y,0),(x,y+.003,0)],.042,cream,16)
            if kind=='hoodie':
                tube([(x,.359,0),(x,.296,0)],.036,clr)
                use(fore,tag)
                tube([(x,.319,0),(x,.248,0),(x,.216,0)],[.032,.037,.028],clr)
                tube([(x,.215,0),(x,.231,0)],.03,'suit+')
        use(fore)
        tube([(x,.315,0),(x,.277,0),(x,.204,0)],[.021,.025,.019],'skin',12)
        use(hand)
        egg((x,.195,0),(.027,.032,.029),'skin',14)
        egg((x-s*.013,.202,.021),(.015,.02,.014),'skin')
    use('spine','prop=backpack')
    egg((0,.356,-.122),(.118,.125,.077),'b96835',18)
    egg((0,.327,-.174),(.097,.066,.043),'e8a24e',16)
    for s in [-1,1]:
        tube([(s*.07,.39,-.13),(s*.072,.444,-.012),(s*.071,.42,.052),(s*.077,.318,.041),(s*.092,.291,-.065)],.013,'c97b40')
    blossom(0,.34,-.211,.023,cream)
    use('spine','prop=satchel')
    tube([(-.074,.416,-.062),(-.072,.445,.036),(0,.37,.079),(.09,.285,.067)],.011,'975330')
    egg((.104,.267,.05),(.071,.067,.055),'bc6236',16)
    egg((.108,.282,.065),(.071,.042,.051),'e39a4c',16)
    egg((.111,.267,.116),(.009,.009,.005),gold)
    use('spine','prop=scarf')
    egg((0,.445,.002),(.098,.035,.083),'da4747',18)
    tube([(.046,.447,.072),(.054,.394,.086),(.039,.335,.083)],[(.029,.016)]*3,coral)
    for j in range(5):tube([(.016+j*.012,.338,.083),(.014+j*.012,.311,.084)],.004,cream)
    # Activity props are attached to their own pivots, independent of wardrobe slots.
    joint('book','spine',(0,.324,.159));use('book','object=book')
    for s in [-1,1]:
        for j,c in enumerate(['38768b','ffdda0',cream]):
            block((s*.057,.33,.146+j*-.006),(.114,.125,.006),c)
        for j in range(3):block((s*.054,.354-j*.015,.13),(.063,.004,.002),'b89164')
        egg((s*.056,.299,.13),(.026,.017,.003),'eb9b41' if s<0 else '4f9e89')
    joint('page','book',(0,.33,.13));use('page','object=book')
    block((.051,.33,.128),(.103,.119,.002),'f3dfb8')
    use('book','object=teddy')
    for s in [-1,1]:
        egg((s*.043,.414,.16),(.022,.023,.018),'b77a48')
        egg((s*.043,.414,.171),(.013,.015,.01),'f6bc9c')
        egg((s*.053,.307,.16),(.022,.028,.023),'ba7944')
        egg((s*.039,.249,.176),(.025,.026,.029),'c9884c')
    egg((0,.293,.158),(.057,.069,.048),'d79554')
    egg((0,.297,.192),(.036,.042,.019),cream)
    egg((0,.37,.156),(.069,.059,.061),'d79554',18)
    egg((0,.353,.211),(.029,.021,.012),cream)
    egg((0,.36,.222),(.009,.006,.004),ink)
    for s in [-1,1]:
        egg((s*.022,.376,.213),(.006,.008,.005),ink)
    use('handR','object=snack')
    egg((.088,.18,.008),(.038,.04,.035),'db4b31',16)
    tube([(.088,.18,.045),(.088,.18,.059)],.004,'955130')
    egg((.102,.18,.052),(.02,.005,.009),'89bc43')
    joint('quilt',None,(0,0,0));use('quilt','quilt=yes')
    profile([(0,0,.091,.229,.204),(0,.053,.091,.238,.216),(0,.143,.088,.188,.20),
             (0,.181,.083,.133,.175),(0,.184,.082,.064,.134)],'82b7bf',28)
    tube([(-.218,.073,.004),(-.17,.143,-.012),(-.092,.182,-.018),(0,.192,-.018),
          (.092,.182,-.018),(.17,.143,-.012),(.218,.073,.004)],.018,cream,12)
    for s in (-1,1):
        egg((s*.074,.18,.082),(.026,.012,.025),cream)
    joint('seat',None,(0,0,0));use('seat','seat=yes')
    tube([(0,.17,0),(0,.204,0)],.128,'865134',18)
    egg((0,.20,0),(.123,.019,.122),'c6854e',18)
    for s in [-1,1]:
        for t in [-1,1]:
            tube([(.088*s,0,.088*t),(.067*s,.179,.067*t)],.014,'764830')

def puppies():
    joint('ball',None,(0,0,0));use('ball','toy=yes')
    egg((0,0,0),(.067,.067,.067),'e65d42',20)
    egg((0,0,0),(.068,.017,.068),'ffe488',20)
    egg((0,0,0),(.017,.068,.068),'ffe488',20)
    joint('pup',None,(0,.195,0));joint('muzzle','pup',(0,.232,.113))
    joint('tail','pup',(0,.217,-.157))
    joint('bowl',None,(0,0,0));use('bowl','dish=yes')
    profile([(0,0,.334,.104,.102),(0,.071,.334,.083,.081)],'e66444')
    egg((0,.069,.334),(.076,.013,.074),'753924')
    for i in range(9):egg((.048*sin(i*2.4),.084,.052*cos(i*2.4)+.334),(.017,.013,.017),'ba7140')
    for s,side in [(-1,'L'),(1,'R')]:
        joint('ear'+side,'muzzle',(s*.103,.359,.132))
        for t,leg in [(-1,'hind'),(1,'front')]:
            joint(leg+side,'pup',(s*.075,.18,t*.122))
            joint(leg+side+'Paw',leg+side,(s*.075,.094,t*.122))
    for breed,coat,dark,light in [('corgi','d98639','ac4c27',cream),('golden','edb559','b45f2d','ffdfa4'),('poodle','af6844','824024','df9f64'),('dalmatian','fff6e9','32282b','fff6e9')]:
        tag='breed='+breed;short=breed=='corgi';fluff=breed=='poodle';dots=breed=='dalmatian'
        use('pup',tag)
        egg((0,.181,0),(.129,.117,.207),coat,20)
        egg((0,.20,.098),(.121,.129,.119),light,16)
        if dots:
            for j in range(15):
                t=2.4*j
                egg((.115*sin(t),.2+.056*cos(t*3),-.038+.124*cos(t)),(.025,.03,.03),dark)
        if fluff:
            for j in range(12):egg((.091*sin(j*2.4),.222,-.03+.144*cos(j*2.4)),(.059,.069,.06),coat)
        use('tail',tag)
        tip=-.225 if short else -.324
        tube([(0,.201,-.141),(0,.225,-.211),(0,.263,tip),(0,.321,tip-.012)],[.028,.034,.031,.013],coat)
        egg((0,.31,tip-.011),(.041,.054,.042) if fluff else (.025,.037,.024),light)
        use('muzzle',tag)
        egg((0,.313,.142),(.143,.136,.125),coat,22)
        if short:egg((0,.312,.243),(.037,.105,.028),cream,16)
        if dots:egg((.065,.322,.235),(.059,.063,.027),dark)
        for s,side in [(-1,'L'),(1,'R')]:
            use('muzzle',tag)
            egg((s*.031,.275,.25),(.056,.043,.048),light,16)
            if fluff:
                for i in range(4):
                    egg((s*(.036+.02*i),.428-.01*i,.143+.054*sin(i*1.8)),(.055,.053,.058),coat)
            use('ear'+side,tag)
            if short:
                tube([(s*.082,.393,.133),(s*.113,.44,.124),(s*.138,.518,.105)],[.057,.054,.009],coat,14)
                tube([(s*.098,.41,.185),(s*.117,.445,.172),(s*.136,.499,.133)],[.026,.021,.004],'eb8d73',12)
            else:
                egg((s*.133,.319,.126),(.053,.107,.074),dark,16,s*.22)
                if fluff:
                    for j in range(4):
                        egg((s*.15,.36-.033*j,.115+.053*cos(j*2.2)),(.046,.055,.051),dark)
            for t,leg in [(-1,'hind'),(1,'front')]:
                x=s*.075;z=.122*t
                use(leg+side,tag)
                egg((x,.144,z),(.05,.077,.05),coat,12)
                use(leg+side+'Paw',tag)
                tube([(x,.111,z),(x,.027,z+.004)],[.035,.031],light if t==1 else coat)
                egg((x,.026,z+.017),(.042,.027,.051),light)
                if fluff:egg((x,.061,z),(.044,.044,.044),coat)
    use('muzzle')
    egg((0,.29,.298),(.026,.02,.02),ink,14)
    egg((-.006,.3,.315),(.007,.004,.003),'f9dfb6')
    egg((0,.236,.273),(.023,.025,.012),coral)
    for s in [-1,1]:
        use('muzzle','eye=open')
        egg((s*.062,.331,.252),(.019,.023,.014),ink,16)
        egg((s*.062-.004,.338,.266),(.006,.006,.004),cream,10)
        use('muzzle','eye=closed')
        tube([(s*.043,.326,.262),(s*.061,.321,.258),(s*.081,.327,.247)],.0035,ink)
    for kind in ('bow','scarf'):
        use('pup','kind='+kind)
        profile([(0,.205,.109,.131,.133),(0,.227,.109,.139,.133),(0,.246,.109,.127,.127)],'pet')
        if kind=='bow':ribbon(0,.18,.227,.083,'pet')
        else:
            profile([(0,.094,.211,.005,.01),(0,.145,.213,.062,.02),(0,.212,.197,.114,.048)],'pet')
            blossom(0,.16,.24,.022,cream)
    use('earL','kind=flower')
    blossom(-.129,.392,.202,.053,'pet')

def blender_point(p):
    x,y,z=p
    return (x,-z,y)
def rgb(name):
    code=dyes.get(name.rstrip('+-'),name)
    factor=1.37 if name.endswith('+') else .69 if name.endswith('-') else 1.
    return tuple(min(1.,factor*((u/255+.055)/1.055)**2.4) for u in bytes.fromhex(code))
def make_rig(name,bones,x):
    rig=bpy.data.armatures.new(name)
    ob=bpy.data.objects.new(name,rig);scene.collection.objects.link(ob)
    bpy.context.view_layer.objects.active=ob;ob.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    for key in bones:
        parent,origin=skeleton[key];b=rig.edit_bones.new(key);b.head=blender_point(origin)
        b.tail=b.head+Vector((0,0,.046))
        if parent:b.parent=rig.edit_bones[parent]
    bpy.ops.object.mode_set(mode='OBJECT')
    ob.location.x=x;ob.show_in_front=False;ob.select_set(False)
    return ob
def build():
    child();human=set(skeleton);puppies()
    rigs=[make_rig(name,bones,x) for name,bones,x in [('Mina',[k for k in skeleton if k in human],0),('Puppy',[k for k in skeleton if k not in human],.73)]]
    bpy.context.view_layer.update()
    doc=dict(asset=dict(version='2.0',generator='Blender living dolls'),scenes=[dict(nodes=[])],scene=0,nodes=[],meshes=[],accessors=[],bufferViews=[],extras=dict(joints=skeleton,dyes=dyes))
    buf=bytearray()
    def add(arr,ty,kind,**kwargs):
        buf.extend(bytes(-len(buf)%4));i=len(doc['accessors'])
        doc['accessors'].append(dict(bufferView=i,componentType=ty,type=kind,count=len(arr),**kwargs))
        doc['bufferViews'].append(dict(buffer=0,byteOffset=len(buf),byteLength=arr.nbytes))
        buf.extend(arr.tobytes());return i
    defaults={'hair':'long','outfit':'stripe','eye':'open','breed':'corgi'}
    mat=bpy.data.materials.new('Watercolour')
    if not mat.node_tree:mat.use_nodes=True
    color=mat.node_tree.nodes.new('ShaderNodeVertexColor');color.layer_name='Paint'
    mat.node_tree.links.new(color.outputs[0],mat.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])
    collections={}
    for (joint,tag),elements in parts.items():
        objname=joint+(' '+tag if tag else '')
        verts=[];faces=[];colors=[];codes=[]
        for points,f,c,smooth in elements:
            base=len(verts);verts.extend(blender_point(p) for p in points)
            faces.extend([tuple(base+i for i in row) for row in f])
            colors.extend([(*rgb(c),1)]*len(points))
            tint=c.rstrip('+-')
            codes.extend([list(dyes).index(tint)+1 if tint in dyes else 0]*len(points))
        m=bpy.data.meshes.new(objname);m.from_pydata(verts,[],faces);m.update()
        bm=bmesh.new();bm.from_mesh(m)
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);bmesh.ops.triangulate(bm,faces=bm.faces[:])
        bm.to_mesh(m);bm.free();m.update()
        ob=bpy.data.objects.new(objname,m)
        rig=rigs[0 if joint in human else 1]
        group=rig.name+' / '+(tag or 'Base')
        if group not in collections:
            collections[group]=bpy.data.collections.new(group)
            scene.collection.children.link(collections[group])
        collections[group].objects.link(ob)
        ob.parent=rig
        vg=ob.vertex_groups.new(name=joint);vg.add(list(range(len(verts))),1,'REPLACE')
        mod=ob.modifiers.new('Pose','ARMATURE');mod.object=rig
        vc=m.color_attributes.new(name='Paint',type='FLOAT_COLOR',domain='POINT')
        colors=np.asarray(colors,dtype='<f4')
        vc.data.foreach_set('color',colors.ravel());m.materials.append(mat)
        m.polygons.foreach_set('use_smooth',np.ones(len(m.polygons),dtype=np.bool_))
        show=all(defaults.get(q.split('=')[0])==q.split('=')[1] for q in tag.split())
        ob.hide_render=not show;ob.hide_set(not show)
        def coords(key):
            a=np.empty((len(verts),3),dtype='<f4')
            m.vertices.foreach_get(key,a.ravel())
            return (a[:,[0,2,1]]*[1,1,-1]).astype('<f4')
        pos=coords('co');norm=coords('normal')
        ids=np.empty(len(m.loops),dtype='<i4');m.loops.foreach_get('vertex_index',ids)
        assert len(pos)<65536 and np.isfinite(norm).all()
        posid=add(pos,5126,'VEC3',min=pos.min(0).tolist(),max=pos.max(0).tolist())
        attrs={'POSITION':posid,'NORMAL':add(norm,5126,'VEC3'),'COLOR_0':add(np.rint(colors*255).astype('u1'),5121,'VEC4',normalized=True),'_DYE':add(np.column_stack([codes,np.zeros((len(codes),3))]).astype('u1'),5121,'VEC4')}
        prim=dict(attributes=attrs,indices=add(ids.astype('<u2'),5123,'SCALAR'))
        if show:doc['scenes'][0]['nodes'].append(len(doc['nodes']))
        doc['nodes'].append(dict(name=objname,mesh=len(doc['meshes']),translation=[rig.location.x,0,0]))
        doc['meshes'].append(dict(name=objname,primitives=[prim],extras=dict(bone=joint,when=tag,human=joint in human)))
    doc['buffers']=[dict(byteLength=len(buf))]
    data=json.dumps(doc,separators=(',',':')).encode()
    data+=b' '*(-len(data)%4);buf.extend(bytes(-len(buf)%4))
    OUT.mkdir(exist_ok=True)
    (OUT/'living.glb').write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(data)+len(buf),len(data),b'JSON')+data+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
    for area in bpy.context.screen.areas:
        if area.type=='VIEW_3D':
            v=area.spaces.active;v.shading.color_type='VERTEX';v.overlay.show_overlays=False
            v.region_3d.view_location=(.33,0,.39);v.region_3d.view_distance=1.52
            v.region_3d.view_rotation=(.79335,.60876,0,0)
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'living.blend'),compress=True)
    print('Blender rig',len(skeleton),'joints',len(parts),'pieces',len(buf),'bytes')
build()
