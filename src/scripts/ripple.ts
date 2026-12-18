// Hero portrait: on hover a liquid "ripple" brush reveals the chef in his white jacket under the black one.
// Two aligned photos + a decaying pointer trail used as a soft, wobbly mask (WebGL). Desktop with a mouse only.

const host = document.querySelector<HTMLElement>('[data-hero-chef]');
const OK = '(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
if (host && matchMedia(OK).matches) init(host).catch(() => {});

// Brush settings (tuned to feel like the reference: soft, laggy, fluid edge)
const RADIUS = 0.2;       // of the portrait width
const DISSIPATION = 0.035; // how fast the trail fades per frame
const MOMENTUM = 0.18;     // pointer easing (lower = laggier)

async function init(host: HTMLElement) {
  const load = (src: string) => new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
  const [imgA, imgB] = await Promise.all([load(host.dataset.rippleA!), load(host.dataset.rippleB!)]);

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);
  const gl = canvas.getContext('webgl', { premultipliedAlpha: false, alpha: true });
  if (!gl) { canvas.remove(); return; }

  // Trail mask on a small 2D canvas
  const trail = document.createElement('canvas');
  const tctx = trail.getContext('2d')!;

  const vs = `attribute vec2 p; varying vec2 v; void main(){ v = p * .5 + .5; v.y = 1. - v.y; gl_Position = vec4(p, 0., 1.); }`;
  const fs = `precision highp float;
    varying vec2 v; uniform sampler2D A, B, M; uniform vec2 scale, offs; uniform float t, swap;
    float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
      return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
    void main(){
      vec2 uv = v * scale + offs;                       // object-fit: cover, top aligned
      vec2 w = vec2(n(v*7. + t*.35), n(v*7. - t*.3 + 4.)) - .5;
      float m = texture2D(M, v + w * .045).r;           // wobbly edge
      float band = clamp(m * (1. - m) * 4., 0., 1.);    // strongest at the edge of the reveal
      vec2 d = w * band * .03;                          // liquid refraction at the edge
      vec2 ca = vec2(band * .006, 0.);                  // slight red/blue split at the edge
      vec3 a0 = texture2D(A, uv + d * .5).rgb;
      vec3 b0 = texture2D(B, uv + d * .5).rgb;
      vec3 a1 = vec3(texture2D(A, uv + d + ca).r, texture2D(A, uv + d).g, texture2D(A, uv + d - ca).b);
      vec3 b1 = vec3(texture2D(B, uv + d + ca).r, texture2D(B, uv + d).g, texture2D(B, uv + d - ca).b);
      vec3 base = mix(a0, b0, swap);                    // state 1: black shirt, state 2: chef jacket
      vec3 hover = mix(b1, a1, swap);                   // the brush always reveals the other one
      float k = smoothstep(.25, .75, m);
      gl_FragColor = vec4(mix(base, hover, k), 1.);
    }`;
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.remove(); return; }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const tex = (unit: number, src: TexImageSource) => {
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); return t;
  };
  tex(0, imgA); tex(1, imgB);
  const maskTex = tex(2, trail.width ? trail : new ImageData(1, 1));
  const U = (n: string) => gl.getUniformLocation(prog, n);
  gl.uniform1i(U('A'), 0); gl.uniform1i(U('B'), 1); gl.uniform1i(U('M'), 2);

  let W = 0, H = 0;
  const resize = () => {
    const dpr = Math.min(devicePixelRatio, 2);
    W = host.clientWidth; H = host.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    trail.width = 256; trail.height = Math.max(1, Math.round(256 * H / W));
    tctx.fillStyle = '#000'; tctx.fillRect(0, 0, trail.width, trail.height);
    // object-fit: cover, object-position: center top
    const ir = imgA.width / imgA.height, br = W / H;
    const sx = br > ir ? 1 : br / ir, sy = br > ir ? ir / br : 1;
    gl.uniform2f(U('scale'), sx, sy); gl.uniform2f(U('offs'), (1 - sx) / 2, 0);
    draw(0);
  };

  const target = { x: .5, y: .4 }, pos = { x: .5, y: .4 };
  let inside = false, raf = 0, idle = 0, t0 = performance.now();
  const hero = host.closest('section') ?? host;
  hero.addEventListener('pointermove', (e) => {
    const r = host.getBoundingClientRect();
    target.x = (e.clientX - r.left) / r.width; target.y = (e.clientY - r.top) / r.height;
    const was = inside; inside = target.x > -.1 && target.x < 1.1 && target.y > -.05 && target.y < 1.05;
    if (inside && !was) { pos.x = target.x; pos.y = target.y; }
    start();
  });
  hero.addEventListener('pointerleave', () => { inside = false; });

  const stamp = (x: number, y: number, r: number) => {
    const g = tctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(.55, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    tctx.fillStyle = g; tctx.beginPath(); tctx.arc(x, y, r, 0, Math.PI * 2); tctx.fill();
  };

  function draw(now: number) {
    gl.uniform1f(U('t'), (now - t0) / 1000);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, maskTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, trail);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function frame(now: number) {
    // fade the trail
    tctx.globalCompositeOperation = 'source-over';
    tctx.fillStyle = `rgba(0,0,0,${DISSIPATION})`; tctx.fillRect(0, 0, trail.width, trail.height);
    if (inside) {
      const px = pos.x, py = pos.y;
      pos.x += (target.x - pos.x) * MOMENTUM; pos.y += (target.y - pos.y) * MOMENTUM;
      const dist = Math.hypot(pos.x - px, (pos.y - py) * H / W);
      const r = trail.width * RADIUS * (1 + Math.min(dist * 6, .6));
      const steps = Math.max(1, Math.ceil(dist * trail.width / (r * .25)));
      tctx.globalCompositeOperation = 'lighter';
      for (let i = 1; i <= steps; i++) {
        const k = i / steps;
        stamp((px + (pos.x - px) * k) * trail.width, (py + (pos.y - py) * k) * trail.height, r);
      }
      idle = 0;
    } else idle++;
    draw(now);
    raf = idle > 160 ? 0 : requestAnimationFrame(frame); // stop when the trail has faded
  }
  function start() { if (!raf) raf = requestAnimationFrame(frame); }

  let swap = 0;
  addEventListener('hero-swap', (e) => {
    const v = (e as CustomEvent<number>).detail;
    if (v === swap) return;
    swap = v; gl.uniform1f(U('swap'), swap);
    if (!raf) draw(performance.now());
  });

  new ResizeObserver(resize).observe(host);
  resize();
  host.classList.add('ripple-on');
}
