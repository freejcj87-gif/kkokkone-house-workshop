# 꼬꼬네 집공방

[겨울 공중정원 열기](https://freejcj87-gif.github.io/kkokkone-house-workshop/) · [눈 쌓인 견본집 바로 보기](https://freejcj87-gif.github.io/kkokkone-house-workshop/?house=show)

처음에는 한국나이를 골라 주세요. **작은 집 도안**에서 첫 집을 고르거나 원하는 부품을 하나씩 놓을 수 있어요. **집터 한눈에**로 24×24칸을 살펴보고, **설정 → 눈 내리기**로 화면에 날리는 눈을 끄거나 켜세요. 눈 설정은 이 브라우저에 저장됩니다.

[견본집에서 3D 생활 체험하기](https://freejcj87-gif.github.io/kkokkone-house-workshop/?house=show#life)

내 집에서는 **우리 집 생활 → 3D 가까이 보기**를 누르세요. 한 손가락으로 시점을 돌리고 두 손가락으로 확대할 수 있습니다. 가구를 누르거나 **뭐 할까?**에서 행동을 골라 보세요. 견본집은 1층 소파, 2층 책장과 이층침대, 4층 피아노를 추천합니다. **강아지 보기**에서는 밥을 주거나 공을 던질 수 있습니다. 견본집과 내 집은 별도로 저장합니다.

캐릭터와 강아지는 옷장과 강아지 꾸미기에 저장한 모습으로 등장합니다. 입체 화면에는 WebGL 2가 필요합니다. 사용할 수 없으면 기본 생활 화면에서 계속 놀 수 있습니다.

## 꼬꼬 섬

집공방 오른쪽 위의 **꼬꼬 섬** 그림을 누르면 바다 위의 섬으로 갑니다. 땅을 끌어 집을 짓고, 바닷가에서 바다로 끌어 섬을 넓히고, 강과 길을 그려 보세요. 길이 물을 건너면 다리가 놓입니다. **걸어 다니기**를 누르면 꾸민 캐릭터로 섬을 산책하고 집 안에 들어갑니다. WebGL 2가 필요합니다.

섬 코드는 `work/island/src`에 있습니다. 고친 뒤에는 아래 명령을 먼저 실행하고 게임을 다시 빌드합니다.

```sh
cd work/island
npm ci
node build.mjs
```

<details><summary>Blender 모델과 생활 동작을 수정하는 방법</summary>

사람과 강아지의 뼈대, 부위별 메시, 의상과 장식은 `outputs/assets/landscape/living.blend`에 있습니다. `work/kit/garden_living.py`에서 형태를 바꾼 다음 아래 명령을 실행하면 Blender 원본과 게임용 `living.glb`를 함께 다시 만듭니다. 이 명령은 기존 두 파일을 덮어씁니다. GLB의 extras에 있는 관절과 착용 조건을 읽고 `work/storyboard/living.js`에서 실제 가구의 위치와 회전에 맞춰 자세를 계산합니다.

```sh
blender -b --factory-startup --python-exit-code 1 --python work/kit/garden_living.py
python work/storyboard/build.py
python work/storyboard/build_web.py --out docs
python work/review/garden_living_qa.py outputs/첫-집-체험-2026-12-08.html
```
</details>

한글·영어·수학 문제를 풀어 재료를 모으고, 내 집과 정원을 짓는 어린이용 브라우저 게임입니다. 첫 화면에서 한국나이를 고릅니다. 게임 중에는 설정에서 나이를 바꿀 수 있습니다.

- 도감에서 부품 1,130종을 그림으로 찾아보고 색을 고릅니다. ‘별시계 저택’ 서랍에 시계 지붕과 꽃창, 장미 현관, 벚나무 등 견본집의 새 부품이 모여 있습니다.
- [별시계 정원 저택](https://freejcj87-gif.github.io/kkokkone-house-workshop/?house=show)에서 직접 지은 열 층을 열어 보고 시계탑과 기차 정원을 확대할 수 있습니다.
- [3D로 견본집 둘러보기](https://freejcj87-gif.github.io/kkokkone-house-workshop/?house=show#3d)에서 손가락 하나로 돌리고 두 손가락으로 확대하거나 이동해 보세요. 층을 고르고 앞벽이나 지붕을 열어 실내를 봅니다. 기차 따라가기를 누르면 선로를 따라 움직입니다.
- 기존 벽을 톡 눌러 창문이나 문을 대 보세요. 바꾸기를 확정할 때만 재료 차이가 반영됩니다. 되돌리기를 누르면 부품과 재료가 함께 돌아옵니다.
- 24×24칸 집터에서 열 층까지 짓습니다. 집터 지도에서 원하는 자리로 이동하고, 집 전체 보기에서 90도씩 돌려 볼 수 있습니다. 정원에는 연못, 선로와 강아지를 둘 수 있습니다.
- [견본집 정원](https://freejcj87-gif.github.io/kkokkone-house-workshop/?house=show#garden)에서는 구름 위의 기차와 연못을 볼 수 있습니다. 집과 철로를 놓을 때 그 자리를 가리는 겨울 장식이 비켜납니다.
- 만들고 싶은 부품과 색을 고르면 공부방에서 필요한 재료를 알려 줍니다. 다 모아 집으로 돌아오면 고른 부품을 바로 놓을 수 있습니다.
- ‘우리 집 생활’에서 가구를 누르면 내 캐릭터가 걸어가 책을 읽거나 악기를 연주합니다. ‘따라 보기’로 가까이 보거나 생활할 층을 고를 수 있습니다.
- ‘내 캐릭터 꾸미기’ 옷장에서 머리, 화장, 소품, 액세서리와 의상을 조합해 입어 봅니다. ‘만들고 입기’를 누르면 집과 함께 쓰는 재료에서 새로 만든 품목의 값이 빠집니다. 만든 품목은 옷장에 남아 다시 꺼내 입을 수 있습니다. 재료를 모으러 가면 공부방에 필요한 수량이 표시되고, 돌아올 때 입어 본 조합이 다시 열립니다.
- 정원에서 함께 사는 강아지는 목스카프, 나비넥타이, 꽃 머리핀을 다섯 가지 색으로 꾸밀 수 있습니다.
- 별빛 얼굴 무늬에는 유리 1개, 잎 1개와 꾸미기권 1장이 들어갑니다. 한글·영어·수학 도장을 각각 모아 집에 가져오면 꾸미기권이 생깁니다.
- 한국나이 다섯 단계에 한글·영어·수학 264문항이 있습니다. 8살은 과목당 36문제를 풀 수 있습니다. 세 과목 도장을 하나씩 모으면 장미 아치 같은 특별 장식에 쓰는 꾸미기권을 받습니다.
- 처음 맞히면 재료 2개와 도장 1개를 받습니다. 틀렸을 때는 풀이를 보고 다른 확인 문제를 한 번에 맞히면 재료 1개와 도장 1개를 받습니다. 확인 문제의 ‘같이 풀기’를 누르면 풀이를 보고 다른 문제로 연습할 수 있습니다.
- 집 전체 보기에서 ‘집 사진 찍기’를 누르면 직접 꾸민 집을 PNG 엽서로 저장합니다.
- 설정에서 [부모용 학습 기록](https://freejcj87-gif.github.io/kkokkone-house-workshop/?view=parent)을 열면 과목별 첫 시도 정답률과 오답을 살펴보고 다시 풀 수 있습니다. 이 기능을 사용한 시점부터 같은 브라우저에 기록되며, 복습은 게임 재료를 소모하지 않습니다.

집과 학습 진행은 현재 브라우저에 저장됩니다. 휴대폰과 컴퓨터는 각각 하나의 집을 갖습니다.

## 실행과 빌드

GitHub Pages 배포본은 `docs/`에 있습니다. 로컬에서 이 버전을 시험하려면 저장소 루트에서 아래 명령을 실행한 뒤 `http://localhost:8000`을 엽니다.

```sh
python -m http.server 8000 --directory docs
```

게임 소스는 `work/storyboard/`, 빌드에 사용하는 그림과 모형의 방향별 이미지는 `outputs/assets/`에 있습니다. Python 3와 Pillow를 설치하고 다음 명령으로 오프라인 HTML과 웹 버전을 다시 만듭니다.

```sh
python -m pip install Pillow
python work/storyboard/build.py
python work/storyboard/build_web.py --input outputs/첫-집-체험-2026-12-08.html --out docs
```

눈 쌓인 섬, 구름, 마을과 정원 장식의 Blender 원본은 [sky-garden.blend](../outputs/assets/landscape/sky-garden.blend)에 있습니다. 시작 화면의 두 삽화와 먼 하늘은 `outputs/assets/scenes/winter-*.webp`에 있습니다. 게임은 같은 장면에서 내보낸 glTF를 WebGL2로 그립니다. GPU 가속을 사용할 수 없는 기기에서는 네 방향의 Cycles 렌더와 개별 식물 이미지를 같은 칸 좌표에 합성합니다. Blender 5.2에서 풍경을 다시 만들려면 다음 명령을 실행합니다.

```sh
blender -b --factory-startup --python-exit-code 1 --python work/kit/garden_snow.py
blender -b outputs/assets/landscape/sky-garden.blend --python-exit-code 1 --python work/kit/garden_snow_bake.py
```

집과 기차는 [부품 모형](../outputs/assets/landscape/house-kit.glb)과 도감의 입체 도형을 조합합니다. 지형과 같은 카메라와 깊이 정보를 써서 보이는 부품을 고릅니다. 보관용 [Blender 파일](../outputs/assets/landscape/house-kit.blend)에서 개별 메시를 살펴볼 수 있습니다. 모형 묶음은 저장소에 포함되어 있으므로 웹 빌드에 Blender가 필요하지 않습니다.

원본 GLB가 있는 제작 환경에서 묶음을 갱신할 때는 NumPy와 Pillow를 설치하고 아래 순서로 실행합니다. `garden_house_qa.py`는 견본집, 기차 정원, 창문 교체와 되돌리기를 확인합니다.

```sh
python work/kit/garden_house_kit.py
blender -b --factory-startup --python-exit-code 1 --python work/kit/garden_house_blender.py
python work/storyboard/build.py
python work/review/garden_house_qa.py outputs/첫-집-체험-2026-12-08.html --fallback
python work/review/garden_house_qa.py outputs/첫-집-체험-2026-12-08.html --touch
```
