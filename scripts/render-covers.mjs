#!/usr/bin/env node
// Renders article cover images from cover scenes (see scripts/lib/cover-scene.mjs).
//
// Each article can have a scene at src/content/posts/scenes/<slug>.json that
// describes a small SketchUp-style model of what the article is about. This
// script draws it the way SketchUp's default style does (sky, ground, black
// edges, red/green/blue axes, sun shadows) with three.js in headless Chromium,
// saves a 1600x900 JPEG to src/content/posts/images/<slug>.jpg and points the
// post's `cover` at it.
//
// Usage:
//   node scripts/render-covers.mjs              render scenes for posts with no cover or a stock photo
//   node scripts/render-covers.mjs --all        also redraw covers that are already renders
//   node scripts/render-covers.mjs --slug a,b   only these posts (replaces whatever cover they have)
//   node scripts/render-covers.mjs --out dir    write images to dir, leave posts alone (previews)
//
// Needs a Chromium for Playwright (`npx playwright install chromium`), or set
// CHROMIUM_PATH to an existing Chrome/Chromium binary.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { chromium } from 'playwright';
import { validateScene } from './lib/cover-scene.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const POSTS_DIR = path.join(root, 'src/content/posts');
const SCENES_DIR = path.join(POSTS_DIR, 'scenes');
const IMAGES_DIR = path.join(POSTS_DIR, 'images');
const THREE_DIR = path.join(root, 'node_modules/three');
const W = 800;
const H = 450;
const SCALE = 2; // → 1600x900

const arg = (name) => {
  const i = process.argv.indexOf(name);
  return i > -1 ? process.argv[i + 1] : undefined;
};
const all = process.argv.includes('--all');
const only = arg('--slug')?.split(',').map((s) => s.trim()).filter(Boolean);
const outDir = arg('--out') ? path.resolve(arg('--out')) : null;

function readPost(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`No front matter in ${path.basename(file)}`);
  return { data: YAML.parse(m[1]), body: m[2] };
}

function writePost(file, data, body) {
  fs.writeFileSync(file, `---\n${YAML.stringify(data, { lineWidth: 0 }).trim()}\n---\n${body}`);
}

// --- Browser side -----------------------------------------------------------
// Runs in the page. Builds the scene in Z-up inches inside a group that is
// rotated to three.js's Y-up world, frames the camera, renders once.
const PAGE = /* html */ `<!doctype html><html><head><meta charset="utf-8">
<style>html,body{margin:0;background:#fff}canvas{display:block}</style>
<script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script>
</head><body><script type="module">
import * as THREE from 'three';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';

const W = ${W}, H = ${H};
const SKY_TOP = '#a9c8e6', SKY_HORIZON = '#e8f0f6', GROUND = '#d4d6cb';
const SELECT = '#1f5cff';
const DEFAULT_FACE = '#f4f4f0';

window.renderScene = (spec) => {
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(${SCALE});
  renderer.setSize(W, H);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = spec.shadows;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  document.body.appendChild(renderer.domElement);
  const res = new THREE.Vector2(W * ${SCALE}, H * ${SCALE});

  const scene = new THREE.Scene();
  const model = new THREE.Group();
  model.rotation.x = -Math.PI / 2; // Z-up → Y-up
  scene.add(model);

  const lineMat = (color, width = 1, dashed = false) =>
    new LineMaterial({ color, linewidth: width * ${SCALE}, resolution: res, dashed, dashSize: 6, gapSize: 4, worldUnits: false });

  const faceMat = (o) => new THREE.MeshLambertMaterial({
    color: o.color || DEFAULT_FACE,
    side: THREE.DoubleSide,
    transparent: (o.opacity ?? 1) < 1,
    opacity: o.opacity ?? 1,
    depthWrite: (o.opacity ?? 1) >= 1,
    polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
  });

  function geometryFor(o) {
    switch (o.type) {
      case 'box': {
        const [x, y, z] = o.size;
        const g = new THREE.BoxGeometry(x, y, z);
        g.translate(x / 2, y / 2, z / 2);
        return g;
      }
      case 'prism': {
        const shape = new THREE.Shape(o.points.map(([u, v]) => new THREE.Vector2(u, v)));
        const g = new THREE.ExtrudeGeometry(shape, { depth: o.height, bevelEnabled: false, curveSegments: 24 });
        // Shape is in local XY, extruded along +Z.
        if (o.plane === 'xz') g.applyMatrix4(new THREE.Matrix4().makeBasis(new THREE.Vector3(1,0,0), new THREE.Vector3(0,0,1), new THREE.Vector3(0,1,0)));
        if (o.plane === 'yz') g.applyMatrix4(new THREE.Matrix4().makeBasis(new THREE.Vector3(0,1,0), new THREE.Vector3(0,0,1), new THREE.Vector3(1,0,0)));
        return g;
      }
      case 'cylinder': {
        const g = new THREE.CylinderGeometry(o.radiusTop ?? o.radius, o.radius, o.height, o.segments ?? 32);
        g.translate(0, o.height / 2, 0); // base at origin, along +Y
        const axis = o.axis ?? 'z';
        if (axis === 'z') g.rotateX(Math.PI / 2);
        if (axis === 'x') g.rotateZ(-Math.PI / 2);
        return g;
      }
      case 'sphere': {
        const g = new THREE.SphereGeometry(o.radius, 32, 20);
        if (o.scale) g.scale(...o.scale);
        return g;
      }
      case 'face': {
        const pts = o.points.map((p) => new THREE.Vector3(...p));
        const pos = [];
        for (let i = 1; i < pts.length - 1; i++) pos.push(...pts[0].toArray(), ...pts[i].toArray(), ...pts[i + 1].toArray());
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        g.computeVertexNormals();
        return g;
      }
    }
  }

  function outlineOf(o, g) {
    if (o.type === 'face') {
      const p = o.points, segs = [];
      for (let i = 0; i < p.length; i++) segs.push(...p[i], ...p[(i + 1) % p.length]);
      return segs;
    }
    const smooth = o.type === 'sphere' || o.type === 'cylinder';
    return Array.from(new THREE.EdgesGeometry(g, smooth ? 40 : 15).attributes.position.array);
  }

  function build(o) {
    const group = new THREE.Group();
    if (o.type === 'line') {
      const segs = [];
      for (let i = 0; i < o.points.length - 1; i++) segs.push(...o.points[i], ...o.points[i + 1]);
      const lg = new LineSegmentsGeometry().setPositions(segs);
      const line = new LineSegments2(lg, lineMat(o.color || '#000000', o.width ?? 1.2, !!o.dashed));
      line.computeLineDistances();
      line.userData.points = o.points;
      group.add(line);
      return group;
    }
    const g = geometryFor(o);
    const mesh = new THREE.Mesh(g, faceMat(o));
    mesh.castShadow = (o.opacity ?? 1) > 0.6;
    mesh.receiveShadow = true;
    group.add(mesh);
    if (o.edges !== false || o.selected) {
      const lg = new LineSegmentsGeometry().setPositions(outlineOf(o, g));
      group.add(new LineSegments2(lg, lineMat(o.selected ? SELECT : '#000000', o.selected ? 1.4 : 1)));
    }
    if (o.selected) {
      g.computeBoundingBox();
      const b = g.boundingBox, pad = 0.4;
      const bg = new THREE.BoxGeometry(b.max.x - b.min.x + pad, b.max.y - b.min.y + pad, b.max.z - b.min.z + pad);
      const c = new THREE.Vector3(); b.getCenter(c); bg.translate(c.x, c.y, c.z);
      const lg = new LineSegmentsGeometry().setPositions(Array.from(new THREE.EdgesGeometry(bg).attributes.position.array));
      group.add(new LineSegments2(lg, lineMat(SELECT, 1)));
    }
    return group;
  }

  for (const o of spec.objects) {
    const r = o.repeat ?? { count: 1 };
    const step = r.step ?? [0, 0, 0];
    for (let i = 0; i < r.count; i++) {
      const g = build(o);
      const at = o.at ?? [0, 0, 0];
      g.position.set(at[0] + step[0] * i, at[1] + step[1] * i, at[2] + step[2] * i);
      g.rotation.z = THREE.MathUtils.degToRad((o.rotate ?? 0) + (r.rotate ?? 0) * i);
      model.add(g);
    }
  }

  // Frame the model: look from azimuth/elevation, then fit its bounding box
  // into \`fill\` of the frame height (the article page crops covers to 21:9).
  scene.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const radius = Math.max(size.length() / 2, 1);
  const az = THREE.MathUtils.degToRad(spec.view.azimuth), el = THREE.MathUtils.degToRad(spec.view.elevation);
  // Z-up azimuth 0 looks from the front (-Y); Y-up world: model -Y is world +Z.
  const dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
  const camera = new THREE.PerspectiveCamera(spec.view.fov, W / H, radius / 100, radius * 400);
  let target = center.clone(), dist = radius / Math.sin(THREE.MathUtils.degToRad(spec.view.fov) / 2);
  // Fit on the model's real vertices, not its bounding box, so diagonal
  // shapes (stairs, roofs) fill the frame.
  const corners = [];
  model.traverse((m) => {
    if (m.userData.points) for (const p of m.userData.points) corners.push(new THREE.Vector3(...p).applyMatrix4(m.matrixWorld));
    if (!m.isMesh) return;
    const pos = m.geometry.attributes.position;
    const stride = Math.max(1, Math.floor(pos.count / 400));
    for (let i = 0; i < pos.count; i += stride) corners.push(new THREE.Vector3().fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld));
  });
  if (!corners.length) for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) corners.push(new THREE.Vector3(x, y, z));
  for (let i = 0; i < 12; i++) {
    camera.position.copy(target).addScaledVector(dir, dist);
    camera.lookAt(target);
    camera.updateMatrixWorld(); camera.updateProjectionMatrix();
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const c of corners) { const p = c.clone().project(camera); minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y); }
    // Fit height to \`fill\` of the 21:9 crop band and width to fill of the frame.
    const band = (W / H) / (21 / 9);
    const k = Math.max((maxY - minY) / 2 / (spec.view.fill * band), (maxX - minX) / 2 / spec.view.fill);
    // Re-centre: shift the target toward the projected centre.
    const ndc = new THREE.Vector3((minX + maxX) / 2, (minY + maxY) / 2, 0.5).unproject(camera);
    const shift = ndc.sub(camera.position).normalize().multiplyScalar(dist).add(camera.position).sub(target);
    target.add(shift.multiplyScalar(0.9));
    dist *= Math.pow(k, 0.9);
  }
  camera.position.copy(target).addScaledVector(dir, dist);
  camera.lookAt(target);
  camera.near = dist / 50; camera.far = dist * 60; camera.updateProjectionMatrix();

  // Sky gradient and a ground plane that fades into the horizon, like SketchUp's default style.
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(dist * 40, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { top: { value: new THREE.Color(SKY_TOP) }, horizon: { value: new THREE.Color(SKY_HORIZON) } },
      vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform vec3 top; uniform vec3 horizon; varying vec3 vDir; void main(){ float t = pow(clamp(vDir.y, 0.0, 1.0), 0.6); gl_FragColor = vec4(mix(horizon, top, t), 1.0); }',
    }),
  );
  sky.position.copy(camera.position);
  scene.add(sky);
  scene.fog = new THREE.Fog(SKY_HORIZON, dist * 3, dist * 30);
  const groundZ = box.min.y; // world Y of the model's lowest point
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(dist * 70, dist * 70), new THREE.MeshLambertMaterial({ color: GROUND }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = Math.min(groundZ, 0) - 0.02; ground.receiveShadow = true;
  scene.add(ground);

  if (spec.axes) {
    const L = Math.max(size.x, size.y, size.z) * 3 + dist;
    const axis = (to, color) => {
      const solid = new LineSegments2(new LineSegmentsGeometry().setPositions([0, 0, 0.05, ...to]), lineMat(color, 1));
      const neg = new LineSegments2(new LineSegmentsGeometry().setPositions([0, 0, 0.05, ...to.map((v) => -v)]), lineMat(color, 1, true));
      neg.computeLineDistances();
      model.add(solid, neg);
    };
    axis([L, 0, 0.05], '#d42020'); axis([0, L, 0.05], '#1a9a1a'); axis([0, 0, L], '#2040d0');
  }

  scene.add(new THREE.HemisphereLight('#ffffff', '#9a9a90', 1.6));
  const sun = new THREE.DirectionalLight('#ffffff', 1.9);
  // Sun from front-left-above in model terms, fixed relative to the camera so faces read clearly.
  const sunDir = dir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(40)).setY(1.4).normalize();
  sun.position.copy(center).addScaledVector(sunDir, radius * 4);
  sun.target.position.copy(center);
  sun.castShadow = spec.shadows;
  sun.shadow.mapSize.set(4096, 4096);
  const s = radius * 2.2;
  Object.assign(sun.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: radius * 0.5, far: radius * 10 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = radius * 0.004; sun.shadow.radius = 3;
  scene.add(sun, sun.target);

  renderer.render(scene, camera);
  return true;
};
window.ready = true;
</script></body></html>`;

async function openRenderer() {
  const browser = await chromium.launch({
    ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  });
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: SCALE });
  await page.route('http://covers.local/**', (route) => {
    const url = new URL(route.request().url());
    if (url.pathname === '/') return route.fulfill({ contentType: 'text/html', body: PAGE });
    if (url.pathname.startsWith('/three/')) {
      const file = path.join(THREE_DIR, path.normalize(url.pathname.slice('/three/'.length)));
      if (!file.startsWith(THREE_DIR) || !fs.existsSync(file)) return route.fulfill({ status: 404 });
      return route.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(file) });
    }
    return route.fulfill({ status: 404 });
  });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => (m.type() === 'error' ? errors.push(m.text()) : process.env.DEBUG && console.error(m.text())));
  return {
    async render(scene, dest) {
      await page.goto('http://covers.local/');
      await page.waitForFunction(() => window.ready === true, null, { timeout: 30000 }).catch(() => {
        throw new Error(`renderer did not load: ${errors.join('; ')}`);
      });
      await page.evaluate((s) => window.renderScene(s), scene);
      await page.locator('canvas').screenshot({ path: dest, type: 'jpeg', quality: 86 });
    },
    close: () => browser.close(),
  };
}

// Renders one scene to `dest`. Throws with the validation errors if the scene is invalid.
export async function renderScene(spec, dest, renderer) {
  const { ok, errors, scene } = validateScene(spec);
  if (!ok) throw new Error(`invalid scene: ${errors.slice(0, 5).join('; ')}`);
  await renderer.render(scene, dest);
  return scene;
}

async function main() {
  if (!fs.existsSync(SCENES_DIR)) {
    console.error('[covers] no scenes yet');
    return;
  }
  const slugs = fs.readdirSync(SCENES_DIR).filter((f) => f.endsWith('.json')).map((f) => path.basename(f, '.json'));
  const todo = slugs.filter((slug) => {
    const postFile = path.join(POSTS_DIR, `${slug}.md`);
    if (!fs.existsSync(postFile)) return false;
    if (only) return only.includes(slug);
    if (outDir) return true;
    // Never replace a cover someone uploaded by hand; stock photos get replaced.
    const cover = readPost(postFile).data.cover;
    if (!cover || cover.pexelsId) return true;
    return all && cover.kind === 'render';
  });
  if (!todo.length) {
    console.error('[covers] nothing to render');
    return;
  }
  const renderer = await openRenderer();
  let done = 0, failed = 0;
  try {
    for (const slug of todo) {
      const postFile = path.join(POSTS_DIR, `${slug}.md`);
      const dir = outDir ?? IMAGES_DIR;
      fs.mkdirSync(dir, { recursive: true });
      const dest = path.join(dir, `${slug}.jpg`);
      try {
        const scene = await renderScene(fs.readFileSync(path.join(SCENES_DIR, `${slug}.json`), 'utf8'), dest, renderer);
        if (!outDir) {
          const { data, body } = readPost(postFile);
          writePost(postFile, { ...data, cover: { src: `./images/${slug}.jpg`, alt: scene.alt, kind: 'render' } }, body);
        }
        console.error(`[covers] ${slug} → ${path.relative(root, dest)}`);
        done++;
      } catch (err) {
        console.error(`[covers] ${slug}: ${err.message}`);
        failed++;
      }
    }
  } finally {
    await renderer.close();
  }
  console.error(`[covers] ${done} rendered, ${failed} failed`);
  if (failed && process.argv.includes('--strict')) process.exit(1);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error('[covers] error:', err.message);
    process.exit(1);
  });
}
