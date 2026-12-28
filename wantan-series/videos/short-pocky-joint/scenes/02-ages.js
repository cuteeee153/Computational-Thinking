// 幕 02｜幾歲開始？大標兩行，念到「7歲、5歲、3歲」時三顆浮標依序彈出（和長片、封面同一個樣式）。
const AGES = [['7', 90, 430, -4], ['5', 560, 560, 3], ['3', 200, 740, -2]];
WT.scene('02', {
  enter: 'cut',   // 念完「這讓我開始研究」直接切過來，不停頓（v4）
  visuals: ['大標：「狗狗關節保養」（黑）／「到底幾歲開始？」（橘）', '三顆白色浮標依序彈出：「7歲？」「5歲？」「3歲？」，上下錯開、微微傾斜'],
  mount: () => `<div class="h q2"><span class="ln"><span id="h21">狗狗關節保養</span></span><span class="ln"><span id="h22" class="o">到底幾歲開始？</span></span></div>` +
    AGES.map(([n, x, y, r]) => `<div class="vchip" id="a${n}" style="left:${x}px;top:${y}px;transform:rotate(${r}deg)"><b>${n}</b>歲？</div>`).join(''),
  init() { gsap.set(['#h21', '#h22'], { yPercent: 110 }); gsap.set(AGES.map(a => '#a' + a[0]), { opacity: 0, scale: .5 }); },
  animate(S) {
    S.to('#h21', { yPercent: 0, duration: .6, ease: 'power4.out' }, S.at(0), '大標第一行冒出');
    S.to('#h22', { yPercent: 0, duration: .6, ease: 'power4.out' }, S.at(1), '大標第二行冒出');
    AGES.forEach(([n], k) => {
      const t = S.word(n + '歲', 0, -.1);
      S.to('#a' + n, { opacity: 1, scale: 1, duration: .45, ease: 'back.out(2.2)' }, t, k ? '' : '念到幾歲，浮標就彈出');
      S.sfx(t, 'pop-card', `${n}歲？：「啵」`, { pitch: [1, 1.12, 1.26][k] });
    });
  },
});
