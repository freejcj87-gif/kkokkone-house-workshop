# 꼬꼬네 집공방

[게임 열기](https://freejcj87-gif.github.io/kkokkone-house-workshop/)

한글·영어·수학 문제를 풀어 재료를 모으고, 내 집과 정원을 짓는 어린이용 브라우저 게임입니다. 첫 화면에서 한국나이를 고릅니다. 게임 중에는 설정에서 나이를 바꿀 수 있습니다.

- 도감에서 부품 1,122종을 그림으로 찾아보고 색을 고릅니다.
- 마루와 벽으로 열 층까지 짓고, 가구를 끌거나 방향 버튼으로 한 칸씩 옮깁니다. 정원에는 연못, 선로와 강아지를 둘 수 있습니다.
- 만들고 싶은 부품과 색을 고르면 공부방에서 필요한 재료를 알려 줍니다. 다 모아 집으로 돌아오면 고른 부품을 바로 놓을 수 있습니다.
- 나이에 맞춘 한글·영어·수학 150문항을 제공합니다. 세 과목 도장을 하나씩 모으면 특별한 장식에 쓰는 꾸미기권을 받습니다.

집과 학습 진행은 현재 브라우저에 저장됩니다. 휴대폰과 컴퓨터는 각각 하나의 집을 갖습니다.

## 실행과 빌드

GitHub Pages는 `main` 브랜치의 `docs/`를 제공합니다. 로컬에서 이 버전을 시험하려면 저장소 루트에서 아래 명령을 실행한 뒤 `http://localhost:8000`을 엽니다.

```sh
python -m http.server 8000 --directory docs
```

게임 소스는 `work/storyboard/`, 빌드에 사용하는 그림과 모형의 방향별 이미지는 `outputs/assets/`에 있습니다. Python 3와 Pillow를 설치하고 다음 명령으로 오프라인 HTML과 웹 버전을 다시 만듭니다.

```sh
python -m pip install Pillow
python work/storyboard/build.py
python work/storyboard/build_web.py --input outputs/첫-집-체험-2026-12-08.html --out docs
```
