// The still picture / pre-rendered loop of the 3D object.
//
// 1. Every visitor sees the still at once, in the exact place and pose the live 3D will take.
// 2. When the live 3D is ready and proven smooth on this device, it takes over unnoticed.
// 3. If the device can't run the live 3D well, the still becomes a pre-rendered loop of the
//    same object turning, and it keeps following the page as you scroll.
import loopVideo from './3d/loop.webm';
import loopWebp from './3d/loop.webp';

const FRAME = 0.86; // the object fills this share of the picture (see bake.html)

export function createLite(el, { reduced = false } = {}) {
  const target = { x: 0, y: 0, s: 1 };
  const now = { x: 0, y: 0, s: 1 };
  const inner = el.querySelector('.lite__in');
  const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  let w = 0, h = 0, on = true, raf = 0, last = 0;

  const measure = () => {
    // Same box as the 3D canvas, whose height ignores the sliding address bar on phones.
    w = el.clientWidth; h = el.clientHeight;
    const side = Math.min(w, h) / FRAME;
    el.style.setProperty('--side', `${side}px`);
  };
  const draw = () => {
    inner.style.transform = (`translate3d(${(now.x * w) / 2 + tilt.x * 14}px, ${(-now.y * h) / 2 + tilt.y * 10}px, 0) scale(${now.s})`);
  };
  const tick = (t) => {
    raf = 0;
    if (!on) return;
    const dt = Math.min((t - last) / 1000, 0.05); last = t;
    const k = 1 - Math.exp(-7 * dt);
    let moving = 0;
    for (const key of ['x', 'y', 's']) { const d = target[key] - now[key]; now[key] += d * k; moving += Math.abs(d); }
    tilt.x += (tilt.tx - tilt.x) * k; tilt.y += (tilt.ty - tilt.y) * k;
    moving += Math.abs(tilt.tx - tilt.x) + Math.abs(tilt.ty - tilt.y);
    draw();
    if (moving > 0.0008) wake();
  };
  // Only runs while something is moving, so an idle page costs nothing.
  const wake = () => { if (!raf && on) { last = last && performance.now() - last < 60 ? last : performance.now(); raf = requestAnimationFrame(tick); } };
  measure();

  return {
    setState(s) { target.x = s.x; target.y = s.y; target.s = s.s; wake(); },
    snap() { Object.assign(now, target); draw(); el.classList.add('is-placed'); },
    setPointer(x, y) { tilt.tx = x; tilt.ty = y; wake(); },
    releasePointer() { tilt.tx = tilt.ty = 0; wake(); },
    setVelocity() {},
    resize() { measure(); draw(); },
    // The live 3D has taken over.
    hide() { el.classList.add('is-off'); setTimeout(() => { if (el.classList.contains('is-off')) on = false; }, 700); },
    // The live 3D is not for this device: bring the picture to life instead.
    play() {
      on = true;
      el.classList.remove('is-off');
      wake();
      if (reduced || el.querySelector('.lite__loop')) return;
      // Chrome, Edge, Firefox, Samsung…: a small transparent video. Safari can't show see-through
      // WebM, so Apple browsers get an animated picture instead.
      const apple = /^Apple/.test(navigator.vendor || '');
      const media = apple ? new Image() : document.createElement('video');
      const show = () => requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-looping')));
      media.className = 'lite__loop';
      inner.appendChild(media);
      if (apple) { media.alt = ''; media.onload = show; media.src = loopWebp; return; }
      Object.assign(media, { muted: true, loop: true, playsInline: true, autoplay: true, disablePictureInPicture: true });
      media.addEventListener('playing', show, { once: true });
      media.src = loopVideo;
      // Some data savers block autoplay until the first touch; the still stays up until then.
      const go = () => media.play().catch(() => {});
      go();
      ['pointerdown', 'touchend', 'keydown'].forEach((ev) => window.addEventListener(ev, go, { once: true, passive: true }));
      document.addEventListener('visibilitychange', () => { if (!document.hidden) go(); });
    },
  };
}
