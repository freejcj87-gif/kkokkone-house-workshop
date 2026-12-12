"""Distinct miniature instruments, craft objects, ornaments and architectural components."""
from estate_tools import *

def play(k):
    m=Toy(k)
    if k=='grand-piano':
        body=[(-.31,.20),(.31,.20),(.31,-.08),(.21,-.171),(.12,-.179),(-.02,-.326),(-.18,-.351),(-.29,-.286)]
        for x,z in ((-.231,.14),(.23,.14),(-.13,-.21)):
            m.oval(x,.023,z,.029,.020,.023,GOLD)
            m.column(x,.028,z,.024,.268,'#414855',.040,n=14)
            m.column(x,.274,z,.042,.071,'#343943',.055,n=14)
        m.footprint(body,.319,.016,'#8d6a43')
        m.footprint(body,.333,.126,'#384951')
        m.footprint([(x*.985,z*.985) for x,z in body],.461,.011,'#c49b61')
        for j in range(20):
            x=(j-9.5)*.026
            back=-.17-max(0,-x)*.52+.34*max(0,x)
            m.bar((x*.86,.479,back),(x,.479,.106),.004,'#f0cd8e')
        for x in (-.183,.125):m.bar((x,.488,.105),(x-.033,.488,-.155),.016,'#795c43')
        lid=[(x,min(z,.133)) for x,z in body]
        def raised(x,z,h):
            return (.302+(x-.302)*.89,.478+(.302-x)*.47+h,z)
        m.solid([[raised(x,z,h) for x,z in lid] for h in (0,.019)],'#32464d')
        m.bar((-.202,.467,.044),raised(-.202,.052,0),.014,'#886e4b')
        m.block(0,.24,.092,.031,.15,.024,'#484134')
        m.block(0,.157,.118,.114,.022,.062,'#8b724a')
        for x in (-.034,.002,.033):m.oval(x,.151,.155,.012,.008,.030,GOLD)
        m.block(0,.354,.20,.64,.059,.161,IRON);m.block(0,.392,.236,.565,.023,.11,WHITE)
        for j in range(14):
            x=(j-6.5)*.041;m.block(x,.412,.258,.002,.005,.085,DARK,0)
            if j%7 not in (2,6):m.block(x+.014,.426,.216,.021,.027,.071,BLACK,.001)
        m.moulding((.014,.522,.147),(.235,.112,.019),'#403c35',.005)
        for x in (-.04,.06):
            m.block(x,.529,.163,.095,.080,.009,IVORY,.002)
            for i in range(3):m.block(x,.515+i*.009,.170,.074,.0025,.003,'#a79772',0)
    elif k=='harp':
        m.block(0,.036,0,.50,.069,.233,WOOD);m.bar((-.192,.067,0),(-.17,.735,0),.065,GOLD)
        m.bar((-.17,.735,0),(.201,.48,0),.058,OAK);m.bar((.201,.48,0),(-.13,.07,0),.081,WOOD)
        for j in range(8):
            x=-.137+j*.042;high=.715-.69*(x+.168);low=.066+1.22*(x+.13)
            if high>low:m.bar((x,low,.009),(x,high,.009),.006,(CREAM,RED,CREAM)[j%3])
        m.knob(-.17,.76,0,.039,TEAL)
    elif k=='drums':
        m.tube((0,.192,-.09),(0,.192,.124),.162,RED,n=14);m.front_disc(0,.192,.129,.146,WHITE)
        for x,z,h,r,c in ((-.228,-.058,.29,.108,TEAL),(.189,-.06,.31,.109,BLUE),(.238,.108,.21,.079,PLUM)):
            m.column(x,h-.076,z,r,.109,c);m.column(x,h+.031,z,r*1.04,.018,WHITE);m.column(x,.005,z,.016,h-.074,METAL)
        for x,z,h in ((-.245,.135,.52),(.221,-.17,.58)):
            m.column(x,0,z,.012,h,IRON);m.oval(x,h,z,.122,.020,.122,GOLD)
    elif k=='violin':
        outline=[(.043,.071),(.067,.12),(.12,.143),(.17,.133),(.212,.086),(.244,.081),(.267,.102),(.294,.104),(.327,.118),(.367,.106),(.397,.057)]
        rings=[[(w*cos(j*pi/8),y,.057*sin(j*pi/8)) for j in range(16)] for y,w in outline]
        m.solid(rings,ORANGE)
        m.block(0,.493,0,.044,.237,.043,WOOD);m.oval(0,.642,0,.038,.046,.031,OAK)
        m.block(0,.398,.040,.040,.269,.019,DARK);m.oval(.055,.08,.036,.054,.033,.030,DARK)
        m.face([(-.027,.073),(-.03,.105),(-.014,.147),(.014,.147),(.03,.105),(.027,.073)],.051,.013,DARK)
        m.block(0,.205,.058,.062,.016,.017,CREAM)
        for x in (-.011,0,.011):m.bar((x,.132,.072),(x,.61,.024),.004,WHITE)
        for side in (-1,1):
            x=side*.068
            m.bar((x+.005,.231,.055),(x-.009,.211,.055),.007,DARK);m.bar((x-.009,.211,.055),(x+.005,.19,.055),.007,DARK)
            m.knob(x+.005,.232,.055,.008,DARK);m.knob(x+.005,.188,.056,.008,DARK)
            m.knob(side*.04,.608+.019*side,.004,.013,DARK)
        m.bar((.185,.058,0),(.223,.668,.004),.013,WOOD);m.bar((.185,.071,.006),(.243,.669,.006),.004,WHITE)
        m.block(0,.016,0,.246,.029,.138,SAGE)
    elif k=='guitar':
        f=1;c=OAK
        m.oval(0,.218*f,0,.182*f,.179*f,.071*f,c,12)
        m.oval(0,.365*f,-.002,.140*f,.117*f,.062*f,c,12)
        m.front_disc(0,.322*f,.053*f,.055*f,DARK);m.block(0,.553*f,0,.058*f,.39*f,.054*f,WOOD)
        m.block(0,.793*f,0,.086*f,.119*f,.060*f,OAK)
        for j in range(3):
            m.bar((-.014*f+j*.014*f,.192*f,.076*f),(-.014*f+j*.014*f,.817*f,.036*f),.004,WHITE)
            m.knob((.05 if j%2 else -.05)*f,(.752+j*.035)*f,0,.019*f,GOLD)
        m.block(0,.198*f,.069*f,.117*f,.019*f,.021*f,DARK)
        m.block(0,.018,0,.32,.034,.19,SAGE)
    elif k=='xylophone':
        for z in (-.105,.105):m.block(0,.10,z,.65,.093,.04,WOOD)
        for j,c in enumerate(HUES):
            x=(j-3)*.086;m.block(x,.164,0,.076,.049,.397-.024*j,c);m.knob(x,.193,-.096,.011,GOLD)
        m.bar((-.20,.04,.235),(.183,.056,.205),.016,OAK);m.oval(.185,.057,.205,.038,.037,.038,TEAL)
    elif k=='easel':
        for x in (-.22,.22):m.bar((x,0,.12),(x*.41,.78,-.10),.033,WOOD)
        m.bar((0,0,-.24),(0,.719,-.08),.034,OAK)
        m.block(0,.486,.021,.47,.39,.03,WHITE)
        m.oval(.12,.569,.044,.041,.041,.01,GOLD)
        m.face([(-.184,.34),(.0,.52),(.092,.34)],.04,.008,SAGE)
        m.face([(-.046,.345),(.125,.466),(.20,.345)],.05,.007,TEAL)
        m.block(0,.273,.058,.55,.031,.092,OAK)
        for j,c in enumerate((RED,BLUE,GOLD)):m.column((j-1)*.083,.292,.062,.026,.043,c)
    elif k=='reading-tipi':
        m.face([(-.36,.01),(.00,.639),(.36,.01)],-.264,.497,TEAL)
        m.face([(-.228,.014),(0,.419),(.228,.014)],.24,.012,DARK)
        for x in (-.34,.34):m.bar((x,.01,.245),(-x*.12,.72,.245),.028,OAK)
        for j in range(4):m.book(-.14+j*.058,.035,.223,.049,.119+j%2*.048,HUES[j])
        for j in range(5):m.oval((j-2)*.085,.25+(.042*(2-abs(j-2))),.248,.025,.023,.01,GOLD)
    elif k=='dollhouse':
        m.block(0,.041,0,.65,.08,.37,WOOD)
        m.block(0,.337,-.156,.56,.53,.028,PINK)
        for x in (-.285,0,.285):m.block(x,.32,0,.033,.51,.31,CREAM)
        m.block(0,.332,0,.59,.035,.33,OAK);m.roof(.68,.22,.40,.586,RED)
        for x in (-.148,.146):
            for y in (.169,.46):m.block(x,y,-.133,.10,.12,.023,SKY)
        m.block(-.139,.402,.005,.169,.044,.115,SAGE);m.block(.138,.103,.035,.16,.048,.093,ROSE)
    elif k=='rocking-horse':
        for x in (-.12,.12):
            for j in range(7):
                z=-.3+j*.085;f=lambda t:.018+.65*t*t
                m.bar((x,f(z),z),(x,f(z+.085),z+.085),.042,WOOD)
            for z in (-.12,.13):m.bar((x,.038,z*1.26),(x*.75,.233,z),.036,OAK)
        m.oval(0,.252,-.018,.133,.106,.18,OAK,16);m.oval(0,.355,.122,.069,.15,.079,WOOD,14);m.oval(0,.48,.178,.086,.073,.115,OAK,16)
        for x in (-.043,.043):m.oval(x,.552,.146,.021,.046,.021,DARK);m.knob(x*1.62,.504,.21,.013,BLACK)
        m.block(0,.34,-.066,.201,.040,.141,RED);m.tube((0,.245,-.15),(0,.181,-.247),.036,DARK,.011)
        for j in range(6):
            t=j/5;m.oval(0,.373+.15*t,.053+.055*t,.047,.034,.036,'#825837',10)
        for side in (-1,1):
            m.bar((side*.071,.50,.168),(side*.079,.448,.224),.011,'#ae6b47')
            m.knob(side*.081,.452,.220,.010,GOLD)
            m.bar((side*.096,.331,-.013),(side*.105,.232,-.025),.013,'#966b49')
            m.bar((side*.105,.230,-.048),(side*.105,.230,.005),.012,GOLD)
    elif k=='blocks':
        for j,(x,z,n) in enumerate(((-.22,-.11,3),(.015,-.07,2),(.213,.073,3),(-.12,.16,1))):
            for step in range(n):m.block(x,.059+step*.108,z,.143,.104,.133,HUES[(j+step)%7])
            m.column(x,n*.108,z,.105,.133,(RED,TEAL,GOLD,PLUM)[j],.010,4)
        m.block(-.10,.278,-.10,.25,.072,.102,CREAM)
    elif k=='globe':
        m.column(0,.005,0,.163,.030,'#926840',.160,n=32)
        m.column(0,.035,0,.155,.017,GOLD,.141,n=32)
        m.column(0,.052,0,.134,.031,WOOD,.097,n=24)
        m.column(0,.083,0,.065,.125,'#be914e',.032,n=20)
        m.column(0,.205,0,.049,.026,GOLD,.040,n=20)
        rings=[]
        for lat in range(-90,91,10):
            phi=lat*pi/180;r=max(.0002,.200*cos(phi))
            rings.append([(r*sin(j*2*pi/36),.455+.200*sin(phi),r*cos(j*2*pi/36)) for j in range(36)])
        start=len(m.triangles)
        m.solid(rings,'#508ca4')
        from studio_light import globe_chart
        chart=globe_chart()
        for i in range(start,len(m.triangles)):
            pts,n,paint=m.triangles[i]
            x,y,z=pts.mean(axis=0);lon=(np.degrees(np.arctan2(x,z))+83+180)%360-180
            lat=np.degrees(np.arcsin(np.clip((y-.455)/.2,-1,1)))
            if chart[int(np.clip((90-lat)*2,0,359)),int(np.clip((lon+180)*2,0,719))]:
                m.triangles[i]=(pts,n,'#9ba360')
        m.circle_xy(0,.454,-.026,.223,.230,.010,'#b78d4e',n=32)
        m.circle_xy(0,.454,-.027,.234,.240,.006,GOLD,n=32)
        for y in (.225,.678):m.oval(0,y,-.026,.021,.018,.020,GOLD,14)
    elif k=='telescope':
        for x,z in ((-.216,.147),(.194,.166),(0,-.235)):m.bar((x,.006,z),(0,.438,0),.038,OAK)
        m.tube((0,.427,0),(0,.551,.002),.028,IRON);m.front_disc(-.014,.51,.025,.035,GOLD)
        m.tube((-.22,.436,-.09),(.177,.652,.067),.043,TEAL,.093,12)
        m.tube((.156,.641,.059),(.20,.663,.076),.099,GOLD,.10,12)
        m.tube((-.267,.41,-.11),(-.22,.434,-.09),.028,IRON,n=9)
    elif k=='train-table':
        m.top(.82,.59,.33,TEAL);m.block(0,.374,0,.76,.016,.54,LEAF)
        for j in range(18):
            a=j*2*pi/18;b=(j+1)*2*pi/18
            m.bar((cos(a)*.293,.399,sin(a)*.177),(cos(b)*.293,.399,sin(b)*.177),.026,DARK)
        for x,c in ((-.124,RED),(-.012,TEAL),(.099,GOLD)):m.block(x,.43,.154,.079,.054,.057,c)
        m.column(-.11,.393,-.054,.055,.14,MOSS,.005,7);m.block(.102,.437,-.056,.09,.079,.08,CREAM);m.oval(.10,.486,-.056,.065,.035,.064,RED)
    return m

def decor(k):
    m=Toy(k)
    if k=='grand-clock':
        m.block(0,.048,0,.376,.09,.25,DARK);m.block(0,.38,0,.262,.635,.184,WOOD)
        m.block(0,.32,.10,.178,.364,.021,TEAL);m.bar((0,.48,.121),(0,.214,.121),.012,GOLD);m.front_disc(0,.215,.124,.043,GOLD)
        m.block(0,.683,0,.332,.262,.231,OAK);m.front_disc(0,.691,.123,.108,WHITE)
        m.bar((0,.686,.143),(-.056,.702,.143),.011,DARK);m.bar((0,.686,.143),(.008,.763,.143),.011,DARK);m.roof(.392,.094,.262,.813,WOOD)
    elif k=='fireplace':
        m.block(0,.04,0,.72,.08,.34,STONE);m.block(0,.253,-.074,.58,.41,.13,DARK)
        for x in (-.249,.249):m.block(x,.23,0,.13,.349,.235,RED)
        m.block(0,.417,0,.62,.11,.245,RED);m.block(0,.49,0,.747,.065,.314,OAK)
        for x in (-.11,.02,.13):m.oval(x,.193,.042,.051,.109,.042,ORANGE);m.oval(x,.163,.071,.031,.064,.021,GOLD)
        m.bar((-.153,.105,.10),(.15,.093,.02),.047,WOOD)
    elif k=='aquarium':
        m.block(0,.063,0,.65,.115,.355,WOOD);m.block(0,.311,-.154,.60,.42,.024,BLUE)
        m.block(.285,.31,0,.034,.393,.302,SKY)
        for x in (-.29,.29):
            for z in (-.15,.15):m.block(x,.311,z,.022,.40,.024,TEAL)
        m.block(0,.534,0,.65,.043,.368,TEAL);m.block(0,.134,0,.58,.037,.29,CREAM)
        for x,y,z,c in ((-.14,.312,-.016,ORANGE),(.082,.25,.046,PINK),(.131,.403,-.040,GOLD)):
            m.oval(x,y,z,.059,.032,.024,c);m.face([(x+.043,y),(x+.09,y+.033),(x+.09,y-.029)],z,.014,c);m.knob(x-.029,y+.006,z+.018,.007,DARK)
        m.sprig(-.20,.15,-.06,.17)
    elif k=='gramophone':
        m.block(0,.097,0,.46,.17,.351,WOOD);m.block(0,.198,0,.49,.042,.38,OAK)
        m.column(-.04,.225,.031,.142,.021,IRON,n=16);m.column(-.04,.247,.031,.044,.007,RED)
        a=(.14,.22,-.10);b=(.18,.374,-.13);c=(.049,.495,-.04);d=(-.109,.607,.043)
        m.tube(a,b,.021,GOLD,.027);m.tube(b,c,.029,GOLD,.083,10);m.tube(c,d,.086,GOLD,.174,12);m.tube(d,(-.12,.614,.049),.166,ORANGE,.152,12)
    elif k=='vase':
        for y,r,q,h,c in ((.01,.10,.156,.09,PLUM),(.10,.156,.19,.09,PLUM),(.19,.19,.127,.12,PLUM),(.31,.127,.075,.09,PLUM),(.40,.075,.086,.08,PLUM),(.48,.1,.1,.018,GOLD)):m.column(0,y,0,r,h,c,q,14)
        for j in range(8):
            a=j*pi/4;m.oval(.174*cos(a),.19,.174*sin(a),.027,.026,.026,PINK)
        for j in range(3):
            x=(j-1)*.082;m.tube((0,.48,0),(x,.69+(j%2)*.05,.026*j),.009,MOSS);m.flower(x,.70+(j%2)*.05,.026*j,.064,(ROSE,WHITE,PINK)[j])
    elif k=='candle':
        m.column(0,.005,0,.152,.047,GOLD);m.column(0,.052,0,.035,.307,GOLD)
        for j,x in enumerate((-.165,0,.165)):
            y=.281 if x else .359;m.bar((0,.17,0),(x,y,0),.022,GOLD)
            m.column(x,y,0,.055,.024,GOLD);m.column(x,y+.024,0,.03,.16,(WHITE,PINK,WHITE)[j]);m.oval(x,y+.217,0,.018,.034,.017,ORANGE)
    elif k=='painting':
        m.block(0,.31,0,.62,.45,.052,WOOD);m.block(0,.31,.032,.54,.366,.015,SKY)
        m.front_disc(.132,.398,.042,.046,GOLD)
        m.face([(-.263,.149),(-.147,.359),(.019,.176),(.12,.30),(.255,.15)],.046,.009,LEAF)
        m.block(0,.154,.054,.536,.043,.010,TEAL);m.legs(.43,.083,.12,WOOD)
    elif k=='paper-lantern':
        m.column(0,.004,0,.146,.047,WOOD)
        m.block(0,.31,0,.03,.51,.033,OAK);m.oval(0,.37,0,.214,.247,.21,PINK,12)
        for y,r in ((.185,.145),(.267,.193),(.37,.213),(.47,.193),(.55,.145)):m.column(0,y,0,r,.013,ROSE,n=12)
        m.column(0,.596,0,.097,.039,OAK);m.arch(0,.634,0,.067,.012,GOLD)
    elif k=='fan':
        m.oval(0,.031,0,.175,.032,.123,TEAL);m.block(0,.187,0,.044,.296,.046,IRON)
        m.circle_xy(0,.421,0,.183,.183,.014,SAGE)
        for j in range(3):
            a=2*j*pi/3;m.oval(cos(a)*.084,.421+sin(a)*.084,0,.065,.065,.018,BLUE)
        m.front_disc(0,.421,.026,.039,GOLD)
        for j in range(6):
            a=j*pi/3;m.bar((0,.421,.045),(cos(a)*.175,.421+sin(a)*.175,.034),.009,CREAM)
    elif k=='books-cart':
        for y in (.15,.39):m.block(0,y,0,.60,.046,.32,OAK);m.block(0,y+.035,-.147,.58,.061,.026,SAGE)
        for x in (-.265,.265):m.block(x,.31,0,.026,.40,.023,TEAL);m.wheel(x,.072,-.088,.067)
        for j in range(6):m.book((j-2.5)*.076,.412,.022,.058,.154+(j%3)*.042,HUES[j])
        for j in range(3):m.block(-.09,.182+j*.04,.03,.248,.036,.155,HUES[j])
    elif k=='cloud-rug':
        for x,z,r in ((-.24,.01,.15),(-.11,-.057,.183),(.06,-.09,.203),(.235,.01,.154),(.052,.08,.204)):
            m.oval(x,.020,z,r,.018,r*.80,SKY)
        for x in (-.115,.122):m.oval(x,.043,.105,.024,.005,.014,TEAL)
    elif k=='star-rug':
        m.star(0,.015,0,.405,PLUM,True);m.star(0,.030,0,.297,GOLD,True);m.star(0,.045,0,.243,PINK,True)
    elif k=='round-cushions':
        for x,y,z,r,c in ((-.058,.069,.017,.229,BLUE),(.045,.167,-.016,.200,ROSE),(-.018,.244,.016,.16,GOLD)):
            m.oval(x,y,z,r,.07,r*.89,c,12);m.column(x,y+.067,z,.022,.009,WHITE)
    elif k=='coat-tree':
        m.column(0,.005,0,.15,.044,WOOD);m.column(0,.049,0,.034,.606,OAK,.026)
        for j in range(5):
            a=j*2*pi/5;x=cos(a)*.123;z=sin(a)*.123;y=.427+j*.035
            m.bar((0,y,0),(x,y+.065,z),.025,WOOD);m.knob(x,y+.073,z,.023,GOLD)
        m.oval(-.098,.50,.035,.068,.037,.071,ROSE)
    return m

def structure(k):
    m=Toy(k)
    if k=='stairs-open':
        m.column(0,0,0,.042,.79,IRON)
        for j in range(9):
            a=j*.47-.5;b=a+.45
            pts=[(cos(a)*.055,sin(a)*.055),(cos(a)*.334,sin(a)*.334),(cos(b)*.334,sin(b)*.334),(cos(b)*.055,sin(b)*.055)]
            m.footprint(pts,.032+j*.072,.035,OAK)
            x=cos(a)*.32;z=sin(a)*.32;m.column(x,.06+j*.072,z,.011,.15,METAL)
            if j<8:m.bar((x,.21+j*.072,z),(cos(a+.47)*.32,.282+j*.072,sin(a+.47)*.32),.019,TEAL)
    elif k=='stairs-stone':
        for j in range(6):
            h=.058+j*.095;z=.331-j*.128
            m.block(0,h/2,z,.69,h,.129,STONE);m.block(0,h+.008,z,.70,.023,.132,LIGHTSTONE)
        for x in (-.316,.316):
            for j in (0,2,5):m.block(x,.139+j*.096,.331-j*.128,.031,.169,.032,IRON)
            m.bar((x,.225,.331),(x,.700,-.309),.031,WOOD)
    elif k=='balcony':
        for x in (-.44,.44):m.block(x,.22,0,.059,.44,.065,WHITE)
        for y in (.11,.369):m.block(0,y,0,.92,.044,.055,TEAL)
        for j in range(6):m.block((j-2.5)*.13,.23,0,.023,.24,.028,WHITE)
        m.block(0,.236,.07,.56,.114,.13,OAK)
        for j in range(6):m.flower((j-2.5)*.084,.309,.073,.037,(ROSE,WHITE)[j%2])
    elif k=='arch-brick':
        for side in (-1,1):
            for j in range(4):m.block(side*.374,.057+j*.11,0,.20,.104,.129,(STONE,LIGHTSTONE)[j%2])
        for j in range(11):
            a=j*pi/11;b=(j+1)*pi/11
            m.face([(cos(a)*.480,.42+sin(a)*.31),(cos(b)*.48,.42+sin(b)*.31),(cos(b)*.286,.42+sin(b)*.176),(cos(a)*.286,.42+sin(a)*.176)],-.066,.132,(STONE,LIGHTSTONE,CREAM)[j%3])
    elif k=='wall-round':
        m.block(0,.345,0,.999,.69,.069,CREAM)
        m.moulding((0,.680,0),(1,.065,.119),WOOD,.008)
        m.moulding((0,.070,0),(1,.130,.098),'#b7986c',.007)
        for sign in (-1,1):
            def disc(z,r,c):m.tube((0,.405,sign*z),(0,.405,sign*(z+.012)),r,c,n=36)
            disc(.035,.224,'#8d644a');disc(.048,.207,'#c49b61');disc(.061,.187,'#536d70');disc(.074,.163,'#79a6ae')
            for i in range(8):
                a=pi*i/4
                m.knob(.198*cos(a),.405+.198*sin(a),sign*.064,.009,GOLD)
            m.block(0,.405,sign*.087,.018,.315,.012,IVORY)
            m.block(0,.405,sign*.087,.315,.018,.012,IVORY)
    elif k=='wall-shoji':
        m.block(0,.349,0,.989,.695,.066,IVORY)
        for x in (-.465,-.24,0,.24,.465):m.block(x,.349,0,.033,.697,.088,OAK)
        for y in (.025,.199,.393,.56,.695):m.block(0,y,0,1,.026,.092,WOOD)
    elif k=='wall-log':
        for j in range(7):
            y=.055+j*.096;m.tube((-.49,y,0),(.49,y,0),.061,(WOOD,OAK)[j%2],n=10)
            m.tube((-.50,y,0),(-.485,y,0),.039,CREAM,n=9)
        m.block(0,.70,0,1,.039,.124,DARK)
    elif k=='wall-trellis':
        for x in (-.46,.46):m.block(x,.347,0,.044,.69,.062,WOOD)
        for y in (.057,.653):m.block(0,y,0,.96,.038,.063,OAK)
        for slope in (-1,1):
            for n in range(-2,4):
                x0=-.45+n*.22;lo=max(0,(-.45-x0)/.59) if slope==1 else max(0,(x0-.45)/.59)
                hi=min(1,(.45-x0)/.59) if slope==1 else min(1,(x0+.45)/.59)
                if hi-lo>.05:m.bar((x0+slope*.59*lo,.06+.59*lo,0),(x0+slope*.59*hi,.06+.59*hi,0),.026,SAGE)
        for j in range(7):m.oval(.30+sin(j*.8)*.07,.12+j*.072,.054,.047,.029,.031,LEAF)
    elif k.startswith('floor-'):
        m.block(0,-.037,0,1,.066,1,OAK if k=='floor-parquet' else STONE,0)
        if k=='floor-hex':
            # Clip the hex mosaic on the edges so adjacent tiles always register.
            for i in range(-3,4):
                for j in range(-3,4):
                    x=i*.222+(j%2)*.111;z=j*.191
                    pts=[(x+cos(n*pi/3+pi/6)*.124,z+sin(n*pi/3+pi/6)*.124) for n in range(6)]
                    pts=clip_square(pts)
                    if len(pts)>2:m.footprint(pts,-.006,.007,(TEAL,SAGE,SKY)[(i+j)%3])
        elif k=='floor-parquet':
            for i in range(4):
                for j in range(-2,7):
                    x0=-.50+i*.25;z0=-.5+j*.178;dz=.14 if i%2==0 else -.14
                    pts=clip_square([(x0+.005,z0),(x0+.246,z0+dz),(x0+.246,z0+.168+dz),(x0+.005,z0+.168)])
                    if len(pts)>2:m.footprint(pts,-.005,.006,('#d8a978','#efc28b','#ca986a')[(j+i)%3])
        else:
            m.block(0,-.006,0,.99,.011,.99,CREAM)
            for x in (-.24,.24):
                for z in (-.24,.24):
                    for j in range(4):
                        a=j*pi/2;m.oval(x+cos(a)*.071,.002,z+sin(a)*.071,.075,.004,.072,(ROSE,TEAL)[(x*z<0)])
                    m.column(x,.003,z,.041,.005,GOLD,n=8)
    elif k.startswith('roof-'):
        base=.70;m.block(0,base,0,.999,.052,.999,WOOD,.005)
        if k=='roof-dome':
            for a,b,y,h,c in ((.47,.407,.721,.059,PLUM),(.405,.441,.78,.095,PLUM),(.44,.375,.875,.12,PLUM),(.375,.166,.995,.13,PLUM),(.166,.039,1.125,.115,GOLD),(.039,.012,1.24,.098,GOLD)):
                m.column(0,y,0,a,h,c,b,12)
        elif k=='roof-spire':
            m.column(0,.724,0,.471,.13,TEAL,.38,4);m.column(0,.854,0,.381,.49,TEAL,.039,4);m.column(0,1.344,0,.038,.109,GOLD,.006,6)
        else:
            coords=[(.499*cos(j*pi/16),base+.329*sin(j*pi/16)) for j in range(17)]
            m.face(coords,-.498,.996,TEAL)
            for j in range(1,16,2):
                x,y=coords[j];m.block(x,y+.006,0,.018,.018,1,OAK)
    elif k=='pillar':
        m.block(0,.048,0,.31,.09,.31,LIGHTSTONE);m.column(0,.092,0,.137,.056,CREAM,n=9)
        m.column(0,.147,0,.112,.475,LIGHTSTONE,.092,9);m.column(0,.62,0,.126,.066,CREAM,n=9);m.block(0,.704,0,.32,.056,.32,LIGHTSTONE)
    return m

def clip_square(points):
    out=points
    for axis,limit,sign in ((0,-.498,1),(0,.498,-1),(1,-.498,1),(1,.498,-1)):
        if not out:break
        src=out;out=[]
        for a,b in zip(src,src[1:]+src[:1]):
            inside_a=(a[axis]-limit)*sign>=0;inside_b=(b[axis]-limit)*sign>=0
            if inside_a:out.append(a)
            if inside_a!=inside_b:
                t=(limit-a[axis])/(b[axis]-a[axis]);out.append((a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])))
    return out
