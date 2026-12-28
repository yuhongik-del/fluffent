# Fluffent 대화 서버

공개 사이트(GitHub Pages)는 대사만 보여줄 수 있어서, 진짜 AI와 이야기하려면 이 작은 Cloudflare Worker를 거친다. 기본은 Cloudflare의 무료 AI라 API 키도 카드도 필요 없다.

- `SITE`에 적은 주소에서 온 요청만 받는다.
- 무료 AI는 하루 10,000 뉴런까지다. 다 쓰면 요금이 나가는 대신 멈추고, 한국 시간 오전 9시에 다시 열린다(Workers Free 요금제 기준).
- 한 사람이 하루 20마디(`PER_VISITOR`), 모두 합쳐 300마디(`PER_DAY`)까지. `wrangler.jsonc`에서 바꾼다.
- 대화 내용은 저장하지 않는다. 방문자 IP는 날마다 새로 뽑는 값으로 섞어 세고, 다음 날 첫 대화 때 지운다.

## 켜는 순서

1. [Cloudflare](https://dash.cloudflare.com/sign-up)에 무료로 가입한다.
2. 아래 버튼을 눌러 서버를 만든다. 값은 그대로 둔다.

   [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/yuhongik-del/fluffent/tree/main/server)

3. 만들어진 주소(`https://fluffent-talk.….workers.dev`)를 `data.js`의 `AI_URL`에 적는다. 주소는 비밀이 아니다.

`AI_URL`을 비우면 사이트는 준비된 대사로 체험하는 상태로 돌아간다.

## 더 좋은 교정이 필요하면 (유료)

서버의 Settings, Variables and Secrets에서 `ANTHROPIC_API_KEY`([Claude Console](https://platform.claude.com)에서 만든 키)와 `MODEL`(모델 ID)을 Secret으로 더하면 Claude가 답한다. 키는 채팅이나 저장소에 적지 않는다.

## 직접 올리기

```bash
npm install
npm run deploy
```
