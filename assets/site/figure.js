// The small figure in the corner: Kotori by day, Kagari by night. A painted picture that is bent a little, many times a second:
// she breathes, tilts her head, blinks and looks where the pointer is, and the wind takes her hair and ribbons. When she is clicked she
// hops, makes a face and says a line of hers, and the part of the page in view plays again; the page itself stays where it is.
// Without WebGL the picture just stands there, and still speaks.
(() => {
  const box = document.querySelector('.chibi'); if (!box) return;
  const root = document.documentElement, $ = (s, e = document) => e.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)'), small = matchMedia('(max-width: 1239px)');
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window */ } } };
  const cv = $('canvas', box), tab = $('.chibi-tab'), foot = $('.foot'), who = () => (root.dataset.theme === 'dark' ? 'kagari' : 'kotori');

  // places in the paintings (1024 x 1536): the boxes of the faces as in _design/scene/figures.py, the two irises (x, y, half width, half height), how much the skirt moves, where the head ends and the hair begins
  const RIG = {
    kotori: { blink: [262, 496, 772, 772], talk: [462, 690, 598, 786], react: [240, 440, 790, 800], eyes: [[388, 641, 62, 86], [657, 625, 58, 80]], skirt: .6, side: .52 },
    kagari: { blink: [252, 500, 772, 762], talk: [452, 742, 590, 828], react: [230, 440, 800, 832], eyes: [[378, 660, 58, 74], [659, 656, 58, 74]], skirt: 1, side: .58 },
  }, PARTS = ['blink', 'talk', 'react'];
  const VS = 'attribute vec2 a; varying vec2 v; void main(){ v = vec2(a.x*.5+.5, .5-a.y*.5); gl_Position = vec4(a, 0., 1.); }';
  const FS = `precision highp float; varying vec2 v; uniform sampler2D body, blink, talk, react; uniform vec4 b0, b1, b2, e1, e2; uniform vec3 face; uniform vec2 look; uniform float time, wind, lift, lean, spring, skirt, side;
    float iris(vec2 p, vec4 e){ return 1.-smoothstep(.50, 1.02, length((p-e.xy)/e.zw)); }
    vec4 part(sampler2D s, vec4 b, vec2 q, float k){ vec2 g = (q-b.xy)/(b.zw-b.xy), i = step(vec2(0.), g)*step(g, vec2(1.)); return texture2D(s, g)*i.x*i.y*k; }
    vec4 lay(vec4 l, vec4 c){ return l + c*(1.-l.a); }
    void main(){
      vec2 p = v*vec2(1024., 1536.), q = p; float s = (p.x-512.)/512., o = smoothstep(mix(side, .26, smoothstep(780., 960., p.y)), .97, abs(s));
      // breath: a little taller and thinner, and back
      float br = sin(time*1.7); q = vec2(512., 1500.) + (q-vec2(512., 1500.))*vec2(1.+.0045*br, 1.-.0065*br);
      // what hangs at the sides swings, later toward its end; the skirt a little; the loose lock on her head has a spring in it
      float far = o*smoothstep(460., 820., p.y)*(1.-smoothstep(1370., 1510., p.y)), ph = p.y*.0048;
      q.x -= (sin(time*1.25-ph)*10. + sin(time*.71-ph*1.7+s)*6. + wind*44.*smoothstep(620., 1250., p.y))*far; q.y -= (sin(time*1.6-ph*1.3+s*2.)*7. - lift*26.)*far;
      float hem = smoothstep(1060., 1290., p.y)*(1.-smoothstep(1330., 1430., p.y))*(1.-o*.6); q.x -= (sin(time*1.1-p.x*.004)*4. + wind*14.)*hem*skirt;
      float top = 1.-smoothstep(20., 190., p.y); q.x -= (sin(time*2.1)*5. + wind*24. + sin(time*19.)*spring*17.)*top;
      // the head turns after the pointer and tilts now and then
      float hd = 1.-smoothstep(760., 910., p.y), an = (look.x*.020+wind*.034+lean+sin(time*.63)*.009)*hd; vec2 n = q-vec2(512., 860.); q = vec2(512., 860.)+mat2(cos(an), sin(an), -sin(an), cos(an))*n; q -= look*vec2(5., 4.)*hd;
      vec2 g = q - look*vec2(9., 6.)*max(iris(q, e1), iris(q, e2)), z = step(vec2(0.), g)*step(g, vec2(1024., 1536.));
      vec4 c = texture2D(body, g/vec2(1024., 1536.))*z.x*z.y; c = lay(part(blink, b0, q, face.x), c); c = lay(part(talk, b1, q, face.y), c); gl_FragColor = lay(part(react, b2, q, face.z), c); }`;
  let gl = null, prog = null, u = {}; const tex = {};
  const start = () => {
    gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false }); if (!gl) return false;
    prog = gl.createProgram(); for (const [k, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(k); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn('figure', gl.getShaderInfoLog(s)); return false; } gl.attachShader(prog, s); }
    gl.bindAttribLocation(prog, 0, 'a'); gl.linkProgram(prog); gl.useProgram(prog); for (const n of ['body', ...PARTS, 'b0', 'b1', 'b2', 'e1', 'e2', 'face', 'look', 'time', 'wind', 'lift', 'lean', 'spring', 'skirt', 'side']) u[n] = gl.getUniformLocation(prog, n);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); return true;
  };
  const upload = (im) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x); return t; };
  const ready = async (id) => {
    const body = $(`.who--${id}`, box), ims = [body, ...PARTS.map((p) => $(`[data-part="${id}-${p}"]`, box))]; body.loading = 'eager'; ims.slice(1).forEach((im) => { im.src = im.dataset.src; });
    await Promise.all(ims.map((im) => im.decode())); tex[id] = ims.map(upload); box.classList.add(`has-${id}`);
  };

  const S = { x: -.5, y: -.2, tx: -.6, ty: -.25, wind: 0, lift: 0, tw: 0, tl: 0, lean: 0, tilt: 0, still: 3, blink: 0, next: 2.4, hop: 9, glance: 0, t: 0, talk: 0, look: 0, poke: 0 };
  function pose(dt) {
    const id = who(); if (!tex[id]) return; const R = RIG[id], k = (r) => 1 - Math.exp(-dt * r); S.t += dt;
    if (performance.now() - moved > 5200 && (S.glance -= dt) < 0) { S.glance = 2.6 + Math.random() * 3.4; [S.tx, S.ty] = [[-.8, -.2], [-.5, -.5], [0, 0], [-.9, .1], [.4, -.2]][(Math.random() * 5) | 0]; }
    if ((S.still -= dt) < 0) { S.tilt = S.tilt ? 0 : (Math.random() < .5 ? -1 : 1) * (.045 + Math.random() * .03); S.still = S.tilt ? 1.4 + Math.random() * 1.6 : 4 + Math.random() * 6; }
    S.x += (S.tx - S.x) * k(7); S.y += (S.ty - S.y) * k(7); S.tw *= Math.exp(-dt * 2.4); S.tl *= Math.exp(-dt * 2.6); S.wind += (S.tw - S.wind) * k(6); S.lift += (S.tl - S.lift) * k(7); S.lean += (S.tilt - S.lean) * k(3.2); S.hop += dt; S.poke = Math.max(0, S.poke - dt);
    if ((S.next -= dt) < 0) { S.blink = .19; S.next = Math.random() < .18 ? .3 : 2.4 + Math.random() * 3.8; }
    S.blink = Math.max(0, S.blink - dt); const shut = S.blink ? clamp(Math.sin(clamp(S.blink / .19, 0, 1) * Math.PI) * 1.7, 0, 1) : 0, mood = S.look || S.poke ? 1 : 0;
    // a hop: she ducks, jumps, and lands softly
    const h = S.hop, y = h > .09 && h < .47 ? Math.sin(((h - .09) / .38) * Math.PI) * 15 : 0, sq = h < .09 ? h / .09 * .07 : h < .47 ? -.035 * Math.sin(((h - .09) / .38) * Math.PI) + .07 * Math.max(0, 1 - (h - .09) / .06) : h < .8 ? .075 * Math.exp(-(h - .47) * 11) * Math.cos((h - .47) * 26) : 0;
    cv.style.transform = h < .8 ? `translateY(${(-y).toFixed(1)}px) scale(${(1 + sq * .7).toFixed(3)}, ${(1 - sq).toFixed(3)})` : '';
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); tex[id].forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); }); ['body', ...PARTS].forEach((n, i) => gl.uniform1i(u[n], i));
    PARTS.forEach((n, i) => gl.uniform4fv(u['b' + i], R[n])); gl.uniform4fv(u.e1, R.eyes[0]); gl.uniform4fv(u.e2, R.eyes[1]); gl.uniform3f(u.face, mood ? 0 : shut, mood && !S.look ? 0 : S.talk, mood); gl.uniform2f(u.look, S.x, S.y);
    gl.uniform1f(u.time, S.t); gl.uniform1f(u.wind, S.wind); gl.uniform1f(u.lift, S.lift); gl.uniform1f(u.lean, S.lean); gl.uniform1f(u.spring, h < 2 ? Math.exp(-h * 3.4) : 0); gl.uniform1f(u.skirt, R.skirt); gl.uniform1f(u.side, R.side); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  let raf = 0, last = 0, skip = 0, moved = 0;
  const live = () => gl && !calm.matches && !document.hidden && !box.hidden && (!small.matches || foot.getBoundingClientRect().top < innerHeight);
  const loop = (now) => { raf = 0; if (!live()) return; raf = requestAnimationFrame(loop); const busy = Math.abs(S.wind) + Math.abs(S.lift) > .02 || S.blink || S.hop < 2 || S.talk || now - moved < 700; if (!busy && (skip ^= 1)) return; pose(Math.min(.06, (now - last) / 1000 || .016)); last = now; };
  const wake = () => { if (!raf && live()) { last = performance.now(); raf = requestAnimationFrame(loop); } };

  // ---------- what she says: lines of the two from the game, in _data/home.json; written out letter by letter ----------
  const lines = JSON.parse($('.voices')?.textContent || '{}'), bubble = $('.bubble', box), [shown, rest] = bubble.children, turn = { kotori: 0, kagari: 0 }; let timer = 0, greet = 0;
  const hush = () => { clearTimeout(timer); bubble.classList.remove('on'); S.talk = S.look = 0; };
  // the bubble stands over her head as far as the window lets it, and its tip points down at her
  const aim = () => {
    bubble.style.width = ''; const q = document.createRange(); q.selectNodeContents(bubble); const R = [...q.getClientRects()], k = bubble.getBoundingClientRect().width / bubble.offsetWidth || 1; if (R.length) bubble.style.width = `${Math.ceil((Math.max(...R.map((r) => r.right)) - Math.min(...R.map((r) => r.left))) / k) + 31}px`;      // no wider than its longest line
    const b = box.getBoundingClientRect(), w = bubble.offsetWidth, x = b.left + b.width * .5, l = clamp(x - w / 2, 8, document.documentElement.clientWidth - w - 8); bubble.style.left = `${l - b.left}px`; bubble.style.setProperty('--tip', `${clamp(x - l, 22, w - 22)}px`);
  };
  const say = () => {
    clearTimeout(greet); const id = who(), L = lines[id]; if (!L?.length || box.hidden) return; hush(); const l = L[turn[id]++ % L.length], T = [...l.text]; let i = calm.matches ? T.length : 0; S.look = l.look ? 1 : 0; shown.textContent = ''; rest.textContent = l.text; aim(); bubble.classList.add('on'); wake();
    const next = () => {
      shown.textContent = T.slice(0, i).join(''); rest.textContent = T.slice(i).join(''); if (i >= T.length) { S.talk = 0; timer = setTimeout(hush, 2100 + T.length * 95); return; }
      const c = T[i++], quiet = /[…、。！？「」]/.test(c); S.talk = quiet ? 0 : i % 2; timer = setTimeout(next, c === '…' ? 190 : quiet ? 230 : 74);
    }; next();
  };
  const hello = (ms) => { clearTimeout(greet); greet = setTimeout(() => { if (!document.hidden && (!small.matches || live())) say(); }, ms); };

  const place = () => {
    const home = small.matches ? foot : document.body; if (box.parentElement !== home) home.append(box);      // on narrow windows she stands in the meadow at the end of the page
    const off = store.get('figure') === 'off'; box.hidden = off; tab.hidden = small.matches || !off;
  };
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || box.hidden) return; const b = box.getBoundingClientRect(), dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height * .42), d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 260);
    S.tx = (dx / d) * m; S.ty = (dy / d) * m; if (d < 220) S.tw = clamp(S.tw + e.movementX * .012, -.9, .9); moved = performance.now(); wake();
  }, { passive: true });
  let sy = scrollY; addEventListener('scroll', () => { const d = scrollY - sy; sy = scrollY; S.tl = clamp(S.tl + d * .006, -.9, 1.5); S.tw = clamp(S.tw - d * .0011, -.7, .7); wake(); }, { passive: true });
  $('.chibi__go', box).addEventListener('click', () => { S.hop = 0; S.tl = 1.5; S.poke = .75; S.still = 2; S.tilt = 0; dispatchEvent(new Event('replay')); say(); wake(); });
  $('.chibi__x', box).addEventListener('click', () => { store.set('figure', 'off'); hush(); place(); }); tab.addEventListener('click', () => { store.set('figure', 'on'); place(); wake(); hello(500); });
  small.addEventListener('change', place); document.addEventListener('visibilitychange', wake); addEventListener('resize', () => { place(); wake(); });
  const come = (id) => ready(id).then(() => { if (who() === id) { box.classList.add('is-live'); wake(); } });
  addEventListener('themechange', () => {
    hush(); S.poke = 0; hello(5600); if (!gl || calm.matches) return; const id = who(); box.classList.toggle('is-live', !!tex[id]); if (tex[id]) { pose(.001); wake(); } else come(id).catch(() => { /* the plain picture stays */ });
  });
  place(); if (!calm.matches) hello(6400);
  if (!calm.matches && start()) { const a = who(); come(a).then(() => { const b = a === 'kagari' ? 'kotori' : 'kagari'; return tex[b] || ready(b); }).catch((e) => console.warn('figure', e)); }
})();
