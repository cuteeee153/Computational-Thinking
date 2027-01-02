# 汪探 WanTan — logo reveal & outro

- `index.html`: the live, scrubbable animation (open in a browser). Space plays or pauses, ←/→ steps one frame, and there's a 0.25× slow-mo toggle.
- `wantan-reveal.mp4`: 1920×1080, 60 fps render (3 s reveal + ~0.9 s hold), with sound.
- `intro.html` / `wantan-intro.mp4`: current 3 s intro with the crayon shiba logo on the orange gradient (1080p60, with sound). The dog is drawn in the centre, the detective hat drops and squashes it, it waves and moves left to reveal 汪探 / WANTAN / the slogan, then its ears twitch. Capture with `intro.html?capture` + `window.__render(t)`.
- Intro audio: an original pizzicato and woodwind score played on the VSCO 2 Community Edition recordings (CC0). The bark is a real recording, "one bark of a poodle dog" by fabiopx (freesound.org/s/170015, CC0), taken from the ESC-50 dataset and processed to remove room echo.
- The intro's gradient swirls and settles into the still end frame.
- `outro.html` / `wantan-outro.mp4`: current 6 s end card (1080p60, with sound) on plain cream. Round shiba avatar, 汪探 with WANTAN centred below it, then the dog's paw taps 訂閱 and the bell. The picture is still from about 5 s, so the last frame can be held for a YouTube end screen. Music uses the same CC0 instruments as the intro.

Every frame is a pure function of `t` (`window.__render(t)`), so the page renders frame-exact for video export (`index.html?capture&t=1500`).

For the older reveal (`index.html`), sound and music are synthesised in-browser with the Web Audio API (no audio files), scheduled on the same timeline as the picture. `window.__exportWav()` renders the mix offline as a WAV. Browsers keep audio locked until the first click, so the page starts silent; any click or the 🔊 button turns sound on and replays from the start.
