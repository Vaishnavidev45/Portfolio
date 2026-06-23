(function(){
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas.getContext('2d');
  const isSmall = window.innerWidth < 768;
  const PER_VERTEX = isSmall ? 110 : 260; // particles drawn around each of the 16 tesseract vertices

  let W = window.innerWidth, H = window.innerHeight;
  let DPR = Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2);

  function resize(){
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * DPR;
    canvas.height = H * DPR;
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  // tesseract parameters (adapted from the supplied reference scene)
  const SIZE = Math.min(W, H) * 0.16;
  const ROT_SPEED = 0.4;
  const FOCAL = 360; // simple perspective focal length for the 3D-to-2D screen projection

  // 16 vertices of a 4D hypercube
  const V = [];
  for (let x = -1; x <= 1; x += 2)
  for (let y = -1; y <= 1; y += 2)
  for (let z = -1; z <= 1; z += 2)
  for (let w = -1; w <= 1; w += 2)
    V.push([x, y, z, w]);

  // 4D rotation in the XY and ZW planes
  function rot4d(v, a, b){
    const x = v[0], y = v[1], z = v[2], w = v[3];
    const x1 = x * Math.cos(a) - y * Math.sin(a);
    const y1 = x * Math.sin(a) + y * Math.cos(a);
    const z1 = z * Math.cos(b) - w * Math.sin(b);
    const w1 = z * Math.sin(b) + w * Math.cos(b);
    return [x1, y1, z1, w1];
  }

  // 4D → 3D perspective projection
  function project(v){
    const d = 2;
    const k = d / (d - v[3]);
    return [v[0]*k, v[1]*k, v[2]*k];
  }

  const COUNT = V.length * PER_VERTEX;
  // precompute per-particle jitter offsets and which vertex each belongs to
  const particles = [];
  for (let i = 0; i < COUNT; i++){
    const vIdx = i % V.length;
    const seed = i * 12.9898;
    const rawJ = Math.sin(seed) * 43758.5453; const j1 = rawJ - Math.floor(rawJ);
    const rawJ2 = Math.cos(seed * 1.3) * 43758.5453; const j2 = rawJ2 - Math.floor(rawJ2);
    const rawJ3 = Math.sin(seed * 0.7) * 43758.5453; const j3 = rawJ3 - Math.floor(rawJ3);
    particles.push({
      vIdx,
      jx: (j1 - 0.5),
      jy: (j2 - 0.5),
      jz: (j3 - 0.5)
    });
  }

  function hslToRgb(h, s, l){
    h = ((h % 1) + 1) % 1;
    const a = s * Math.min(l, 1 - l);
    function f(n){
      const k = (n + h * 12) % 12;
      const c = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(c * 255);
    }
    return [f(0), f(8), f(4)];
  }

  let start = performance.now();
  function frame(now){
    const time = (now - start) / 1000;

    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter'; // additive-blend glow, no library needed

    const a = time * ROT_SPEED;
    const b = time * ROT_SPEED * 0.7;
    const ay = time * ROT_SPEED * 0.6; // final 3D spin about Y
    const cosAy = Math.cos(ay), sinAy = Math.sin(ay);
    const cx = W / 2, cy = H / 2;

    for (let i = 0; i < COUNT; i++){
      const p = particles[i];
      const v = V[p.vIdx];

      // 4D rotation + projection down to 3D
      const r4 = rot4d(v, a, b);
      let proj = project(r4);

      // normalize so every point sits on a unit sphere before scaling
      const len = Math.sqrt(proj[0]*proj[0] + proj[1]*proj[1] + proj[2]*proj[2]) || 1;
      proj = [proj[0]/len, proj[1]/len, proj[2]/len];

      const pulse = 1 + 0.1 * Math.sin(time * 2 + i);
      let x = proj[0] * SIZE * pulse;
      let y = proj[1] * SIZE * pulse;
      let z = proj[2] * SIZE * pulse;

      // small per-particle jitter so each vertex reads as a cluster, not a single dot
      const jitterAmt = SIZE * 0.14;
      x += p.jx * jitterAmt;
      y += p.jy * jitterAmt;
      z += p.jz * jitterAmt;

      // final smooth 3D spin about Y, matching the reference
      const x1 = x * cosAy - z * sinAy;
      const z1 = x * sinAy + z * cosAy;

      // simple perspective projection to screen space
      const scale = FOCAL / (FOCAL + z1 + SIZE * 1.6);
      const sx = cx + x1 * scale;
      const sy = cy + y * scale;

      const depth = (z1 / SIZE + 1) * 0.5;
      const hue = ((p.vIdx / V.length) + time * 0.05) % 1;
      const lightness = 0.35 + depth * 0.45;
      const [cr, cg, cb] = hslToRgb(hue, 0.9, lightness);

      const radius = (1.1 + depth * 1.6) * scale * (isSmall ? 1.3 : 1.5);
      const alpha = 0.35 + depth * 0.55;

      const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, radius * 3);
      grad.addColorStop(0, `rgba(${cr},${cg},${cb},${alpha})`);
      grad.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(sx, sy, radius * 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalCompositeOperation = 'source-over';
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
