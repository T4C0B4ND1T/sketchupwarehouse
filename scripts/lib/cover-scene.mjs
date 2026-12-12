// Cover scenes: a small JSON format for describing a SketchUp-style model that
// scripts/render-covers.mjs turns into an article's cover image.
//
// Units are inches and Z is up, as in SketchUp. The writer (Claude) emits one
// scene per article, picturing the article's actual subject: the stair it
// teaches, the roof, the component with its axes, the laptop being reviewed.
//
// {
//   "alt": "What the image shows, for screen readers",
//   "view": { "azimuth": 35, "elevation": 16, "fov": 35, "fill": 0.85 },
//   "axes": true, "shadows": true,
//   "objects": [ { "type": "box", ... }, ... ]
// }
//
// Object types (every object also takes color, opacity, edges, selected, repeat):
//   box       size [x,y,z], at [x,y,z] (min corner), rotate (deg about Z at `at`)
//   prism     points [[u,v],...] profile, height, plane "xy"|"xz"|"yz", at, rotate
//             xy: extruded up Z; xz: profile in X/Z extruded along +Y;
//             yz: profile in Y/Z extruded along +X
//   cylinder  radius, height, at (base center), axis "x"|"y"|"z", radiusTop, segments
//   sphere    radius, at (center), scale [sx,sy,sz]
//   face      points [[x,y,z],...] (flat convex polygon), color
//   line      points [[x,y,z],...], dashed, width (px)
// color:     "#rrggbb"; opacity: 0.1–1 (glass); edges: false hides outlines
// selected:  true draws it the way SketchUp shows a selection (blue edges + box)
// repeat:    { "count": n, "step": [dx,dy,dz], "rotate": deg } copies the object
//            n times, like SketchUp's Move/Rotate copy arrays

export const MAX_OBJECTS = 800;
const TYPES = ['box', 'prism', 'cylinder', 'sphere', 'face', 'line'];
const isNum = (n) => typeof n === 'number' && Number.isFinite(n);
const isVec = (v, n) => Array.isArray(v) && v.length === n && v.every(isNum);
const HEX = /^#[0-9a-fA-F]{6}$/;

// Returns { ok, errors, scene } where scene is a cleaned copy with defaults.
export function validateScene(input) {
  const errors = [];
  const scene = typeof input === 'string' ? safeParse(input, errors) : input;
  if (!scene || typeof scene !== 'object' || Array.isArray(scene)) {
    if (!errors.length) errors.push('scene must be an object');
    return { ok: false, errors };
  }
  if (!Array.isArray(scene.objects) || !scene.objects.length) errors.push('scene.objects must be a non-empty array');
  if ((scene.objects?.length ?? 0) > MAX_OBJECTS) errors.push(`too many objects (max ${MAX_OBJECTS}; use repeat for arrays)`);
  const objects = scene.objects ?? [];
  let copies = 0;
  objects.forEach((o, i) => {
    const at = `objects[${i}]`;
    if (!o || typeof o !== 'object') return errors.push(`${at} is not an object`);
    if (!TYPES.includes(o.type)) return errors.push(`${at}.type must be one of ${TYPES.join(', ')}`);
    if (o.color !== undefined && !HEX.test(o.color)) errors.push(`${at}.color must be #rrggbb`);
    if (o.at !== undefined && !isVec(o.at, 3)) errors.push(`${at}.at must be [x,y,z]`);
    if (o.opacity !== undefined && !(isNum(o.opacity) && o.opacity > 0 && o.opacity <= 1)) errors.push(`${at}.opacity must be 0–1`);
    if (o.repeat !== undefined) {
      const r = o.repeat;
      if (!r || !Number.isInteger(r.count) || r.count < 1 || r.count > 200) errors.push(`${at}.repeat.count must be 1–200`);
      else copies += r.count;
      if (r?.step !== undefined && !isVec(r.step, 3)) errors.push(`${at}.repeat.step must be [dx,dy,dz]`);
    }
    switch (o.type) {
      case 'box':
        if (!isVec(o.size, 3) || o.size.some((n) => n <= 0)) errors.push(`${at}.size must be [x,y,z] > 0`);
        break;
      case 'prism':
        if (!Array.isArray(o.points) || o.points.length < 3 || !o.points.every((p) => isVec(p, 2))) errors.push(`${at}.points must be 3+ [u,v] pairs`);
        if (!isNum(o.height) || o.height <= 0) errors.push(`${at}.height must be > 0`);
        if (o.plane !== undefined && !['xy', 'xz', 'yz'].includes(o.plane)) errors.push(`${at}.plane must be xy, xz or yz`);
        break;
      case 'cylinder':
        if (!isNum(o.radius) || o.radius <= 0) errors.push(`${at}.radius must be > 0`);
        if (!isNum(o.height) || o.height <= 0) errors.push(`${at}.height must be > 0`);
        if (o.axis !== undefined && !['x', 'y', 'z'].includes(o.axis)) errors.push(`${at}.axis must be x, y or z`);
        break;
      case 'sphere':
        if (!isNum(o.radius) || o.radius <= 0) errors.push(`${at}.radius must be > 0`);
        if (o.scale !== undefined && !isVec(o.scale, 3)) errors.push(`${at}.scale must be [sx,sy,sz]`);
        break;
      case 'face':
      case 'line':
        if (!Array.isArray(o.points) || o.points.length < (o.type === 'face' ? 3 : 2) || !o.points.every((p) => isVec(p, 3)))
          errors.push(`${at}.points must be [x,y,z] points`);
        break;
    }
  });
  if (copies > 2000) errors.push('too many repeated copies (max 2000)');
  const v = scene.view ?? {};
  for (const k of ['azimuth', 'elevation', 'fov', 'fill']) if (v[k] !== undefined && !isNum(v[k])) errors.push(`view.${k} must be a number`);
  if (typeof scene.alt !== 'string' || scene.alt.trim().length < 10) errors.push('scene.alt must describe the image (10+ chars)');

  const clean = {
    alt: String(scene.alt ?? '').trim().slice(0, 200),
    view: {
      azimuth: v.azimuth ?? 35,
      elevation: Math.min(85, Math.max(-10, v.elevation ?? 16)),
      fov: Math.min(70, Math.max(15, v.fov ?? 35)),
      fill: Math.min(0.95, Math.max(0.3, v.fill ?? 0.85)),
    },
    axes: scene.axes !== false,
    shadows: scene.shadows !== false,
    objects,
  };
  return { ok: errors.length === 0, errors, scene: clean };
}

function safeParse(s, errors) {
  try {
    return JSON.parse(s);
  } catch (e) {
    errors.push(`not valid JSON: ${e.message}`);
    return null;
  }
}

// Brief for the writer, embedded in the article prompt.
export const SCENE_GUIDE = `Every article needs a cover that a reader can match to its topic at a glance. Give exactly one of these two front matter fields:

1. coverScene (preferred when the subject is a physical thing you can model): the cover is rendered as a SketchUp-style model (sky gradient, black edges, red/green/blue axes, sun shadows). Use it for modeling tutorials and techniques (the stair, roof, kitchen or component the article builds, selected parts in SketchUp's selection blue), hardware guides (the laptop, mouse or workstation), and anything about rendering, renderers or lighting, including renderer comparisons (the scene being rendered or lit). Never a generic house unless the article is about houses or roofs. No text, logos or people.

2. imageQuery (for articles about software, workflows, business or news where a photo of real work fits better): a 3–7 word stock-photo search naming the specific activity or object in this article, e.g. "designer comparing renders on two monitors", "woodworker measuring cabinet door", "laptop software update progress screen". Avoid stock clichés that fit any article: no hard hats, blueprints or "architect reviewing floor plans", and don't reuse a query listed under existing covers below. No brand names or logos.

coverScene format: one JSON object. Units are inches, Z is up, the model sits on the ground at z=0 near the origin.

Format: one JSON object. Units are inches, Z is up, the model sits on the ground at z=0 near the origin.
{"alt":"<what the image shows, 10–25 words>","view":{"azimuth":35,"elevation":16},"axes":true,"objects":[...]}
- view.azimuth: degrees around Z, 0 = looking from the front (-Y), 90 = from the right (+X). view.elevation: degrees above the horizon, 8–35. The camera frames the model automatically.
- axes: false hides the model axes (use false for product shots and interiors).
- Object types (all take "color":"#rrggbb", optional "opacity" 0.1–1 for glass, "edges":false to hide outlines, "selected":true for SketchUp's blue selection, "repeat":{"count":n,"step":[dx,dy,dz],"rotate":deg} for arrays):
  {"type":"box","size":[x,y,z],"at":[x,y,z],"rotate":deg}  at = min corner; rotate turns about Z at that corner
  {"type":"prism","plane":"xy|xz|yz","points":[[u,v],...],"height":h,"at":[x,y,z]}  a 2D profile extruded: xy profile extruded up Z; xz profile (x,z) extruded along +Y; yz profile (y,z) extruded along +X. Use for gable roofs, stringers, moldings, wedges.
  {"type":"cylinder","radius":r,"height":h,"at":[x,y,z],"axis":"z|x|y","radiusTop":r2}  at = base center; radiusTop makes cones
  {"type":"sphere","radius":r,"at":[x,y,z],"scale":[sx,sy,sz]}
  {"type":"face","points":[[x,y,z],...]}  a flat convex polygon (screens, water, hip roof planes, plans on the ground)
  {"type":"line","points":[[x,y,z],...],"dashed":true,"width":2}  paths, guides, dimensions
Keep it to 10–120 objects with real-world proportions and a restrained palette (2–4 colors plus white and dark grey).`;
