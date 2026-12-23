// The pre-rendered loop of the 3D object, for devices that can't run the live 3D well: the same
// object turning, following the page as you scroll. It downloads only when needed and simply
// appears once it has loaded.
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
    const dt = Math.min(Math.max(0, t - last) / 1000, 0.05); last = t; // after a busy moment t can be older than last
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
    // The live 3D is running: nothing to move here.
    hide() { on = false; },
    // The live 3D is not for this device: load and show the loop instead.
    play() {
      on = true;
      wake();
      if (el.querySelector('.lite__loop')) return;
      // Chrome, Edge, Firefox, Samsung…: a small transparent video. Safari can't show see-through
      // WebM, so Apple browsers get an animated picture instead.
      const apple = /^Apple/.test(navigator.vendor || '');
      const media = apple ? new Image() : document.createElement('video');
      const show = () => requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-looping')));
      media.className = 'lite__loop';
      inner.appendChild(media);
      if (apple) {
        media.alt = '';
        media.onload = () => {
          if (reduced) { // reduced motion: one frame, standing still
            const c = document.createElement('canvas'); c.className = 'lite__loop';
            c.width = media.naturalWidth; c.height = media.naturalHeight;
            c.getContext('2d').drawImage(media, 0, 0); media.replaceWith(c);
          }
          show();
        };
        media.src = loopWebp; return;
      }
      Object.assign(media, { muted: true, loop: true, playsInline: true, preload: 'auto', autoplay: !reduced, disablePictureInPicture: true });
      media.addEventListener('loadeddata', show, { once: true });
      media.src = loopVideo;
      if (reduced) return;
      // Some data savers block autoplay until the first touch; the first frame shows until then.
      const go = () => media.play().catch(() => {});
      go();
      ['pointerdown', 'touchend', 'keydown'].forEach((ev) => window.addEventListener(ev, go, { once: true, passive: true }));
      document.addEventListener('visibilitychange', () => { if (!document.hidden) go(); });
    },
  };
}
