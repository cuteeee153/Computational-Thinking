// 幕 03｜不是看年齡：小標「國際研究指出」，大標「不是看年齡」（「年齡」被橘線劃掉）／「而是看兩件事」，兩張卡依序浮上、念到時加橘框。
const TWO = [['一、', '有沒有風險因子'], ['二、', '有沒有出現徵兆']];
WT.scene('03', {
  enter: 'fade',
  visuals: ['小標：「美國動物醫院協會的指引指出」', '大標：「不是看年齡」（「年齡」被橘色粗線劃掉）／「而是看兩件事」（橘）', '兩張白色卡片：「1 有沒有風險因子」「2 有沒有出現徵兆」'],
  mount: () => `<div class="e3"><div class="eyebrow" id="e3" data-text="美國動物醫院協會的指引指出"></div></div>
    <div class="h h3"><span class="ln"><span id="h31">不是看<span class="strike">年齡<i id="x3"></i></span></span></span><span class="ln"><span id="h32" class="o">而是看兩件事</span></span></div>` +
    TWO.map(([, t], k) => `<div class="two card" id="t${k}" style="top:${470 + k * 220}px"><div class="nb" id="tn${k}">${k + 1}</div><b>${t}</b></div>`).join(''),
  init() { gsap.set(['#h31', '#h32'], { yPercent: 110 }); gsap.set('#x3', { scaleX: 0 }); gsap.set('.two', { opacity: 0, y: 50 }); },
  animate(S) {
    S.type('#e3', S.at(0), .5, '小標逐字打出');
    S.to('#h31', { yPercent: 0, duration: .6, ease: 'power4.out' }, S.word('不是'), '大標第一行冒出');
    S.to('#x3', { scaleX: 1, duration: .35, ease: 'power2.out' }, S.wordEnd('年齡', 0, .05), '「年齡」被橘線劃掉');
    S.sfx(S.wordEnd('年齡', 0, .05), 'scribble', '劃掉：筆刷聲');
    S.to('#h32', { yPercent: 0, duration: .6, ease: 'power4.out' }, S.word('而是'), '大標第二行冒出');
    const ring = '0 0 0 6px #F97316,0 50px 90px -40px rgba(107,74,42,.35)', plain = '0 1px 0 #fff inset,0 50px 90px -40px rgba(107,74,42,.35),0 0 0 1px rgba(107,74,42,.05)';
    TWO.forEach(([n], k) => {
      const t = S.word(n, 0, -.1);
      if (k) S.to('#t0', { boxShadow: plain, duration: .3 }, t);
      S.to('#t' + k, { opacity: 1, y: 0, boxShadow: ring, duration: .5, ease: 'back.out(1.6)' }, t, `卡 ${k + 1} 浮上、加橘框`);
      S.to('#tn' + k, { backgroundColor: '#F97316', color: '#fff', duration: .3 }, t);
      S.sfx(t, 'pop-card', `卡 ${k + 1}：「啵」`, { pitch: k ? 1.12 : 1 });
    });
  },
});
