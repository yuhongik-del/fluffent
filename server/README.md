# Fluffent 대화 서버

공개 사이트(GitHub Pages)는 누구나 코드를 볼 수 있어서 AI 키를 넣을 수 없다. 이 작은 Cloudflare Worker가 키를 대신 갖고, 사이트에서 온 말만 AI에게 전한다.

- `SITE`에 적은 주소에서 온 요청만 받는다.
- 한 사람이 하루 40마디(`PER_VISITOR`), 모두 합쳐 하루 300마디(`PER_DAY`)까지. 한국 시간 자정에 다시 센다. `wrangler.jsonc`에서 바꾼다.
- 대화 내용은 저장하지 않는다. 방문자 IP는 날마다 바뀌는 암호값으로만 세고 다음 날 지운다.

## 켜는 순서

1. [Claude Console](https://platform.claude.com)에서 API 키를 만들고, 한 달 사용 한도를 정한다. 키는 채팅이나 이 저장소에 적지 않는다.
2. 아래 버튼을 눌러 Cloudflare 계정에 서버를 만든다. 물어보면 `ANTHROPIC_API_KEY`에 키를, `MODEL`에 쓸 모델 ID를 넣는다.

   [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/yuhongik-del/fluffent/tree/main/server)

3. 만들어진 주소(`https://fluffent-talk.….workers.dev`)를 `data.js`의 `AI_URL`에 적는다. 주소는 비밀이 아니다.

`AI_URL`을 비우면 사이트는 준비된 대사로 체험하는 상태로 돌아간다.

## 직접 올리기

```bash
npm install
npx wrangler secret put ANTHROPIC_API_KEY
npx wrangler secret put MODEL
npm run deploy
```
