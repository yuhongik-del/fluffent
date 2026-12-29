# Fluffent 대화 서버

공개 사이트(GitHub Pages)는 대사만 보여줄 수 있어서, 진짜 AI와 이야기하려면 이 작은 Cloudflare Worker를 거친다. 기본은 Cloudflare의 무료 AI라 API 키도 카드도 필요 없다.

- `SITE`에 적은 주소에서 온 요청만 받는다.
- 무료 AI는 하루 10,000 뉴런까지다. 다 쓰면 요금이 나가는 대신 멈추고, 한국 시간 오전 9시에 다시 열린다(Workers Free 요금제 기준).
- 한 사람이 하루 20마디(`PER_VISITOR`), 모두 합쳐 300마디(`PER_DAY`)까지. 맨 위 `wrangler.jsonc`에서 바꾼다.
- 대화 내용은 저장하지 않는다. 방문자 IP는 날마다 새로 뽑는 값으로 섞어 세고, 다음 날 첫 대화 때 지운다.

## 지금 켜진 곳

`https://fluffent.yuhongik.workers.dev` (`data.js`의 `AI_URL`). Cloudflare가 이 저장소를 보고 있어서, main에 올리면 저장소 맨 위의 `wrangler.jsonc`대로 서버도 새로 올라간다. 하루 한도도 그 파일에서 바꾼다.

브라우저로 열면 `not_allowed`가 나온다. 사이트에서 온 요청만 받기 때문이다.

`AI_URL`을 비우면 사이트는 준비된 대사로 체험하는 상태로 돌아간다.

## 더 좋은 교정이 필요하면 (유료)

서버의 Settings, Variables and Secrets에서 `ANTHROPIC_API_KEY`([Claude Console](https://platform.claude.com)에서 만든 키)와 `MODEL`(모델 ID)을 Secret으로 더하면 Claude가 답한다. 키는 채팅이나 저장소에 적지 않는다.

## 직접 올리기

저장소 맨 위에서:

```bash
npx wrangler deploy
```
