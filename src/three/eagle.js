/* The logo as a 3D object.
   Every feather group from data/logo.js is extruded and hung on its own pivot,
   so the eagle can assemble, beat its wings, look at the cursor, wink, and come
   apart again as the hero scrolls away. Loaded lazily by Hero.jsx. */
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { eagleParts, INK, GREEN } from '../data/logo.js';

const CX = 522;
const CY = 462;
const UNIT = 100; // logo units per world unit
const EAGLE_HEIGHT = 9;

/* pivot: logo-space joint the group turns around. z: resting depth.
   from / spin: where the group flies in from and how it is turned there.
   beat: how far it travels on a wingbeat. order: assembly sequence. */
const GROUPS = {
  body: { pivot: [570, 480], z: 0.25, from: [1, -1.5, 7], spin: [0.6, 1.2, 0.3], beat: 0, order: 0 },
  tail: { pivot: [510, 590], z: -0.1, from: [-2, -7, 3], spin: [1.4, 0.4, -0.7], beat: -0.05, order: 1 },
  wing3: { pivot: [600, 400], z: 0.05, from: [-2, -4, 6], spin: [0.5, -1.5, 0.9], beat: 0.05, order: 2 },
  wing2: { pivot: [585, 350], z: -0.2, from: [-2.5, 5, 5], spin: [-0.6, -1.7, 0.8], beat: 0.09, order: 3 },
  wing1: { pivot: [565, 270], z: -0.45, from: [-1, 7, 4], spin: [-1.2, -1.2, 0.9], beat: 0.14, order: 4 },
  head: { pivot: [640, 330], z: 0.42, from: [6, 5, 5], spin: [0.8, 1.6, -0.8], beat: 0, order: 5 },
  ball: { pivot: [640, 645], z: 0.3, from: [7, -6, 4], spin: [2, 2, 1.5], beat: 0, order: 6 },
};

const EYE = [728, 485];
const loader = new SVGLoader();
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
// Overshoots slightly: feathers snap into place rather than drift to a stop.
const settle = (t) => 1 + 2.1 * (t - 1) ** 3 + 1.1 * (t - 1) ** 2;

function geometryFor(d, [px, py], depth, bevel) {
  const toLocal = (p) => new THREE.Vector2((p.x - px) / UNIT, -(p.y - py) / UNIT);
  const { paths } = loader.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`);
  const shapes = paths.flatMap((p) => SVGLoader.createShapes(p)).map((s) => {
    const { shape, holes } = s.extractPoints(3);
    const out = new THREE.Shape(shape.map(toLocal));
    out.holes = holes.map((h) => new THREE.Path(h.map(toLocal)));
    return out;
  });
  return new THREE.ExtrudeGeometry(shapes, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.4,
    bevelOffset: -bevel * 0.4,
    bevelSegments: 2,
  });
}

/**
 * @param canvas full-hero canvas, so scattered feathers are never cropped
 * @param perch  element whose box says where the assembled eagle should sit
 * @param onReady called once shaders are compiled; return true to skip the
 *                entrance and start with the eagle already assembled
 */
export function createEagle(canvas, perch, onReady) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  // Plain lights and Phong shading on purpose: an environment map looked much the
  // same here and cost slow phones seconds of startup.
  const fill = new THREE.HemisphereLight(0xffffff, 0xb9cdc6, 1.75);
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(4, 7, 9);
  const rim = new THREE.DirectionalLight(GREEN, 2.4);
  rim.position.set(-8, -3, 3);
  scene.add(fill, key, rim);

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  camera.position.z = 24;

  const eagle = new THREE.Group();
  scene.add(eagle);

  const inkMat = new THREE.MeshPhongMaterial({ color: INK, specular: 0x3d4f52, shininess: 28 });
  const greens = [];
  const groups = {};
  let eye;

  for (const [name, def] of Object.entries(GROUPS)) {
    const g = new THREE.Group();
    g.userData.home = new THREE.Vector3((def.pivot[0] - CX) / UNIT, -(def.pivot[1] - CY) / UNIT, def.z);
    groups[name] = g;
    eagle.add(g);
  }

  for (const part of eagleParts) {
    const isEye = part.g === 'eye';
    const owner = isEye ? 'head' : part.g;
    const pivot = isEye ? EYE : GROUPS[owner].pivot;
    const green = part.tone === 'green';
    const geo = geometryFor(part.d, pivot, green ? 0.26 : 0.22, green ? 0.03 : 0.05);
    let mat = inkMat;
    if (green) {
      mat = new THREE.MeshPhongMaterial({
        color: GREEN, specular: 0x0a3324, shininess: 20, emissive: GREEN, emissiveIntensity: 0.12,
      });
      greens.push({ mat, delay: Math.hypot(part.cx - EYE[0], part.cy - EYE[1]) / 900 });
    }
    const mesh = new THREE.Mesh(geo, mat);
    if (isEye) {
      eye = mesh;
      const p = GROUPS.head.pivot;
      mesh.position.set((EYE[0] - p[0]) / UNIT, -(EYE[1] - p[1]) / UNIT, 0.04);
    }
    groups[owner].add(mesh);
  }

  /* --- layout: put the eagle on its perch, whatever the breakpoint --- */
  let restX = 0;
  let restY = 0;
  let stacked = false; // phone layout: the copy sits below the eagle, not beside it
  function resize() {
    const box = canvas.parentElement.getBoundingClientRect();
    const p = perch.getBoundingClientRect();
    stacked = perch.nextElementSibling.getBoundingClientRect().top >= p.bottom - 1;
    renderer.setSize(box.width, box.height, false);
    camera.aspect = box.width / box.height;
    camera.updateProjectionMatrix();
    const worldH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const perPx = worldH / box.height;
    restX = (p.left + p.width / 2 - box.left - box.width / 2) * perPx;
    restY = -(p.top + p.height / 2 - box.top - box.height / 2) * perPx;
    eagle.scale.setScalar((p.height * perPx) / EAGLE_HEIGHT);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement);
  // The copy too: when the web font lands it reflows and moves the perch.
  for (const el of perch.parentElement.children) ro.observe(el);
  resize();

  let visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(canvas);

  const aim = { x: 0, y: 0 };
  const look = { x: 0, y: 0 };
  const onPointer = (e) => {
    const p = perch.getBoundingClientRect();
    aim.x = THREE.MathUtils.clamp((e.clientX - p.left - p.width * 0.7) / window.innerWidth, -1, 1);
    aim.y = THREE.MathUtils.clamp((e.clientY - p.top - p.height / 2) / window.innerHeight, -1, 1);
  };
  window.addEventListener('pointermove', onPointer, { passive: true });

  let time = 0;
  let last = performance.now();
  let winkAt = 2.5; // first wink lands just after the last feather does
  let flapAt = -10;
  let scatter = 0;
  let frame = 0;
  let drawn = 0;
  let slow = 0;

  function tick(now) {
    frame = requestAnimationFrame(tick);
    // Capped only against tab switches. A slow phone should drop frames, not
    // play the entrance in slow motion.
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    if (!visible || document.hidden) return;
    time += dt;

    // Struggling after the first second's shader compiles: trade sharpness for speed.
    drawn += 1;
    if (drawn > 15 && dt > 0.04) slow += 1;
    if (slow === 20 && renderer.getPixelRatio() > 1) {
      renderer.setPixelRatio(1);
      resize();
    }

    const ease = 1 - Math.exp(-dt * 6);
    look.x += (aim.x - look.x) * ease;
    look.y += (aim.y - look.y) * ease;

    const heroH = canvas.clientHeight || 1;
    scatter += (smooth(0.12, 1, window.scrollY / heroH) - scatter) * (1 - Math.exp(-dt * 9));

    const flapT = time - flapAt;
    const flap = flapT < 1.4 ? Math.sin(flapT * 9) * Math.exp(-flapT * 2.6) * 2.6 : 0;
    const breath = Math.sin(time * 1.5) * 0.45 + flap;

    for (const [name, def] of Object.entries(GROUPS)) {
      const g = groups[name];
      const t = clamp01((time - 0.15 - def.order * 0.13) / 1.15);
      const away = 1 - settle(t) + scatter * 0.85;
      const { home } = g.userData;
      // Stacked, everything arrives from above so no feather crosses the headline.
      const fromY = stacked ? Math.abs(def.from[1]) + 2 : def.from[1];
      g.position.set(home.x + def.from[0] * away, home.y + fromY * away, home.z + def.from[2] * away);
      g.rotation.set(
        def.spin[0] * away,
        def.spin[1] * away + breath * def.beat * 1.6,
        def.spin[2] * away - breath * def.beat * 0.55
      );
    }
    groups.head.rotation.y += look.x * 0.45;
    groups.head.rotation.z -= look.y * 0.16;
    groups.ball.rotation.z += Math.sin(time * 0.7) * 0.06;

    const w = time - winkAt;
    const lid = w > 0 && w < 0.5 ? smooth(0, 0.09, w) * (1 - smooth(0.24, 0.42, w)) : 0;
    eye.scale.y = 1 - lid * 0.94;
    groups.head.rotation.z -= lid * 0.07;
    // The wink runs out from the eye through every green feather.
    for (const g of greens) {
      const s = w - 0.12 - g.delay;
      g.mat.emissiveIntensity = 0.12 + (s > 0 ? Math.exp(-s * 4.5) * Math.min(1, s * 14) * 1.3 : 0);
    }
    if (w > 7) winkAt = time;

    eagle.position.set(restX, restY + Math.sin(time * 1.5) * 0.06 + scatter * 2, 0);
    eagle.rotation.set(look.y * 0.16, look.x * 0.42 - 0.06, 0);
    renderer.render(scene, camera);
  }
  let disposed = false;
  renderer.compileAsync(scene, camera).then(() => {
    if (disposed) return;
    if (onReady()) time = 2.1; // just past the last feather's landing
    last = performance.now();
    frame = requestAnimationFrame(tick);
  });

  return {
    wink() {
      winkAt = time;
      flapAt = time;
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointer);
      ro.disconnect();
      io.disconnect();
      scene.traverse((o) => o.geometry?.dispose());
      inkMat.dispose();
      greens.forEach((g) => g.mat.dispose());
      renderer.dispose();
    },
  };
}
