// 幕 05｜看完整影片：大標「你家狗狗」／「該開始保養嗎？」，長片封面縮圖＋播放鍵，橘色按鈕「完整版 ▶ YouTube 搜尋 汪探 WanTan」。
WT.scene('05', {
  enter: 'slide',
  visuals: ['大標：「你家狗狗」（黑）／「該開始保養嗎？」（橘）', '長片封面縮圖（狗狗關節保養該從什麼時候開始？）＋中間橘色播放鍵', '橘色按鈕：「完整版 ▶ YouTube 搜尋 汪探 WanTan」（FB／IG 不能直接連到 YouTube，所以寫搜尋方式）'],
  mount: () => `<div class="h q5"><span class="ln"><span id="h51">你家狗狗</span></span><span class="ln"><span id="h52" class="o">該開始保養嗎？</span></span></div>
    <div class="thumb" id="th5"><img src="assets/cover-ep1.png" alt=""><span class="play"></span></div>
    <div class="cta" id="cta5">完整版 ▶ YouTube 搜尋 汪探 WanTan</div>`,
  init() { gsap.set(['#h51', '#h52'], { yPercent: 110 }); gsap.set('#th5', { opacity: 0, y: 60, scale: .94 }); gsap.set('#cta5', { opacity: 0, y: 30 }); },
  animate(S) {
    S.to('#h51', { yPercent: 0, duration: .6, ease: 'power4.out' }, S.at(0), '大標第一行冒出');
    S.to('#h52', { yPercent: 0, duration: .6, ease: 'power4.out' }, S.word('開始', 0, -.1), '大標第二行冒出');
    S.to('#th5', { opacity: 1, y: 0, scale: 1, duration: .6, ease: 'back.out(1.5)' }, S.word('完整', 0, -.2), '長片封面浮上');
    S.sfx(S.word('完整', 0, -.2), 'pop-card', '封面：「啵」');
    S.to('#cta5', { opacity: 1, y: 0, duration: .45, ease: 'back.out(2)' }, S.word('三步驟'), '橘色按鈕彈出');
    S.sfx(S.word('三步驟'), 'tick', '按鈕：「叮咚」');
  },
});
