# 汪探 WanTan — logo reveal & outro

- `intro.html` / `wantan-intro.mp4`: current 3 s intro with the crayon shiba logo on the orange gradient (1080p60, with sound). The dog is drawn in the centre, the detective hat drops and squashes it, it waves and moves left to reveal 汪探 / WanTan / the slogan, then its ears twitch. Capture with `intro.html?capture` + `window.__render(t)`.
- Intro audio: an original pizzicato and woodwind score played on the VSCO 2 Community Edition recordings (CC0). The bark is a real recording, "one bark of a poodle dog" by fabiopx (freesound.org/s/170015, CC0), taken from the ESC-50 dataset and processed to remove room echo.
- The intro's gradient swirls and settles into the still end frame.
- `outro.html` / `wantan-outro.mp4`: current 6 s end card (1080p60, with sound) on plain cream. Round shiba avatar, 汪探 with WanTan centred below it, then the dog's paw taps 訂閱 and the bell. The picture is still from about 5 s, so the last frame can be held for a YouTube end screen. Music uses the same CC0 instruments as the intro.
- `corner-logo/`: the small top-left logo for episodes (round PNG, font subset of Chiron GoRound TC under the SIL OFL, and CSS).

Every frame is a pure function of `t` (`window.__render(t)`), so the page renders frame-exact for video export (`intro.html?capture&t=1500`).

## Archive

`_舊logo_請勿使用/` holds the intro and outro with the retired logo. Do not use them in new videos. Their sound is synthesised in the browser with the Web Audio API.
