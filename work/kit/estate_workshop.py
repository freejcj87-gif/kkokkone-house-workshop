"""Signature toys for the sewing studio, astronomy room and storybook garden."""
from estate_tools import *

def special(k):
    m=Toy(k)
    if k=='sewing-machine':
        m.top(.74,.43,.317);m.block(0,.365,.03,.557,.039,.27,TEAL)
        m.block(.116,.477,.031,.136,.212,.163,TEAL,.028);m.block(-.025,.574,.031,.385,.106,.16,TEAL,.028)
        m.block(-.175,.51,.03,.082,.101,.12,SAGE);m.bar((-.175,.475,.035),(-.175,.396,.035),.009,IRON)
        m.tube((.187,.536,.023),(.238,.536,.023),.079,GOLD,n=12)
        m.column(.09,.627,.022,.025,.056,ROSE);m.block(-.14,.391,.096,.16,.008,.143,PINK)
        m.bar((-.21,.226,.08),(.20,.226,.08),.035,TEAL)
    elif k=='handloom':
        m.top(.606,.382,.197)
        for x in (-.24,.24):m.block(x,.44,0,.047,.50,.059,WOOD)
        for y in (.269,.696):m.block(0,y,0,.56,.048,.056,OAK)
        for j in range(14):
            x=(j-6.5)*.03;m.bar((x,.283,.012),(x,.677,.012),.007,CREAM)
        for j in range(8):
            y=.30+j*.028;m.block(0,y,.024,.406,.026,.021,(PINK,PLUM,CREAM,TEAL)[j%4])
        m.bar((-.194,.562,.04),(.22,.589,.04),.019,WOOD)
    elif k=='spool-rack':
        m.block(0,.36,-.072,.57,.70,.054,OAK,.025)
        for j in range(3):
            y=.17+j*.198;m.block(0,y-.075,.006,.58,.036,.18,WOOD)
            for i in range(4):
                x=(i-1.5)*.13;col=HUES[(j*4+i)%7]
                m.column(x,y-.049,.039,.043,.016,CREAM);m.column(x,y-.033,.039,.035,.091,col);m.column(x,y+.054,.039,.044,.016,CREAM)
                m.column(x,y+.001,.039,.036,.005,WHITE)
        m.block(0,.034,0,.63,.068,.28,TEAL)
    elif k=='dress-form':
        m.column(0,.011,0,.192,.037,WOOD);m.column(0,.05,0,.024,.294,OAK)
        m.column(0,.204,0,.259,.24,PLUM,.095,12);m.column(0,.434,0,.096,.15,ROSE,.154,10)
        m.oval(0,.568,0,.153,.086,.086,PINK)
        m.column(0,.578,0,.047,.074,CREAM);m.knob(0,.671,0,.032,WOOD)
        m.column(0,.414,0,.112,.029,GOLD,n=12)
        for x in (-.025,.025):m.oval(x,.431,.113,.037,.022,.014,WHITE)
        for j in range(8):
            a=j*pi/4;m.oval(.239*cos(a),.226,.239*sin(a),.026,.024,.025,PINK)
    elif k=='knit-basket':
        m.column(0,.013,0,.191,.18,OAK,.245,12)
        for y in (.065,.118,.175):m.column(0,y,0,.19+y*.285,.012,WOOD,n=12)
        for j,(x,z,r,c) in enumerate(((-.092,-.047,.089,BLUE),(.104,-.03,.077,PINK),(-.017,.071,.084,GOLD))):
            m.oval(x,.212,z,r,r*.94,r,c,10)
            for dy in (-.032,.023):m.column(x,.211+dy,z,r*.95,.007,CREAM,n=10)
        for x in (.049,.123):m.bar((x,.235,-.037),(x-.15,.476,-.062),.013,OAK)
    elif k=='space-rocket':
        m.column(0,.121,0,.157,.32,WHITE,.143,12);m.column(0,.435,0,.144,.19,ROSE,.031,12)
        m.column(0,.604,0,.032,.061,GOLD,.004,8)
        for j in range(3):
            a=j*2*pi/3+.30;x=cos(a)*.121;z=sin(a)*.121
            m.bar((x,.241,z),(x*1.76,.031,z*1.76),.065,TEAL)
        m.front_disc(-.029,.344,.125,.058,GOLD);m.front_disc(-.029,.344,.142,.042,BLUE)
        m.column(0,.076,0,.091,.063,IRON,.107);m.oval(0,.047,0,.053,.052,.049,ORANGE)
    elif k=='carousel':
        m.column(0,.023,0,.378,.076,TEAL,top=.39,n=16);m.column(0,.101,0,.349,.030,OAK,n=16)
        m.column(0,.076,0,.386,.016,GOLD,n=32)
        m.column(0,.116,0,.346,.016,'#d7af80',n=32)
        m.column(0,.136,0,.056,.421,TEAL,.043,n=10)
        for j in range(8):
            a=j*pi/4;b=(j+1)*pi/4
            m.solid([[(0,.696,0),(cos(a)*.374,.537,sin(a)*.374),(cos(b)*.374,.537,sin(b)*.374)],[(0,.702,0),(cos(a)*.374,.539,sin(a)*.374),(cos(b)*.374,.539,sin(b)*.374)]],(PINK,WHITE)[j%2])
        m.column(0,.510,0,.379,.021,'#b55b61',n=8);m.column(0,.531,0,.379,.010,GOLD,n=8)
        for j in range(8):
            a=j*pi/4;b=a+pi/4
            x=.374*(cos(a)+cos(b))/2;z=.374*(sin(a)+sin(b))/2
            m.oval(x,.508,z,.042,.032,.042,IVORY,12)
            m.oval(x,.508,z,.019,.019,.019,GOLD,12)
        m.tube((0,.694,0),(0,.758,0),.010,GOLD,n=10)
        m.oval(0,.742,0,.023,.026,.023,GOLD,12)
        for j in range(3):
            a=j*2*pi/3;x=cos(a)*.225;z=sin(a)*.225;m.column(x,.133,z,.014,.38,GOLD)
            m.oval(x,.285,z,.073,.046,.047,WHITE);m.oval(x-.051,.319,z,.034,.056,.037,CREAM)
            m.oval(x-.068,.357,z,.041,.027,.03,WHITE)
            for xx in (-.037,.036):m.bar((x+xx,.275,z),(x+xx*1.4,.225,z+.009),.014,WOOD)
    elif k=='planetarium':
        m.column(0,.008,0,.165,.055,NAVY);m.column(0,.064,0,.026,.246,OAK);m.oval(0,.354,0,.087,.085,.086,GOLD)
        for j,(r,y,angle,c) in enumerate(((.13,.299,-.7,ROSE),(.213,.24,2.6,BLUE),(.301,.187,.8,ORANGE),(.335,.143,3.2,PLUM))):
            x=cos(angle)*r;z=sin(angle)*r;m.bar((0,y,0),(x,y,z),.014,GOLD);m.column(x,y,z,.010,.053,IRON)
            m.oval(x,y+.061,z,.030+j*.008,.030+j*.008,.030+j*.008,c)
            if j==2:m.column(x,y+.059,z,.071,.008,CREAM,n=12)
    elif k=='mobile':
        m.column(0,.002,0,.142,.037,WOOD);m.block(0,.343,0,.036,.64,.035,OAK)
        m.bar((-.215,.655,0),(.21,.655,0),.023,WOOD);m.bar((0,.630,-.185),(0,.630,.188),.021,WOOD)
        for j,(x,z,y,c) in enumerate(((-.209,0,.443,ROSE),(.199,0,.403,TEAL),(0,-.163,.416,GOLD),(0,.172,.37,PLUM))):
            m.bar((x,.636,z),(x,y+.049,z),.006,WHITE);m.oval(x,y,z,.063,.075,.061,c)
            m.bar((x,y-.055,z),(x,y-.101,z),.009,OAK);m.block(x,y-.108,z,.044,.027,.041,OAK)
    elif k=='puppet-theater':
        m.block(0,.047,0,.745,.086,.311,WOOD);m.block(0,.19,0,.63,.236,.222,TEAL)
        for x in (-.286,.286):
            m.block(x,.482,0,.063,.423,.188,OAK)
            for z in (-.051,.035):m.oval(x*.88,.506,z,.057,.178,.043,ROSE)
        m.block(0,.698,0,.721,.092,.245,ROSE);m.star(0,.696,.13,.042,GOLD)
        m.moulding((0,.653,.032),(.713,.029,.221),GOLD,.006)
        m.moulding((0,.308,.075),(.641,.036,.143),'#daaf7b',.006)
        for side in (-1,1):
            for i in range(4):
                x=side*(.190+i*.023)
                m.oval(x,.492+.015*i,.076+.008*(i%2),.021,.148+.009*i,.026,'#b55965' if i%2==0 else '#d77a7c',12)
            m.bar((side*.184,.426,.092),(side*.277,.454,.094),.014,GOLD)
        m.moulding((0,.192,.119),(.48,.123,.026),'#4d897b',.009)
        for x in (-.195,0,.195):m.star(x,.193,.135,.026,'#edc174')
        m.front_disc(-.089,.454,-.004,.056,GOLD);m.block(-.089,.373,-.004,.071,.077,.055,BLUE)
        m.oval(.092,.407,0,.056,.075,.043,WHITE)
        for x in (.067,.114):m.oval(x,.477,0,.017,.047,.022,WHITE)
    elif k=='observatory':
        m.column(0,.013,0,.325,.36,CREAM,n=12);m.column(0,.339,0,.341,.054,WOOD,n=12)
        for r,h,y in ((.326,.09,.39),(.303,.088,.48),(.254,.079,.568),(.171,.061,.647)):
            m.column(0,y,0,r,h,BLUE,r*.8,n=12)
        m.column(0,.705,0,.103,.023,TEAL,.076,12)
        for z,y in ((.284,.485),(.196,.61)):m.block(0,y,z,.067,.146,.065,NAVY)
        m.tube((-.012,.526,.194),(-.078,.713,.283),.037,TEAL,.051)
        m.block(0,.151,.316,.118,.246,.022,WOOD)
        for x in (-.187,.187):m.front_disc(x,.257,.242,.044,SKY)
    elif k=='treehouse':
        m.tube((0,0,0),(.018,.50,-.032),.090,WOOD,.049)
        for x in (-.19,.19):m.bar((0,.273,0),(x,.50,-.12),.051,WOOD)
        m.block(0,.50,0,.66,.057,.47,OAK)
        m.block(.018,.674,-.059,.423,.30,.311,CREAM);m.roof(.54,.175,.43,.815,TEAL)
        m.block(-.065,.638,.104,.113,.212,.014,WOOD);m.block(.125,.70,.104,.099,.10,.014,BLUE)
        for x in (-.224,-.094):m.bar((x,.0,.213),(x,.508,.136),.023,OAK)
        for i in range(5):m.bar((-.229,.07+i*.09,.209-i*.013),(-.09,.07+i*.09,.209-i*.013),.021,OAK)
        for x,y,z in ((-.26,.665,-.146),(.25,.742,-.162)):m.oval(x,y,z,.168,.126,.167,LEAF)
    elif k=='garden-slide':
        m.block(-.151,.48,-.127,.335,.046,.221,OAK)
        for x in (-.281,-.031):m.block(x,.244,-.165,.031,.487,.035,TEAL);m.block(x,.555,-.196,.026,.146,.029,GOLD)
        m.bar((-.28,.617,-.198),(-.025,.617,-.198),.026,GOLD)
        for i in range(4):m.bar((-.285,.091+i*.095,-.168),(-.035,.091+i*.095,-.168),.022,OAK)
        pts=[(-.15,.485,-.02),(-.08,.441,.08),(.04,.286,.16),(.17,.110,.226),(.29,.053,.241),(.357,.054,.243)]
        for a,b in zip(pts,pts[1:]):
            m.bar(a,b,.17,TEAL,.028)
            for side in (-1,1):m.bar((a[0]+side*.042,a[1]+.018,a[2]-side*.064),(b[0]+side*.042,b[1]+.018,b[2]-side*.064),.023,SAGE)
    elif k=='rainbow-gate':
        for j,c in enumerate(HUES):
            r=.345-j*.023;m.arch(0,.245,0,r,.014,c,steps=16)
            for s in (-1,1):m.block(s*r,.122,0,.023,.245,.025,c)
        for s in (-1,1):
            for j in range(3):m.oval(s*(.264+j*.039),.067+(j%2)*.024,.014,.056,.050,.063,WHITE)
    elif k=='flower-swing':
        for x in (-.313,.313):
            for z in (-.173,.174):m.bar((x,.012,z),(x,.641,0),.041,WOOD)
        m.bar((-.356,.653,0),(.356,.653,0),.046,WOOD)
        for x in (-.146,.146):m.bar((x,.634,0),(x,.271,.018),.012,OAK)
        m.oval(0,.249,.013,.178,.049,.126,TEAL);m.oval(0,.278,-.077,.182,.069,.06,OAK)
        for j in range(8):m.flower((j-3.5)*.084,.685,.018,.039,(PINK,WHITE)[j%2])
    elif k=='berry-kiosk':
        m.oval(0,.309,0,.299,.309,.256,RED,12);m.block(0,.285,.214,.317,.208,.077,DARK,.023)
        m.block(0,.192,.254,.409,.035,.152,OAK)
        for j in range(6):
            a=j*pi/3;m.oval(cos(a)*.11,.576,sin(a)*.095,.10,.033,.073,LEAF)
        m.column(0,.575,0,.029,.131,MOSS,.018)
        for x,y,z in ((-.213,.412,.118),(-.189,.49,.091),(.158,.45,.14),(.196,.22,.154),(-.174,.13,.112)):m.oval(x,y,z,.015,.024,.013,GOLD)
        for x in (-.089,.087):m.jar(x,.211,.25,.029,.082,PINK)
    elif k=='bamboo-spout':
        m.oval(0,.086,.066,.253,.082,.193,STONE);m.oval(0,.141,.066,.186,.028,.14,WATER)
        m.column(-.137,.007,-.115,.038,.402,LEAF,.034);m.tube((-.134,.387,-.11),(-.016,.306,.052),.043,OAK,.041)
        m.tube((-.016,.306,.052),(0,.16,.066),.012,SKY)
        for y in (.12,.24,.345):m.column(-.137,y,-.115,.042,.013,MOSS)
    elif k=='lantern-float':
        m.column(0,.006,0,.308,.027,WATER,n=12)
        for j in range(8):
            a=j*pi/4;m.oval(cos(a)*.15,.093,sin(a)*.15,.078,.073,.081,PINK if j%2 else ROSE)
        m.column(0,.055,0,.132,.029,GOLD);m.column(0,.085,0,.065,.124,IVORY);m.oval(0,.243,0,.028,.044,.028,ORANGE)
    elif k=='harbor-dock':
        for x in (-.253,.253):
            for z in (-.251,.25):m.column(x,.004,z,.047,.239,WOOD)
        for i in range(6):m.block(0,.173,(i-2.5)*.099,.625,.039,.094,OAK)
        m.circle_xy(.19,.124,.288,.084,.084,.017,WHITE)
        for j in range(4):
            a=j*pi/2;m.oval(.19+.081*cos(a),.124+.081*sin(a),.286,.022,.022,.020,RED)
        m.block(-.244,.34,-.232,.029,.233,.036,TEAL);m.face([(-.24,.446),(-.082,.401),(-.24,.37)],-.235,.013,ROSE)
        m.bar((-.085,.206,.292),(-.085,.076,.292),.017,IRON)
        m.bar((-.122,.172,.292),(-.051,.172,.292),.013,IRON)
        for side in (-1,1):
            m.bar((-.085,.077,.292),(-.085+side*.064,.101,.292),.016,IRON)
            m.bar((-.085+side*.064,.101,.292),(-.085+side*.061,.129,.292),.012,IRON)
    elif k=='bakery-case':
        m.block(0,.15,0,.69,.30,.35,SAGE);m.block(0,.316,0,.73,.037,.393,OAK)
        for x in (-.302,.302):
            for z in (-.136,.137):m.block(x,.443,z,.02,.241,.02,TEAL)
        m.block(0,.57,0,.663,.036,.321,SKY)
        for j in range(5):
            x=-.191+(j%3)*.181;z=-.063+(j//3)*.118
            m.oval(x,.364,z,.078,.041,.055,(ORANGE,OAK,GOLD)[j%3])
            for v in (-.021,.018):m.block(x+v,.402,z,.011,.005,.038,CREAM)
    elif k=='pizza-board':
        m.column(0,.011,0,.257,.036,WOOD,n=18);m.block(.22,.03,0,.275,.039,.076,OAK)
        m.column(0,.049,0,.228,.034,ORANGE,n=18);m.column(0,.083,0,.203,.009,GOLD,n=18)
        for j in range(6):
            a=j*pi/3;m.column(.121*cos(a),.094,.121*sin(a),.035,.011,RED,n=9)
        m.star(-.018,.104,0,.067,LEAF,True)
    return m
