// 3D rendering showcase: aerial -> fly to a villa -> walk inside in 360°, plus the
// grey-model / final-render slider. Loaded only when the visitor gets near the section.
const media = import.meta.glob('./render/*.{webp,mp4}', { eager: true, query: '?url', import: 'default' });
const url = (name) => media[`./render/${name}`];

// Where each villa stands in the picture (% of its width/height). `enter` is its front door,
// `rooms` the 360° views; `yaw` is the direction you face when you walk in, in degrees.
const VILLAS = {
  beach: { cx: 42, enter: [35.5, 62], rooms: [['living', 0], ['master', 0], ['pool', 80], ['roof', 52]] },
  lagoon: { cx: 49, enter: [54, 63], rooms: [['living', -14], ['kitchen', -4], ['master', 0]] },
  garden: { cx: 48, enter: [48, 58], rooms: [['living', -104], ['kitchen', 58], ['master', 0]] },
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const within = (p, ms) => Promise.race([p, wait(ms).then(() => { throw new Error('too slow'); })]);

/* ---------- 360° viewer: one full-screen rectangle, no 3D library needed ---------- */
function createPano(canvas, { reduced }) {
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
  if (!gl || gl.getParameter(gl.MAX_TEXTURE_SIZE) < 4096) return null;
  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 f;uniform vec2 a;
    void main(){vec3 d=normalize(vec3(v*f,1.));float c=cos(a.y),s=sin(a.y);d=vec3(d.x,d.y*c+d.z*s,d.z*c-d.y*s);
    gl_FragColor=texture2D(t,vec2(fract(.5+(atan(d.x,d.z)+a.x)/6.28318530718),.5-asin(clamp(d.y,-1.,1.))/3.14159265359));}`));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]
    .forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
  const uF = gl.getUniformLocation(prog, 'f'); const uA = gl.getUniformLocation(prog, 'a');

  let yaw = 0; let pitch = 0; let vx = 0; let vy = 0; let fov = 74; let fovTo = 74;
  let on = false; let visible = true; let touched = reduced; let raf = 0; let last = 0; let drag = null;
  const draw = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * dpr); const h = Math.round(canvas.clientHeight * dpr);
    if (!w || !h) return;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    const ty = Math.tan((fov * Math.PI) / 360);
    gl.uniform2f(uF, (ty * w) / h, ty); gl.uniform2f(uA, yaw, pitch);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const tick = (now) => {
    raf = 0;
    if (!on || !visible) return;
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
    if (!drag) {
      yaw += vx * dt + (touched ? 0 : 0.055 * dt); pitch += vy * dt;
      const k = Math.exp(-dt * 4); vx *= k; vy *= k;
    }
    pitch = Math.max(-1, Math.min(1, pitch));
    fov += (fovTo - fov) * (1 - Math.exp(-dt * 2.6));
    draw();
    raf = requestAnimationFrame(tick);
  };
  const run = () => { if (on && visible && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    drag = { x: e.clientX, y: e.clientY, t: e.timeStamp }; vx = vy = 0; touched = true;
    canvas.setPointerCapture(e.pointerId); canvas.classList.add('is-dragging');
    canvas.dispatchEvent(new CustomEvent('looked'));
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const k = ((fov * Math.PI) / 180) / canvas.clientHeight;
    const dx = -(e.clientX - drag.x) * k; const dy = (e.clientY - drag.y) * k;
    const dt = Math.max(0.008, (e.timeStamp - drag.t) / 1000);
    yaw += dx; pitch = Math.max(-1, Math.min(1, pitch + dy));
    vx = vx * 0.6 + (dx / dt) * 0.4; vy = vy * 0.6 + (dy / dt) * 0.4;
    drag = { x: e.clientX, y: e.clientY, t: e.timeStamp };
  });
  const drop = (e) => { if (drag && e.timeStamp - drag.t > 90) vx = vy = 0; drag = null; canvas.classList.remove('is-dragging'); };
  canvas.addEventListener('pointerup', drop); canvas.addEventListener('pointercancel', drop);
  canvas.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: [-0.9, 0], ArrowRight: [0.9, 0], ArrowUp: [0, 0.6], ArrowDown: [0, -0.6] }[e.key];
    if (!step) return;
    e.preventDefault(); touched = true; [vx, vy] = step; canvas.dispatchEvent(new CustomEvent('looked'));
  });
  window.addEventListener('resize', () => { if (on) draw(); });

  return {
    show(img, startYaw, { rush = false } = {}) {
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      yaw = (startYaw * Math.PI) / 180; pitch = 0; vx = vy = 0; touched = reduced || touched;
      fovTo = canvas.clientWidth < canvas.clientHeight ? 84 : 70;
      fov = rush && !reduced ? fovTo + 32 : fovTo;
      on = true; draw(); run();
    },
    hide() { on = false; },
    setVisible(v) { visible = v; run(); },
    get yaw() { return ((yaw * 180) / Math.PI + 540) % 360 - 180; },
  };
}

/* ---------- The tour ---------- */
export function createTour(root, { t, reduced, onCover = () => {} }) {
  const $ = (s) => root.querySelector(s);
  const film = $('.tour__film'); const villaImg = $('.tour__villa'); const chips = $('.tour__chips');
  const enter = $('.tour__enter'); const back = $('.tour__back'); const caption = $('.tour__caption');
  const pano = createPano($('.tour__pano'), { reduced });
  const light = !!(navigator.connection && navigator.connection.saveData);
  const small = window.innerWidth < 900;
  let state = 'plan'; let villa = null; let touched = false; let run = 0; // `run` cancels steps of an older choice

  const images = {}; const films = {};
  const image = (name) => (images[name] ??= (async () => {
    const img = new Image(); img.src = url(name);
    await img.decode();
    return img;
  })().catch((e) => { delete images[name]; throw e; }));
  // The film is fetched whole, then played: it starts instantly and works on every host.
  const filmUrl = (id) => (films[id] ??= (async () => {
    const res = await fetch(url(`fly-${id}${small ? '-720' : ''}.mp4`));
    if (!res.ok) throw new Error(res.status);
    return URL.createObjectURL(new Blob([await res.arrayBuffer()], { type: 'video/mp4' }));
  })().catch((e) => { delete films[id]; throw e; }));

  function set(next) {
    state = next; root.dataset.state = next;
    root.style.setProperty('--cx', next === 'plan' ? 20 : VILLAS[villa].cx);
    enter.hidden = next !== 'villa' || !pano;
    back.hidden = next === 'plan' || next === 'fly';
    back.querySelector('span').textContent = t[next === 'inside' ? 'rdr.outside' : 'rdr.back'];
    root.querySelectorAll('.tour__pin').forEach((b) => { b.hidden = next !== 'plan'; });
  }
  const button = (label, on, click) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'tour__chip'; b.textContent = label;
    b.setAttribute('aria-pressed', on); b.addEventListener('click', click);
    return b;
  };
  function villaChips() {
    chips.replaceChildren(...Object.keys(VILLAS).map((id) => button(t[`rdr.${id}`], id === villa, () => { touched = true; fly(id); })));
  }
  function roomChips(room) {
    chips.replaceChildren(...VILLAS[villa].rooms.map(([id]) => button(t[`rdr.room.${id}`], id === room, () => walk(id))));
  }

  async function fly(id) {
    if (state === 'fly' && villa === id) return;
    if (state === 'villa' && villa === id) return;
    const me = ++run; const still = image(`villa-${id}.webp`);
    still.catch(() => {});
    const fromPlan = state === 'plan';
    villa = id; root.dataset.busy = id; villaChips();
    if (pano) pano.hide();
    let flew = false;
    if (fromPlan && !reduced && !light) {
      try {
        const src = await within(filmUrl(id), 9000);
        if (me !== run) return;
        if (film.src !== src) film.src = src;
        film.currentTime = 0;
        await within(film.play(), 4000);
        if (me !== run) { film.pause(); return; }
        delete root.dataset.busy;
        caption.textContent = t['rdr.capFly'];
        set('fly'); flew = true;
        await within(new Promise((r) => { film.onended = r; }), 9000);
      } catch { /* no film: the picture simply fades in */ }
      if (me !== run) return;
    }
    try { const img = await still; if (me !== run) return; villaImg.src = img.src; await villaImg.decode(); } catch { /* shown when it arrives */ }
    if (me !== run) return;
    delete root.dataset.busy;
    const [x, y] = VILLAS[id].enter;
    root.style.setProperty('--ex', `${x}%`); root.style.setProperty('--ey', `${y}%`);
    villaImg.classList.toggle('is-cut', flew); // the film's last frame is this picture, so no fade
    caption.textContent = t[`rdr.${id}Line`];
    set('villa'); villaChips();
    image(`room-${id}-${VILLAS[id].rooms[0][0]}.webp`).catch(() => {});
  }

  async function walk(room) {
    if (!pano) return;
    const me = ++run; const first = state !== 'inside';
    const yaw = VILLAS[villa].rooms.find(([id]) => id === room)[1];
    root.dataset.busy = 'room'; roomChips(room);
    try {
      const img = await image(`room-${villa}-${room}.webp`);
      if (me !== run) return;
      root.classList.add('is-crossing'); // a blink of black while you step through the door
      await wait(reduced ? 0 : first ? 520 : 240);
      if (me !== run) return;
      set('inside');
      pano.show(img, yaw, { rush: first });
      if (first) setTimeout(() => root.classList.add('has-looked'), 8000); // the hint has done its job
      caption.textContent = `${t[`rdr.${villa}`]} · ${t[`rdr.room.${room}`]}`;
    } catch { if (me === run && first) villaChips(); }
    if (me !== run) return;
    delete root.dataset.busy; root.classList.remove('is-crossing');
  }

  function goBack() {
    run++; delete root.dataset.busy; root.classList.remove('is-crossing'); touched = true;
    if (state === 'inside') {
      pano.hide(); set('villa'); villaChips(); caption.textContent = t[`rdr.${villa}Line`]; enter.focus({ preventScroll: true });
    } else {
      set('plan'); villa = null; villaChips(); caption.textContent = t['rdr.capPlan'];
    }
  }

  root.querySelectorAll('.tour__pin').forEach((b) => b.addEventListener('click', () => { touched = true; fly(b.dataset.villa); }));
  enter.addEventListener('click', () => { touched = true; walk(VILLAS[villa].rooms[0][0]); });
  back.addEventListener('click', goBack);
  $('.tour__pano').addEventListener('looked', () => root.classList.add('has-looked'), { once: true });
  set('plan'); villaChips(); caption.textContent = t['rdr.capPlan'];
  root.classList.add('is-ready');
  if (!reduced && !light) filmUrl('beach').catch(() => {});

  // Left alone, the camera flies to the first villa by itself, once.
  let timer = 0;
  new IntersectionObserver((entries) => {
    const e = entries[entries.length - 1];
    if (pano) pano.setVisible(e.isIntersecting);
    onCover(e.intersectionRatio > 0.97 || e.intersectionRect.height > window.innerHeight * 0.97);
    clearTimeout(timer);
    if (e.intersectionRatio > 0.6 && !touched && !reduced && !light && state === 'plan') timer = setTimeout(() => { if (!touched) fly('beach'); }, 2600);
  }, { threshold: [0, 0.3, 0.62, 0.8, 0.98] }).observe(root);
  return { get state() { return state; }, get yaw() { return pano && pano.yaw; } };
}

/* ---------- Grey model / final render slider ---------- */
export function createCompare(root) {
  const range = root.querySelector('input');
  const put = () => root.style.setProperty('--cut', range.value);
  range.addEventListener('input', put); put();
  root.classList.add('is-ready');
}
