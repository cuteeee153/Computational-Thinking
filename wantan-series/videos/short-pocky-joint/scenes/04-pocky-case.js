// 幕 04｜Pocky 的案例（沒有真實畫面，改成動畫）：大標「像 Pocky 這樣」／「出現徵兆」（橘），右邊黑柴插畫後腳有橘色光圈；
// 下方三張步驟卡由上往下依序浮上，中間用箭頭連起來：先看獸醫 → 髖關節已經磨損 → 依建議吃保健食品。
const STEPS = [['先帶去', '第一步', '先看<em>獸醫</em>'], ['檢查後', '檢查', '<em>髖關節</em>已經磨損'], ['才依照', '依建議', '吃<em>保健食品</em>']];
WT.scene('04', {
  enter: 'slide',
  visuals: ['大標：「像 Pocky 這樣」（黑）／「出現徵兆」（橘）', '右上：黑柴插畫（側站），後腳有一圈橘色光圈在閃', '三張步驟卡由上往下排，中間有向下箭頭：「第一步｜先看獸醫」→「檢查｜髖關節已經磨損」→「依建議｜吃保健食品」'],
  mount: () => `<div class="h q4"><span class="ln"><span id="h41">像 Pocky 這樣</span></span><span class="ln"><span id="h42" class="o">出現徵兆</span></span></div>
    <div class="dog4" id="dog4">${WT.dog('stand-side')}<i class="ring4" id="rg4"></i></div>` +
    STEPS.map(([, k, t], i) => `<div class="st card" id="s${i}" style="top:${720 + i * 200}px"><span class="k4">${k}</span><b>${t}</b></div>` +
      (i < 2 ? `<div class="arr4" id="ar${i}" style="top:${720 + i * 200 + 136}px">↓</div>` : '')).join(''),
  init() {
    gsap.set(['#h41', '#h42'], { yPercent: 110 });
    gsap.set('#dog4', { opacity: 0, x: 60 }); gsap.set('#rg4', { scale: 0, opacity: 0 });
    gsap.set('.st', { opacity: 0, y: 40 }); gsap.set('.arr4', { opacity: 0 });
  },
  animate(S) {
    S.to('#h41', { yPercent: 0, duration: .6, ease: 'power4.out' }, S.at(0), '大標第一行冒出');
    S.to('#dog4', { opacity: 1, x: 0, duration: .6, ease: 'power3.out' }, S.at(0) + .1, '黑柴插畫滑入');
    S.to('#h42', { yPercent: 0, duration: .6, ease: 'power4.out' }, S.word('出現徵兆'), '念到「出現徵兆」時第二行冒出');
    S.to('#rg4', { scale: 1, opacity: 1, duration: .4, ease: 'back.out(2)' }, S.word('出現徵兆'), '後腳的橘色光圈亮起');
    S.to('#rg4', { scale: 1.25, opacity: .5, duration: .45, ease: 'sine.inOut', yoyo: true, repeat: 7 }, S.word('出現徵兆', 0, .4));
    S.sfx(S.word('出現徵兆'), 'whimper', '狗狗嗚咽聲（小聲）', { gain: .45 });
    STEPS.forEach(([w], i) => {
      const t = S.word(w, 0, -.1);
      if (i) S.to('#ar' + (i - 1), { opacity: 1, duration: .3 }, t - .15);
      S.to('#s' + i, { opacity: 1, y: 0, duration: .5, ease: 'back.out(1.6)' }, t, `步驟卡 ${i + 1} 浮上`);
      S.sfx(t, 'pop-card', `步驟卡 ${i + 1}：「啵」`, { pitch: [1, 1.12, 1.26][i] });
    });
  },
});
