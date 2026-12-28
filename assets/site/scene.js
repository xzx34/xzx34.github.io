// The opening picture, after Rewrite. Leaves travel between the two globes, there by day and back by night.
// Day: on the Earth. The great tree of the forest stands in the sun; a gust of wind goes through its crown and over the grass and carries leaves up to the Moon.
// Night: on the Moon, on the hill of white daisies. The leaves come down from the Earth; where they reach the ground they turn into aurora,
// which runs behind Kagari, who sits there and looks up to the Earth, into the roots, and grows into the tree of light.
// Globes, grounds, trees and the figure are painted beforehand (_design/scene, not in the repository). This file draws the wind, the leaves, the aurora on the
// ground and in the sky, lets the tree of light grow, turns the globes a little with the pointer, and starts again whenever day and night change or the figure in the corner is clicked.
(() => {
  const box = document.querySelector('.scene'); if (!box) return;
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)'), small = matchMedia('(max-width: 760px)').matches, W = 900, H = 660;
  const cv = box.querySelector('.scene__gl'), air = box.querySelector('.scene__air');
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, soft = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, rnd = (a, b) => a + Math.random() * (b - a);
  // from compose.py: the globe (middle, radius), the figure and the aurora on the ground (left, top, width, height), the crowns of the two trees (middle, half width, half height), the foot of the trunk on the way of the light by night,
  // and the way of the leaves (x, y, half width) in the direction they fly
  const GLOBE = [308, 184, 112], GIRL = [.4572, .7947, .09, .0841], BAND = [.2811, .6394, .4489, .2424], CROWN = { night: [652, 318, 212, 104], day: [646, 350, 166, 132] }, FOOT = .41;
  const WAY = {
    day: [[585,352,42.0],[577,364,40.7],[570,377,39.4],[562,389,38.1],[554,402,36.9],[546,414,35.6],[539,426,34.4],[531,439,33.1],[523,451,31.9],[515,463,30.7],[506,475,29.5],[498,487,28.2],[489,498,27.0],[479,509,25.8],[469,520,24.6],[458,530,23.4],[447,539,22.4],[434,546,21.5],[421,553,20.6],[408,559,19.8],[394,563,19.0],[379,565,18.4],[365,567,17.8],[350,567,17.2],[336,566,16.7],[321,563,16.1],[308,559,15.5],[294,552,14.7],[282,545,13.9],[271,536,13.0],[261,525,12.2],[252,513,11.5],[245,500,10.7],[240,487,10.0],[235,473,9.4],[232,459,8.7],[229,444,8.1],[228,430,7.5],[227,415,6.9],[228,400,6.3],[229,386,5.7],[231,371,5.2],[234,357,4.6],[237,343,4.1],[241,329,3.6],[246,315,3.1],[251,302,2.5],[257,288,2.0]],
    night: [[257,285,2],[250,297,2.5],[243,310,2.9],[237,322,3.4],[231,335,4],[226,349,4.5],[222,362,5.2],[218,376,5.9],[215,389,6.6],[213,403,7.4],[212,418,8.3],[212,432,9.3],[212,446,10.4],[214,460,11.6],[217,474,13],[221,487,14.3],[227,500,15.8],[235,512,17.2],[243,523,18.4],[253,533,19.6],[265,542,20.5],[277,548,21.2],[290,554,21.7],[304,557,22],[318,560,22],[332,562,21.5],[346,563,20.9],[360,563,20.2],[374,563,19.6],[388,562,19],[402,561,18.5],[416,560,17.9],[430,559,17.3],[445,557,16.8],[459,556,16.2],[473,554,15.7],[487,553,15.1],[501,551,14.5],[515,550,14],[529,549,13.5],[543,548,13],[557,547,12.6],[571,546,12.1],[585,546,11.5],[600,545,10.9],[614,545,10.1],[628,545,9.1],[642,545,8]],
  };
  const TURN = .36;                                     // by night, from this part of their way on the leaves turn into aurora
  const themeNow = () => (root.dataset.theme === 'dark' ? 'night' : 'day');
  const PARTS = { night: ['back', 'sky', 'disc', 'ground', 'band', 'tree', 'map', 'girl', 'wind'], day: ['back', 'disc', 'ground', 'tree', 'crown'] };

  // ---------- shaders ----------
  const noise = `uniform sampler2D dust; float N(vec2 p){ vec2 i = floor(p), f = p-i; f = f*f*(3.-2.*f); return texture2D(dust, (i+f+.5)/64.).r; }`;      // smooth noise, repeats after 64
  const head = `precision highp float; varying vec2 v; uniform sampler2D back, sky, disc, ground, band, tree, map; uniform vec2 par, turn; uniform vec3 ptr; uniform vec4 bd; uniform float T, S, G, F, room, time, spark; ${noise}
    const vec2 size = vec2(${W}., ${H}.); const vec3 globe = vec3(${GLOBE}.);
    vec3 on(vec3 b, vec4 a){ return a.rgb + b*(1.-a.a); }
    vec2 sway(float foot){ float up = clamp((foot-v.y)*3.4, 0., 1.); return v + vec2(sin(time*.8+v.y*9.+v.x*4.)*.0011 + sin(time*1.9+v.x*31.)*.0004, sin(time*1.3+v.x*19.)*.0004)*up*up; }
    // the globe is a painted hemisphere: every point is lifted onto the ball, turned a little and looked up again. The light at its edge stays where the sun is.
    vec4 ball(vec3 edge, float most){
      vec2 d = (v*size-globe.xy)/globe.z; float r = length(d); if (r > 1.01) return vec4(0.); vec3 n = vec3(d, sqrt(max(0., 1.-r*r))); float a = turn.x, b = turn.y;
      n = vec3(n.x*cos(a)+n.z*sin(a), n.y, n.z*cos(a)-n.x*sin(a)); n = vec3(n.x, n.y*cos(b)+n.z*sin(b), n.z*cos(b)-n.y*sin(b));
      vec3 c = texture2D(disc, n.xy*.498+.5).rgb; float sun = .5-.5*dot(d, vec2(.62, .78))/max(r, .01), rim = smoothstep(.915, 1., r); c = mix(c, edge, rim*rim*(.10+most*pow(sun, 1.5)));
      return vec4(c, 1.)*clamp((1.-r)*globe.z*1.6+.5, 0., 1.); }`;
  const tail = `
      float a = smoothstep(0., .11, v.x)*(1.-smoothstep(mix(.95, .84, room), 1., v.x))*(1.-smoothstep(.9, 1., v.y));      // the picture fades out on three sides, and more softly on the right when the window goes on there
      col = 1.-(1.-col*a)*(1.-glow*(1.-smoothstep(.97, 1., v.x)));
      gl_FragColor = vec4(col, a) + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)))*43758.5453)-.5)/255.; }`;   // the same noise in colour and transparency keeps both from banding
  const FULL = 'attribute vec2 a; varying vec2 v; void main(){ v = vec2(a.x*.5+.5, .5-a.y*.5); gl_Position = vec4(a, 0., 1.); }';
  const SCENE = {
    night: head + `
    vec3 lamp(sampler2D s, vec2 p){ return pow(texture2D(s, p).rgb, vec3(1.6667)); }
    // the aurora in the sky: the painted curtains waver a little, their rays brighten and fade
    vec3 veil(vec2 px){ vec2 p = v+par*1.7+vec2((N(vec2(px.x*.010, px.y*.007+time*.07))-.5)*.034, 0.); float ray = N(vec2(px.x*.115-time*.12, time*.21+px.y*.002))*.6 + N(vec2(px.x*.30+5., time*.36))*.4, slow = N(vec2(px.x*.0085-time*.055, time*.06)); return lamp(sky, p)*(.30+.55*ray+.55*slow); }
    // the aurora on the ground: it runs in from the left, its rays rise behind the front, waver, and light passes along the hem toward the tree
    vec3 belt(vec2 px){
      vec2 b = (v-bd.xy)/bd.zw, e = smoothstep(vec2(0.), vec2(.03), b)*(1.-smoothstep(vec2(.96), vec2(1.), b)); b = clamp(b, 0., 1.); float hem = .955-.36*b.x, up = clamp((hem-b.y)/.62, 0., 1.);
      vec2 q = b+vec2((N(vec2(px.x*.026-time*.30, px.y*.016+time*.13))-.5)*.050*up, 0.); float ray = N(vec2(px.x*.21-time*.55, time*.40+px.y*.006))*.6 + N(vec2(px.x*.52+3.-time*.8, time*.7))*.4;
      float seen = (1.-smoothstep(F-.12, F, b.x+(N(px*.06)-.5)*.05))*(1.-smoothstep(clamp((F-b.x)*3.2, 0., 1.4)-.40, clamp((F-b.x)*3.2, 0., 1.4), up)), go = b.x-fract(time*.13)*1.5+.2;
      return lamp(band, q)*e.x*e.y*seen*(.42+.92*ray+.55*exp(-go*go*90.)*(1.-.6*up)); }
    void main(){
      vec2 px = v*size; vec3 c = lamp(back, v+par); c *= 1.-.34*(.5+.5*sin(time*1.6+floor(v.x*90.)*12.9+floor(v.y*66.)*7.7))*smoothstep(.10, .30, c.r)*smoothstep(1.05, 1.14, length(px-globe.xy)/globe.z);      // the stars twinkle, the glow round the Earth does not
      vec3 glow; c = 1.-(1.-c)*(1.-min(veil(px)*.80*S*(1.-room*smoothstep(.66, .98, v.x)), 1.));
      vec3 col = on(1.-(1.-vec3(10., 12., 18.)/255.)*(1.-c), ball(vec3(.60, .88, 1.), .75));
      // the tree of light: a front runs through it, light goes up its stems for ever, and the curtains of its crown shimmer
      vec2 q = sway(.80); float t = texture2D(map, q).r*1.2 + (N(px*.06)-.5)*.05, d = distance(px, ptr.xy), warm = ptr.z*exp(-d*d/9000.), lead = exp(-pow((t-T+.10)/.045, 2.))*spark;
      float crown = (1.-smoothstep(360., 425., px.y)*(1.-smoothstep(70., 120., abs(px.x-650.))))*(1.-smoothstep(430., 470., px.y)), x = px.x + 7.*N(vec2(px.x*.02, time*.20)), ray = N(vec2(x*.17-time*.16, time*.42+px.y*.004))*.65 + N(vec2(x*.43+7., time*.70))*.35;
      float run = pow(.5+.5*sin(t*34.-time*2.3+3.2*N(px*vec2(.045, .02))), 5.);
      vec3 k = lamp(tree, q)*(1.-smoothstep(T-.17, T, t)); float under = smoothstep(.30, .62, max(k.g, k.b))*(1.-.80*smoothstep(46., 120., abs(px.x-654.)-.62*clamp(px.y-505., 0., 60.))); k *= mix(1.+.42*run, .58+.86*ray+.10*run, crown) + lead*.75 + .55*warm;
      // the hill: dark until the light comes along; it does not show through the trunk
      vec4 g = texture2D(ground, v); float lit = smoothstep(0., .30, G-clamp((px.x-250.)/400., 0., 1.)); g.rgb *= mix(.26, 1., lit)*(1.+.05*sin(time*.9)*lit)*(1.-.94*under); col = on(col, g);
      col = min(col, 1.); glow = 1.-(1.-min(belt(px), 1.))*(1.-min(k, 1.));` + tail,
    // T is the age of the gust, which comes from the right. The whole tree leans away from it and swings back, every bough at its own pace, and the leaves tremble and show their pale side;
    // over the grass runs a wave of light, and two weaker ones after it
    day: head + `
    uniform sampler2D crown;      // how loosely every part of the tree hangs: 0 in the wood, 1 in the leaves at the ends of the boughs
    float wave(float s){ return smoothstep(0., .14, s)*exp(-5.5*max(s-.14, 0.)); }
    void main(){
      vec2 px = v*size; float s = T-(900.-px.x)/750., on_ = step(0., s), push = smoothstep(0., .25, s)*exp(-1.5*max(s-.25, 0.)), up = clamp((.80-v.y)*3.4, 0., 1.), loose = texture2D(crown, v).r, own = 6.2832*N(px*.012+3.), leaf = 6.2832*N(px*.10);
      vec2 lean = vec2(11.*up*up*exp(-1.15*max(s, 0.))*sin(3.9*max(s, 0.)), 0.), bough = loose*vec2(4.2, 2.8)*(on_*smoothstep(0., .25, s)*exp(-1.25*max(s, 0.))+.10)*vec2(sin(7.4*time+own), cos(6.3*time+own*1.6)), flutter = loose*1.1*(push+.12)*vec2(sin(time*29.+leaf*2.), cos(time*24.+leaf*3.));
      float k = T-(900.-px.x-(px.y-560.)*.9)/750., w = wave(k)+.55*wave(k-.42)+.30*wave(k-.95), blade = N(vec2(px.x*.016+time*1.6, px.y*.10))*.55+N(vec2(px.x*.055+time*3.2, px.y*.26))*.45; vec4 g = texture2D(ground, v+vec2(w*2.6*smoothstep(512., 545., px.y), 0.)/size); g.rgb = min(g.rgb*(1.+w*(.22+.78*smoothstep(.34, .70, blade))*smoothstep(.04, .20, g.g-g.b)*vec3(.72, .68, .34)), vec3(g.a));
      vec3 glow = vec3(0.), col = on(on(texture2D(back, v+par).rgb, ball(vec3(1.), .75)*.94), g);
      vec4 c = texture2D(tree, sway(.80)+(lean+bough+flutter)/size); float pale = loose*push*(.14+.70*smoothstep(.50, .78, N(px*.075+vec2(time*1.4, 0.)))*(.55+.45*sin(time*15.+leaf*2.))); c.rgb = min(c.rgb*(1.+pale*vec3(.80, .68, .62))+pale*c.a*vec3(.05, .06, .02), vec3(c.a));
      float blue = smoothstep(.08, .30, c.b-max(c.r, c.g*.94))*smoothstep(.45, .52, v.y)*(1.-smoothstep(.72, .79, v.y)); c.rgb += c.a*blue*vec3(.16, .52, 1.)*(.30+.45*pow(.5+.5*sin(time*1.5+v.y*46.), 3.)); col = on(col, c);` + tail,      // the light inside the trunk
  };
  // what lies along the way: s is the part of the way, 0 at the start
  const along = `precision highp float; uniform vec4 way[48]; uniform float time, front, flow, dpr;
    vec4 at(float s){ float f = clamp(s, 0., 1.)*46.999; int i = int(f); return mix(way[i], way[i+1], f-float(i)); }
    vec4 place(vec2 p){ return vec4(p.x/${W / 2}.-1., 1.-p.y/${H / 2}., 0., 1.); }`;
  // by night. A breath of light under the leaves: a strip that lies flat along the way
  const BREATH = { vs: along + `attribute vec2 a; varying vec2 o; void main(){ vec4 p = at(a.x), q = at(a.x+.012); vec2 d = normalize(q.xy-p.xy); o = vec2(a.y, smoothstep(0., .10, a.x)*(1.-smoothstep(.90, 1., a.x))*(1.-smoothstep(front-.10, front, a.x))*(1.-smoothstep(${TURN}+.02, ${TURN}+.18, a.x))); gl_Position = place(p.xy+vec2(-d.y, d.x)*p.z*1.5*a.y); }`,
    fs: `precision highp float; varying vec2 o; void main(){ gl_FragColor = vec4(vec3(.06, .36, .22)*exp(-o.x*o.x*4.2)*o.y, 0.); }` };
  // a leaf: a (its place on the way, sideways, size, first angle), b (three chances and the place where it turns), its colour
  const LEAF = { vs: along + `attribute vec2 c; attribute vec4 a, b; attribute vec3 tint; varying vec2 q; varying vec4 l; varying vec3 m;
    void main(){
      float s = fract(a.x+flow), turn = smoothstep(0., .15, s-${TURN}-.13*b.w); vec4 p = at(s), e = at(s+.012); vec2 d = normalize(e.xy-p.xy), n = vec2(-d.y, d.x), x = p.xy + n*(p.z*a.y*1.22+sin(time*.7+b.y*40.)*.12*p.z)*(1.-.82*smoothstep(.15, 1., turn)) + d*sin(time*.5+b.x*30.)*3.; float near = smoothstep(2., 20., p.z);      // where a leaf turns, it gathers on the hem of the aurora
      float len = mix(.48, 1.70, near)*mix(.55, 1.45, a.z)*(b.z > .93 ? 1.9 : 1.)*1.18, an = a.w*6.2832+time*(b.y-.5)*2.4, thin = .30+.70*abs(cos(time*(.5+b.x)+b.y*30.));
      float room = 1.+2.2*smoothstep(0., .25, turn); vec2 u = c*room*vec2(1., thin); u = vec2(u.x*cos(an)-u.y*sin(an), u.x*sin(an)+u.y*cos(an))*len; float up = smoothstep(.45, 1., turn); vec2 r = vec2(c.x*mix(1.4, 3.0, b.x), 3.-(c.y*.5+.5)*mix(18., 50., b.y));      // the leaf draws out into an upright ray
      q = mix(c*room, c, smoothstep(0., .30, up)); l = vec4(tint, len*dpr); m = vec3(turn, smoothstep(0., .30, up), (1.-smoothstep(front-.05, front, s))*smoothstep(0., .03, s)*(1.-smoothstep(.93, 1., s))*(1.-smoothstep(.13, .30, s-${TURN}-.13*b.w)));
      if (m.z <= 0. || b.x > .62) { gl_Position = vec4(2., 2., 0., 1.); return; } gl_Position = place(x+mix(u, r, up)); }`,
    fs: `precision highp float; varying vec2 q; varying vec4 l; varying vec3 m;
    void main(){
      float half_ = .50*(1.-pow(abs(q.x), 1.7))*(1.-.22*q.x), cover = clamp((half_-abs(q.y)*.62)*l.w+.5, 0., 1.)*m.z; vec3 c = l.rgb*(q.y > 0. ? 1. : .84)*vec3(.80, .98, .98)+vec3(0., .02, .05);
      float shine = min(1., m.x*2.4), halo = exp(-dot(q, q)*.85)*shine*.55*m.z; c = mix(c, vec3(.50, 1., .80), shine); float v = q.y*.5+.5, ray = exp(-q.x*q.x*5.)*smoothstep(0., .12, v)*pow(1.-v, 1.7)*m.z*.34; vec3 k = mix(vec3(.50, 1., .76), vec3(.25, .75, 1.), smoothstep(.1, .8, v));
      gl_FragColor = mix(vec4(c*cover+vec3(.16, .95, .62)*halo*(1.-cover*.7), cover*(1.-shine*.75)), vec4(k*ray, 0.), m.y); }` };
  // by day. A leaf is torn off somewhere in the left half of the crown, dives down to the grass, skims over it with its shadow under it and rises to the Moon, slower the farther away; it tumbles as fast as it flies
  const FLY = { vs: along + `attribute vec2 c; attribute vec4 a, b; attribute vec3 tint; varying vec2 q; varying vec4 l; varying float on; uniform float shade, rush;
    void main(){
      float s = fract(a.x+flow), since = front-s-.16*b.w*b.w, puff = .5+.5*sin(a.x*44.+sin(a.x*17.)*2.), much = mix(.84, .28, smoothstep(.30, 1.05, since))*mix(.45, 1., puff), far = 1.-pow(1.-s, 1.3); on = step(0., since)*smoothstep(0., .05, s)*(1.-smoothstep(.93, 1., s));
      vec4 p = at(far), e = at(far+.012); vec2 d = normalize(e.xy-p.xy), n = vec2(-d.y, d.x), x = p.xy+n*p.z*(a.y*1.45+sin(time*.7+b.y*40.)*.12+sin(s*19.-time*.9)*.22)+d*sin(time*.5+b.x*30.)*3.; x = mix(vec2(590., 335.)+(vec2(b.y, a.z)-.5)*vec2(200., 180.), x, smoothstep(0., .28, s));
      float low = smoothstep(.16, .30, far)*(1.-smoothstep(.56, .72, far)), size = mix(.48, 1.70, smoothstep(2., 20., p.z))*mix(.55, 1.45, a.z)*(b.z > .93 ? 1.9 : 1.)*1.36, an = a.w*6.2832+time*(b.y-.5)*2.4+front*(b.y-.5)*22., thin = .30+.70*abs(cos(time*(.5+b.x)+front*9.*b.x+b.y*30.));
      if (shade > .5) { on *= low*.20; x = vec2(x.x+8., max(p.y+4., 540.)+30.*b.w*b.w+6.*a.y); thin *= .5; an = 0.; }      // where the leaf throws its shadow
      if (on <= 0. || b.x > much) { gl_Position = vec4(2., 2., 0., 1.); return; }
      q = c; vec2 u = c*vec2(1., thin); u = vec2(u.x*cos(an)-u.y*sin(an), u.x*sin(an)+u.y*cos(an))*size; float blur = (1.-shade)*rush*pow(max(1.-s, .001), .3)*min(1., p.z/16.); u += d*blur*sign(dot(u, d)); on *= size*3.4/(size*3.4+blur);
      l = vec4(shade > .5 ? vec3(.03, .13, .05) : mix(mix(tint, vec3(.90, .94, .48), step(2.4, dot(tint, vec3(1.)))), vec3(.86, 1., .56), low*(.20+.60*b.z))*mix(mix(.66, .88, low), 1.18, .5+.5*sin(time*(1.+b.x*2.)+b.y*30.)), size*dpr); gl_Position = place(x+u); }`,
    fs: `precision highp float; varying vec2 q; varying vec4 l; varying float on; void main(){ gl_FragColor = vec4(l.rgb*(q.y > 0. ? 1. : .84), 1.)*clamp((.50*(1.-pow(abs(q.x), 1.7))*(1.-.22*q.x)-abs(q.y)*.62)*l.w+.5, 0., 1.)*on; }` };
  const FIGURE = { vs: `attribute vec2 a; varying vec2 v; uniform vec4 rect; void main(){ v = vec2(a.x*.5+.5, .5-a.y*.5); vec2 p = rect.xy+v*rect.zw; gl_Position = vec4(p.x*2.-1., 1.-p.y*2., 0., 1.); }`,
    fs: `precision highp float; varying vec2 v; uniform sampler2D girl, wind; uniform float time, G;
    void main(){
      float w = texture2D(wind, v).r; vec2 u = v + w*vec2(sin(time*1.5+v.y*13.)*.007, sin(time*1.7-v.x*13.)*.026+sin(time*2.9-v.x*27.)*.009) + vec2(0., sin(time*1.15)*.0022*(1.-smoothstep(.20, .70, v.y)));
      vec4 c = texture2D(girl, u); float lit = smoothstep(.10, .60, G); c.rgb *= mix(.46, 1., lit); gl_FragColor = c*smoothstep(0., .02, v.x)*(1.-smoothstep(.98, 1., v.x)); }` };

  // ---------- drawing ----------
  const opt = { premultipliedAlpha: true, antialias: false }, gl = cv.getContext('webgl2', opt) || cv.getContext('webgl', opt); let two = false;
  const fail = (e) => { box.classList.remove('is-on'); box.classList.add('is-still'); if (e) console.warn('scene', e); };      // without WebGL, or when something does not load, the finished picture stands there as one image (home.css)
  if (!gl) fail();
  const prog = {}, tex = {}, ready = {}; let buf, dust;
  const img = (n) => box.querySelector(`[data-tex="${n}"]`);
  const load = async (n) => { const im = img(n); if (!im.src) im.src = im.dataset.src; await im.decode(); return im; };
  const upload = (im) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); if (two) gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, two ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t;
  };
  const compile = (vs, fs) => {
    const p = gl.createProgram(); for (const [k, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(k); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); const u = {}, a = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[n] = gl.getUniformLocation(p, n); } for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES); i++) { const n = gl.getActiveAttrib(p, i).name; a[n] = gl.getAttribLocation(p, n); }
    return { p, u, a };
  };
  // the shapes that never change: one triangle over everything, the strip along the way, four corners for every leaf
  const setup = () => {
    two = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext; const mesh = (data, ix) => { const v = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, v); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); const i = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW); return { v, i, n: ix.length }; };
    const n = 90, sv = [], si = []; for (let i = 0; i <= n; i++) { const j = sv.length / 3; for (const y of [-1, 0, 1]) sv.push(i / n, y, 0); if (i < n) for (const k of [0, 1]) si.push(j + k, j + k + 1, j + k + 3, j + k + 1, j + k + 4, j + k + 3); }
    const greens = ['#98d466', '#6cb953', '#c6e98f', '#52a45a'], pale = ['#ffffff', '#f6f8ff', '#fbcfde', '#f6b6cb'], rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255), count = small ? 1500 : 4200, lv = [], li = [];
    for (let i = 0; i < count; i++) { const tint = rgb(Math.random() < .84 ? greens[(Math.random() * 4) | 0] : pale[(Math.random() * 4) | 0]), a = [Math.random(), (Math.random() + Math.random() + Math.random() - 1.5) * .92, Math.random(), Math.random()], b = [Math.random(), Math.random(), i / count, Math.random()], j = i * 4; for (const c of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) lv.push(...c, ...a, ...b, ...tint); li.push(j, j + 1, j + 2, j + 1, j + 3, j + 2); }
    buf = { full: mesh([-1, -1, 3, -1, -1, 3], [0, 1, 2]), quad: mesh([-1, -1, 1, -1, -1, 1, 1, 1], [0, 1, 2, 1, 3, 2]), strip: mesh(sv, si), leaf: mesh(lv, li) };
    const grain = new Uint8Array(64 * 64 * 4); for (let i = 0; i < grain.length; i++) grain[i] = Math.random() * 256; dust = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, dust); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 64, 64, 0, gl.RGBA, gl.UNSIGNED_BYTE, grain); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    for (const [n, o] of Object.entries({ breath: BREATH, leaf: LEAF, fly: FLY, figure: FIGURE })) prog[n] = compile(o.vs, o.fs); gl.enable(gl.BLEND);
  };
  const use = (pr, b, layout, stride) => { gl.useProgram(pr.p); for (let i = 0; i < 6; i++) gl.disableVertexAttribArray(i); gl.bindBuffer(gl.ARRAY_BUFFER, b.v); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b.i); let o = 0; for (const [n, k] of layout) { if (pr.a[n] >= 0) { gl.enableVertexAttribArray(pr.a[n]); gl.vertexAttribPointer(pr.a[n], k, gl.FLOAT, false, stride * 4, o * 4); } o += k; } };
  const bind = (pr, list) => list.forEach(([n, t], i) => { if (pr.u[n] === undefined) return; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(pr.u[n], i); });
  const prepare = (th) => (ready[th] ||= (async () => {
    if (!gl) { tex[th] = true; return; }
    const ims = await Promise.all(PARTS[th].map((n) => load(`${th}-${n}`))); if (!buf) setup();
    prog[th] = compile(FULL, SCENE[th]); tex[th] = Object.fromEntries(PARTS[th].map((n, i) => [n, upload(ims[i])]));
  })());
  const flat = Object.fromEntries(Object.entries(WAY).map(([k, p]) => [k, new Float32Array(p.flatMap(([x, y, w]) => [x, y, w, 0]))]));

  let theme = themeNow(), born = 0, visible = true, lost = false, last = 0; const ptr = { x: 0, y: 0, z: 0, tx: 0, ty: 0, on: 0, px: 0, py: 0, gx: 0, gy: 0 };
  let room = 0, fine = 1, slow = 0, seen = 0; const size = () => { const r = box.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), w = Math.round(Math.min(W * 2, r.width * d) * fine), h = Math.round(w * H / W); room = clamp((innerWidth - r.right) / 60); for (const c of [cv, air]) if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } };
  function paint(time, age) {
    const th = theme, night = th === 'night'; if (!gl || !tex[th] || lost) return; const t = tex[th], one = (pr, o) => { for (const k in o) if (pr.u[k] !== undefined) gl.uniform1f(pr.u[k], o[k]); };
    // night: the leaves need 1.2 s from the Earth to the ground; the aurora runs on into the roots, the light climbs the trunk and fills the crown, and with it the sky.
    // Day: the gust is there at once, and the leaves it takes along reach the Moon in two and a half seconds; after them the wind goes on gently
    const T = night ? (age < 3 ? mix(-.02, FOOT, soft(1.9, 3, age)) : mix(FOOT, 1.32, soft(0, 1, (age - 3) / 3.4))) : age - .16, G = .56 * soft(1, 2.5, age) + .78 * soft(2.8, 5, age);
    const gone = Math.max(0, age - (night ? .2 : .42)), way = (t) => .05 * t + 1.12 * (1 - Math.pow(1 - Math.pow(clamp(t / 3.2), 1.4), 2.2)), far = way(gone);      // by day: how far the first leaves have come
    const o = { time, dpr: cv.width / W, front: night ? mix(-.05, 1.12, soft(-.35, 1, gone / 2.9)) : far, flow: night ? .052 * time + .62 * (1 - Math.exp(-gone / 1.7)) : .05 * (time - gone) + far, rush: (way(gone + .008) - way(gone)) * 420 };
    gl.viewport(0, 0, cv.width, cv.height); gl.blendFunc(gl.ONE, gl.ZERO); let pr = prog[th]; use(pr, buf.full, [['a', 2]], 2); bind(pr, [...Object.entries(t), ['dust', dust]]);
    one(pr, { T, G, F: mix(0, 1.45, soft(1.1, 3.5, age)), room, time, S: mix(.30, 1, soft(3.6, 7, age)), spark: 1 - soft(4.6, 6.4, age) }); if (night) gl.uniform4fv(pr.u.bd, BAND);
    // the globe comes to rest from a small turn, and then follows the pointer and a slow drift of its own
    const away = Math.pow(1 - clamp(age / (night ? 3.4 : 2)), 3); gl.uniform2f(pr.u.turn, Math.sin(time * .085) * .035 - ptr.gx * .075 + away * .30, Math.sin(time * .061 + 1) * .016 - ptr.gy * .050 + away * .05); gl.uniform2f(pr.u.par, ptr.px * .0045, ptr.py * .0035); if (night) { gl.uniform3f(pr.u.ptr, ptr.x, ptr.y, ptr.z); } gl.drawElements(gl.TRIANGLES, 3, gl.UNSIGNED_SHORT, 0);
    if (gone) { gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); for (const [name, shape, layout, stride, shade] of night ? [['breath', 'strip', [['a', 2]], 3], ['leaf', 'leaf', [['c', 2], ['a', 4], ['b', 4], ['tint', 3]], 13]] : [1, 0].map((k) => ['fly', 'leaf', [['c', 2], ['a', 4], ['b', 4], ['tint', 3]], 13, k])) { pr = prog[name]; use(pr, buf[shape], layout, stride); gl.uniform4fv(pr.u.way, flat[th]); one(pr, { ...o, shade }); gl.drawElements(gl.TRIANGLES, buf[shape].n, gl.UNSIGNED_SHORT, 0); } }
    if (night) { pr = prog.figure; use(pr, buf.quad, [['a', 2]], 2); bind(pr, [['girl', t.girl], ['wind', t.wind]]); gl.uniform4fv(pr.u.rect, GIRL); one(pr, { time, G }); gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0); }
  }

  // ---------- what drifts in the air: by day leaves that fall from the crown; by night leaves of light from the hems of its crown, sparks that rise from it, motes over the flowers ----------
  const A = air.getContext('2d'); let bits = [];
  const dots = ['122,240,214', '150,226,255', '176,150,255'].map((rgb) => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'), r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.22, `rgba(${rgb},.72)`); r.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = r; g.fillRect(0, 0, 32, 32); return c; });      // green, ice, violet: the colours of the crown from left to right
  const leaf = new Path2D('M0 5.4C-3.4 1.6-3-3 0-6 3-3 3.4 1.6 0 5.4Z'), greens = ['#8fcf5e', '#5fae4a', '#b9e07f', '#3f9450'], lights = ['#8ffbd2', '#a8f2ff', '#a9c4ff'];
  const birth = (b, first) => {
    b.age = 0; b.life = rnd(7, 15); if (first) b.age = rnd(0, b.life);
    b.k = rnd(.55, 1.15); b.r = rnd(0, 6.28); b.vr = rnd(-1.6, 1.6); b.c = greens[(Math.random() * greens.length) | 0]; b.a = rnd(.1, 3.04); b.d = Math.sqrt(Math.random()); b.ph = rnd(0, 6.28); const m = Math.random(); b.kind = m < .34 ? 0 : m < .70 ? 1 : 2; return b;
  };
  function drift(dt, time, age) {
    const s = air.width / W, night = theme === 'night', [mx, my, rx, ry] = CROWN[theme]; A.setTransform(s, 0, 0, s, 0, 0); A.clearRect(0, 0, W, H); const show = night ? soft(4.6, 7, age) : soft(.5, 1.8, age); if (!show) return;
    for (const b of bits) {
      b.age += dt; if (b.age > b.life) birth(b); const q = b.age / b.life; let x, y, f = Math.min(1, q * 6, (1 - q) * 5), fall = true; const cx = mx + Math.cos(b.a) * rx * b.d, side = cx < mx - 70 ? 0 : cx > mx + 60 ? 2 : 1;
      if (!night) { x = cx - q * 110 - Math.sin(time * 1.1 + b.ph) * 9; y = my + 40 - Math.sin(b.a) * ry * b.d + 30 + q * q * 44 + q * 130; if (y > 566) f *= clamp((590 - y) / 24); }
      else if (b.kind === 0) { x = cx - q * 46 - Math.sin(time * .9 + b.ph) * 8; y = my + 8 + ry * .8 * b.d * b.d + q * 150; if (y > 520) f *= clamp((556 - y) / 36); }                                                         // leaves of light
      else if (b.kind === 1) { x = mix(cx, mx, q * .4) - q * q * 90 + Math.sin(time * .5 + b.ph) * 5; y = my - Math.sin(b.a) * ry * b.d - q * 250; f *= .5 + .5 * Math.sin(time * 2.6 + b.ph * 3); fall = false; }                 // life goes up from the crown, toward the Earth
      else { x = 230 + b.a / 3.14 * 620 + Math.sin(time * .6 + b.ph) * 8; y = 600 - b.d * 60 - q * (50 + b.k * 90); f *= .45 + .45 * Math.sin(time * 1.7 + b.ph * 3); fall = false; }                                              // and from the flowers
      if (f <= 0) continue; A.globalAlpha = f * show * (night ? .9 : 1);
      if (!fall) { const r = 3 * b.k * (b.kind === 1 ? 1 - .35 * q : .9); A.drawImage(dots[b.kind === 1 ? side : 1], x - r, y - r, r * 2, r * 2); continue; }
      if (night) { const r = 5.5 * b.k; A.globalAlpha *= .5; A.drawImage(dots[side], x - r, y - r, r * 2, r * 2); A.globalAlpha *= 2; }
      A.save(); A.translate(x, y); A.rotate(b.r + b.vr * time * .6); const k = b.k * (night ? .50 : .62); A.scale(k, k * (.35 + .65 * Math.abs(Math.cos(time * .9 + b.ph)))); A.fillStyle = night ? lights[side] : b.c; A.fill(leaf); A.restore();
    }
    A.globalAlpha = 1;
  }

  // ---------- time ----------
  function frame(now) {
    const gap = now - seen; seen = now; if (visible && gap < 400) slow = slow * .96 + (gap > 42 ? .04 : 0); if (slow > .7 && fine === 1) { fine = .7; size(); }      // a graphics card that cannot keep up gets a smaller canvas, once
    if (visible && tex[theme]) {
      const t = now / 1000, age = calm.matches ? 99 : born ? t - born : 0;
      if (now - last >= (age > 9 && now - moved > 900 ? 30 : 14)) {                  // full speed while things grow and move, half speed afterwards
        const dt = Math.min(.1, (now - last) / 1000), k = 1 - Math.exp(-dt * 3.2); last = now; ptr.z += ((ptr.on ? 1 : 0) - ptr.z) * .08; ptr.x += (ptr.tx - ptr.x) * .16; ptr.y += (ptr.ty - ptr.y) * .16; ptr.gx += (ptr.px - ptr.gx) * k; ptr.gy += (ptr.py - ptr.gy) * k;
        paint(calm.matches ? 2 : t, age); if (!calm.matches) drift(dt, t, age);
      }
    }
    if (!calm.matches) requestAnimationFrame(frame);
  }
  let moved = -9e3; const still = () => { if (calm.matches || !gl) { paint(2, 99); if (tex[theme]) { const s = air.width / W; A.setTransform(s, 0, 0, s, 0, 0); A.clearRect(0, 0, W, H); } } };
  addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; const r = box.getBoundingClientRect(); if (r.bottom < 0) return; moved = performance.now(); ptr.tx = (e.clientX - r.left) / r.width * W; ptr.ty = (e.clientY - r.top) / r.height * H; ptr.on = ptr.tx > 0 && ptr.ty > 0 && ptr.tx < W && ptr.ty < H; ptr.px = clamp(e.clientX / innerWidth * 2 - 1, -1, 1); ptr.py = clamp(e.clientY / innerHeight * 2 - 1, -1, 1); }, { passive: true });
  document.addEventListener('pointerleave', () => { ptr.on = 0; });
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(box); new ResizeObserver(() => { size(); still(); }).observe(box);
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost = true; }); cv.addEventListener('webglcontextrestored', () => { buf = null; for (const o of [ready, tex, prog]) for (const k in o) delete o[k]; prepare(theme).then(() => { lost = false; still(); }); });
  // everything starts from the beginning: when day and night change places, and when the figure in the corner is clicked while the picture is in view
  const again = () => { if (calm.matches || !tex[theme]) return; const t = performance.now() / 1000; born = t; last = 0; bits.forEach((b) => birth(b, true)); paint(t, 0); drift(0, t, 0); };
  addEventListener('themechange', async () => {
    theme = themeNow(); if (!tex[theme]) { box.classList.remove('is-on'); try { await prepare(theme); } catch (e) { return fail(e); } box.classList.toggle('is-on', !!gl); }
    again(); still();
  });
  addEventListener('replay', () => { if (visible) again(); });
  size(); bits = Array.from({ length: small ? 30 : 66 }, () => birth({}, true));
  prepare(theme).then(() => { born = performance.now() / 1000 + (theme === 'day' ? .45 : 0); box.classList.add('is-on'); still(); if (!calm.matches) requestAnimationFrame(frame); const other = theme === 'night' ? 'day' : 'night'; (window.requestIdleCallback || ((f) => setTimeout(f, 1500)))(() => prepare(other).catch(() => {})); }).catch(fail);
})();
