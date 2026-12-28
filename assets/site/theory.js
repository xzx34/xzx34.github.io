// The theory. In Rewrite, Kagari sits on a blue plane of light on the Moon and works on the theory of life: countless parallel
// lines, each one a world, most of which break off. Three things here are drawn after it.
//   1. The plane behind the Research section (WebGL): fine slanting lines with angular cracks, bright round the pointer and round her feet.
//   2. The strands (SVG): one line for every work and every section. They run down the left margin and leave one after the other,
//      to the titles, the papers, the jobs; the light follows the reader, and the last strand ends in a sprout.
//   3. The years above the jobs, on lines of the same kind.
// The page reads fine without them.
(() => {
  const root = document.documentElement, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const main = $('#main'), plane = $('.theory'); if (!plane) return;
  const rand = (s) => () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);

  // ---------- 1. the plane ----------
  const cv = $('.theory__gl', plane), SLOPE = .2962;             // the lines rise by 16.5 degrees, as in the picture
  const VS = 'attribute vec2 a; varying vec2 v; void main(){ v = vec2(a.x*.5+.5, .5-a.y*.5); gl_Position = vec4(a, 0., 1.); }';
  const FS = `precision highp float; varying vec2 v; uniform vec2 res, text; uniform float time, show; uniform vec3 ptr, her; uniform vec4 ring; uniform sampler2D cracks;
    float h1(float n){ return fract(sin(n*91.345+3.7)*47453.5453); } float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)))*43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1., 0.)), f.x), mix(h2(i+vec2(0., 1.)), h2(i+vec2(1., 1.)), f.x), f.y); }
    void main(){
      vec2 p = v*res; float c = p.y + p.x*${SLOPE}, pitch = (1150.+c)/265., idx = 265.*log(1.+c/1150.), i = floor(idx), d = (fract(idx)-.5)*pitch*.959, a = p.x*.959 - p.y*.284;
      // every line is drawn in stretches; where many have stopped the plane is dark
      float L = 260.+h1(i)*620., s = (a+h1(i+7.)*L)/L, j = floor(s), f = fract(s)*L, on = step(.13, h2(vec2(i, j)))*smoothstep(0., 5., f)*smoothstep(0., 5., L-f);
      float lane = smoothstep(.26, .46, noise(vec2(a*.0036, i*.085)))*(.62+.38*noise(vec2(a*.011+5., i*.31)));
      float hair = exp(-d*d*2.1)*on*lane*(.55+.45*h1(i+3.));
      // light: where the pointer is, where she stands, and a slow breath over the whole plane
      float q = length((p-ptr.xy)*vec2(1., 1.25)), near = exp(-q*q/62000.)*ptr.z, w = length((p-her.xy)*vec2(1., 1.5)), feet = exp(-w*w/70000.)*her.z, wave = noise(vec2(a*.0022-time*.05, c*.0030));
      float run = fract(h1(i+11.)*7.+time*(.018+.05*h1(i+19.)))*2600.-400., spark = exp(-abs(a-run)/34.)*step(a, run+6.)*step(.80, h1(i+29.));      // here and there a light runs along a line
      float rg = ring.w > 0. ? exp(-pow((length(p-ring.xy)-ring.z)/26., 2.))*ring.w : 0.;
      float depth = smoothstep(-.1, 1.05, v.y), edge = smoothstep(0., .16, v.x)*smoothstep(0., .12, 1.-v.x);
      float quiet = 1.-.42*smoothstep(text.x-60., text.x+30., p.x)*(1.-smoothstep(text.y-40., text.y+90., p.x));
      vec3 col = mix(vec3(.004, .066, .180), vec3(.0, .205, .470), depth*(.60+.40*edge)*(.70+.55*wave));
      col = mix(col, vec3(.0, .40, .78), clamp(near*.50+feet*.62, 0., 1.)); col = mix(col, vec3(.05, .74, .98), clamp(feet*feet*.55+near*near*.20, 0., 1.));
      vec3 ink = mix(vec3(.10, .42, .80), vec3(.62, .96, 1.), clamp(near*1.1+feet*1.2+rg, 0., 1.)); float k = texture2D(cracks, v).r;
      float wipe = smoothstep(0., .10, show*1.35-v.x*.95-v.y*.25);                                                   // the lines are written from the left
      col += ink*hair*((.42+.16*wave)*quiet+(.75*near+.85*feet)*(.35+.65*quiet)+rg*1.6)*wipe; col += vec3(.45, .85, 1.)*spark*hair*.9*quiet*wipe; col += mix(vec3(.18, .62, .95), vec3(.80, 1., 1.), clamp(near+feet, 0., 1.))*k*(.42*quiet*quiet+(near+feet)*quiet+rg)*wipe;
      gl_FragColor = vec4(col + (h2(gl_FragCoord.xy)-.5)/255., 1.); }`;
  const gl = cv.getContext('webgl', { alpha: false, antialias: false }); let u = {}, W = 0, H = 0, ok = false;
  const ptr = { x: 0, y: 0, z: 0, tx: 0, ty: 0, on: 0 }, ring = { x: 0, y: 0, at: -9 }; let shown = 0, near = false, textX = [0, 1];
  // the cracks: angular strokes that leave a line, follow it for a while and turn away again
  const cracks = () => {
    const c = document.createElement('canvas'), k = Math.min(1.5, devicePixelRatio || 1); c.width = Math.min(4096, Math.round(W * k)); c.height = Math.min(4096, Math.round(H * k)); const g = c.getContext('2d'), R = rand(23); g.scale(c.width / W, c.height / H); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.lineCap = 'round'; g.lineJoin = 'round';
    const dir = [Math.cos(-.288), Math.sin(-.288)], n = Math.round((W * H) / 5200);
    for (let i = 0; i < n; i++) {
      let x = R() * W, y = R() * H; const size = .55 + .75 * (y / H); g.beginPath(); g.moveTo(x, y); let a = -.288;
      for (let j = 2 + ((R() * 5) | 0); j > 0; j--) { const turn = R(); a = turn < .42 ? -.288 : turn < .72 ? -.288 - .45 - R() * .5 : -.288 + .3 + R() * .35; const l = (turn < .42 ? 16 + R() * 60 : 7 + R() * 22) * size; x += Math.cos(a) * l; y += Math.sin(a) * l; g.lineTo(x, y); }
      g.strokeStyle = `rgba(255,255,255,${(.25 + R() * .75).toFixed(2)})`; g.lineWidth = .9 + R() * .5; g.stroke();
    }
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  };
  if (gl) {
    const p = gl.createProgram(); ok = true;
    for (const [k, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(k); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn('theory', gl.getShaderInfoLog(s)); ok = false; } gl.attachShader(p, s); }
    if (ok) {
      gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); gl.useProgram(p); for (const n of ['res', 'text', 'time', 'show', 'ptr', 'her', 'ring', 'cracks']) u[n] = gl.getUniformLocation(p, n);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x);
    }
  }
  const fit = () => { const r = cv.getBoundingClientRect(); if (!r.width || (Math.round(r.width) === W && Math.round(r.height) === H)) return; W = Math.round(r.width); H = Math.round(r.height); const k = Math.min(1.5, devicePixelRatio || 1); cv.width = Math.round(W * k); cv.height = Math.round(H * k); if (ok) cracks(); const d = $('.dirs', plane).getBoundingClientRect(); textX = [d.left - r.left, d.right - r.left]; };
  const figure = $('.chibi');
  const paint = (now) => {
    if (!ok || !W) return; const t = now / 1000, still = calm.matches; ptr.z += (ptr.on - ptr.z) * .09; ptr.x += (ptr.tx - ptr.x) * .2; ptr.y += (ptr.ty - ptr.y) * .2; shown = still ? 1 : near ? Math.min(1, shown + .012) : shown;
    let hx = W * .86, hy = H + 60, hz = .5; if (figure && !figure.hidden && getComputedStyle(figure).position === 'fixed') { const f = figure.getBoundingClientRect(), b = cv.getBoundingClientRect(); hx = f.left + f.width / 2 - b.left; hy = f.bottom - b.top - 10; hz = 1; }
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(u.res, W, H); gl.uniform2f(u.text, textX[0], textX[1]); gl.uniform1f(u.time, still ? 8 : t); gl.uniform1f(u.show, shown); gl.uniform3f(u.ptr, ptr.x, ptr.y, ptr.z); gl.uniform3f(u.her, hx, hy, hz); const ra = t - ring.at; gl.uniform4f(u.ring, ring.x, ring.y, ra * 620, ra < 1.6 ? 1 - ra / 1.6 : 0); gl.uniform1i(u.cracks, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  let raf = 0, last = 0; const loop = (now) => { raf = 0; if (!near || document.hidden) return; raf = requestAnimationFrame(loop); if (now - last < (ptr.on || shown < 1 || now / 1000 - ring.at < 2 ? 14 : 30)) return; last = now; paint(now); };
  const wake = () => { if (calm.matches) return paint(performance.now()); if (!raf && near) raf = requestAnimationFrame(loop); };
  new IntersectionObserver((e) => { near = e[0].isIntersecting; wake(); }, { rootMargin: '80px 0px' }).observe(plane); new ResizeObserver(() => { fit(); wake(); }).observe(cv); document.addEventListener('visibilitychange', wake); addEventListener('themechange', () => paint(performance.now()));
  plane.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; const b = cv.getBoundingClientRect(); ptr.tx = e.clientX - b.left; ptr.ty = e.clientY - b.top; if (!ptr.on && ptr.z < .05) { ptr.x = ptr.tx; ptr.y = ptr.ty; } ptr.on = 1; }, { passive: true });
  plane.addEventListener('pointerleave', () => { ptr.on = 0; });
  plane.addEventListener('pointerdown', (e) => { const b = cv.getBoundingClientRect(); ring.x = e.clientX - b.left; ring.y = e.clientY - b.top; ring.at = performance.now() / 1000; });
  if (ok) plane.classList.add('is-live');

  // ---------- 2. the strands ----------
  const NS = 'http://www.w3.org/2000/svg', wide = matchMedia('(min-width: 701px)'), margin = matchMedia('(min-width: 1220px)');
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'strands'); svg.setAttribute('aria-hidden', 'true'); main.prepend(svg);
  const dirs = $$('.dir', plane).map((dir) => ({ dir, h: $('h3', dir), fan: $('.dir__fan', dir), works: $$('.dir__works li', dir) }));
  // the sections below, each with the things its strand leads to and the part of each that it points at
  const secs = [['#preprints', '.pub', '.fig'], ['#selected', '.pub', '.fig'], ['#open-source', '.tools > li', '.fig'], ['#experience', '.jobs > li', '.tile'], ['#honors', '.hon > li', 'time'], ['#service', '.hon > li', 'h3']]
    .map(([id, items, point]) => ({ sec: $(id), text: /^(time|h3)$/.test(point), items: $$(`${id} ${items}`).map((li) => ({ li, to: $(point, li) })) })).filter((s) => s.sec);
  const sprout = $('.sprout'), f1 = (x) => Math.round(x * 10) / 10, line = (P) => 'M' + P.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L');
  const STEP = 2.7, GAP = 5.5, X0 = -43;                         // distance between two strands on the plane and in the margin, place of the first
  let S = [], twigs = [], width = 0, foot = 0;
  const plan = () => {
    S = []; twigs = []; if (!wide.matches) { svg.innerHTML = ''; return; }
    const o = main.getBoundingClientRect(), at = (e) => { const r = e.getBoundingClientRect(); return { l: r.left - o.left, t: r.top - o.top, r: r.right - o.left, b: r.bottom - o.top, x: r.left - o.left + r.width / 2, y: r.top - o.top + r.height / 2 }; };
    const gutter = margin.matches, pl = at(plane), R = rand(5), left = pl.l - 6;
    // Research: each direction takes some of the lines of the plane. They come in from the left edge at the slant of the picture, run on under the title and part to the works.
    dirs.forEach((d, gi) => {
      const h = at(d.h), fan = at(d.fan), yb = h.b + 5, n = d.works.length, x1 = gutter ? -58 : -14, room = fan.r - fan.l;
      const ends = d.works.map((li, j) => { const dx = new DOMMatrixReadOnly(getComputedStyle(li).transform).m41, set = (e) => { const r = at(e); return { ...r, l: r.l - dx, r: r.r - dx, x: r.x - dx }; }, b = set($('.orb', li)), y = yb + (j - (n - 1) / 2) * STEP; return { li, j, b, y, set, xs: fan.l + clamp(room / 9, 4, 14) + (b.y < y ? j : n - 1 - j) * clamp(room / 14, 4, 9) }; });      // measured where the works come to rest, not on their way in; the outer strands turn first
      const tilt = Math.min(1 / 1.35, ...ends.map(({ b, y, xs }) => (b.l - 2 - xs) / Math.max(1, Math.abs(b.y - y))));      // all at the same angle, steeper where there is little room, so that none runs past its dot
      ends.forEach(({ li, j, b, y, xs, set }) => {
        const bend = x1 + (n - 1 - j) * 5, run = Math.abs(b.y - y) * tilt;
        const Q = [[left, y + (bend - left) * SLOPE], [bend, y], [xs, y], [xs + run, b.y], [b.l + 3, b.y]];
        S.push({ d: line(Q), li, kind: 'work', y0: yb, end: [b.x, b.y], group: gi, j });
        if (li.dataset.done) { const e = Math.max(...[$('a', li), $('.tag', li)].map(set).filter((q) => Math.abs(q.y - b.y) < 9).map((q) => q.r)) + 12, k = Math.max(e + 24, set(li).r - 6 + j * 8); twigs.push({ d: line([[e, b.y], [k, b.y], [pl.r + 6, b.y - (pl.r + 6 - k) * SLOPE]]), cls: 'on' }); }      // a finished work goes on, out of the picture
      });
      // small cracks beside the strands, as in the picture
      for (let c = 0; c < 4; c++) { let x = h.l + 60 + R() * (fan.l - h.l - 170), y = yb + (c % 2 ? -1 : 1) * ((n - 1) / 2) * STEP; const s = y < yb ? -1 : 1, P = [[x, y]]; for (let q = 0; q < 3; q++) { const a = q % 2 ? 0 : .95; x += Math.cos(a) * (8 + R() * 20); y += Math.sin(a) * (4 + R() * 5) * s; P.push([x, y]); } if (x < fan.l) twigs.push({ d: line(P), cls: '' }); }
    });
    // the sections below: one strand each and one more, in the margin. One after the other leaves, and the rest close up with a jog
    const top = pl.b - 150, jogs = []; let K = 0; const down = (k, y1) => { const P = []; let x = X0 - k * GAP; P.push([x, top - k * 9]); for (const j of jogs) { if (j > y1 - 8) break; k -= 1; P.push([x, j + k * 2.2], [x + GAP, j + GAP + k * 2.2]); x += GAP; } return [P, x]; };
    if (gutter) secs.forEach((s, si) => {
      const last = s.items.at(-1); if (!last) return; const gap = s.text ? 12 : 6, e = at(last.to), [P, x] = down(K, e.y - 6), Q = [...P, [x, e.y - 11], [x + Math.min(11, e.l - gap - 5 - x), e.y], [e.l - gap - 3, e.y]];
      S.push({ d: line(Q), li: last.li, kind: 'main', y0: at(s.sec).t, y1: at(s.sec).b, end: [e.l - gap, e.y], sec: si });
      s.items.slice(0, -1).forEach(({ li, to }) => { const q = at(to); S.push({ d: line([[x, q.y - 11], [x + Math.min(11, q.l - gap - 5 - x), q.y], [q.l - gap - 3, q.y]]), li, kind: 'twig', y0: q.y - 11, end: [q.l - gap, q.y], sec: si }); });
      K += 1; jogs.push(at(s.sec).b - 8);
    });
    if (gutter && sprout) { const e = at(sprout), [P, x] = down(K, e.y - 60); foot = e.b; const g = e.l + (e.r - e.l) * .34, dx = Math.abs(g - x); S.push({ d: line([...P, [x, e.b - 12 - dx * SLOPE], [g - 26, e.b - 12 - 26 * SLOPE], [g - 16, e.b + 3], [g, e.b - 1]]), kind: 'last', y0: top }); }
    const y0 = pl.b - 150, y1 = pl.b - 20, grad = (id, a, b) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${f1(y0 - 60)}" y2="${f1(y1 + 14)}"><stop offset="0" stop-color="#8fe2ff" stop-opacity="0"/><stop offset=".62" stop-color="#8fe2ff" stop-opacity="${a}"/><stop offset=".93" stop-color="#8fe2ff" stop-opacity="${a}"/><stop offset=".94" stop-color="var(--${b})"/></linearGradient>`;
    svg.innerHTML = `<defs>${grad('st-dim', .45, 'st')}${grad('st-lit', 1, 'lit')}</defs><g class="st st--dim">${twigs.map((t) => `<path class="tw ${t.cls}" d="${t.d}"/>`).join('')}${S.map((s) => `<path class="${s.kind}${s.kind === 'work' ? ' on-plane' : ''}" d="${s.d}"/>`).join('')}</g><g class="st st--lit">${S.map((s) => `<path class="${s.kind}${s.kind === 'work' ? ' on-plane' : ''}" d="${s.d}"/>`).join('')}</g><g class="st st--run"></g><g class="nodes">${S.filter((s) => s.end && s.kind !== 'work').map((s) => `<g class="node" transform="translate(${f1(s.end[0])} ${f1(s.end[1])})"><circle r="8" class="node__h"/><circle r="4.2" class="node__o"/><circle cx="-1.2" cy="-1.5" r="1.3" class="node__g"/></g>`).join('')}</g><g class="tip"><circle r="9"/><circle r="2.6"/></g>`;
    const lit = $$('.st--lit path', svg), nodes = $$('.node', svg); let nn = 0;
    S.forEach((s, i) => { s.p = lit[i]; s.len = s.p.getTotalLength(); s.node = s.end && s.kind !== 'work' ? nodes[nn++] : null; s.p.style.strokeDasharray = `${s.len} ${s.len + 60}`; s.p.style.strokeDashoffset = s.len; s.at = -1; });
    // how far along each strand a given height of the page is, so that the light keeps to the height of the reader
    S.forEach((s) => { const n = Math.max(2, Math.ceil(s.len / 60)); s.tab = Array.from({ length: n + 1 }, (_, i) => [s.p.getPointAtLength((s.len * i) / n).y, (s.len * i) / n]); });
    light(true);
  };
  const reach = (s, y) => { const T = s.tab; if (y >= T[T.length - 1][0] - 1) return s.len; if (y <= T[0][0]) return 0; let i = 1; while (i < T.length && T[i][0] < y) i++; const [y0, l0] = T[i - 1], [y1, l1] = T[Math.min(i, T.length - 1)]; return l0 + (l1 - l0) * clamp((y - y0) / Math.max(.01, y1 - y0)); };
  const tip = { x: 0, y: 0 };
  const light = (now) => {
    if (!S.length) return; const o = main.getBoundingClientRect(), end = scrollY + innerHeight >= document.documentElement.scrollHeight - 4, y = end ? 1e6 : innerHeight * .62 - o.top;
    for (const s of S) {
      const v = calm.matches ? s.len : reach(s, y); if (Math.abs(v - s.at) < .5) continue; const done = v >= s.len - 1; s.at = v; s.p.style.strokeDashoffset = f1(s.len - v);
      s.node?.classList.toggle('on', done); s.li?.classList.toggle('reached', done);
    }
    for (const s of S) if (s.kind === 'main') s.p.classList.toggle('now', y > s.y0 && y < s.y1 + 60);
    const l = S.find((s) => s.kind === 'last'), t = $('.tip', svg); if (l && t) { const q = l.p.getPointAtLength(l.at); t.setAttribute('transform', `translate(${f1(q.x)} ${f1(q.y)})`); t.classList.toggle('on', l.at > 4 && l.at < l.len - 2 && !calm.matches); sprout?.classList.toggle('grown', l.at >= l.len - 2); }
  };
  let queued = 0; const again = () => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; plan(); }); }, onScroll = () => { if (!queued) requestAnimationFrame(() => light()); };
  let hgt = 0; new ResizeObserver(() => { const w = main.offsetWidth, h = main.offsetHeight; if (w !== width || h !== hgt) { width = w; hgt = h; again(); } }).observe(main); document.fonts?.ready.then(again); wide.addEventListener('change', again); margin.addEventListener('change', again); addEventListener('load', again); addEventListener('scroll', onScroll, { passive: true });

  // ---------- 3. the years: the jobs of the Experience section on parallel lines, joined as the lines of the picture are ----------
  const times = $('.times'), jobs = $$('.jobs > li');
  const chart = () => {
    if (!times) return; const cs = getComputedStyle(times), w = times.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); if (!(w > 0)) { times.innerHTML = ''; return; }
    const month = (s) => { const [y, m] = s.split('-').map(Number); return y * 12 + m - 1; }, now = new Date(), J = jobs.map((li) => ({ li, a: month(li.dataset.from), b: li.dataset.to ? month(li.dataset.to) + 1 : now.getFullYear() * 12 + now.getMonth() + 1, name: li.dataset.name })).reverse(), first = Math.min(...J.map((j) => j.a)), last = Math.max(...J.map((j) => j.b)) + .8, GAPY = 23, h = J.length * GAPY + 30, x = (m) => ((m - first) / (last - first)) * w, y = (i) => h - 34 - i * GAPY, R = rand(11);
    // the lines: every one a lane, drawn in stretches
    let dim = ''; J.forEach((_, i) => { let q = -R() * 60; while (q < w) { const l = 90 + R() * 260; dim += `M${f1(Math.max(0, q))} ${y(i)}H${f1(Math.min(w, q + l))}`; q += l + 8 + R() * 30; } });
    let years = ''; for (let m = Math.ceil(first / 12) * 12; m < last; m += 12) years += `<path d="M${f1(x(m) + .5)} 0V${h - 22}"/><text x="${f1(x(m) + (m === first ? 0 : x(m) > w - 44 ? -6 : 6))}" y="${h - 6}"${x(m) > w - 44 ? ' text-anchor="end"' : ''}>${m / 12}</text>`;
    // how one leads to the next: along its lane, then up
    let link = ''; const rise = []; J.forEach((j, i) => { if (!i) return; const p = J[i - 1], from = Math.max(x(p.b), 0), to = x(j.a), up = y(i - 1) - y(i), turn = up / 1.35; rise.push([to - turn, y(i - 1), to, y(i)]); link += to - turn > from ? `M${f1(from)} ${y(i - 1)}H${f1(to - turn)}L${f1(to)} ${y(i)}` : `M${f1(to - turn)} ${y(i - 1)}L${f1(to)} ${y(i)}`; });
    // a name stands above its line, or before it where the way to the next one would run through it
    const pen = document.createElement('canvas').getContext('2d'); pen.font = `500 13px ${getComputedStyle(times).fontFamily}`; const names = J.map((j, i) => { const w_ = pen.measureText(j.name).width, X = x(j.a), hit = (l, t) => rise.some(([a, b, c, d]) => [.1, .3, .5, .7, .9].some((k) => { const px = a + (c - a) * k, py = b + (d - b) * k; return px > l - 2 && px < l + w_ + 2 && py > t && py < t + 13; })); return hit(X + 9, y(i) - 17) && X - w_ > 14 && !hit(X - 11 - w_, y(i) - 8) ? `x="${f1(X - 11)}" y="${f1(y(i) + 4.5)}" text-anchor="end"` : `x="${f1(X + 9)}" y="${y(i) - 6}"`; });
    const end = J.at(-1), e = J.length - 1;
    times.innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" focusable="false"><g class="times__y">${years}</g><path class="times__dim" d="${dim}"/><path class="times__link" pathLength="1" d="${link}M${f1(x(end.b))} ${y(e)}H${w}"/>${J.map((j, i) => `<g class="times__j" style="--k:${((j.a - first) / (last - first)).toFixed(2)}"><path class="times__h" d="M${f1(x(j.a))} ${y(i)}H${f1(x(j.b))}"/><path pathLength="1" d="M${f1(x(j.a))} ${y(i)}H${f1(x(j.b))}"/><circle cx="${f1(x(j.a))}" cy="${y(i)}" r="3.6"/><text ${names[i]}>${j.name}</text></g>`).join('')}</svg>`;
    const g = $$('.times__j', times); J.forEach((j, i) => { j.li.onpointerenter = () => { times.classList.add('has-hot'); g[i].classList.add('hot'); }; j.li.onpointerleave = () => { times.classList.remove('has-hot'); g[i].classList.remove('hot'); }; });
  };
  if (times) { let tw = 0; new ResizeObserver(() => { if (times.clientWidth !== tw) { tw = times.clientWidth; chart(); } }).observe(times); }

  // a light runs along the strand of the thing under the pointer, and along one of the works now and then
  const go = (s) => {
    if (calm.matches || document.hidden || !s?.p) return; const g = $('.st--run', svg), p = document.createElementNS(NS, 'path'), from = Math.max(0, s.len - 1100); p.setAttribute('class', s.kind === 'work' ? 'on-plane' : ''); p.setAttribute('d', s.d); p.style.strokeDasharray = '46 99999'; g.append(p);
    const done = () => p.remove(); p.animate([{ strokeDashoffset: -from }, { strokeDashoffset: -s.len }], { duration: 420 + (s.len - from) * .85, easing: 'cubic-bezier(.35, 0, .55, 1)' }).finished.then(done, done);
  };
  main.addEventListener('pointerover', (e) => { const li = e.target.closest?.('.dir__works li, .pub, .tools > li, .jobs > li, .hon > li'); if (!li || li.contains(e.relatedTarget)) return; const s = S.find((x) => x.li === li); if (!s) return; s.p.classList.add('hot'); s.node?.classList.add('hot'); go(s); li.addEventListener('pointerleave', () => { s.p.classList.remove('hot'); s.node?.classList.remove('hot'); }, { once: true }); });
  // the figure in the corner was clicked: whatever is in view plays again
  addEventListener('replay', () => {
    if (calm.matches) return; const on = (e) => { const b = e?.getBoundingClientRect(); return !!b && b.height > 0 && b.bottom > 90 && b.top < innerHeight - 40; };
    if (near && figure) { const f = figure.getBoundingClientRect(), b = cv.getBoundingClientRect(); shown = 0; ring.x = f.left + f.width / 2 - b.left; ring.y = f.bottom - b.top - 24; ring.at = performance.now() / 1000; wake(); }
    S.filter((s) => on(s.li || sprout)).forEach((s, i) => setTimeout(go, i * 110, s));
    if (sprout?.classList.contains('grown') && on(sprout)) { sprout.classList.remove('grown'); setTimeout(light, 650); }
    if (on(times)) { const sec = times.closest('.sec'); sec.classList.remove('in'); void sec.offsetWidth; sec.classList.add('in'); }
  });
  let prev = -1; setInterval(() => { const w = S.filter((s) => s.kind === 'work'); if (!near || !w.length || plane.matches(':hover') || $('.st--run', svg)?.childElementCount) return; let i; do i = (Math.random() * w.length) | 0; while (i === prev && w.length > 1); prev = i; go(w[i]); }, 2600);
})();
