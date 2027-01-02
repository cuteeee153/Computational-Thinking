# 汪探 WanTan — logo reveal & outro

- `index.html`: the live, scrubbable animation (open in a browser). Space plays or pauses, ←/→ steps one frame, and there's a 0.25× slow-mo toggle.
- `wantan-reveal.mp4`: 1920×1080, 60 fps render (3 s reveal + ~0.9 s hold), with sound.
- `intro.html` / `wantan-intro.mp4`: current 3 s intro with the crayon shiba logo on the orange gradient (1080p60, with sound). A nose inhales a page of unreadable text and breathes it out as the dog and the slogan. Capture with `intro.html?capture` + `window.__render(t)`; `window.__wav()` returns the sound as a base64 WAV.
- `outro.html` / `wantan-outro.mp4`: 6 s end card. The logo draws on, then the slogan, then a paw cursor taps 訂閱 and 開啟小鈴鐺 (the bell rings).

Every frame is a pure function of `t` (`window.__render(t)`), so the page renders frame-exact for video export (`index.html?capture&t=1500`).

Sound and music are synthesised in-browser with the Web Audio API (no audio files), scheduled on the same timeline as the picture. `window.__exportWav()` renders the mix offline as a WAV. Browsers keep audio locked until the first click, so the page starts silent; any click or the 🔊 button turns sound on and replays from the start.
