// 욕설 거르기. 영어 연습에서는 욕을 왜 피하는지도 배울 거리라, 두 단계로 나눈다
//  hurts(글): 남을 다치게 하는 말(상대에게 하는 욕, 차별, 성적인 말). 보내지 않는다
//  hide(글): 홧김에 섞은 욕. 첫 글자만 남기고 가린다. 내 말과 AI의 말에 모두 쓴다
//  name(글): 이름에 쓸 수 없는 말인가. 띄어쓰기와 기호로 숨긴 것까지 본다
const Mild = (() => {
  const LOOK = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', '@': 'a', $: 's', '!': 'i' };
  // 숫자와 기호로 바꿔 쓴 글자를 되돌린다. 글자 수는 그대로라서 찾은 자리를 원래 글에 쓸 수 있다
  const flat = t => t.toLowerCase().replace(/[01345@$!]/g, (c, i) => /[a-z]/i.test(t[i + 1] || '') || c !== '!' && /[a-z]\$?/i.test(t.slice(Math.max(0, i - (c === '$' ? 2 : 1)), i)) ? LOOK[c] : c);
  // f.u.c.k, fuuuck처럼 벌리거나 늘려 써도 찾는다
  const loose = w => [...w].map(c => c + '+').join('[._*-]{0,2}');
  const word = (list, tail = '') => list.split(' ').map(w => loose(w) + tail).join('|');
  const F = `f+[._-]{0,2}[u*#@]*[._-]{0,2}c+[._-]{0,2}k+|f+ u+ c+ k+|f+u+k+|fcuk`, END = '(?:ing|in|ed|er|ers|s|y)?';
  const EN = new RegExp(`(?<![a-z])(?:(?:mother|mutha)?(?:${F})(?:head|face|up|boy|tard)?${END}|(?:bull|horse|dip|holy)?s+[._-]{0,2}h+[._-]{0,2}[i*#]+[._-]{0,2}t+(?:head|show|hole|ter|tier|ty|ting|s)?|(?:${word('bitch')})(?:es|y|ing|ass)?|(?:dumb|jack|smart|lazy|fat)?-?a+s{2,}(?:holes?|hat|es)?|(?:${word('bastard slut whore cunt prick wanker twat')})s?|dick(?:s|head|heads)?|cocks?(?:sucker|suckers)?|puss(?:y|ies)|wtf|stfu|gtfo|ssibal|sibal|gaesaekki|byu?e?ongsin|byungsin)(?![a-z])`, 'g');
  // 시발점, 새끼손가락, 위기가 닥쳐 같은 멀쩡한 말은 건드리지 않는다
  const KO = /(?<![가-힣])[아개]?[씨시쓰]이?[발팔빨벌](?!점|역|택시|차)(?:놈|년|새끼)?|(?<=^|[^가-힣])(?:존나|졸라|조낸|존내)|좆(?:같|나|까|밥)?|개(?:새끼|색기|색끼|쉐이|자식|같은 ?(?:놈|년|새끼))|(?<![가-힣])(?:이|저|그) ?새끼(?!손|발|줄)|새끼야|병신|븅신|지랄|미친 ?(?:놈|년)|썅|씹(?:새|할|년|창)|엿 ?(?:먹|같)|(?<![ㄱ-ㅎ])(?:ㅅㅂ|ㅆㅂ|ㅂㅅ|ㅄ|ㅈㄴ|ㅈㄹ|ㄱㅅㄲ|ㅅㄲ)(?![ㄱ-ㅎ])/g;
  const SLUR = 'n+[i*!1]+g{2,}(?:e+r+|a+|u+h+)|f+a+g{2,}o+t+|retards?|retarded|trann(?:y|ies)|chinks?|gooks?|spics?|kikes?|wetbacks?', SEX = 'blow ?jobs?|hand ?jobs?|porno?|nudes|dick pics?|have sex with (?:me|you)|rape(?:d|s)? (?:you|her|him|them)|suck my \\w+|gang ?bang|cum ?shots?';
  const HURT = new RegExp(`(?<![a-z])(?:(?:${SLUR})s?|${SEX}|(?:${F}) ?(?:you|u|off|ya)|kill (?:your ?sel(?:f|ves)|urself)|kys|go (?:and )?die|(?:you(?:'?re| are)?|u|ur|shut up),? (?:an? |such an? |such |the |little |stupid |dumb |fucking |f\\*\\*\\*ing )*(?:bitch|bastard|slut|whore|cunt|asshole|dickhead|prick|cocksucker|motherfucker|piece of (?:shit|crap)))(?![a-z])`);
  const HURTKO = /니 ?(?:애미|엄마|어미)(?=[^가-힣]|$)|니미|느금|엠창|걸레 ?(?:년|같은)|창녀|(?:나가|가서|그냥) ?(?:죽어|뒤져)|뒤져라|죽어 ?버려|섹스|야동|한남충|김치녀|된장녀|짱깨|쪽바리|깜둥이|병신 ?(?:새끼|년|놈)/;
  const NAME = /fuck|fuk(?!u|a)|fcuk|bitch|cunt|n[i1]gg|asshole|whore|slut|faggot|pussy|motherf|^shit|shit$|bullshit|penis|vagina|rapist|hitler|^nazi|nazi$|porn|dildo|ssibal/;
  const mask = w => /[가-힣ㄱ-ㅎ]/.test(w) ? w[0] + '**' : w[0] + '***' + (w.match(/[a-z]{3,}(ing|ed)$/i)?.[1] || '');
  const hide = t => { if (typeof t !== 'string' || !t) return t; let out = '', at = 0; for (const m of flat(t).matchAll(EN)) { out += t.slice(at, m.index) + mask(t.slice(m.index, m.index + m[0].length)); at = m.index + m[0].length; } return (out + t.slice(at)).replace(KO, mask); };
  const hurts = t => HURT.test(flat(t).replace(/’/g, "'").replace(/\s+/g, ' ')) || HURTKO.test(t);
  const name = t => hurts(t) || hide(t) !== t || NAME.test(flat(t).replace(/[^a-z]/g, ''));
  const all = x => typeof x === 'string' ? hide(x) : Array.isArray(x) ? x.map(all) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, all(v)])) : x;
  const masked = t => /[a-z가-힣ㄱ-ㅎ]\*{2}/i.test(t || '');
  // 가린 말 대신 쓸 만한 순한 말
  const SOFT = { f: 'freaking', s: 'crap', w: 'what the heck' }, instead = t => SOFT[t.match(/([a-z])\*{3}/i)?.[1].toLowerCase()] || '';
  const soft = t => instead(t) ? `친한 사이에도 세게 들려요. ‘${instead(t)}’ 정도가 편해요.` : '친한 사이에도 세게 들리는 말이라 가렸어요.';
  // 쓰는 중인 글의 마지막 낱말은 아직 모른다. 욕이 될 것 같으면 다 올 때까지 보여주지 않는다
  const live = t => { const h = hide(t); return h === t ? t : hide(t.replace(/\S+$/, w => hide(w) === w ? w : '')); };
  // AI 하나를 감싸서, 나오는 글을 모두 거른다
  const guard = ai => { if (!ai) return ai; const f = (p, o) => ai(p, o); f.json = (...a) => ai.json(...a).then(all); return f; };
  return { hide, live, hurts, name, masked, soft, guard };
})();
