"""Toy garden flora, water features, working track stock and four puppy breeds."""
from estate_tools import *

def dog(k, joints=None):
    """Build one toy mesh, or keep named pieces for the garden animation rig."""
    body=Toy(k)
    def joint(name):
        if joints is None:return body
        if name not in joints:joints[name]=Toy(name)
        return joints[name]
    breed=k.removeprefix('pet-dog-')
    coat={'corgi':'#d89455','poodle':'#996e52','dalmatian':'#f4ead4','golden':'#dfb467'}[breed]
    ears={'corgi':'#bb7543','poodle':'#7f5946','dalmatian':'#433f3b','golden':'#c19854'}[breed]
    belly=WHITE if breed in ('corgi','dalmatian') else '#f1d59f' if breed=='golden' else '#b3896d'
    short=breed=='corgi';leg=.115 if short else .19;hip=leg+.115
    for x in (-.105,.105):
        for z in (-.143,.16):
            m=joint(('left-' if x<0 else 'right-')+('front' if z>0 else 'rear'))
            m.tube((x,.052,z+.002),(x*.88,hip+.014,z*.83),.034,coat,.051)
            m.oval(x,leg*.62,z,.043,leg*.67,.050,coat);m.oval(x,.041,z+.017,.049,.044,.064,belly)
            if breed=='poodle':m.oval(x,.085,z,.060,.054,.060,coat)
    m=joint('body')
    m.oval(0,hip,-.012,.172,.129,.241,coat,10);m.oval(0,hip+.036,.142,.144,.149,.122,belly,10)
    hy=hip+.169;hz=.174
    m=joint('head')
    m.oval(0,hy,hz,.159,.166,.131,coat,10)
    if breed=='corgi':
        for side in (-1,1):
            x=side*.112;m.face([(x-side*.054,hy+.098),(x+side*.050,hy+.093),(x+side*.063,hy+.243)],hz-.015,.043,ears)
            m.face([(x-side*.027,hy+.125),(x+side*.036,hy+.124),(x+side*.051,hy+.205)],hz+.031,.007,PINK)
        for j in range(3):m.oval(0,hy+.075-j*.047,hz+.113,.029+j*.005,.040,.020,belly)
    else:
        for side in (-1,1):
            x=side*.146;m.oval(x,hy+.003,hz+.006,.057,.120,.078,ears)
            if breed=='poodle':
                for y in (.056,-.020,-.07):m.oval(x*1.07,hy+y,hz+.017,.062,.059,.062,coat)
        if breed=='poodle':
            for x in (-.09,0,.09):m.oval(x,hy+.124,hz+.010,.082,.072,.083,coat)
        if breed=='dalmatian':
            m.oval(-.074,hy+.030,hz+.096,.070,.073,.040,ears)
            m=joint('body')
            for x,y,z,r in ((-.14,.012,-.08,.036),(-.11,.085,.05,.037),(.14,.028,-.093,.042),(.02,.11,-.13,.054),(.099,.09,.10,.033),(-.095,.073,-.17,.032)):
                m.oval(x,hip+y,z,r,r*.6,r*.7,ears)
    m=joint('head')
    for side in (-1,1):
        x=side*.068
        m.oval(x,hy+.028,hz+.111,.025,.028,.019,BLACK);m.oval(x-.005,hy+.037,hz+.128,.007,.007,.004,WHITE)
        m.oval(x*.49,hy-.059,hz+.127,.057,.050,.062,belly)
    m.oval(0,hy-.036,hz+.188,.032,.023,.022,BLACK)
    m.oval(.013,hy-.090,hz+.159,.019,.019,.014,ROSE)
    m=joint('body')
    m.column(0,hip+.082,hz-.010,.124,.023,TEAL,.121)
    m.front_disc(0,hip+.077,hz+.108,.027,GOLD)
    m=joint('tail')
    a=(.025,hip+.014,-.206);b=(.066,hip+.076,-.295);c=(.08,hip+.15,-.321)
    m.tube(a,b,.042,coat,.031);m.tube(b,c,.032,coat,.018)
    if breed in ('poodle','golden'):m.oval(*c,.043,.063,.055,coat)
    return body

def actor(k):
    if k.startswith('pet-dog-'):return dog(k)
    m=Toy(k);engine=k=='rail-engine'
    m.block(0,.16,0,.30,.087,.66,DARK);m.block(0,.208,0,.35,.032,.70,RED)
    for x in (-.155,.155):
        for z in (-.226,0,.228):m.wheel(x,.10,z,.091,IRON)
    if engine:
        m.tube((0,.322,-.035),(0,.322,.255),.126,TEAL,n=14)
        m.tube((0,.322,.253),(0,.322,.271),.128,GOLD,n=14);m.front_disc(0,.322,.275,.088,IRON)
        for z in (.026,.17):m.tube((0,.322,z),(0,.322,z+.018),.133,OAK,n=14)
        m.column(0,.421,.171,.037,.137,IRON,.052);m.column(0,.554,.171,.063,.032,DARK)
        m.column(0,.433,.011,.043,.058,GOLD,.037)
        m.block(0,.292,-.197,.31,.15,.226,TEAL)
        for x in (-.127,.127):
            for z in (-.288,-.102):m.block(x,.441,z,.029,.195,.026,OAK)
        m.block(0,.55,-.195,.37,.047,.288,RED,.018);m.front_disc(0,.451,.244,.038,GOLD)
        for side in (-1,1):m.bar((side*.18,.105,.25),(side*.11,.043,.35),.021,IRON)
    else:
        m.block(0,.32,0,.32,.219,.596,ORANGE)
        for x in (-.15,.15):
            for z in (-.27,-.09,.09,.27):m.block(x,.45,z,.026,.22,.027,CREAM)
            m.block(x,.546,0,.026,.023,.58,CREAM)
        for z in (-.19,0,.19):m.block(0,.411,z,.26,.039,.084,TEAL)
        m.oval(0,.554,0,.196,.072,.34,TEAL,12)
    return m

def rail(k):
    m=Toy(k)
    if k=='rail-straight':
        for j in range(6):m.block(0,.022,-.42+j*.168,.54,.043,.075,WOOD)
        for x in (-.176,.176):m.block(x,.062,0,.038,.046,1,IRON,.005)
    elif k=='rail-curve':
        # Quarter circle centred at the north-east corner. Its end tangents follow N and E.
        for j in range(6):
            a=(j+.48)*pi/12;x=.5-.5*cos(a);z=-.5+.5*sin(a)
            m.turnbox(x,.023,z,.52,.043,.070,WOOD,a)
        for radius in (.324,.676):
            pts=[(.5-radius*cos(j*pi/24),.061,-.5+radius*sin(j*pi/24)) for j in range(13)]
            for a,b in zip(pts,pts[1:]):m.bar(a,b,.038,IRON,.043)
    elif k=='rail-station':
        m.block(0,.038,0,.88,.075,.66,STONE);m.block(.025,.286,-.075,.64,.43,.4,CREAM)
        m.block(.08,.262,.136,.15,.35,.021,TEAL);m.knob(.121,.247,.15,.014)
        for x in (-.16,.242):m.block(x,.33,.136,.11,.145,.029,BLUE);m.block(x,.33,.156,.01,.14,.01,WHITE)
        m.roof(.82,.22,.54,.50,RED)
        m.block(0,.409,.226,.56,.045,.24,TEAL)
        for x in (-.24,.24):m.block(x,.23,.29,.025,.36,.029,WOOD)
        m.front_disc(0,.565,.21,.069,WHITE);m.bar((0,.568,.234),(.026,.59,.234),.008,IRON)
    elif k=='rail-signal':
        m.block(0,.038,0,.245,.076,.21,STONE);m.block(0,.37,0,.052,.65,.058,IRON)
        m.block(0,.652,0,.17,.352,.132,NAVY,.034)
        for j,c in enumerate((LEAF,GOLD,RED)):m.front_disc(0,.553+j*.098,.068,.041,c)
    elif k=='rail-crossing':
        m.block(-.24,.06,0,.20,.12,.19,STONE);m.block(-.24,.282,0,.078,.394,.082,TEAL)
        m.front_disc(-.24,.366,.056,.069,GOLD);m.block(.07,.38,.08,.68,.062,.041,WHITE)
        for j in range(4):m.block(-.15+j*.144,.381,.103,.065,.061,.009,RED)
        for s in (-1,1):m.bar((-.24-s*.095,.59,0),(-.24+s*.095,.456,0),.044,GOLD)
    elif k=='rail-tunnel':
        for x in (-.324,.324):m.block(x,.154,0,.17,.307,.62,STONE)
        for j in range(11):
            a=j*pi/11;b=(j+1)*pi/11
            m.face([(cos(a)*.411,.281+sin(a)*.40),(cos(b)*.411,.281+sin(b)*.40),(cos(b)*.246,.281+sin(b)*.24),(cos(a)*.246,.281+sin(a)*.24)],-.31,.62,(STONE,LIGHTSTONE,CREAM)[j%3])
        for x in (-.34,.34):m.block(x,.067,.026,.208,.082,.65,DARK)
    elif k=='rail-platform':
        m.block(0,.085,0,.85,.17,.42,STONE)
        for j in range(7):m.block(-.36+j*.12,.181,0,.114,.029,.43,OAK)
        for x in (-.29,.29):m.block(x,.37,-.11,.036,.36,.036,TEAL)
        m.block(0,.566,-.115,.70,.107,.044,TEAL);m.block(0,.567,-.087,.51,.021,.01,WHITE)
    elif k=='rail-clock':
        m.column(0,0,0,.125,.069,IRON);m.column(0,.068,0,.039,.61,TEAL,.026)
        m.front_disc(0,.70,0,.142,GOLD);m.front_disc(0,.70,.021,.119,WHITE)
        m.bar((0,.70,.043),(0,.779,.043),.012,IRON);m.bar((0,.70,.043),(.058,.683,.043),.014,IRON)
    elif k=='rail-luggage':
        m.block(0,.105,0,.53,.055,.36,IRON)
        for x in (-.235,.235):m.wheel(x,.072,-.09,.066)
        for j,(x,z,w,h,c) in enumerate(((-.07,0,.35,.16,ROSE),(.04,0,.33,.123,TEAL),(.06,0,.22,.103,OAK))):
            y=(.207,.349,.462)[j];m.block(x,y,z,w,h,.25,c,.02)
            for sign in (-1,1):m.block(x+sign*w*.28,y,z,.018,h+.016,.259,CREAM)
        m.bar((-.24,.13,.12),(-.29,.51,.12),.025,METAL)
    elif k=='rail-tickets':
        m.block(0,.31,0,.47,.60,.35,SAGE);m.block(0,.40,.181,.33,.21,.015,NAVY)
        m.block(0,.276,.22,.42,.037,.14,OAK);m.block(0,.62,0,.54,.045,.42,RED)
        m.front_disc(0,.616,.216,.059,WHITE)
    elif k=='rail-tower':
        m.legs(.37,.37,.46,WOOD);m.column(0,.45,0,.261,.34,TEAL)
        for y in (.49,.62,.746):m.column(0,y,0,.271,.018,IRON)
        m.column(0,.79,0,.29,.137,RED,.02);m.bar((.216,.52,0),(.37,.52,0),.059,IRON)
    elif k=='rail-buffer':
        for x in (-.17,.17):m.bar((x,.02,-.25),(x,.25,.10),.05,IRON);m.block(x,.135,.095,.053,.23,.052,WOOD)
        m.block(0,.25,.10,.48,.092,.069,RED)
        for x in (-.14,.14):m.front_disc(x,.25,.154,.047,BLACK)
    return m

def pet(k):
    m=Toy(k)
    if k=='pet-kennel':
        m.block(0,.22,0,.55,.42,.49,OAK);m.roof(.67,.23,.62,.42,RED)
        m.face([(-.123,.005),(-.123,.231),(-.085,.30),(0,.335),(.085,.30),(.123,.23),(.123,.005)],.247,.018,DARK)
        m.block(0,.022,.25,.34,.045,.20,WOOD)
        m.bar((-.074,.49,.315),(.074,.49,.315),.027,WHITE)
        for x in (-.075,.075):
            for y in (.478,.50):m.knob(x,y,.318,.018,WHITE)
    elif k=='pet-bowl':
        m.block(0,.014,0,.56,.028,.28,TEAL,.052)
        for x,c in ((-.147,ROSE),(.147,BLUE)):
            m.column(x,.025,0,.12,.084,c,.095);m.column(x,.11,0,.082,.006,DARK if x<0 else WATER)
            if x<0:
                for j in range(6):m.oval(x+cos(j)*.044,.122,sin(j)*.047,.022,.015,.02,WOOD)
    elif k=='pet-ball':
        m.oval(0,.126,0,.135,.13,.133,ORANGE,12);m.column(0,.117,0,.134,.032,CREAM,n=12)
        m.front_disc(-.04,.148,.105,.035,TEAL)
    elif k=='pet-basket':
        m.oval(0,.092,0,.29,.092,.228,WOOD,12);m.oval(0,.14,0,.259,.044,.196,PINK,12)
        for j in range(14):
            a=j*2*pi/14;m.oval(cos(a)*.254,.147,sin(a)*.195,.066,.055,.059,OAK)
        m.oval(-.10,.18,-.058,.088,.038,.073,WHITE)
    elif k=='pet-ramp':
        m.face([(-.38,.025),(0,.35),(.38,.025)],-.17,.34,TEAL)
        for s in (-1,1):
            for j in range(1,5):
                x=j*.07*s;m.block(x,.36-j*.059,0,.024,.028,.34,GOLD)
    elif k=='pet-hoop':
        for x in (-.23,.23):m.block(x,.02,0,.12,.04,.23,OAK);m.block(x,.245,0,.032,.45,.035,TEAL)
        m.circle_xy(0,.36,0,.203,.214,.027,ORANGE)
        for x in (-.19,.19):m.bar((x,.36,0),(x*1.23,.36,0),.035,WHITE)
    elif k=='pet-slalom':
        m.block(0,.024,0,.76,.048,.17,OAK)
        for j in range(4):
            x=(j-1.5)*.173;m.column(x,.046,0,.029,.35,(TEAL,ROSE)[j%2]);m.column(x,.176,0,.031,.09,WHITE)
    elif k=='pet-pool':
        m.column(0,.005,0,.324,.067,BLUE,n=12);m.column(0,.069,0,.343,.064,TEAL,.33,12)
        m.column(0,.13,0,.276,.014,SKY,n=12)
        m.oval(.11,.163,.044,.052,.035,.04,GOLD);m.knob(.077,.197,.055,.03,GOLD)
    elif k=='pet-toys':
        m.block(0,.112,0,.46,.21,.31,OAK,.026);m.block(0,.222,0,.48,.036,.33,WOOD)
        m.oval(-.11,.247,0,.09,.08,.083,RED);m.oval(.063,.24,.03,.06,.09,.056,TEAL)
        m.bar((-.016,.23,0),(.17,.37,.02),.038,WHITE)
        for x,y in ((.16,.37),(.185,.355)):m.knob(x,y,.02,.031,WHITE)
    elif k=='pet-groom':
        m.top(.68,.39,.33,BLUE);m.bar((.26,.35,-.12),(.26,.73,-.12),.025,IRON)
        m.bar((.26,.73,-.12),(.04,.73,-.12),.025,IRON);m.circle_xy(.04,.595,-.12,.043,.087,.008,DARK)
        m.block(-.20,.372,0,.062,.019,.138,OAK)
    elif k=='pet-hydrant':
        m.column(0,0,0,.126,.047,IRON);m.column(0,.04,0,.09,.245,RED)
        m.oval(0,.293,0,.107,.078,.108,RED);m.column(0,.35,0,.033,.041,GOLD,n=6)
        m.tube((-.136,.183,0),(.136,.183,0),.054,RED);m.front_disc(0,.19,.064,.065,IRON)
    elif k=='pet-leash':
        m.column(0,.002,0,.17,.041,WOOD);m.block(0,.31,0,.052,.57,.053,TEAL)
        m.block(0,.574,0,.33,.046,.05,OAK)
        for x,c in ((-.105,ROSE),(.105,BLUE)):m.circle_xy(x,.418,.035,.046,.118,.012,c)
    return m

def botany(k):
    m=Toy(k)
    if k.startswith('tree-'):
        kind=k[5:]
        m.tube((0,.005,0),(.018,.54,-.016),.067,WOOD,.042,9)
        for j in range(4):
            a=j*1.57+.41;m.tube((.01,.32+j*.042,-.008),(cos(a)*.186,.66+j*.024,sin(a)*.181),.029,WOOD,.015)
        if kind=='pine':
            for y,r,h,c in ((.27,.34,.43,MOSS),(.48,.274,.39,LEAF),(.685,.204,.37,SAGE)):
                m.column(0,y,0,r,h,c,.016,9)
        elif kind=='willow':
            m.oval(0,.80,0,.36,.215,.28,LEAF,12)
            for j in range(14):
                a=j*2*pi/14;rr=.253+j%3*.018;x=cos(a)*rr;z=sin(a)*rr
                m.oval(x,.62+(j%3)*.037,z,.068,.213+(j%4)*.021,.065,(MOSS,LEAF,SAGE)[j%3],7)
            m.oval(-.08,.94,0,.19,.115,.15,LEAF)
        else:
            colors={'cherry':[PINK,'#dd9ba7','#f4c5bf'],'lemon':[MOSS,LEAF,'#99b365'],'maple':['#bf684e','#dc8a55','#d99462']}[kind]
            for j in range(8):
                a=j*2*pi/8;x=cos(a)*.211;z=sin(a)*.173;y=.68+.056*((j*7)%3)
                m.oval(x,y,z,.207,.156 if kind=='cherry' else .175,.164,colors[j%3])
                if kind=='cherry' and j%2==0:m.flower(x*.98,y+.089,z*1.45,.044,WHITE)
                if kind=='lemon':
                    m.oval(x*1.43,y-.055,z*1.43,.035,.052,.031,GOLD)
                    m.oval(x*1.35,y+.035,z*1.54,.029,.037,.029,GOLD)
            m.oval(.024,.88,0,.235,.176,.203,colors[2])
    elif k=='topiary':
        m.column(0,0,0,.137,.218,ORANGE,.18);m.column(0,.20,0,.19,.037,OAK)
        m.column(0,.22,0,.032,.17,WOOD);m.oval(0,.48,0,.152,.19,.132,MOSS);m.oval(0,.687,.043,.13,.126,.106,LEAF)
        for x in (-.066,.066):m.oval(x,.841,.031,.043,.119,.037,LEAF)
        m.oval(.123,.456,-.045,.044,.044,.044,SAGE);m.knob(-.052,.707,.134,.016,DARK)
    elif k.startswith('flower-') or k=='veg-patch':
        m.block(0,.045,0,.71,.09,.52,WOOD,.037);m.block(0,.097,0,.65,.026,.46,DARK,.027)
        for i in range(6):
            x=(i%3-1)*.205+(i//3)*.035;z=(i//3-.5)*.208
            h=.20+.07*((i*5)%3)
            if k=='veg-patch':
                m.oval(x,.122,z,.049,.060,.051,ORANGE)
                for j in range(3):
                    a=j*2.09;m.tube((x,.14,z),(x+cos(a)*.048,.24+j*.024,z+sin(a)*.041),.018,MOSS,.005)
            else:
                m.sprig(x,.101,z,h);y=.10+h
                if k=='flower-tulip':
                    for j in range(4):
                        a=j*1.57;m.oval(x+cos(a)*.021,y+.023,z+sin(a)*.024,.03,.051,.031,(ROSE,ORANGE,PINK)[i%3])
                elif k=='flower-sun':
                    for j in range(8):
                        a=j*pi/4;m.oval(x+cos(a)*.05,y+sin(a)*.05,z,.030,.030,.018,GOLD)
                    m.front_disc(x,y,z+.019,.036,DARK)
                else:
                    for j in range(5):
                        a=j*2*pi/5;m.flower(x+.047*cos(a),y+.014*(j%2),z+.043*sin(a),.043,(BLUE,PLUM,SKY)[(i+j)%3])
    elif k=='gazebo':
        m.column(0,.005,0,.418,.077,OAK,n=6)
        for j in range(6):
            a=j*pi/3;x=cos(a)*.347;z=sin(a)*.347;m.column(x,.08,z,.025,.437,WHITE,n=8)
            b=(j+1)*pi/3
            if j not in (1,2):m.bar((x,.268,z),(cos(b)*.347,.268,sin(b)*.347),.027,SAGE)
        m.column(0,.516,0,.438,.048,TEAL,n=6);m.column(0,.56,0,.45,.245,TEAL,.054,6)
        m.oval(0,.827,0,.039,.041,.038,GOLD)
    elif k=='pergola':
        for x in (-.33,.33):
            for z in (-.25,.25):m.block(x,.327,z,.058,.65,.058,CREAM)
        for z in (-.25,.25):m.block(0,.661,z,.79,.058,.07,WOOD)
        for j in range(6):
            x=(j-2.5)*.13;m.block(x,.703,0,.052,.035,.67,OAK)
            if j%2==0:
                m.oval(x,.704,.20,.103,.057,.085,LEAF)
                for t in range(3):m.oval(x-.025+t*.019,.634-t*.014,.214,.025,.025,.025,PLUM)
    elif k=='birdhouse':
        m.column(0,.004,0,.144,.032,STONE);m.block(0,.326,0,.052,.63,.054,WOOD)
        m.block(0,.675,0,.282,.215,.206,TEAL);m.roof(.348,.13,.30,.777,RED)
        m.front_disc(0,.704,.111,.044,DARK);m.bar((0,.64,.096),(0,.64,.184),.021,OAK)
    elif k=='wheelbarrow':
        m.solid([[(-w,y,-d),(w,y,-d),(w,y,d),(-w,y,d)] for w,y,d in ((.11,.19,.15),(.232,.358,.235))],TEAL)
        m.block(0,.358,0,.38,.013,.36,DARK)
        for x in (-.127,.127):m.bar((x,.147,.21),(x,.405,-.363),.026,WOOD)
        m.wheel(0,.123,.225,.12);m.oval(-.082,.38,.03,.08,.063,.066,LEAF)
    elif k=='windmill':
        m.column(0,0,0,.247,.607,CREAM,.15,8);m.column(0,.605,0,.226,.173,TEAL,.014,8)
        m.block(0,.173,.183,.113,.21,.019,WOOD);m.front_disc(0,.54,.182,.06,GOLD)
        for j in range(4):
            a=pi/4+j*pi/2;dx=cos(a);dy=sin(a);px=-dy;pY=dx
            m.bar((0,.545,.218),(dx*.319,.545+dy*.319,.218),.024,WOOD)
            for n in range(3):
                r=.16+n*.050;m.bar((dx*r,.545+dy*r,.22),(dx*r+px*.068,.545+dy*r+pY*.068,.22),.032,OAK)
    return m

def water(k):
    m=Toy(k)
    if k.startswith('pond-'):
        if k=='pond-crescent':
            for j in range(15):
                a=-.78*pi+j*1.56*pi/15;b=-.78*pi+(j+1)*1.56*pi/15
                def rim(p,inside):
                    h=(p+.78*pi)/(1.56*pi);rr=.352-(.05+.18*sin(h*pi) if inside else 0)
                    return (cos(p)*rr-.025,sin(p)*rr)
                q=[rim(a,False),rim(b,False),rim(b,True),rim(a,True)]
                m.footprint(q,.008,.045,STONE);m.footprint([(x*.965,z*.965) for x,z in q],.052,.01,WATER)
            for x,z in ((-.21,.19),(-.21,-.19)):m.oval(x,.063,z,.064,.047,.051,LIGHTSTONE)
        else:
            pts=[]
            for j in range(12):
                a=j*2*pi/12;rr=1+sin(j*6.1)*.103;pts.append((cos(a)*rr*.38,sin(a)*rr*.30))
            m.footprint(pts,.01,.055,STONE);m.footprint([(x*.87,z*.87) for x,z in pts],.065,.01,WATER)
            for j in range(0,12,2):
                x,z=pts[j];m.oval(x*.96,.078,z*.97,.066,.038,.050,(STONE,LIGHTSTONE)[j%4//2])
        if k=='pond-koi':
            for j,(x,z,c) in enumerate(((-.10,-.05,ORANGE),(.125,.05,WHITE),(-.018,.14,GOLD))):
                m.oval(x,.081,z,.075,.012,.031,c);m.footprint([(x+.059,z),(x+.12,z-.035),(x+.116,z+.033)],.078,.01,c);m.knob(x-.049,.089,z+.012,.008,DARK)
                m.oval(x+.009,.092,z,.019,.004,.024,RED)
        if k=='pond-reeds':
            for j in range(8):
                x=-.254+(j%4)*.048;z=-.14+(j//4)*.061;h=.17+.075*(j%3)
                m.tube((x,.05,z),(x+.025,h,z),.009,MOSS,.006)
                m.oval(x+.026,h+.016,z,.015,.043,.016,DARK)
        if k=='pond-waterfall':
            for j,(x,y,z,r) in enumerate(((-.14,.17,-.116,.16),(.049,.14,-.13,.15),(-.066,.265,-.13,.143),(.145,.095,-.12,.10))):
                m.oval(x,y,z,r,r*.8,r*.68,(STONE,LIGHTSTONE)[j%2])
            for j in range(3):
                x=-.08+j*.041;m.bar((x,.309,-.075),(x,.093,.065),.041,(SKY,BLUE,SKY)[j]);m.oval(x,.087,.076,.052,.012,.035,WHITE)
        if k=='pond-stepping':
            for j in range(5):m.oval((j-2)*.093,.102,sin(j*1.7)*.07,.058,.034,.054,LIGHTSTONE)
        if k=='pond-lotus':
            for i in range(4):
                x=(i%2-.5)*.245;z=(i//2-.5)*.16;m.column(x,.077,z,.074,.008,LEAF,n=10)
                if i%3==0:m.flower(x,.108,z,.067,PINK)
    elif k.startswith('canal-'):
        if k=='canal-straight':
            m.block(0,.02,0,.51,.04,1,WATER)
            for x in (-.25,.25):
                for j in range(5):m.block(x,.043,(j-2)*.2,.066,.086,.194,STONE)
        else:
            for j in range(12):
                a=j*pi/24;b=(j+1)*pi/24
                def rim(a,r):return (.5-r*cos(a),-.5+r*sin(a))
                m.footprint([rim(a,.30),rim(b,.30),rim(b,.70),rim(a,.70)],.009,.028,WATER)
                for r in (.285,.716):m.bar((rim(a,r)[0],.045,rim(a,r)[1]),(rim(b,r)[0],.045,rim(b,r)[1]),.056,STONE)
    elif k=='water-wheel':
        m.block(0,.065,0,.54,.13,.35,STONE)
        for z in (-.13,.13):m.block(0,.27,z,.079,.39,.067,WOOD)
        m.circle_xy(0,.358,.02,.284,.284,.027,WOOD)
        for j in range(10):
            a=j*2*pi/10;x=cos(a)*.282;y=.358+sin(a)*.282
            m.bar((0,.358,.015),(x,y,.015),.025,OAK);m.block(x,y,.01,.065,.05,.184,WOOD)
        m.front_disc(0,.358,.11,.047,GOLD)
    elif k=='boat-row':
        pts=[(0,-.40),(.143,-.215),(.17,.16),(.052,.37),(-.052,.37),(-.17,.16),(-.143,-.215)]
        m.footprint(pts,.02,.12,TEAL);m.footprint([(x*.78,z*.85) for x,z in pts],.139,.012,WOOD)
        for z in (-.14,.105):m.block(0,.169,z,.28,.031,.059,OAK)
        m.bar((-.29,.16,.20),(.25,.19,-.22),.021,OAK);m.turnbox(-.26,.16,.178,.059,.02,.161,CREAM,-.65)
    elif k=='garden-bridge':
        for j in range(7):
            x=(j-3)*.111;y=.075+.13*sin((j+.5)*pi/7)
            m.block(x,y,0,.12,.065,.43,LIGHTSTONE)
            for z in (-.203,.203):
                if j%2==0:m.block(x,y+.095,z,.035,.19,.035,WOOD)
                if j<6:
                    y1=.075+.13*sin((j+1.5)*pi/7);m.bar((x,y+.17,z),(x+.111,y1+.17,z),.029,WOOD)
    elif k=='wishing-well':
        m.column(0,0,0,.26,.245,STONE,n=10);m.column(0,.239,0,.282,.056,CREAM,n=10);m.column(0,.297,0,.204,.008,NAVY,n=12)
        for x in (-.225,.225):m.block(x,.442,0,.042,.46,.049,WOOD)
        m.roof(.619,.174,.472,.657,TEAL);m.bar((-.23,.535,0),(.25,.535,0),.033,OAK);m.bar((0,.535,0),(0,.35,0),.008,DARK)
        m.column(.09,.305,.07,.048,.084,IRON,.057)
    return m
