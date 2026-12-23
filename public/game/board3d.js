/* PLT Logic – bàn cờ 3D phong cách Stylized (Three.js) */
import * as T from './three.module.min.js';

const INK = 0x2a1f4d;
const GRAD = (() => { const d = new Uint8Array([80, 80, 80, 255, 170, 170, 170, 255, 255, 255, 255, 255]); const t = new T.DataTexture(d, 3, 1, T.RGBAFormat); t.minFilter = t.magFilter = T.NearestFilter; t.needsUpdate = true; return t })();
const toon = (c, o = {}) => new T.MeshToonMaterial({ color: c, gradientMap: GRAD, ...o });
const isDark = () => document.documentElement.classList.contains('dark');
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;

/* viền mực: đẩy đỉnh theo pháp tuyến, vẽ mặt sau */
function inkMat(w) {
  const m = new T.MeshBasicMaterial({ color: INK, side: T.BackSide });
  m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + normal * ${w.toFixed(4)};`) };
  return m;
}
function part(geo, mat, w = .028, shadow = true) {
  const g = new T.Group(), m = new T.Mesh(geo, mat);
  m.castShadow = shadow; g.add(m);
  if (w) g.add(new T.Mesh(geo, inkMat(w)));
  return g;
}
function rrShape(w, r) { const s = new T.Shape(), h = w / 2; s.moveTo(-h + r, -h); s.lineTo(h - r, -h); s.quadraticCurveTo(h, -h, h, -h + r); s.lineTo(h, h - r); s.quadraticCurveTo(h, h, h - r, h); s.lineTo(-h + r, h); s.quadraticCurveTo(-h, h, -h, h - r); s.lineTo(-h, -h + r); s.quadraticCurveTo(-h, -h, -h + r, -h); return s }

/* ---------- quân cờ ---------- */
const HEAD = 'M13 31C13 27 15 25 17 22.5C14 22.5 10.5 21.5 9.5 19.5C8.6 17.6 9.6 15.4 12 14.6L16.5 13C17.5 9.5 19.5 7 22 6L23 2.5L25.5 6.2C30.5 8 33 13 33 19.5C33 24.5 31 27.5 29.5 31Z';
function pathShape(d, sc) {
  const s = new T.Shape(), tk = d.match(/[MCLZ]|-?[\d.]+/g); let i = 0, c = '';
  const P = () => { const x = (+tk[i++] - 21) * sc, y = (31 - +tk[i++]) * sc; return [x, y] };
  while (i < tk.length) {
    if (/[MCLZ]/.test(tk[i])) c = tk[i++];
    if (c === 'M') s.moveTo(...P()); else if (c === 'L') s.lineTo(...P());
    else if (c === 'C') { const a = P(), b = P(), e = P(); s.bezierCurveTo(...a, ...b, ...e) } else if (c === 'Z') { s.closePath(); i++ }
  }
  return s;
}
let HORSE_GEO = null, PED_GEO = null;
function horse(color) {
  const sc = .03;
  if (!HORSE_GEO) {
    HORSE_GEO = new T.ExtrudeGeometry(pathShape(HEAD, sc), { depth: .2, bevelEnabled: true, bevelThickness: .06, bevelSize: .045, bevelSegments: 3, curveSegments: 12 });
    HORSE_GEO.translate(0, 0, -.1); HORSE_GEO.computeVertexNormals();
    PED_GEO = new T.LatheGeometry([[0, 0], [.4, 0], [.42, .05], [.38, .12], [.3, .16], [.27, .22], [0, .22]].map(([x, y]) => new T.Vector2(x, y)), 28);
  }
  const g = new T.Group(), col = new T.Color(color);
  const ped = part(PED_GEO, toon(col.clone().lerp(new T.Color('#ffffff'), .55)), .022); g.add(ped);
  const band = new T.Mesh(new T.TorusGeometry(.33, .035, 8, 28), toon(col)); band.rotation.x = Math.PI / 2; band.position.y = .14; g.add(band);
  const head = part(HORSE_GEO, toon(col, { emissive: col, emissiveIntensity: .08 }), .024); head.position.y = .2; g.add(head);
  const eyeW = new T.MeshBasicMaterial({ color: 0xffffff }), eyeB = new T.MeshBasicMaterial({ color: 0x1a1030 });
  for (const z of [-1, 1]) {
    const e = new T.Mesh(new T.SphereGeometry(.055, 12, 10), eyeW); e.position.set(-.02, .2 + .55, z * .16); e.scale.z = .5; g.add(e);
    const p = new T.Mesh(new T.SphereGeometry(.032, 10, 8), eyeB); p.position.set(-.04, .2 + .55, z * .185); p.scale.z = .5; g.add(p);
  }
  return g;
}
let TOK = null;
function nonLa(color) {
  if (!TOK) TOK = {
    body: new T.LatheGeometry([[0, 0], [.3, 0], [.32, .05], [.24, .16], [.16, .36], [.18, .42], [0, .44]].map(([x, y]) => new T.Vector2(x, y)), 24),
    head: new T.SphereGeometry(.17, 20, 16),
    hat: new T.ConeGeometry(.36, .2, 28, 1), eye: new T.SphereGeometry(.028, 8, 6), cheek: new T.SphereGeometry(.035, 8, 6)
  };
  const g = new T.Group(), col = new T.Color(color);
  g.add(part(TOK.body, toon(col, { emissive: col, emissiveIntensity: .06 }), .022));
  const h = part(TOK.head, toon(0xffdcbc), .02); h.position.y = .58; g.add(h);
  const hat = part(TOK.hat, toon(0xf3cf7a), .02); hat.position.y = .76; g.add(hat);
  const rim = new T.Mesh(new T.TorusGeometry(.25, .018, 6, 24), toon(col)); rim.rotation.x = Math.PI / 2; rim.position.y = .71; g.add(rim);
  const k = new T.MeshBasicMaterial({ color: 0x24140c }), pk = new T.MeshBasicMaterial({ color: 0xff8fab });
  for (const x of [-1, 1]) {
    const e = new T.Mesh(TOK.eye, k); e.position.set(x * .06, .6, .15); g.add(e);
    const c = new T.Mesh(TOK.cheek, pk); c.position.set(x * .11, .54, .12); c.scale.z = .4; g.add(c);
  }
  return g;
}

/* ---------- khung cảnh chung ---------- */
function base(host, o) {
  const BS = o.size, r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); r.outputColorSpace = T.SRGBColorSpace;
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
  const cv = r.domElement; cv.className = 'g3'; host.appendChild(cv);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 300);
  const hemi = new T.HemisphereLight(0xffffff, 0x8f98d0, 1.7); scene.add(hemi);
  const sun = new T.DirectionalLight(0xfff1dc, 2.3); sun.position.set(-BS * .45, BS * 1.3, BS * .6); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); const sc = sun.shadow.camera; sc.left = sc.bottom = -BS * .8; sc.right = sc.top = BS * .8; sc.near = 1; sc.far = BS * 4; sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; scene.add(sun);
  const rimL = new T.DirectionalLight(0xbfe3ff, .9); rimL.position.set(BS, BS * .5, -BS); scene.add(rimL);
  const gnd = new T.Mesh(new T.PlaneGeometry(BS * 4, BS * 4), new T.ShadowMaterial({ opacity: .2 })); gnd.rotation.x = -Math.PI / 2; gnd.position.y = -.72; gnd.receiveShadow = true; scene.add(gnd);
  const W = BS + o.rim * 2, slabMat = toon(o.slab);
  const slabG = new T.ExtrudeGeometry(rrShape(W - .3, .9), { depth: .4, bevelEnabled: true, bevelThickness: .15, bevelSize: .15, bevelSegments: 4, curveSegments: 10 });
  const slab = new T.Mesh(slabG, slabMat); slab.rotation.x = -Math.PI / 2; slab.position.y = -.56; slab.receiveShadow = slab.castShadow = true; scene.add(slab);
  const slabInk = new T.Mesh(slabG, inkMat(.04)); slabInk.rotation.x = -Math.PI / 2; slabInk.position.y = -.56; scene.add(slabInk);
  const tex = new T.CanvasTexture(o.canvas); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = r.capabilities.getMaxAnisotropy(); tex.generateMipmaps = true;
  const top = new T.Mesh(new T.PlaneGeometry(BS, BS), new T.MeshLambertMaterial({ map: tex, transparent: true, alphaTest: .02 })); top.rotation.x = -Math.PI / 2; top.position.y = .002; top.receiveShadow = true; scene.add(top);
  const pieces = new T.Group(); scene.add(pieces);
  const st = { yaw: o.yaw || 0, pitch: o.pitch, yaw0: o.yaw || 0, w: 0, h: 0, dirty: true };
  const fitPts = []; const e = W / 2 + .1;
  for (const [x, z] of [[-e, -e], [e, -e], [e, e], [-e, e]]) for (const y of [-.72, 0, o.tall || .9]) fitPts.push(new T.Vector3(x * (y > .5 ? .86 : 1), y, z * (y > .5 ? .86 : 1)));
  const v = new T.Vector3();
  function fit() {
    const R = BS * 2.6, p = st.pitch;
    cam.aspect = st.w / st.h; cam.position.set(Math.sin(p) * Math.sin(st.yaw) * R, Math.cos(p) * R, Math.sin(p) * Math.cos(st.yaw) * R);
    cam.lookAt(0, 0, 0); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
    for (const q of fitPts) { v.copy(q).project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y) }
    const pad = o.pad || .03, s = (1 - pad) / Math.max((x1 - x0) / 2, (y1 - y0) / 2), m = cam.projectionMatrix.elements;
    m[0] *= s; m[5] *= s; m[8] += (x0 + x1) / 2 * s; m[9] += (y0 + y1) / 2 * s;
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); st.dirty = true;
    o.onFit && o.onFit();
  }
  function size() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; if (w !== st.w || h !== st.h) { st.w = w; st.h = h; r.setSize(w, h, false); fit() } }
  const ro = new ResizeObserver(size); ro.observe(host);
  let darkWas = null;
  function theme() { const d = isDark(); if (d === darkWas) return; darkWas = d; slabMat.color.set(d ? o.slabDark : o.slab); hemi.color.set(d ? 0xc7c2ff : 0xffffff); hemi.groundColor.set(d ? 0x262060 : 0x8f98d0); hemi.intensity = d ? 1.3 : 1.7; sun.intensity = d ? 1.7 : 2.3; gnd.material.opacity = d ? .35 : .2 }
  /* screen <-> world */
  const toWorld = (u, w) => [(u - .5) * BS, (w - .5) * BS];
  const project = (x, y, z) => { v.set(x, y, z).project(cam); return [(v.x + 1) / 2 * st.w, (1 - v.y) / 2 * st.h] };
  return { r, cv, scene, cam, pieces, tex, top, st, fit, size, theme, toWorld, project, BS, ro };
}

/* quân cờ đi theo vị trí của phần tử DOM ẩn */
function follower(B, box, sel, make, opt = {}) {
  const map = new Map(), hitGeo = new T.CylinderGeometry(.55, .55, 1.4, 10), hitMat = new T.MeshBasicMaterial({ visible: false });
  const ringGeo = new T.RingGeometry(.4, .52, 32);
  function add(el) {
    const c = el.style.getPropertyValue('--c') || '#888', g = new T.Group(), m = make(c, el);
    const hit = new T.Mesh(hitGeo, hitMat); hit.position.y = .6; hit.userData.el = el; g.add(m, hit);
    const ring = new T.Mesh(ringGeo, new T.MeshBasicMaterial({ color: opt.ringCol ? opt.ringCol(c) : 0xffffff, transparent: true, opacity: .9, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.y = .03; ring.visible = false; g.add(ring);
    B.pieces.add(g);
    const p = { g, m, hit, ring, el, x: 0, z: 0, fx: 0, fz: 0, tx: NaN, tz: NaN, t0: 0, dur: 1, h: 0, yaw: opt.yaw0 ? opt.yaw0(el) : 0, tyaw: 0, land: -1 };
    p.tyaw = p.yaw; map.set(el, p); return p;
  }
  function tick(now) {
    for (const el of box.querySelectorAll(sel)) if (!map.has(el)) add(el);
    let moving = false;
    for (const [el, p] of map) {
      if (!el.isConnected) { B.pieces.remove(p.g); map.delete(el); continue }
      const u = parseFloat(el.style.left) / 100, w = parseFloat(el.style.top) / 100; if (isNaN(u) || isNaN(w)) { p.g.visible = false; continue }
      p.g.visible = true; const [tx, tz] = B.toWorld(u, w);
      if (isNaN(p.tx)) { p.x = p.fx = p.tx = tx; p.z = p.fz = p.tz = tz; p.t0 = now - 1e4 }
      else if (Math.abs(tx - p.tx) + Math.abs(tz - p.tz) > 1e-3) {
        p.fx = p.x; p.fz = p.z; p.tx = tx; p.tz = tz; p.t0 = now; const d = Math.hypot(tx - p.fx, tz - p.fz);
        p.dur = 120 + 55 * Math.min(d, 4); p.h = d < .5 ? .12 : Math.min(.35 + d * .14, 1.1);
        if (opt.face && d > .2) p.tyaw = Math.atan2(tz - p.fz, -(tx - p.fx));
      }
      const k = Math.min(1, (now - p.t0) / p.dur), e = ease(k);
      p.x = lerp(p.fx, p.tx, e); p.z = lerp(p.fz, p.tz, e);
      let y = Math.sin(Math.PI * k) * p.h, sy = 1;
      if (k < 1) { moving = true; p.land = now } else if (now - p.land < 180) { const q = (now - p.land) / 180; sy = 1 - Math.sin(Math.PI * q) * .18; moving = true }
      const hot = el.classList.contains(opt.hot || 'mv');
      if (hot && k >= 1) { y += (Math.sin(now / 160) * .5 + .5) * .16; moving = true }
      let dy = p.tyaw - p.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); if (Math.abs(dy) > .01) { p.yaw += dy * .18; moving = true }
      p.g.position.set(p.x, 0, p.z); p.m.position.y = y; p.m.rotation.y = p.yaw; p.m.scale.set(1 + (1 - sy) * .6, sy, 1 + (1 - sy) * .6);
      p.ring.visible = hot; if (hot) { const s = 1 + Math.sin(now / 160) * .12; p.ring.scale.set(s, s, s); p.ring.material.opacity = .55 + Math.sin(now / 160) * .35 }
    }
    return moving;
  }
  function rectOf(el) {
    const p = map.get(el); if (!p) return null; const [x, y] = B.project(p.x, .5, p.z), b = B.cv.getBoundingClientRect();
    return { left: b.left + x - 15, top: b.top + y - 15, width: 30, height: 30 };
  }
  return { tick, rectOf, hits: () => [...map.values()].filter(p => p.g.visible).map(p => p.hit) };
}

/* điều khiển chạm: chạm = chọn, kéo ngang = xoay bàn (nếu cho phép) */
function input(B, F, o) {
  const ray = new T.Raycaster(), nd = new T.Vector2(); let d = null, lastTap = 0;
  const cv = B.cv; cv.style.touchAction = o.orbit ? 'pan-y' : 'auto';
  const ndc = ev => { const b = cv.getBoundingClientRect(); nd.set((ev.clientX - b.left) / b.width * 2 - 1, -(ev.clientY - b.top) / b.height * 2 + 1); ray.setFromCamera(nd, B.cam) };
  cv.addEventListener('pointerdown', ev => { d = { x: ev.clientX, y: ev.clientY, yaw: B.st.yaw, pitch: B.st.pitch, drag: false, id: ev.pointerId } });
  cv.addEventListener('pointermove', ev => {
    if (!d || !o.orbit) return; const dx = ev.clientX - d.x, dy = ev.clientY - d.y;
    if (!d.drag && Math.hypot(dx, dy) > 8) { d.drag = true; try { cv.setPointerCapture(d.id) } catch (e) { } }
    if (d.drag) { B.st.yaw = d.yaw - dx * .009; if (ev.pointerType === 'mouse') B.st.pitch = Math.max(.22, Math.min(1.0, d.pitch - dy * .006)); B.fit() }
  });
  const end = ev => {
    if (!d) return; const was = d; d = null; if (was.drag) return;
    ndc(ev); const h = ray.intersectObjects(F.hits(), false)[0];
    if (h) { h.object.userData.el.click(); return }
    const t = ray.intersectObject(B.top, false)[0];
    if (t && o.onTap) { const u = t.uv; o.onTap(u.x, 1 - u.y); return }
    const now = performance.now(); if (o.orbit && now - lastTap < 350) { o.reset && o.reset() } lastTap = now;
  };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', () => { d = null });
}

function loop(B, F, extra) {
  let raf = 0, alive = true;
  function frame(now) {
    if (!alive) return; raf = requestAnimationFrame(frame);
    if (document.hidden || !B.cv.isConnected || !B.cv.offsetParent) return;
    B.size(); B.theme();
    let mv = F.tick(now); if (extra) mv = extra(now) || mv;
    if (mv || B.st.dirty) { B.r.render(B.scene, B.cam); B.st.dirty = false }
  }
  raf = requestAnimationFrame(frame);
  return () => { alive = false; cancelAnimationFrame(raf) };
}

/* ================= CỜ CÁ NGỰA ================= */
export function ludo(host, { canvas, pieces }) {
  const B = base(host, { size: 15, rim: .45, canvas, slab: 0xffd9a8, slabDark: 0x3a3290, pitch: .62, tall: 1.2 });
  const F = follower(B, pieces, '.lpiece', c => horse(c), { face: true, yaw0: el => [-Math.PI / 4 * 3, -Math.PI / 4, Math.PI / 4, Math.PI / 4 * 3][+el.dataset.p] || 0, ringCol: () => 0xffffff });
  let anim = null;
  const reset = () => { anim = { f: B.st.yaw, t: Math.round(B.st.yaw / (Math.PI * 2)) * Math.PI * 2, fp: B.st.pitch, tp: .62, t0: performance.now() } };
  input(B, F, { orbit: true, reset });
  const stop = loop(B, F, now => { if (!anim) return false; const k = Math.min(1, (now - anim.t0) / 500), e = ease(k); B.st.yaw = lerp(anim.f, anim.t, e); B.st.pitch = lerp(anim.fp, anim.tp, e); B.fit(); if (k >= 1) anim = null; return true });
  return { tex() { B.tex.needsUpdate = true; B.st.dirty = true }, rectOf: F.rectOf, reset, dispose() { stop(); B.ro.disconnect(); B.r.dispose(); B.cv.remove() } };
}

/* ================= TỈ PHÚ VIỆT ================= */
export function tiphu(host, { canvas, tokens, rect, onTile, onFit }) {
  const B = base(host, { size: 12.1, rim: .3, canvas, slab: 0x7fd3a8, slabDark: 0x2c2878, pitch: .54, tall: .95, pad: .02, onFit: () => onFit && onFit(api) });
  const F = follower(B, tokens, '.tk', c => { const g = nonLa(c); g.scale.setScalar(1.25); return g }, { hot: 'cur', ringCol: c => new T.Color(c) });
  input(B, F, { orbit: false, onTap: (u, w) => onTile && onTile(u, w) });
  /* nhà & khách sạn */
  const HG = { box: new T.BoxGeometry(.2, .16, .2), roof: new T.ConeGeometry(.17, .14, 4), hbox: new T.BoxGeometry(.46, .24, .26), hroof: new T.BoxGeometry(.5, .06, .3) };
  const greenM = toon(0x34d17a), roofM = toon(0xe8573b), redM = toon(0xef4444), hroofM = toon(0xffd34d);
  const houses = new T.Group(); B.scene.add(houses); const built = new Map();
  function mkHouse(hotel) {
    const g = new T.Group();
    if (hotel) { const b = part(HG.hbox, redM, .016); b.position.y = .12; const r = part(HG.hroof, hroofM, .014); r.position.y = .27; g.add(b, r) }
    else { const b = part(HG.box, greenM, .014); b.position.y = .08; const r = part(HG.roof, roofM, .014); r.position.y = .23; r.rotation.y = Math.PI / 4; g.add(b, r) }
    return g;
  }
  /* khung sáng ô đang mua */
  const hlM = new T.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: .8, depthWrite: false });
  const hl = new T.Mesh(new T.RingGeometry(.47, .5, 4, 1), hlM); hl.rotation.x = -Math.PI / 2; hl.rotation.z = Math.PI / 4; hl.position.y = .02; hl.visible = false; B.scene.add(hl);
  let born = [];
  function sync({ hs, hl: hi }) {
    hs.forEach((n, i) => {
      const key = i, cur = built.get(key) || { n: 0, g: null }; if (cur.n === n) return;
      if (cur.g) houses.remove(cur.g); const g = new T.Group();
      if (n > 0) {
        const R = rect(i), [x0, z0] = B.toWorld(R.u0, R.v0), [x1, z1] = B.toWorld(R.u1, R.v1), cnt = n === 5 ? 1 : n;
        for (let k = 0; k < cnt; k++) {
          const hm = mkHouse(n === 5), t = (k + .5) / cnt;
          if (R.side === 'B' || R.side === 'T') { const z = R.side === 'B' ? z0 + (z1 - z0) * .11 : z1 - (z1 - z0) * .11; hm.position.set(lerp(x0, x1, t * .9 + .05), 0, z) }
          else { const x = R.side === 'L' ? x1 - (x1 - x0) * .1 : x0 + (x1 - x0) * .1; hm.position.set(x, 0, lerp(z0, z1, t * .9 + .05)); hm.rotation.y = Math.PI / 2 }
          if (n > cur.n) born.push({ m: hm, t0: performance.now() + k * 60 });
          g.add(hm);
        }
      }
      houses.add(g); built.set(key, { n, g });
    });
    if (hi >= 0) { const R = rect(hi), [x0, z0] = B.toWorld(R.u0, R.v0), [x1, z1] = B.toWorld(R.u1, R.v1); hl.position.x = (x0 + x1) / 2; hl.position.z = (z0 + z1) / 2; hl.scale.set((x1 - x0) * 1.42, (z1 - z0) * 1.42, 1); hl.visible = true }
    else hl.visible = false;
    B.st.dirty = true;
  }
  const stop = loop(B, F, now => {
    let mv = false;
    if (hl.visible) { hlM.opacity = .5 + Math.sin(now / 180) * .4; mv = true }
    born = born.filter(b => { const k = (now - b.t0) / 380; if (k < 0) { b.m.scale.setScalar(.001); return true } const s = k >= 1 ? 1 : 1 + Math.sin(k * Math.PI) * .35 * (1 - k) - (1 - k) * (1 - k) * .9; b.m.scale.setScalar(Math.max(.001, k >= 1 ? 1 : s)); mv = true; return k < 1 });
    return mv;
  });
  const api = {
    tex() { B.tex.needsUpdate = true; B.st.dirty = true }, sync, rectOf: F.rectOf,
    inner(u0, v0, u1, v1) { /* hình chữ nhật lớn nhất nằm gọn trong vùng giữa (px trong host) */
      const [a, b] = B.toWorld(u0, v0), [c, d] = B.toWorld(u1, v1);
      const tl = B.project(a, 0, b), tr = B.project(c, 0, b), br = B.project(c, 0, d), bl = B.project(a, 0, d);
      return { left: Math.max(tl[0], bl[0]), right: Math.min(tr[0], br[0]), top: Math.max(tl[1], tr[1]), bottom: Math.min(bl[1], br[1]) };
    },
    dispose() { stop(); B.ro.disconnect(); B.r.dispose(); B.cv.remove() }
  };
  return api;
}
