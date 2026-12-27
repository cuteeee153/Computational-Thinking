// 幕 04｜Pocky 的案例：真實畫面鋪滿（待補：獸醫院、餵保健食品），上方三張步驟卡依序浮上。
const STEPS = [['先帶去', '第一步', '先看<em>獸醫</em>'], ['檢查後', '檢查', '<em>髖關節</em>已經磨損'], ['才依照', '依建議', '吃<em>保健食品</em>']];
WT.scene('04', {
  enter: 'slide',
  visuals: ['真實畫面鋪滿整個直式畫面（待補：獸醫院、獸醫檢查後腳、餵保健食品）', '上方漸層加深，三張步驟卡依序浮上：「第一步｜先看獸醫」「檢查｜髖關節已經磨損」「依建議｜吃保健食品」'],
  mount: S => S.footage() + `<div class="shade"></div>` +
    STEPS.map(([, k, t], i) => `<div class="st card" id="s${i}" style="top:${250 + i * 160}px"><span class="k4">${k}</span><b>${t}</b></div>`).join(''),
  init() { gsap.set('.st', { opacity: 0, x: -60 }); },
  animate(S) {
    STEPS.forEach(([w], i) => {
      const t = S.word(w, 0, -.1);
      S.to('#s' + i, { opacity: 1, x: 0, duration: .5, ease: 'power3.out' }, t, `步驟卡 ${i + 1} 由左滑入`);
      S.sfx(t, 'slide', `步驟卡 ${i + 1}：輕「咻」`);
    });
  },
});
