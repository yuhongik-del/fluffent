// 낮과 밤. 고르지 않으면 기기 설정을 따른다. 기기마다 다를 수 있는 값이라 학습 기록이 아니라 이 브라우저에만 둔다.
// 화면이 그려지기 전에 정해야 번쩍이지 않으므로 head 에서 가장 먼저 읽는다.
const Sky = (() => {
  const root = document.documentElement, mq = matchMedia('(prefers-color-scheme:dark)'), KEY = 'fluffent.sky';
  let pick = 'auto'; try { pick = localStorage.getItem(KEY) || 'auto'; } catch {}
  const night = () => pick === 'auto' ? (root.dataset.theme ? root.dataset.theme === 'dark' : mq.matches) : pick === 'night';
  function paint() {
    const n = night(); root.toggleAttribute('data-night', n);
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', n ? '#111c2d' : '#e2ecf5');
  }
  paint(); mq.addEventListener?.('change', paint); new MutationObserver(paint).observe(root, { attributeFilter: ['data-theme'] });
  return { get: () => pick, set(v) { pick = v; try { v === 'auto' ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, v); } catch {} paint(); } };
})();
