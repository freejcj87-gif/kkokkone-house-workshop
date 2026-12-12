"""Individually authored kitchens, washrooms and bedrooms."""
from estate_tools import *

def kitchen(k):
    m=Toy(k)
    if k=='fridge':
        m.feet(.42,.28);m.block(0,.47,0,.57,.85,.43,TEAL,.035)
        for y,h in ((.32,.47),(.73,.30)):
            m.block(0,y,.216,.55,h,.044,SAGE,.028);m.block(-.19,y,.25,.024,min(.15,h*.4),.043,GOLD)
        m.star(.13,.73,.243,.049,GOLD);m.block(.075,.60,.244,.085,.065,.008,WHITE)
    elif k=='stove':
        m.block(0,.30,0,.69,.55,.51,CREAM);m.block(0,.52,0,.71,.065,.55,IRON)
        for x in (-.16,.16):
            for z in (-.12,.12):m.column(x,.554,z,.082,.015,BLACK);m.column(x,.571,z,.047,.005,METAL)
        m.block(0,.28,.265,.50,.26,.02,IRON);m.block(0,.28,.278,.39,.16,.008,NAVY)
        for x in (-.19,-.065,.065,.19):m.knob(x,.46,.275,.027)
        m.block(0,.40,.287,.45,.023,.04,OAK)
    elif k=='baker-oven':
        m.block(0,.12,0,.73,.24,.55,STONE);m.oval(0,.29,-.02,.38,.35,.29,RED,12)
        m.face([(-.18,.19),(-.18,.34),(-.09,.46),(.09,.46),(.18,.34),(.18,.19)],.222,.024,BLACK)
        m.arch(0,.32,.245,.158,.036,ORANGE)
        for x in (-.16,.16):m.block(x,.25,.249,.06,.15,.06,ORANGE)
        m.column(-.19,.48,-.12,.062,.25,DARK);m.column(-.19,.72,-.12,.078,.034,RED)
        for x in (-.05,.05):m.oval(x,.233,.248,.054,.041,.020,GOLD)
    elif k=='sink':
        m.cabinet(c=BLUE);m.block(0,.661,0,.73,.043,.45,WHITE)
        m.block(0,.687,.03,.43,.014,.28,METAL,.037);m.block(0,.697,.033,.345,.015,.195,SKY,.035)
        m.tube((0,.70,-.12),(0,.855,-.12),.018,IRON);m.bar((0,.856,-.12),(0,.856,.027),.035,IRON)
        for x in (-.12,.12):m.column(x,.689,-.13,.026,.036,GOLD)
    elif k=='dishrack':
        m.block(0,.072,0,.69,.10,.42,SAGE)
        for x in (-.25,-.15,-.05,.05,.15):
            m.tube((x-.01,.23,0),(x+.015,.23,0),.155,WHITE,n=16)
            m.tube((x-.017,.23,0),(x-.009,.23,0),.108,SKY,n=16)
        for z in (-.14,.14):m.block(0,.14,z,.62,.035,.03,OAK)
        m.column(.25,.12,.02,.06,.14,TEAL)
    elif k=='island':
        m.cabinet(.79,.40,.46,TEAL);m.block(0,.49,0,.91,.07,.57,CREAM,.03)
        m.turnbox(-.20,.536,.055,.26,.018,.16,WOOD,-.15)
        for x,z in ((.14,.05),(.20,.09),(.21,-.01)):m.oval(x,.57,z,.052,.048,.051,RED)
    elif k=='pantry':
        m.shelves(.69,.79,.36,n=3)
        for row in range(3):
            for j in range(3):m.jar((j-1)*.18,.07+row*.243,.045,.057,.16,(ROSE,SAGE,GOLD,PLUM)[(row+j)%4])
    elif k=='teaset':
        m.column(0,0,0,.33,.042,OAK,.345,16);m.oval(-.065,.166,0,.13,.13,.115,TEAL)
        m.tube((-.16,.18,0),(-.235,.247,0),.036,TEAL,.025);m.circle_xy(.063,.197,0,.064,.069,.016,TEAL)
        m.column(-.064,.265,0,.074,.018,GOLD);m.knob(-.064,.298,0,.027,TEAL)
        for x,z in ((.15,.13),(.17,-.11)):
            m.column(x,.048,z,.067,.012,WHITE);m.column(x,.060,z,.039,.061,CREAM,.056);m.column(x,.122,z,.044,.004,DARK)
    elif k=='cake-stand':
        m.column(0,.015,0,.18,.04,SAGE,.12);m.column(0,.05,0,.056,.15,TEAL,.075);m.column(0,.20,0,.31,.026,WHITE)
        for y,r,c in ((.23,.238,ORANGE),(.283,.233,WHITE),(.322,.232,ROSE),(.364,.229,IVORY)):m.column(0,y,0,r,.045,c,n=18)
        for j in range(7):
            a=j*2*pi/7;x=cos(a)*.166;z=sin(a)*.166;m.oval(x,.442,z,.035,.050,.035,RED);m.column(x,.482,z,.016,.009,MOSS)
    elif k=='kettle':
        m.oval(0,.20,0,.204,.181,.159,ORANGE);m.column(0,.324,0,.108,.03,GOLD);m.knob(0,.371,0,.035,DARK)
        m.arch(0,.25,0,.168,.020,DARK);m.tube((-.13,.17,0),(-.30,.29,0),.07,ORANGE,.032)
    elif k=='toaster':
        m.block(0,.16,0,.53,.29,.32,ROSE,.055)
        for z in (-.065,.065):
            m.block(0,.305,z,.35,.011,.059,DARK);m.block(0,.346,z,.28,.114,.034,OAK,.025)
            m.block(0,.347,z+.018,.22,.077,.007,CREAM)
        m.block(-.275,.19,0,.045,.025,.093,IRON);m.front_disc(.17,.115,.162,.033,GOLD)
    elif k=='barrow':
        m.block(0,.27,0,.69,.27,.39,ROSE);m.block(0,.425,0,.72,.041,.43,OAK)
        for x in (-.27,.27):
            m.block(x,.62,0,.028,.48,.032,WOOD);m.wheel(x,.12,-.10,.11)
        for j in range(6):m.block(-.30+j*.12,.88,0,.121,.043,.51,WHITE if j%2 else ORANGE)
        for j in range(3):m.jar((j-1)*.14,.45,0,.049,.12,(GOLD,TEAL,ROSE)[j])
    elif k=='picnic-table':
        m.top(.76,.40,.36);m.linen(.4,.78,.33,RED)
        for z in (-.28,.28):
            m.block(0,.21,z,.76,.046,.13,OAK)
            for x in (-.24,.24):m.block(x,.10,z,.043,.20,.051,WOOD)
    elif k=='breakfast-stool':
        for x,z in ((-.12,-.08),(.12,-.08),(0,.155)):m.bar((x*1.4,0,z*1.4),(x,.42,z),.045,WOOD)
        m.column(0,.415,0,.213,.055,TEAL,n=16);m.column(0,.47,0,.19,.025,SAGE,n=16)
        m.bar((-.15,.15,-.10),(.15,.15,-.1),.03,GOLD)
    return m

def bath(k):
    m=Toy(k)
    if k=='claw-tub':
        m.feet(.43,.23,.06)
        for y,a,b,c in ((.14,.31,.16,TEAL),(.20,.38,.19,SAGE),(.25,.42,.207,WHITE),(.255,.34,.15,WATER)):m.oval(0,y,0,a,.105 if y<.25 else .04,b,c,14)
        m.tube((.27,.27,-.105),(.27,.43,-.105),.016,GOLD);m.tube((.27,.43,-.105),(.27,.43,.026),.018,GOLD)
    elif k=='shower':
        m.moulding((0,.045,0),(.58,.087,.52),WHITE,.012)
        for i in range(4):
            for j in range(4):
                m.block((i-1.5)*.121,.087,(j-1.5)*.10,.117,.008,.097,IVORY if (i+j)%2 else CREAM,.002)
        m.column(.15,.093,-.10,.026,.004,METAL,n=12)
        for x in (-.24,.24):
            for z in (-.2,.2):m.block(x,.40,z,.023,.69,.023,TEAL)
        for x in (-.24,.24):m.block(x,.75,0,.030,.027,.435,METAL)
        for z in (-.20,.20):m.block(0,.75,z,.51,.027,.031,METAL)
        m.block(.24,.40,0,.008,.62,.38,'#a1d2d8',0)
        m.block(0,.40,-.20,.46,.62,.014,'#6f9797')
        for i in range(4):
            for j in range(6):
                m.block((i-1.5)*.112,.145+j*.100,-.188,.108,.096,.008,(SAGE,SKY,'#a4c7bd')[(i+2*j)%3],.003)
        m.tube((-.1,.18,-.17),(-.1,.65,-.17),.012,GOLD)
        m.tube((-.1,.65,-.17),(-.1,.65,-.04),.013,GOLD);m.column(-.1,.60,-.04,.049,.042,GOLD,.023)
        m.block(.106,.36,-.165,.13,.016,.063,WHITE)
        m.column(.093,.37,-.164,.021,.059,ROSE,n=12)
        m.column(.093,.429,-.164,.013,.013,GOLD,n=10)
    elif k=='washstand':
        m.column(0,0,0,.15,.045,CREAM);m.column(0,.04,0,.09,.34,WHITE,.06)
        # A turned porcelain bowl, with an actual hollow interior and rolled lip.
        profile=[(.11,.330),(.58,.374),(.95,.455),(1,.487),(.98,.503),(.89,.506),(.81,.482),(.52,.410),(.16,.392)]
        for i in range(32):
            sides=[]
            for a in (2*pi*i/32,2*pi*(i+1)/32):
                sides.append([(.276*r*cos(a),h,.214*r*sin(a)) for r,h in profile])
            m.solid(sides,WHITE)
        m.column(0,.390,0,.047,.005,METAL,n=20)
        m.bar((0,.50,-.14),(0,.61,-.14),.026,GOLD);m.bar((0,.61,-.14),(0,.61,-.025),.025,GOLD)
    elif k=='laundry':
        m.block(0,.30,0,.60,.59,.44,CREAM,.035)
        for z,r,c in ((.222,.203,TEAL),(.231,.165,METAL),(.242,.147,NAVY),(.249,.128,BLUE)):m.front_disc(0,.276,z,r,c)
        m.block(-.13,.524,.23,.15,.047,.018,WHITE);m.front_disc(.17,.52,.235,.03,GOLD);m.knob(.087,.52,.24,.015,TEAL)
    elif k=='bath-shelf':
        m.shelves(.52,.68,.32,n=2)
        for j in range(3):m.jar((j-1)*.126,.39,0,.045,.19,(SAGE,PINK,BLUE)[j])
        for y,c in ((.095,WHITE),(.15,BLUE),(.20,CREAM)):m.block(0,y,.045,.34,.049,.20,c,.017)
    elif k=='towel-rack':
        for x in (-.23,.23):m.block(x,.273,0,.035,.545,.041,WOOD);m.block(x,.025,0,.10,.050,.23,DARK)
        m.bar((-.24,.54,0),(.24,.54,0),.029,METAL)
        for x,c,h in ((-.13,BLUE,.29),(.083,WHITE,.35)):
            m.block(x,.54-h/2,.021,.17,h,.045,c);m.block(x,.58-h,.047,.16,.025,.009,TEAL)
    elif k=='hamper':
        m.column(0,.01,0,.174,.35,OAK,.23)
        for y in (.073,.142,.216,.295,.35):m.column(0,y,0,.17+y*.16,.013,DARK)
        m.oval(0,.385,0,.23,.048,.228,WOOD);m.arch(0,.419,0,.057,.014,DARK)
    elif k=='bath-mat':
        m.oval(0,.025,.01,.32,.023,.28,BLUE,12)
        for i in range(-3,4):
            a=i*.27;m.tube((0,.049,.21),(sin(a)*.32,.052,.20-cos(a)*.42),.010,SKY)
        m.block(0,.025,.255,.17,.026,.085,TEAL)
    elif k=='toilet':
        m.column(0,0,0,.14,.18,CREAM,.10);m.oval(0,.225,.035,.183,.095,.207,WHITE)
        m.oval(0,.294,.07,.108,.022,.125,BLUE);m.block(0,.38,-.17,.35,.32,.125,WHITE,.025)
        m.block(0,.55,-.17,.37,.035,.15,CREAM);m.knob(.12,.48,-.097,.018,GOLD)
    elif k=='mirror-bath':
        m.column(0,0,0,.166,.052,TEAL);m.block(0,.19,0,.038,.30,.034,GOLD)
        m.front_disc(0,.47,-.05,.22,OAK);m.front_disc(0,.47,-.030,.195,SKY)
        m.bar((-.115,.41,-.01),(.01,.57,-.01),.016,WHITE);m.bar((-.057,.403,-.01),(.041,.526,-.01),.009,WHITE)
    elif k=='screen':
        for j,a in enumerate((.30,-.30,.30)):
            x=(j-1)*.214;z=(j%2)*.046
            m.turnbox(x,.37,z,.225,.68,.048,OAK,a)
            m.turnbox(x,.37,z+.02,.189,.59,.04,(SAGE,SKY,SAGE)[j],a)
            for y in (.23,.46):m.turnbox(x,y,z+.027,.216,.013,.044,WHITE,a)
    elif k=='duck-tub':
        m.oval(0,.145,0,.31,.142,.23,GOLD,14);m.oval(-.204,.28,.015,.115,.123,.094,GOLD)
        m.oval(-.30,.265,.055,.09,.032,.062,ORANGE);m.knob(-.227,.312,.093,.016,BLACK);m.oval(.055,.228,0,.19,.022,.164,WATER)
    return m

def bedroom(k):
    m=Toy(k)
    if k in ('bunk','canopy','crib'):
        crib=k=='crib';w=.45 if crib else .54;d=.66 if crib else .80;h=.53 if crib else .90
        for x in (-w/2,w/2):
            for z in (-d/2,d/2):m.block(x,h/2,z,.051,h,.051,WOOD);m.knob(x,h+.008,z,.039,GOLD)
        for y in ([.17,.56] if k=='bunk' else [.16]):
            m.block(0,y,0,w+.025,.063,d+.03,OAK);m.block(0,y+.056,0,w-.04,.06,d-.045,CREAM)
            m.block(0,y+.105,-.035,w-.028,.046,d*.54,PLUM if k=='bunk' else ROSE,.022)
            m.block(0,y+.116,-d*.31,w*.76,.069,.155,WHITE,.026)
        if k=='bunk':
            for z in (.08,.30):m.bar((-.347,.008,z),(-.286,.67,z),.026,WOOD)
            for j in range(5):m.bar((-.34+j*.011,.10+j*.112,.08),(-.34+j*.011,.10+j*.112,.30),.022,OAK)
            m.block(.27,.70,0,.027,.035,d,SAGE)
        elif k=='canopy':
            m.block(0,.91,0,w+.08,.036,d+.07,PINK)
            for x in (-.26,.26):
                for z in (-.37,.37):m.oval(x,.706,z,.046,.21,.05,ROSE)
            m.block(0,.85,.40,w+.07,.09,.033,ROSE)
        else:
            for x in (-w/2,w/2):
                m.block(x,.53,0,.054,.046,d+.05,OAK)
                for j in range(5):m.block(x,.36,(j-2)*.11,.022,.30,.020,WHITE)
    elif k=='wardrobe':
        m.cabinet(.74,.81,.44,TEAL);m.feet(.58,.27);m.face([(-.40,.87),(0,.99),(.40,.87)],-.225,.45,OAK)
    elif k=='dresser':
        m.cabinet(.67,.34,.40,ROSE);m.front_disc(0,.67,-.15,.224,OAK);m.front_disc(0,.67,-.132,.196,SKY)
        for x in (-.19,.19):m.block(x,.53,-.16,.032,.25,.032,WOOD)
        m.jar(-.22,.43,0,.032,.071,PLUM)
    elif k=='bed-table':
        m.top(.42,.36,.34);m.block(0,.248,0,.37,.144,.31,SAGE);m.block(0,.25,.164,.32,.10,.022,TEAL);m.knob(0,.25,.19,.021)
        m.book(-.11,.378,.05,.12,.109,RED)
    elif k=='beanbag':
        m.oval(0,.15,.03,.309,.155,.261,ROSE,10);m.oval(.015,.277,-.085,.246,.196,.157,PINK,10)
        for x in (-.11,.02,.14):m.knob(x,.273,.149,.018,CREAM)
    elif k=='moon-lamp':
        m.column(0,0,0,.17,.055,TEAL);m.column(0,.055,0,.026,.25,GOLD)
        for j in range(15):
            a=(.34+j*1.31/14)*pi;m.oval(cos(a)*.19,.47+sin(a)*.19,0,.068*sin((j+1)*pi/16)+.012,.058*sin((j+1)*pi/16)+.014,.053,GOLD)
        m.star(.073,.47,-.01,.064,WHITE)
    elif k=='trunk':
        m.block(0,.16,0,.61,.30,.38,WOOD,.034);m.block(0,.325,0,.62,.065,.39,OAK)
        for x in (-.197,.197):m.block(x,.18,0,.040,.35,.405,DARK);m.block(x,.23,.206,.058,.061,.014,GOLD)
        m.arch(0,.344,0,.063,.014,DARK)
    elif k=='quilt-rack':
        for x in (-.26,.26):m.block(x,.285,0,.044,.57,.045,OAK);m.block(x,.025,0,.085,.05,.28,WOOD)
        for z,y in ((-.06,.56),(.09,.41)):
            m.bar((-.26,y,z),(.26,y,z),.033,WOOD);m.block(0,y-.135,z+.025,.43,.26,.042,PINK if z<0 else TEAL)
            for x in (-.13,0,.13):m.block(x,y-.135,z+.048,.047,.22,.004,CREAM)
    elif k=='desk':
        m.top(.76,.47,.46);m.block(.21,.30,-.01,.27,.24,.39,SAGE);m.knob(.21,.31,.198,.02)
        m.turnbox(-.09,.501,.06,.23,.014,.16,WHITE,-.12);m.column(.22,.50,-.11,.047,.09,TEAL)
        for j in range(3):m.bar((.20+j*.018,.57,-.11),(.19+j*.027,.70-j*.016,-.11),.013,HUES[j])
    elif k=='rocker':
        for x in (-.21,.21):
            for j in range(6):
                z=-.32+j*.108;fn=lambda v:.028+.7*v*v
                m.bar((x,fn(z),z),(x,fn(z+.108),z+.108),.045,WOOD)
            m.block(x,.19,0,.042,.29,.045,OAK);m.block(x,.42,0,.045,.051,.39,OAK)
        m.block(0,.275,0,.43,.068,.37,ROSE);m.block(0,.51,-.16,.43,.40,.056,TEAL)
    elif k=='tent':
        m.face([(-.40,0),(0,.66),(.40,0)],-.32,.57,PLUM)
        m.face([(-.22,.012),(0,.46),(.22,.012)],.253,.012,DARK)
        for x in (-.41,.41):m.bar((x,.008,.28),(-x*.14,.73,.28),.025,OAK)
        m.star(-.20,.23,.274,.056,GOLD);m.block(0,.019,.30,.27,.036,.18,PINK)
    return m
