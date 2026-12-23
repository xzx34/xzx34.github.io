// The way down: what lies behind the sections from Latest Preprints to Service. By day the misty forest round the great tree of Rewrite,
// from the light in the crowns to the ground; by night the aurora, which in the story is the light of life. One canvas stays in the
// window while the page goes by; the painted forest passes more slowly than the text. Without WebGL the forest is a plain picture (home.css).
(() => {
  const way = document.querySelector('.way__sky'); if (!way) return;
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)'), cv = way.querySelector('canvas'), pic = way.querySelector('img');
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const VS = 'attribute vec2 a; varying vec2 v; void main(){ v = vec2(a.x*.5+.5, .5-a.y*.5); gl_Position = vec4(a, 0., 1.); }';
  const head = `precision highp float; varying vec2 v; uniform vec2 res, edge, pan; uniform vec3 ptr; uniform float time, gust;
    float h1(float n){ return fract(sin(n*91.345+3.7)*47453.5453); } float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)))*43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1., 0.)), f.x), mix(h2(i+vec2(0., 1.)), h2(i+vec2(1., 1.)), f.x), f.y); }
    void done(vec3 c, float a){ gl_FragColor = vec4(c, 1.)*a + (h2(gl_FragCoord.xy)-.5)/255.; }`;
  const DAY = head + `uniform sampler2D pic;
    void main(){
      vec2 p = v*res; float side = abs(v.x-.5)*2.; vec2 uv = vec2(v.x, pan.x + v.y*pan.y), wind = vec2(sin(time*.9+uv.y*44.+uv.x*17.), .7*cos(time*.7+uv.x*37.+uv.y*9.));
      vec3 c = texture2D(pic, uv + wind*.0010*smoothstep(.42, .78, side)).rgb;
      // the sun comes through the crowns from the upper left; the shafts drift
      float s = dot(p, vec2(-.60, .80))/res.y, l = dot(p, vec2(.80, .60))/length(res), k = noise(vec2(s*3.2+time*.021, time*.05))*noise(vec2(s*9.-time*.034, 4.+time*.04));
      float ray = smoothstep(.20, .62, k)*(1.-.72*smoothstep(.05, 1., l))*(1.-smoothstep(.35, 1., pan.x+v.y*pan.y)); float near = exp(-dot(p-ptr.xy, p-ptr.xy)/90000.)*ptr.z;
      c = 1.-(1.-c)*(1.-vec3(1., .97, .76)*clamp(ray*(.62+.5*gust)+near*.26, 0., .9));
      done(c, smoothstep(edge.x, edge.x+30., p.y)*(1.-smoothstep(edge.y-360., edge.y-10., p.y))); }`;
  const NIGHT = head + `
    void main(){
      vec2 p = v*res, q = p/900.; float side = abs(v.x-.5)*2., deep = pan.x; vec3 c = mix(vec3(.028, .040, .082), vec3(.039, .047, .070), smoothstep(.0, 1., v.y));
      // stars, a little further away than the page
      for (int i = 0; i < 2; i++) { float f = float(i), g = 74.-f*30.; vec2 w = p + vec2(0., pan.y*(.30+.22*f)), id = floor(w/g), o = fract(w/g)-.5; float r = h2(id+f*17.); vec2 at = (vec2(h2(id+3.1), h2(id+7.7))-.5)*.8; float d = length((o-at)*g), b = step(.62, r)*(.35+.65*h2(id+5.)); c += mix(vec3(.72, .84, 1.), vec3(1., .90, .78), step(.86, h2(id+9.)))*b*(.72+.28*sin(time*(1.+2.*r)+r*40.))*(smoothstep(1.35, .35, d)+.16*exp(-d*d*.16)*step(.93, r)); }
      // the aurora: four curtains; each has a folded hem, fine rays above it, green below and violet above
      vec3 sky = vec3(0.);
      for (int i = 0; i < 4; i++) {
        float f = float(i), x = q.x*(.72+f*.16) + f*5.3 + time*.010*(1.+f*.4) + ptr.x/res.x*.04, fold = (noise(vec2(x*1.25, f*3.+time*.030))-.5)*.62 + (noise(vec2(x*3.6, f*5.+time*.055))-.5)*.15;
        float hem = fract(.27*f + .30 + deep*.55)*1.5 - .12 + fold, y = hem - v.y*1.0, len = .20+.26*noise(vec2(x*2.1, f*7.+time*.04));
        float body = smoothstep(-.016, .010, y)*exp(-max(y, 0.)/len)*(.60+.40*exp(-max(y, 0.)/.03)), r1 = noise(vec2(x*34.+fold*26., f+time*.22)), r2 = noise(vec2(x*96.+fold*60., f*2.+time*.40)), on = smoothstep(.34, .78, noise(vec2(x*.95+2., f*9.+time*.022)));
        vec3 hue = mix(mix(vec3(.30, 1., .74), vec3(.16, .66, 1.), smoothstep(.0, .16, y)), vec3(.50, .28, 1.), smoothstep(.12, .46, y)); sky += hue*body*(.34+.66*r1)*(.70+.30*r2)*on; }
      float near = exp(-dot(p-ptr.xy, p-ptr.xy)/110000.)*ptr.z; sky *= (.40+.42*smoothstep(.42, .92, side))*(1.+.9*near+1.1*gust); c = 1.-(1.-c)*(1.-clamp(sky*.78, 0., .92));
      done(c, smoothstep(edge.x, edge.x+30., p.y)*(1.-smoothstep(edge.y-380., edge.y-10., p.y))); }`;
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }), prog = {}; let W = 0, H = 0, tex = null, near = false, lost = false, raf = 0, last = 0;
  const ptr = { x: 0, y: 0, z: 0, tx: 0, ty: 0, on: 0 }; let blown = -9e3;
  const make = (src) => {
    const p = gl.createProgram(), u = {}; for (const [k, t] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, src]]) { const s = gl.createShader(k); gl.shaderSource(s, t); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
    gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); for (const n of ['res', 'edge', 'pan', 'ptr', 'time', 'gust', 'pic']) u[n] = gl.getUniformLocation(p, n); return { p, u };
  };
  const setup = () => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); prog.day = make(DAY); prog.night = make(NIGHT); };
  const load = async () => {
    if (!pic.src) pic.src = pic.dataset.src; await pic.decode(); if (!gl) return; tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, pic); for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x);
  };
  let loading = null; const want = () => { const day = root.dataset.theme !== 'dark'; if (day && !loading) loading = load().then(() => paint(performance.now())).catch((e) => console.warn('way', e)); };
  const paint = (now) => {
    const day = root.dataset.theme !== 'dark', b = way.getBoundingClientRect(), own = cv.parentElement.getBoundingClientRect().top, h = innerHeight, gone = clamp(-b.top, 0, Math.max(1, b.height - h)), part = gone / Math.max(1, b.height - h), tall = Math.max(b.width * 1.5, h * 1.2);
    if (!gl) { cv.parentElement.style.setProperty('--pan', -part * (tall - h) + 'px'); return; } if (lost || !W || (day && !tex)) return;
    const { p, u } = prog[day ? 'day' : 'night'], still = calm.matches; ptr.z += (ptr.on - ptr.z) * .07; ptr.x += (ptr.tx - ptr.x) * .12; ptr.y += (ptr.ty - ptr.y) * .12; gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(p);
    gl.uniform2f(u.res, W, H); gl.uniform2f(u.edge, b.top - own, b.bottom - own); if (day) { gl.uniform2f(u.pan, part * (1 - h / tall), h / tall); gl.uniform1i(u.pic, 0); } else gl.uniform2f(u.pan, part, gone); gl.uniform1f(u.time, still ? 40 : now / 1000); gl.uniform1f(u.gust, still ? 0 : Math.sin(Math.PI * Math.sqrt(clamp((now - blown) / 2600)))); gl.uniform3f(u.ptr, ptr.x, ptr.y - own, still ? 0 : ptr.z); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const fit = () => { const r = cv.getBoundingClientRect(); if (!r.width) return; W = r.width; H = r.height; const w = Math.round(W), hh = Math.round(H); if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; } };      // everything here is soft: one pixel of the window is enough
  const loop = (now) => { raf = 0; if (!near || document.hidden || calm.matches) return; raf = requestAnimationFrame(loop); if (now - last < (now - moved < 260 ? 0 : 31)) return; last = now; paint(now); };
  const wake = () => { if (near) want(); if (calm.matches || !gl) paint(performance.now()); else if (!raf && near) raf = requestAnimationFrame(loop); }; let moved = 0;
  if (gl) { try { setup(); way.classList.add('is-live'); } catch (e) { console.warn('way', e); return; } cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; }); cv.addEventListener('webglcontextrestored', () => { lost = false; setup(); loading = null; tex = null; wake(); }); }
  // leaves in the air, moved by the style sheet alone; most of them pass beside the text
  if (!calm.matches && innerWidth > 1000) { const box = document.createElement('div'), r = (a, b) => a + Math.random() * (b - a); box.className = 'falls'; box.innerHTML = Array.from({ length: 13 }, (_, i) => { const side = i % 2 ? r(83, 99) : r(1, 15), d = r(15, 27); return `<i class="fall" style="--l:${(i % 5 ? side : r(20, 80)).toFixed(1)}%;--s:${r(10, 17).toFixed(1)}px;--d:${d.toFixed(1)}s;--w:${(-r(0, d)).toFixed(1)}s;--t:${r(2.2, 4.4).toFixed(1)}s;--x:${r(-150, -20).toFixed(0)}px;--o:${r(.6, .95).toFixed(2)}"></i>`; }).join(''); cv.parentElement.append(box); }
  new IntersectionObserver((e) => { near = e[0].isIntersecting; wake(); }, { rootMargin: '600px 0px' }).observe(way); new ResizeObserver(() => { fit(); wake(); }).observe(cv);
  addEventListener('scroll', () => { moved = performance.now(); if (near && (calm.matches || !gl)) paint(moved); }, { passive: true }); addEventListener('themechange', () => { want(); paint(performance.now()); }); addEventListener('replay', () => { blown = performance.now(); });      // the figure was clicked: the light swells once document.addEventListener('visibilitychange', wake);
  addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; ptr.tx = e.clientX; ptr.ty = e.clientY; if (ptr.z < .02) { ptr.x = ptr.tx; ptr.y = ptr.ty; } ptr.on = 1; }, { passive: true }); root.addEventListener('pointerleave', () => { ptr.on = 0; });
})();
