"""Stable IDs, inventory recipes and section order for the estate toy collection."""
from pathlib import Path
import json

SECTIONS={
 'kitchen':('주방',"""
fridge|두 칸 냉장고|m2g
stove|네 구 가스레인지|m2s
baker-oven|화덕 오븐|c2s
sink|설거지 싱크대|m2w
dishrack|접시 건조대|mw
island|조리대 식탁|w2s
pantry|잼 병 찬장|w2g
teaset|찻주전자 세트|c2
cake-stand|딸기 케이크 스탠드|cg
kettle|구리 주전자|m2
toaster|토스트 기계|m
barrow|주스 카트|wm
picnic-table|줄무늬 피크닉 식탁|w2f
breakfast-stool|높은 아침 식탁 의자|w
"""),
 'bath':('욕실',"""
claw-tub|발 달린 욕조|s2m
shower|유리 샤워실|g2m
washstand|세면대|sc
laundry|동그란 세탁기|m2g
bath-shelf|거품 목욕 선반|w2c
towel-rack|수건 걸이|mf
hamper|빨래 바구니|wf
bath-mat|조개 발매트|f2|ground
toilet|물방울 변기|c2
mirror-bath|동그란 화장 거울|gm
screen|접이식 가림막|wf
duck-tub|오리 아기 목욕통|cf
"""),
 'bedroom':('침실',"""
bunk|사다리 이층침대|w3f2
canopy|리본 천개 침대|w2f2
crib|아기 요람|wf
wardrobe|양문 옷장|w2m
dresser|화장대|wg
bed-table|침대 곁 서랍장|w
beanbag|호박 빈백|f2
moon-lamp|달빛 수면등|gm
trunk|여행 트렁크|wm
quilt-rack|이불 걸이|wf
desk|연필 공부 책상|w2
rocker|흔들 의자|w2
tent|별그림 실내 텐트|wf2
"""),
 'play':('놀이와 음악',"""
grand-piano|그랜드 피아노|w3m
harp|금빛 하프|wm
drums|동그라미 드럼 세트|mf
guitar|통기타|w2
violin|작은 바이올린|wm
xylophone|무지개 실로폰|wm
easel|물감 이젤|wf
reading-tipi|삼각 책 오두막|wf2
dollhouse|미니 인형의 집|w2c
rocking-horse|목마|w2
blocks|쌓기 블록 성|w
globe|별자리 지구본|mg
telescope|천체 망원경|mg2
train-table|기차 놀이 탁자|w2m
"""),
 'decor':('소품',"""
grand-clock|추가 달린 큰 시계|wm
fireplace|장작 벽난로|cs2
aquarium|열대어 수조|g2s
gramophone|나팔 축음기|wm
vase|꽃무늬 큰 항아리|c2
candle|촛대 세트|mc
painting|들판 풍경화|wf
paper-lantern|종이 등롱|wf
fan|바람개비 선풍기|m
books-cart|바퀴 달린 책수레|wm
cloud-rug|구름 러그|f2|ground
star-rug|별 카펫|f2|ground
round-cushions|동그라미 방석 더미|f2
coat-tree|가지 옷걸이|w
"""),
 'structure':('건축',"""
stairs-open|나선형 계단|w2m
stairs-stone|돌계단|s2
balcony|꽃상자 발코니 난간|wl|edge
arch-brick|돌 아치 출입구|cs|edge
wall-round|원형 창문 벽|wg|edge
wall-shoji|살창 칸막이|wf|edge
wall-log|통나무 벽|w2|edge
wall-trellis|덩굴 격자벽|wl|edge
floor-hex|벌집 타일|cs|floor
floor-parquet|헤링본 마루|w|floor
floor-flower|꽃잎 모자이크 바닥|cs|floor
roof-dome|양파 돔 지붕|m2|roof
roof-spire|첨탑 지붕|s2|roof
roof-barrel|둥근 아치 지붕|wc|roof
pillar|돌기둥|s2
"""),
 'botany':('나무와 정원',"""
tree-cherry|분홍 벚나무|wl2
tree-pine|층층 소나무|wl
tree-willow|버드나무|wl2
tree-lemon|레몬나무|wl2
tree-maple|단풍나무|wl
topiary|토끼 토피어리|l2
flower-tulip|튤립 화단|cl
flower-sun|해바라기 밭|cl
flower-hydra|수국 화단|cl2
veg-patch|당근 텃밭|cl
gazebo|육각 정자|w2c
pergola|포도 퍼걸러|w2l
birdhouse|새집 기둥|wl
wheelbarrow|정원 손수레|wm
windmill|작은 풍차|wm
"""),
 'water':('연못과 물길',"""
pond-koi|비단잉어 연못|sl
pond-crescent|초승달 연못|s2
pond-reeds|갈대 연못|sl2
pond-waterfall|바위 폭포 연못|s2g
pond-stepping|디딤돌 연못|s2l
pond-lotus|연꽃 연못|sl
water-wheel|나무 물레방아|w2s
canal-straight|반듯한 물길|s|ground
canal-corner|굽은 물길|s|ground
boat-row|정원 나룻배|w2
garden-bridge|구름 돌다리|s2w
wishing-well|소원 우물|sw
"""),
 'rail':('정원 철도',"""
rail-straight|곧은 선로|w|ground
rail-curve|굽은 선로|s|ground
rail-station|꽃마을 기차역|w2c
rail-signal|철도 신호기|m
rail-crossing|건널목 차단기|wm
rail-tunnel|기차 터널|s2
rail-platform|작은 승강장|ws
rail-clock|역사 시계|wm
rail-luggage|여행 가방 수레|wf
rail-tickets|표 파는 부스|wg
rail-tower|급수탑|wm
rail-buffer|선로 끝막이|wm
"""),
 'pet':('강아지 마당',"""
pet-kennel|뼈다귀 강아지집|w2c
pet-bowl|밥그릇과 물그릇|c
pet-ball|강아지 공|f
pet-basket|강아지 잠자리|wf
pet-ramp|놀이 오르막|w2
pet-hoop|점프 고리|wm
pet-slalom|강아지 장애물 기둥|w
pet-pool|발 담그는 풀장|cg
pet-toys|장난감 바구니|wf
pet-groom|빗질 탁자|wf
pet-hydrant|빨간 소화전|m
pet-leash|목줄 걸이|wf
""")
}
ACTORS={
 'rail-engine':'숲빛 증기기관차','rail-carriage':'창문 객차',
 'pet-dog-corgi':'웰시코기','pet-dog-poodle':'푸들','pet-dog-dalmatian':'달마티안','pet-dog-golden':'골든 리트리버'
}
WORKSHOP={
 'play':"""
sewing-machine|재봉틀 작업대|wm2
handloom|무지개 손베틀|wf2
spool-rack|실패 진열대|wf
dress-form|리본 드레스 마네킹|wf2
knit-basket|뜨개실 바구니|wf
space-rocket|은하수 로켓|m2g
carousel|별빛 회전목마|w2mf
planetarium|태양계 행성 모형|mg
mobile|구름 열기구 모빌|wf
puppet-theater|커튼 인형극장|wf2
observatory|별빛 천문대|ms2
""",
 'botany':"""
treehouse|나무 위 비밀 오두막|w3l
garden-slide|나선 놀이터 미끄럼틀|wm
rainbow-gate|일곱 빛깔 무지개문|wf
flower-swing|장미꽃 둥지 그네|wlf
berry-kiosk|딸기 모양 가판대|cl
""",
 'water':"""
bamboo-spout|대나무 물받이|wl
lantern-float|물 위 꽃등|cl
harbor-dock|닻 달린 부두|wm
""",
 'kitchen':"""
bakery-case|유리 빵 진열대|wg
pizza-board|별 토핑 피자 보드|wc
"""
}
MATERIAL={'w':'wood','c':'clay','s':'stone','g':'glass','m':'metal','f':'cloth','l':'leaf'}
def stock(s):
    import re
    return {MATERIAL[k]:int(v or 1) for k,v in re.findall(r'([wcsgmfl])(\d*)',s)}
def definitions():
    values=[]
    for section,(_,lines) in SECTIONS.items():
        for line in (lines.strip()+'\n'+WORKSHOP.get(section,'').strip()).strip().split('\n'):
            key,label,cost,*layer=line.split('|')
            values.append(dict(id=key,label=label,section=section,layer=layer[0] if layer else 'object',cost=stock(cost)))
    return values
if __name__=='__main__':
    rows=definitions()
    dest=Path(__file__).resolve().parent.parent/'storyboard/estate_catalog.js'
    dest.write_text('// Recipes for placeable estate pieces. Train and dog actors are separate.\nwindow.ESTATE_CATALOG='+json.dumps(rows,ensure_ascii=False,indent=1)+';\n',encoding='utf8')
    print('Registered',len(rows),'placeable designs +',len(ACTORS),'actors')
