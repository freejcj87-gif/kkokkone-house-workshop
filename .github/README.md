# 꼬꼬네 집공방

[게임 열기](https://freejcj87-gif.github.io/kkokkone-house-workshop/)

한글·영어·수학 문제를 풀어 재료를 모으고, 내 집과 정원을 짓는 어린이용 브라우저 게임입니다. 첫 화면에서 한국나이를 고릅니다. 게임 중에는 설정에서 나이를 바꿀 수 있습니다.

- 도감에서 부품 1,130종을 그림으로 찾아보고 색을 고릅니다. ‘별시계 저택’ 서랍에 시계 지붕과 꽃창, 장미 현관, 벚나무 등 견본집의 새 부품이 모여 있습니다.
- [별시계 정원 저택](https://freejcj87-gif.github.io/kkokkone-house-workshop/?house=show)에서 직접 지은 열 층을 열어 보고 시계탑과 기차 정원을 확대할 수 있습니다.
- 마루와 벽으로 열 층까지 짓고, 가구를 끌거나 방향 버튼으로 한 칸씩 옮깁니다. 정원에는 연못, 선로와 강아지를 둘 수 있습니다.
- 만들고 싶은 부품과 색을 고르면 공부방에서 필요한 재료를 알려 줍니다. 다 모아 집으로 돌아오면 고른 부품을 바로 놓을 수 있습니다.
- 한국나이 다섯 단계에 한글·영어·수학 264문항이 있습니다. 8살은 과목당 36문제를 풀 수 있습니다. 세 과목 도장을 하나씩 모으면 장미 아치 같은 특별 장식에 쓰는 꾸미기권을 받습니다.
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
