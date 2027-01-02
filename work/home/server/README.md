# 계정 서버 켜기

보호자 이메일로 로그인하면 여러 기기에서 같은 집을 이어서 꾸밉니다. 서버는 Supabase를 씁니다. `work/home/account.json`이 없으면 게임에 계정 단추가 나오지 않습니다.

지금은 서울 지역의 무료 프로젝트 `kkokkone-home`이 연결되어 있습니다(2027-01-01). 아래는 새로 만들거나 다시 맞출 때의 순서입니다.

## 처음 한 번 할 일

1. https://supabase.com 에서 프로젝트를 만듭니다. 지역은 **Northeast Asia (Seoul)** 로 고릅니다. 지역은 나중에 바꿀 수 없습니다.
2. 왼쪽 **SQL Editor**에 `schema.sql` 내용을 모두 붙여 넣고 실행합니다.
3. **Authentication > Emails > SMTP Settings**에서 메일 보내는 곳을 정합니다. 무료 요금제의 새 프로젝트는 이 설정이 있어야 숫자 코드 메일을 보낼 수 있습니다. 시험할 때는 시험용 Gmail 계정의 앱 비밀번호로 충분합니다.
   - Host `smtp.gmail.com`, Port `465`, Username은 Gmail 주소, Password는 앱 비밀번호
   - 개인용 메일이라는 노란 안내는 오류가 아닙니다. 메일이 안 나가면 **Logs > Auth**를 봅니다. `535`는 비밀번호가 틀렸다는 뜻입니다.
   - Host 칸에는 메일 주소가 아니라 `smtp.gmail.com`을 그대로 넣습니다.
4. **Authentication > Emails > Templates**에서 **Magic link or OTP**와 **Confirm sign up** 두 양식을 모두 아래처럼 바꿉니다.
   - 제목: `꼬꼬네 집 꾸미기 로그인 숫자`
   - 내용: `<p>로그인 숫자는 <b style="font-size:22px">{{ .Token }}</b> 입니다.</p><p>10분 안에 게임 화면에 넣어 주세요. 요청하지 않았다면 이 메일을 지워 주세요.</p>`
5. **Authentication > Sign In / Providers > Email**에서 **Email OTP expiration**을 600초로 줄입니다. 숫자는 8자리로 옵니다.
6. **Settings > API Keys**의 프로젝트 주소와 **Publishable key**를 `work/home/account.json`에 적고 다시 빌드합니다.

```json
{ "url": "https://프로젝트이름.supabase.co", "key": "sb_publishable_..." }
```

Publishable key는 공개해도 되는 열쇠입니다. `sb_secret_`으로 시작하는 열쇠, 데이터베이스 비밀번호, 앱 비밀번호는 어디에도 적지 않습니다. 비밀 열쇠를 넣으면 빌드가 멈춥니다.

## 게임을 고친 뒤 규칙을 다시 넣을 때

`schema.sql`이 바뀌면 **SQL Editor**에 전체를 다시 붙여 넣고 실행합니다. 여러 번 실행해도 저장된 집과 공부 기록은 그대로입니다. **서버를 먼저 바꾸고 게임 주소를 나중에 바꿉니다.** 새 게임은 새 규칙이 있어야 계정에 저장됩니다.

- 집마다 저장한 게임의 판 번호(`edition`)를 함께 적습니다. 더 낮은 판이 저장하려고 하면 서버가 거절하고 집은 그대로 남습니다.
- 가구, 벽지, 바닥, 이웃처럼 예전 판이 모르는 것을 넣을 때는 `src/edition.js`의 `EDITION`을 1 올립니다.

## 알아 둘 것

- 무료 프로젝트는 일주일 동안 거의 쓰지 않으면 멈춥니다. 그동안에도 게임은 기기 안에서 그대로 됩니다.
- 지금은 **가족과 아는 사람이 시험하는 용도**입니다. 널리 열기 전에 법정대리인 확인과 개인정보처리방침이 필요합니다.

## 이 컴퓨터에서 검사하기

```
npm ci            (work/home/server 안에서)
python work/home/qa.py account
```

`fake.mjs`는 실제 Postgres(PGlite)에 `schema.sql`을 그대로 올려 쓰는 시험용 서버입니다. 메일은 보내지 않습니다.
