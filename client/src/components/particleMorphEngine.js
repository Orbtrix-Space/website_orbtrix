/* Orbtrix particle morph. Canvas 2D, no dependencies.
   A field of particles that holds a form and can morph to another.
   star: a Walker star constellation round the Earth, with customer
   satellites linking up to it. words: a line of text, drawn in particles.
   model: a 3D model, given as points sampled from its mesh, which can sit
   to one side. apps: the field splits into groups, and each group takes a
   small form of its own (a satellite, a shield, a space station, a cloud
   with gears) inside an element on the page. connect, control and compute
   are earlier forms, kept but not used. With `scrub`, scrolling a tall element morphs each form into
   the next. Nothing is drawn behind the form. With `interactive`, which is
   off by default, the particles move away from the pointer or a finger
   and a click or tap sends a burst through them. */
export function particleMorph(canvas, options) {
  'use strict';
  var o = options || {};
  var N = Math.max(800, o.count || (canvas.getBoundingClientRect().width < 640 ? 3400 : 6500));
  var WORDS = o.words || 'Control. Connect. Compute.';
  var FONT = o.font || '"Lato", ui-sans-serif, system-ui, sans-serif';
  var SCRUB = o.scrub || null; // a tall element: scrolling through it morphs the first form into the second
  /* The parts of that scroll, as fractions, over which each morph runs: one pair per morph. */
  var RANGES = o.scrubRange ? (typeof o.scrubRange[0] === 'number' ? [o.scrubRange] : o.scrubRange) : [[0.1, 0.68]];
  /* The model form: { src or data, focus, fit, yaw, elev, roll, sway }. Points are Int16, four per
     point: x, y, z with 32000 as the model's radius, then alpha out of 1000. */
  /* One model, or a list: each 'model' in shapes takes the next one in the list. */
  var MODELS = o.model ? (o.model.length ? o.model : [o.model]) : [];
  var MODEL = MODELS[0] || null, modelSeen = 0;
  /* The star form's customer satellites and their links. starCustomers: false leaves the
     constellation alone, with only the links between its own nodes. */
  var STAR_CUSTOMERS = o.starCustomers !== false;
  /* The apps form: the names of its groups, in order. Each group is drawn inside the element
     marked data-particle-slot="<name>", looked for under `slots` (or the scrub element). */
  var APPS = o.apps && o.apps.length ? o.apps.slice() : ['satellite', 'shield', 'station', 'market'];
  var SLOTS = o.slots || null;
  var COLOR = o.color || '#ffffff';
  /* 'currentColor': the particles take the canvas's text colour and follow it when it changes,
     for example when the page switches between dark and light. */
  var LIVE_COLOR = COLOR === 'currentColor', colorAt = -1e9;
  function paintColor() {
    if (!LIVE_COLOR) return COLOR;
    var now = performance.now();
    if (now - colorAt > 250) { colorAt = now; COLOR_NOW = getComputedStyle(canvas).color || '#ffffff'; }
    return COLOR_NOW;
  }
  var COLOR_NOW = '#ffffff';
  var ORDER = o.shapes && o.shapes.length ? o.shapes.slice() : ['star'];
  var HOLD = o.hold == null ? 4200 : o.hold;
  var MORPH = o.morph == null ? 1800 : o.morph;
  var FOCUS = o.focus || [0.5, 0.5];
  var FIT = o.fit || 0.42;
  var PARALLAX = o.parallax == null ? 1 : o.parallax;
  var STILL = o.still || ORDER[0];
  var INTERACTIVE = o.interactive === true; // off unless asked for
  var GLOW = o.glow !== false; // particles near the pointer light up in amethyst
  var INTRO = o.intro === false ? 0 : 2200; // ms the particles take to assemble on load
  var onShape = typeof o.onShape === 'function' ? o.onShape : null;
  var onProgress = typeof o.onProgress === 'function' ? o.onProgress : null; // with scrub: told how far the scroll has got, 0 to 1

  var TAU = Math.PI * 2;
  var ELEV = Math.asin(0.36); // SQUASH in Constellation.tsx
  var ROLL = (16 * Math.PI) / 180; // TILT in Constellation.tsx
  var CAM = 3.4;
  var RIGID = 0, ORBIT = 1, LINK = 2, NODE = 3, PART = 4;
  var STRIDE = 10; // kind, a, b, c, d, e, f, alpha, size, twinkle
  var DENS = N / 6000; // every count below is written for 6000 points
  function cnt(n) { return Math.max(3, Math.round(n * DENS)); }

  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- shape builders ---------- */

  function builder(seed) {
    var r = rng(seed), pts = [], anchors = [], seek = [];
    var b = {
      r: r,
      rigid: function (x, y, z, w, alpha, size, tw) { pts.push([RIGID, x, y, z, w, 0, 0, alpha, size, tw || 0]); },
      orbit: function (R, inc, raan, ph, w, alpha, size, tw) { pts.push([ORBIT, R, inc, raan, ph, w, 0, alpha, size, tw || 0]); },
      link: function (a, c, u, v, range, alpha, size) { pts.push([LINK, a, c, u, v, range, 0, alpha, size, 0]); },
      node: function (a, dx, dy, alpha, size, tw) { pts.push([NODE, a, dx, dy, 0, 0, 0, alpha, size, tw || 0]); },
      anchorOrbit: function (R, inc, raan, ph, w) { anchors.push([ORBIT, R, inc, raan, ph, w]); return anchors.length - 1; },
      anchorRigid: function (x, y, z, w) { anchors.push([RIGID, x, y, z, w, 0]); return anchors.length - 1; },
      /* A link end that is not fixed: each frame it is whichever of `count` anchors, from `start`, is nearest to `from`. */
      seeker: function (from, start, count) { seek.push([from, start, count]); return -seek.length; },
      /* Square outline that always faces the viewer. Same node as the site's SVG. */
      square: function (a, half, per, alpha, size) {
        for (var s = 0; s < 4; s++) for (var k = 0; k < per; k++) {
          var u = -half + (2 * half * k) / per;
          if (s === 0) b.node(a, u, -half, alpha, size);
          else if (s === 1) b.node(a, half, u, alpha, size);
          else if (s === 2) b.node(a, -u, half, alpha, size);
          else b.node(a, -half, -u, alpha, size);
        }
      },
      sphere: function (n, R, w, alpha, size) {
        var g = Math.PI * (3 - Math.sqrt(5));
        for (var i = 0; i < n; i++) {
          var y = 1 - ((i + 0.5) / n) * 2, q = Math.sqrt(1 - y * y), th = g * i;
          b.rigid(Math.cos(th) * q * R, y * R, Math.sin(th) * q * R, w, alpha * (0.75 + 0.5 * r()), size);
        }
      },
      ring: function (n, R, inc, raan, w, alpha, size, jitter) {
        for (var i = 0; i < n; i++)
          b.orbit(R + (r() - 0.5) * (jitter || 0), inc, raan, (i / n) * TAU + r() * 0.01, w, alpha * (0.7 + 0.6 * r()), size);
      },
      finish: function (occ, roll, elev) {
        var budget = Math.max(pts.length, N), i;
        /* Fill the rest of the budget with unseen points near the centre. Every form then has N
           points, and nothing is drawn behind the form. */
        while (pts.length < budget) {
          var u = r() * 2 - 1, th = r() * TAU, q = Math.sqrt(1 - u * u), R = 0.3 * r();
          b.rigid(Math.cos(th) * q * R, u * R, Math.sin(th) * q * R, 0, 0, 1, 0);
        }
        /* Shuffle so the morph crosses the whole field, not section to section. */
        for (i = pts.length - 1; i > 0; i--) { var j = (r() * (i + 1)) | 0, tmp = pts[i]; pts[i] = pts[j]; pts[j] = tmp; }
        var data = new Float32Array(pts.length * STRIDE);
        for (i = 0; i < pts.length; i++) data.set(pts[i], i * STRIDE);
        return { data: data, anchors: anchors, n: pts.length, occ: occ, roll: roll, elev: elev, A: new Float32Array(anchors.length * 3), seek: seek, near: new Int32Array(seek.length) };
      },
    };
    return b;
  }

  var BUILD = {
    /* A Walker star: six near-polar planes of eight nodes round the Earth. The planes cross at the
       poles. Each node is a point of light, joined along its plane and across to the next plane.
       There are no links across the seam, where the first and last planes run in opposite
       directions. Customer satellites, drawn boxed, fly lower and link up to the nearest node. */
    star: function () {
      var b = builder(53), i, k, n;
      var ER = 0.5, NR = 0.92, PLANES = 6, PER = 8, INC = 1.508, NW = 0.1;
      b.sphere(cnt(2300), ER, 0.07, 0.8, 1.35);
      var nodes = [], ringN = cnt(300), linkN = cnt(34), upN = cnt(26);
      for (i = 0; i < PLANES; i++) {
        var raan = (i * Math.PI) / PLANES, ph0 = (i * Math.PI) / PER;
        b.ring(ringN, NR, INC, raan, NW, 0.3, 1.05);
        for (k = 0; k < PER; k++) nodes.push(b.anchorOrbit(NR, INC, raan, ph0 + (k / PER) * TAU, NW));
      }
      for (n = 0; n < nodes.length; n++) {
        b.node(nodes[n], 0, 0, 1, 3.5, 0.6);
        if (n + PER < nodes.length) for (k = 0; k < linkN; k++) b.link(nodes[n], nodes[n + PER], k / linkN, 0.06, 0, 0.72, 1.2);
      }
      /* radius, inclination, node, phase, speed */
      var cust = [[0.7, 0.9, 0.4, 0.2, 0.21], [0.66, 0.45, 2.1, 1.7, 0.25], [0.72, 1.2, 3.6, 3.1, 0.19], [0.68, 0.25, 5.0, 4.4, 0.23]];
      for (i = 0; STAR_CUSTOMERS && i < cust.length; i++) {
        var c = cust[i], sat = b.anchorOrbit(c[0], c[1], c[2], c[3], c[4]), to = b.seeker(sat, nodes[0], nodes.length);
        b.square(sat, 0.02, 5, 1, 1.5);
        b.node(sat, 0, 0, 1, 2.2, 0.5);
        for (k = 0; k < upN; k++) b.link(sat, to, k / upN, 0.25, 0.46, 1, 1.7);
      }
      return b.finish(ER, 0.22, 0.5);
    },

    /* A globe on a graticule, and one satellite held in a tracking box. */
    control: function () {
      var b = builder(11), R = 0.56, W = 0.09, i, k, lat, n;
      for (lat = -80; lat <= 80; lat += 20) {
        var c = Math.cos((lat * Math.PI) / 180), y = Math.sin((lat * Math.PI) / 180);
        n = cnt(380 * c);
        for (i = 0; i < n; i++) { var a = (i / n) * TAU; b.rigid(Math.cos(a) * c * R, y * R, Math.sin(a) * c * R, W, lat === 0 ? 0.95 : 0.62, 1.35); }
      }
      var mer = cnt(96);
      for (k = 0; k < 24; k++) {
        var lon = (k / 24) * TAU;
        for (i = 0; i < mer; i++) {
          var la = ((-88 + (176 * (i + 0.5)) / mer) * Math.PI) / 180;
          b.rigid(Math.cos(lon) * Math.cos(la) * R, Math.sin(la) * R, Math.sin(lon) * Math.cos(la) * R, W, 0.62, 1.35);
        }
      }
      var INC = 0.42, RAAN = 0.7, OW = 0.22, OR = 0.86;
      b.ring(cnt(620), OR, INC, RAAN, 0, 0.5, 1.2);
      var sat = b.anchorOrbit(OR, INC, RAAN, 0.4, OW);
      b.square(sat, 0.034, 8, 1, 1.6);
      b.node(sat, 0, 0, 1, 4, 0.5);
      var tail = cnt(110);
      for (i = 1; i <= tail; i++) b.orbit(OR, INC, RAAN, 0.4 - (i * 0.62) / tail, OW, 1 - i / (tail + 2), 1.7);
      return b.finish(R, ROLL, ELEV);
    },

    /* Project E as drawn in Constellation.tsx: Earth 104, satellites 168, nodes 236, outer ring 286 (of 300). */
    connect: function () {
      var b = builder(23), i, k;
      var ER = 104 / 300, SR = 168 / 300, NR = 236 / 300, XR = 286 / 300, NW = 0.06, SW = 0.16, nl = cnt(96), ul = cnt(26);
      b.sphere(cnt(2300), ER, 0.1, 0.8, 1.35);
      b.ring(cnt(760), NR, 0, 0, NW, 0.55, 1.2);
      b.ring(cnt(420), SR, 0, 0, SW * 0.5, 0.26, 1.05);
      b.ring(cnt(180), XR, 0, 0, 0.02, 0.2, 1);
      var nodes = [], sats = [];
      for (i = 0; i < 6; i++) nodes.push(b.anchorOrbit(NR, 0, 0, (i / 6) * TAU, NW));
      for (i = 0; i < 3; i++) sats.push(b.anchorOrbit(SR, 0, 0, (i / 3) * TAU + 0.6, SW));
      for (i = 0; i < 6; i++) {
        b.square(nodes[i], 0.024, 7, 1, 1.6);
        b.node(nodes[i], 0, 0, 0.7, 2, 0.8);
        /* node to node: data moving round the ring */
        for (k = 0; k < nl; k++) b.link(nodes[i], nodes[(i + 1) % 6], k / nl, 0.05, 0, 0.85, 1.35);
      }
      for (i = 0; i < 3; i++) {
        b.node(sats[i], 0, 0, 1, 4.2, 0.5);
        /* satellite to node: on while the node is in range, as in the SVG's nearest-node link */
        for (var j = 0; j < 6; j++) for (k = 0; k < ul; k++) b.link(sats[i], nodes[j], k / ul, 0.22, 0.44, 1, 1.7);
      }
      return b.finish(ER, ROLL, ELEV);
    },

    /* A lattice standing on one corner. Signals run along its edges. */
    compute: function () {
      var b = builder(37), G = 5, H = 0.43, st = (2 * H) / (G - 1), W = 0.16, i, j, k, m, L = G - 1;
      function site(i, j, k) { return [-H + i * st, -H + j * st, -H + k * st]; }
      function rim(v) { return v === 0 || v === L ? 1 : 0; }
      var edges = [], per = cnt(15);
      /* An edge is drawn brighter the closer it sits to the outside of the block. */
      function edge(a, c, out) {
        edges.push([a, c]);
        var al = out === 2 ? 0.9 : out === 1 ? 0.4 : 0.13;
        for (var q = 1; q <= per; q++) {
          var u = q / (per + 1);
          b.rigid(a[0] + (c[0] - a[0]) * u, a[1] + (c[1] - a[1]) * u, a[2] + (c[2] - a[2]) * u, W, al, out === 2 ? 1.45 : 1.15);
        }
      }
      for (i = 0; i < G; i++) for (j = 0; j < G; j++) for (k = 0; k < G; k++) {
        var s = site(i, j, k), o3 = rim(i) + rim(j) + rim(k);
        b.rigid(s[0], s[1], s[2], W, o3 ? 1 : 0.4, o3 >= 2 ? 2.8 : 2.2, b.r() < 0.4 ? 1 : 0);
        if (i < L) edge(s, site(i + 1, j, k), rim(j) + rim(k));
        if (j < L) edge(s, site(i, j + 1, k), rim(i) + rim(k));
        if (k < L) edge(s, site(i, j, k + 1), rim(i) + rim(j));
      }
      for (m = 0; m < 44; m++) {
        var ed = edges[(b.r() * edges.length) | 0];
        var a0 = b.anchorRigid(ed[0][0], ed[0][1], ed[0][2], W), a1 = b.anchorRigid(ed[1][0], ed[1][1], ed[1][2], W);
        for (k = 0; k < 3; k++) b.link(a0, a1, b.r(), 0.4 + b.r() * 0.3, 0, 1, 2.2);
      }
      return b.finish(0, 0, 0.46);
    },
  };

  var shapes = [];
  for (var si = 0; si < ORDER.length; si++) {
    if (ORDER[si] === 'words' || ORDER[si] === 'apps' || (ORDER[si] === 'model' && MODEL)) shapes.push({ name: ORDER[si], s: null });
    else if (BUILD[ORDER[si]]) shapes.push({ name: ORDER[si], s: BUILD[ORDER[si]]() });
  }
  if (!shapes.length) shapes.push({ name: 'star', s: BUILD.star() });
  /* Every form carries the same number of points. */
  var COUNT = N;
  for (si = 0; si < shapes.length; si++) if (shapes[si].s) COUNT = Math.min(COUNT, shapes[si].s.n);
  /* The words are built once the canvas has a size, the model once its points have loaded. */
  for (si = 0; si < shapes.length; si++) {
    if (shapes[si].s) continue;
    var blank = { data: new Float32Array(COUNT * STRIDE), anchors: [], n: COUNT, occ: 0, roll: 0, elev: 0, A: new Float32Array(0), seek: [], near: new Int32Array(0) };
    if (shapes[si].name === 'words') blank.words = true;
    else if (shapes[si].name === 'apps') { blank.apps = true; blank.flat = true; }
    else {
      /* The model keeps a three-quarter pose and sways a little, so its long axis never swings at the viewer. */
      var mi = Math.min(modelSeen++, MODELS.length - 1), M = MODELS[mi];
      blank.model = true; blank.mi = mi; blank.roll = M.roll == null ? -0.1 : M.roll; blank.elev = M.elev == null ? 0.42 : M.elev;
      blank.yaw = M.yaw == null ? 0.95 : M.yaw; blank.sway = M.sway == null ? 0.28 : M.sway;
      if (M.spin) blank.spin = M.spin;
    }
    shapes[si].s = blank;
  }
  function buildModel(raw, mi) {
    var data = new Float32Array(COUNT * STRIDE), have = (raw.length / 4) | 0;
    for (var i = 0; i < COUNT && i < have; i++) {
      var q = i * STRIDE, a = raw[i * 4 + 3] / 1000;
      data[q] = RIGID; data[q + 1] = raw[i * 4] / 32000; data[q + 2] = raw[i * 4 + 1] / 32000; data[q + 3] = raw[i * 4 + 2] / 32000;
      data[q + 7] = a * 1.25; data[q + 8] = a > 0.5 ? 1.3 : 1.05; data[q + 9] = 0;
    }
    for (var k = 0; k < shapes.length; k++) if (shapes[k].s.model && (shapes[k].s.mi || 0) === (mi || 0)) shapes[k].s.data = data;
  }
  /* ---------- the apps form ---------- */

  /* Lines in space. Points are then handed out along them by length, so a form of any size can
     be drawn with any number of points. */
  function sketch() {
    var segs = [], total = 0;
    var k = {
      line: function (a, b, al, wt, size) {
        var dx = b[0] - a[0], dy = b[1] - a[1], dz = (b[2] || 0) - (a[2] || 0), L = Math.sqrt(dx * dx + dy * dy + dz * dz) * (wt || 1);
        if (L > 0) { segs.push([a, b, al, L, size || 1.1]); total += L; }
      },
      path: function (p, al, wt, closed, size) {
        for (var i = 0; i + 1 < p.length; i++) k.line(p[i], p[i + 1], al, wt, size);
        if (closed) k.line(p[p.length - 1], p[0], al, wt, size);
      },
      /* A flat panel: its outline, with nu lines along v and nv lines along u inside it. wt weighs the outline. */
      panel: function (c, u, v, al, nu, nv, wt) {
        function at(a, b) { return [c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b, c[2] + u[2] * a + v[2] * b]; }
        var i, f;
        k.path([at(-1, -1), at(1, -1), at(1, 1), at(-1, 1)], al, wt || 1, true);
        for (i = 1; i <= nu; i++) { f = -1 + (2 * i) / (nu + 1); k.line(at(f, -1), at(f, 1), al * 0.4, 0.6); }
        for (i = 1; i <= nv; i++) { f = -1 + (2 * i) / (nv + 1); k.line(at(-1, f), at(1, f), al * 0.4, 0.6); }
      },
      /* A tube from c0 to c1. e1 and e2 are unit vectors across it. */
      tube: function (c0, c1, e1, e2, rad, al, rings, longs) {
        var i, j, SEG = 12;
        function on(f, a) {
          var ca = Math.cos(a) * rad, sa = Math.sin(a) * rad;
          return [c0[0] + (c1[0] - c0[0]) * f + e1[0] * ca + e2[0] * sa, c0[1] + (c1[1] - c0[1]) * f + e1[1] * ca + e2[1] * sa, c0[2] + (c1[2] - c0[2]) * f + e1[2] * ca + e2[2] * sa];
        }
        for (i = 0; i < rings; i++) {
          var ring = [];
          for (j = 0; j < SEG; j++) ring.push(on(i / (rings - 1), (j / SEG) * TAU));
          k.path(ring, al * (i === 0 || i === rings - 1 ? 1 : 0.55), 1, true);
        }
        for (j = 0; j < longs; j++) k.line(on(0, (j / longs) * TAU), on(1, (j / longs) * TAU), al * 0.6, 0.8);
      },
      /* A circle facing the viewer. */
      ring: function (x, y, r, z, al, wt, size) {
        var p = [], m = Math.max(10, Math.round(r * 90));
        for (var a = 0; a < m; a++) p.push([x + Math.cos((a / m) * TAU) * r, y + Math.sin((a / m) * TAU) * r, z]);
        k.path(p, al, wt, true, size);
      },
      /* n points: x, y, z, alpha, size for each. */
      take: function (n) {
        var out = [], acc = 0, placed = 0, i, j;
        for (i = 0; i < segs.length; i++) {
          var s = segs[i], a = s[0], b = s[1]; acc += (n * s[3]) / total;
          var c = Math.min(n, Math.round(acc)) - placed; placed += c;
          for (j = 0; j < c; j++) {
            var u = (j + 0.5) / c;
            out.push(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, (a[2] || 0) + ((b[2] || 0) - (a[2] || 0)) * u, s[2], s[4]);
          }
        }
        return out;
      },
    };
    return k;
  }

  /* Each group: its points, half its width and height as seen, and how it is held (yaw, the
     sway on that yaw, elevation, roll). */
  var APP = {
    /* A customer's satellite: a hub with four solar panels in a cross, a truss body behind it
       and a dish at the far end. */
    satellite: function (n) {
      var k = sketch(), i, j, HUB = 0.2, Z = 0.05, B = 0.13, END = -0.6, R = 0.41;
      function sq(h, z) { return [[-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z]]; }
      k.path(sq(HUB, Z), 1, 1.5, true, 1.2); k.path(sq(HUB, -Z), 0.6, 1, true);
      for (i = 0; i < 4; i++) k.line(sq(HUB, Z)[i], sq(HUB, -Z)[i], 0.7);
      k.ring(0, 0, 0.125, Z + 0.01, 1, 2.2, 1.25); k.ring(0, 0, 0.06, Z + 0.01, 0.8, 1.6);
      var dir = [[1, 0], [0, 1], [-1, 0], [0, -1]];
      for (i = 0; i < 4; i++) {
        var dx = dir[i][0], dy = dir[i][1];
        k.panel([dx * 0.64, dy * 0.64, 0], [dx * 0.4, dy * 0.4, 0], [-dy * 0.2, dx * 0.2, 0], 1, 5, 2, 2.2);
        k.line([dx * HUB, dy * HUB, 0], [dx * 0.24, dy * 0.24, 0], 0.9, 2);
      }
      /* The body: four long members, braced. */
      for (i = 0; i < 4; i++) k.line(sq(B, -Z)[i], sq(B, END)[i], 0.85, 1.2);
      for (j = 1; j <= 3; j++) {
        var z0 = -Z + ((END + Z) * (j - 1)) / 3, z1 = -Z + ((END + Z) * j) / 3, a = sq(B, z0), b = sq(B, z1);
        k.path(b, 0.7, 1, true);
        for (i = 0; i < 4; i++) k.line(a[i], b[(i + 1) % 4], 0.45, 0.8);
      }
      /* The dish: rings on a shallow bowl that opens away from the body, and its ribs. */
      function bowl(r, th) { return [Math.cos(th) * r, Math.sin(th) * r, END - 0.03 - 0.17 * (r / R) * (r / R)]; }
      var rings = [1, 0.74, 0.46, 0.18];
      for (j = 0; j < rings.length; j++) {
        var loop = [];
        for (i = 0; i < 28; i++) loop.push(bowl(R * rings[j], (i / 28) * TAU));
        k.path(loop, j ? 0.5 : 1, j ? 0.8 : 1.5, true, j ? 1.1 : 1.2);
      }
      for (i = 0; i < 12; i++) {
        var rib = [];
        for (j = 0; j <= 4; j++) rib.push(bowl(R * (0.1 + 0.9 * (j / 4)), (i / 12) * TAU));
        k.path(rib, 0.5, 0.6);
      }
      return { p: k.take(n), hw: 1, hh: 1, yaw: 0.6, sway: 0.2, elev: -0.42, roll: 0.3 };
    },

    /* A shield, with two chevrons on it. */
    shield: function (n) {
      var k = sketch(), half = [], i, Z = 0.07;
      function bez(p0, c, p1, m) {
        for (var j = 0; j < m; j++) { var t = j / m, q = 1 - t; half.push([q * q * p0[0] + 2 * q * t * c[0] + t * t * p1[0], q * q * p0[1] + 2 * q * t * c[1] + t * t * p1[1]]); }
      }
      bez([0, 0.97], [0.44, 0.78], [0.8, 0.68], 10);
      bez([0.8, 0.68], [0.8, 0.4], [0.8, 0.12], 3);
      bez([0.8, 0.12], [0.78, -0.58], [0, -1], 16);
      half.push([0, -1]);
      function rim(scale, z) {
        var out = [];
        for (i = 0; i < half.length; i++) out.push([half[i][0] * scale, half[i][1] * scale, z]);
        for (i = half.length - 2; i > 0; i--) out.push([-half[i][0] * scale, half[i][1] * scale, z]);
        return out;
      }
      k.path(rim(1, Z), 1, 1.7, true, 1.25);
      k.path(rim(1, -Z), 0.4, 0.7, true);
      k.path(rim(0.84, 0), 0.34, 0.7, true);
      /* A faint field of points inside, row by row. */
      for (var y = -0.74; y < 0.72; y += 0.105) {
        var w = 0;
        for (i = 0; i + 1 < half.length; i++) {
          var a = half[i], b = half[i + 1];
          if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1]) w = a[0] + ((b[0] - a[0]) * (a[1] - y)) / (a[1] - b[1]);
        }
        if (w > 0.2) k.line([-w * 0.72, y, 0], [w * 0.72, y, 0], 0.2, 0.26, 1);
      }
      for (i = 0; i < 2; i++) k.path([[-0.36, -0.02 - i * 0.34, Z], [0, 0.3 - i * 0.34, Z], [0.36, -0.02 - i * 0.34, Z]], 1, 2.6, false, 1.3);
      return { p: k.take(n), hw: 0.84, hh: 1, yaw: 0, sway: 0.42, elev: 0.06, roll: 0 };
    },

    /* A space station: a long truss, eight solar wings, crew modules across the middle. */
    station: function (n) {
      var k = sketch(), i, T = 0.035, X = [1, 0, 0], Y = [0, 1, 0], Zv = [0, 0, 1];
      var c = [[-1, -T, -T], [1, -T, -T], [1, T, -T], [-1, T, -T], [-1, -T, T], [1, -T, T], [1, T, T], [-1, T, T]];
      k.path([c[0], c[1], c[2], c[3]], 0.9, 1, true); k.path([c[4], c[5], c[6], c[7]], 0.9, 1, true);
      for (i = 0; i <= 16; i++) { var x = -1 + i / 8; k.path([[x, -T, -T], [x, T, -T], [x, T, T], [x, -T, T]], 0.7, 1, true); }
      var wings = [-0.9, -0.64, 0.64, 0.9];
      for (i = 0; i < wings.length; i++) {
        k.panel([wings[i], 0, 0.37], [0.095, 0, 0], [0, 0, 0.27], 1, 1, 6);
        k.panel([wings[i], 0, -0.37], [0.095, 0, 0], [0, 0, 0.27], 1, 1, 6);
      }
      k.tube([0, -0.02, -0.46], [0, -0.02, 0.52], X, Y, 0.075, 1, 9, 8);
      k.tube([-0.34, -0.02, 0.3], [0.34, -0.02, 0.3], Y, Zv, 0.06, 0.9, 7, 6);
      k.panel([0.3, -0.2, -0.04], [0.055, 0, 0], [0, 0.15, 0], 0.7, 0, 4);
      k.panel([-0.3, -0.2, -0.04], [0.055, 0, 0], [0, 0.15, 0], 0.7, 0, 4);
      return { p: k.take(n), hw: 0.98, hh: 0.62, yaw: 0.64, sway: 0.2, elev: 0.62, roll: -0.12 };
    },

    /* DISHA Monitor: five telemetry channels on a time grid. One shows an excursion, bracketed,
       and a health mark ends each channel. */
    monitor: function (n) {
      var k = sketch(), i, j, W = 0.78, rows = 5, top = 0.5, gap = 0.25, bot = top - gap * (rows - 1);
      for (i = 0; i <= 8; i++) { var gx = -W + (2 * W * i) / 8; k.line([gx, top + 0.13, 0], [gx, bot - 0.13, 0], 0.1, 0.18, 0.9); }
      for (j = 0; j < rows; j++) {
        var y0 = top - j * gap, tr = [], amp = 0.045 + 0.018 * (j % 3), f = 1.2 + j * 0.7, ph = j * 1.3, hot = j === 2;
        k.line([-W, y0, 0], [W, y0, 0], 0.12, 0.2, 0.9);
        for (i = 0; i <= 120; i++) {
          var t = i / 120, v = amp * Math.sin(t * TAU * f + ph) + 0.012 * Math.sin(t * TAU * 17 + j * 2);
          if (hot && t > 0.6 && t < 0.7) v += 0.1 * Math.sin(((t - 0.6) / 0.1) * Math.PI);
          tr.push([-W + 2 * W * t, y0 + v, 0.01]);
        }
        k.path(tr, hot ? 1 : 0.62, hot ? 1.15 : 0.75, false, hot ? 1.15 : 1);
        k.ring(W + 0.1, y0, hot ? 0.03 : 0.022, 0.01, hot ? 1 : 0.55, 0.5, hot ? 1.2 : 1);
      }
      var x0 = -W + 2 * W * 0.58, x1 = -W + 2 * W * 0.72, yc = top - 2 * gap, y1 = yc + 0.17, yb = yc - 0.1, c = 0.035;
      k.path([[x0, y1 - c, 0.02], [x0, y1, 0.02], [x0 + c, y1, 0.02]], 1, 0.6, false, 1.15);
      k.path([[x1 - c, y1, 0.02], [x1, y1, 0.02], [x1, y1 - c, 0.02]], 1, 0.6, false, 1.15);
      k.path([[x0, yb + c, 0.02], [x0, yb, 0.02], [x0 + c, yb, 0.02]], 1, 0.6, false, 1.15);
      k.path([[x1 - c, yb, 0.02], [x1, yb, 0.02], [x1, yb + c, 0.02]], 1, 0.6, false, 1.15);
      return { p: k.take(n), hw: 0.92, hh: 0.68, yaw: 0.32, sway: 0.2, elev: 0.16, roll: 0 };
    },

    /* DISHA Commanding: four commands, each moving through five states from draft to verified.
       Done states are solid, the current one ringed, the rest faint. */
    command: function (n) {
      var k = sketch(), i, j, cols = 5, x0 = -0.68, dx = 0.34, y0 = 0.42, dy = 0.28, prog = [5, 4, 2, 1];
      for (j = 0; j < prog.length; j++) {
        var y = y0 - j * dy, p = prog[j];
        for (i = 0; i < cols - 1; i++) {
          var on = i + 1 < p;
          k.line([x0 + i * dx + 0.05, y, 0], [x0 + (i + 1) * dx - 0.05, y, 0], on ? 0.9 : 0.18, on ? 0.9 : 0.4, on ? 1.05 : 0.95);
        }
        for (i = 0; i < cols; i++) {
          var x = x0 + i * dx, done = i < p, h = done ? 0.032 : 0.024;
          k.path([[x - h, y - h, 0.01], [x + h, y - h, 0.01], [x + h, y + h, 0.01], [x - h, y + h, 0.01]], done ? 1 : 0.32, done ? 0.9 : 0.5, true, done ? 1.15 : 1);
          if (i === p - 1 && p < cols) k.ring(x, y, 0.065, 0.01, 0.85, 0.55, 1.1);
        }
      }
      var ay = y0 - prog.length * dy + 0.08;
      k.line([x0, ay, 0], [x0 + (cols - 1) * dx, ay, 0], 0.35, 0.4, 0.95);
      for (i = 0; i < cols; i++) k.line([x0 + i * dx, ay, 0], [x0 + i * dx, ay - 0.04, 0], 0.45, 0.3, 0.95);
      return { p: k.take(n), hw: 0.82, hh: 0.6, yaw: 0.32, sway: 0.2, elev: 0.22, roll: 0 };
    },

    /* DISHA Flight dynamics: the Earth in wireframe, an inclined orbit and its ground track, the
       satellite, and its access cone down to a ground station. */
    flight: function (n) {
      var k = sketch(), i, j, R = 0.36, inc = 0.32, ro = 0.8, pts;
      function tilt(p) { var c = Math.cos(inc), s = Math.sin(inc); return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c]; }
      for (i = 1; i <= 3; i++) {
        var la = -Math.PI / 2 + (i * Math.PI) / 4, yy = Math.sin(la) * R, rr = Math.cos(la) * R; pts = [];
        for (j = 0; j <= 48; j++) { var a = (j / 48) * TAU; pts.push([Math.cos(a) * rr, yy, Math.sin(a) * rr]); }
        k.path(pts, i === 2 ? 0.45 : 0.28, 0.5, false, 1);
      }
      for (i = 0; i < 4; i++) {
        var lo = (i / 4) * Math.PI; pts = [];
        for (j = 0; j <= 48; j++) { var b = (j / 48) * TAU; pts.push([Math.cos(b) * R * Math.cos(lo), Math.sin(b) * R, Math.cos(b) * R * Math.sin(lo)]); }
        k.path(pts, 0.28, 0.5, false, 1);
      }
      pts = []; var gt = [];
      for (i = 0; i <= 120; i++) { var t = (i / 120) * TAU; pts.push(tilt([Math.cos(t) * ro, 0, Math.sin(t) * ro])); gt.push(tilt([Math.cos(t) * R * 1.01, 0, Math.sin(t) * R * 1.01])); }
      k.path(pts, 0.8, 0.9, false, 1.05);
      for (i = 0; i < 120; i += 3) k.line(gt[i], gt[i + 1], 0.45, 0.6, 1);
      var ts = 0.55, sp = tilt([Math.cos(ts) * ro, 0, Math.sin(ts) * ro]), h = 0.035;
      k.path([[sp[0] - h, sp[1] - h, sp[2]], [sp[0] + h, sp[1] - h, sp[2]], [sp[0] + h, sp[1] + h, sp[2]], [sp[0] - h, sp[1] + h, sp[2]]], 1, 0.8, true, 1.25);
      var gs = tilt([Math.cos(ts + 0.25) * R, 0.12, Math.sin(ts + 0.25) * R]), gl = Math.sqrt(gs[0] * gs[0] + gs[1] * gs[1] + gs[2] * gs[2]);
      gs = [gs[0] * R / gl, gs[1] * R / gl, gs[2] * R / gl];
      k.ring(gs[0], gs[1], 0.025, gs[2], 1, 0.4, 1.2);
      for (i = 0; i < 3; i++) {
        var o = (i - 1) * 0.06;
        k.line(sp, [gs[0] + o, gs[1] - Math.abs(o) * 0.3, gs[2]], i === 1 ? 0.75 : 0.4, 0.55, 1.05);
      }
      return { p: k.take(n), hw: 0.82, hh: 0.62, yaw: 0.2, sway: 0.35, elev: 0.3, roll: -0.08 };
    },

    /* DISHA Task schedule: a timeline of five lanes with tasks placed on it, one picked out,
       and the time now. */
    task: function (n) {
      var k = sketch(), i, W = 0.8, lanes = 5, top = 0.46, lh = 0.2, ay = top - lanes * lh + 0.02;
      for (i = 0; i <= lanes; i++) k.line([-W, top + 0.08 - i * lh, 0], [W, top + 0.08 - i * lh, 0], 0.12, 0.2, 0.9);
      k.line([-W, ay, 0], [W, ay, 0], 0.55, 0.5, 1);
      for (i = 0; i <= 16; i++) { var x = -W + (2 * W * i) / 16; k.line([x, ay, 0], [x, ay - (i % 4 ? 0.022 : 0.05), 0], 0.5, 0.3, 1); }
      var bars = [[0, 0.04, 0.22], [0, 0.4, 0.18], [1, 0.16, 0.3], [2, 0.02, 0.12], [2, 0.5, 0.26], [3, 0.3, 0.2], [4, 0.1, 0.16], [4, 0.62, 0.22]], pick = 4;
      for (i = 0; i < bars.length; i++) {
        var b = bars[i], yc = top - b[0] * lh, x0 = -W + 2 * W * b[1], x1 = x0 + 2 * W * b[2], hh = 0.045, on = i === pick;
        k.path([[x0, yc - hh, 0.01], [x1, yc - hh, 0.01], [x1, yc + hh, 0.01], [x0, yc + hh, 0.01]], on ? 1 : 0.6, on ? 1.1 : 0.7, true, on ? 1.2 : 1.02);
        if (on) k.line([x0 + 0.02, yc, 0.01], [x1 - 0.02, yc, 0.01], 0.8, 0.6, 1.1);
      }
      var nx = -W + 2 * W * 0.46;
      for (i = 0; i < 14; i++) { var y0 = top + 0.12 - i * ((top + 0.12 - ay) / 14); k.line([nx, y0, 0.01], [nx, y0 - ((top + 0.12 - ay) / 14) * 0.5, 0.01], 0.8, 0.4, 1.05); }
      k.path([[nx - 0.03, top + 0.16, 0.01], [nx + 0.03, top + 0.16, 0.01], [nx, top + 0.12, 0.01]], 0.9, 0.4, true, 1.1);
      return { p: k.take(n), hw: 0.88, hh: 0.62, yaw: 0.3, sway: 0.2, elev: 0.18, roll: 0 };
    },

    /* A phased-array terminal: a flat panel of patch elements on a thin body, and the beam it
       steers, drawn as wavefronts leaving the face. */
    terminal: function (n) {
      var k = sketch(), i, j, S = 0.62, N = 7, P = (2 * S) / N, e = P * 0.28;
      k.path([[-S, -S, 0], [S, -S, 0], [S, S, 0], [-S, S, 0]], 1, 1.6, true, 1.2);
      k.path([[-S, -S, -0.08], [S, -S, -0.08], [S, S, -0.08], [-S, S, -0.08]], 0.45, 0.6, true);
      for (i = 0; i < 4; i++) {
        var cx = i % 2 ? S : -S, cy = i < 2 ? -S : S;
        k.line([cx, cy, 0], [cx, cy, -0.08], 0.6, 0.6);
      }
      for (i = 0; i < N; i++) for (j = 0; j < N; j++) {
        var x = -S + P * (i + 0.5), y = -S + P * (j + 0.5);
        k.path([[x - e, y - e, 0.02], [x + e, y - e, 0.02], [x + e, y + e, 0.02], [x - e, y + e, 0.02]], 0.8, 0.5, true, 1.05);
      }
      /* the beam: arcs leaving the face toward the upper right */
      for (i = 1; i <= 3; i++) {
        var r = 0.2 + 0.2 * i, pts = [];
        for (j = 0; j <= 20; j++) { var a = -0.5 + (1.0 * j) / 20; pts.push([Math.sin(a) * r, Math.sin(a) * r * 0.3, 0.05 + Math.cos(a) * r * 0.8]); }
        k.path(pts, 1.05 - i * 0.2, 1.3, false, 1.15);
      }
      k.line([0, 0, 0.02], [0, 0, 0.75], 0.7, 0.8);
      return { p: k.take(n), hw: 0.8, hh: 0.8, yaw: 0.65, sway: 0.2, elev: 0.35, roll: 0 };
    },

    /* The link protocol and data security: a chip with a lock on it, its traces running out to
       nodes on every side. */
    link: function (n) {
      var k = sketch(), i, C = 0.22, Z = 0.03;
      k.path([[-C, -C, Z], [C, -C, Z], [C, C, Z], [-C, C, Z]], 1, 1.8, true, 1.2);
      k.path([[-C * 0.82, -C * 0.82, Z], [C * 0.82, -C * 0.82, Z], [C * 0.82, C * 0.82, Z], [-C * 0.82, C * 0.82, Z]], 0.5, 0.7, true);
      /* the lock */
      k.path([[-0.08, -0.1, Z + 0.01], [0.08, -0.1, Z + 0.01], [0.08, 0.02, Z + 0.01], [-0.08, 0.02, Z + 0.01]], 1, 1.4, true, 1.2);
      var arc = [];
      for (i = 0; i <= 12; i++) { var a = (i / 12) * Math.PI; arc.push([Math.cos(a) * 0.055, 0.02 + Math.sin(a) * 0.07, Z + 0.01]); }
      k.path(arc, 1, 1.2, false, 1.2);
      /* traces: out from each side, a bend, then a node */
      var R = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (var sd = 0; sd < 4; sd++) {
        var ux = R[sd][0], uy = R[sd][1], vx = -uy, vy = ux;
        for (i = 0; i < 5; i++) {
          var o = -0.16 + i * 0.08, L1 = 0.12 + ((i * 37) % 5) * 0.05, L2 = 0.1 + ((i * 53) % 4) * 0.06, bend = (i - 2) * 0.06;
          var a0 = [ux * C + vx * o, uy * C + vy * o, 0], a1 = [ux * (C + L1) + vx * o, uy * (C + L1) + vy * o, 0];
          var a2 = [a1[0] + ux * L2 + vx * bend, a1[1] + uy * L2 + vy * bend, 0];
          k.path([a0, a1, a2], 0.75, 0.6);
          k.ring(a2[0] + ux * 0.022, a2[1] + uy * 0.022, 0.022, 0, 0.9, 0.5, 1.05);
        }
      }
      return { p: k.take(n), hw: 0.85, hh: 0.85, yaw: 0, sway: 0.3, elev: 0.15, roll: 0 };
    },

    /* A dedicated ground gateway: a dish on its pedestal, pointed up, with its feed. */
    gateway: function (n) {
      var k = sketch(), i, j, R = 0.5, tilt = 0.75;
      var ax = [0, Math.cos(tilt), Math.sin(tilt)], ex = [1, 0, 0], ey = [0, -Math.sin(tilt), Math.cos(tilt)], C = [0, 0.2, 0];
      function at(r, a, depth) {
        return [C[0] + ex[0] * Math.cos(a) * r + ey[0] * Math.sin(a) * r + ax[0] * depth,
                C[1] + ex[1] * Math.cos(a) * r + ey[1] * Math.sin(a) * r + ax[1] * depth,
                C[2] + ex[2] * Math.cos(a) * r + ey[2] * Math.sin(a) * r + ax[2] * depth];
      }
      var rings = [1, 0.75, 0.5, 0.25];
      for (j = 0; j < rings.length; j++) {
        var pts = [], r = R * rings[j], d = 0.22 * rings[j] * rings[j];
        for (i = 0; i <= 40; i++) pts.push(at(r, (i / 40) * Math.PI * 2, d));
        k.path(pts, j ? 0.5 : 1, j ? 0.7 : 1.5, false, j ? 1.05 : 1.2);
      }
      for (i = 0; i < 12; i++) {
        var rib = [];
        for (j = 0; j <= 4; j++) { var rr = R * (0.1 + 0.9 * j / 4); rib.push(at(rr, (i / 12) * Math.PI * 2, 0.22 * (rr / R) * (rr / R))); }
        k.path(rib, 0.4, 0.5);
      }
      /* the feed and its three struts */
      var feed = [C[0] + ax[0] * 0.45, C[1] + ax[1] * 0.45, C[2] + ax[2] * 0.45];
      for (i = 0; i < 3; i++) k.line(at(R, i * 2.094 + 0.5, 0.22), feed, 0.6, 0.7);
      k.ring(feed[0], feed[1], 0.03, feed[2], 1, 0.6, 1.2);
      /* pedestal and base */
      k.line([0, 0.15, 0], [0, -0.55, 0], 1, 1.4, 1.2);
      k.line([-0.06, 0.15, 0], [-0.06, -0.55, 0], 0.6, 1);
      k.line([0.06, 0.15, 0], [0.06, -0.55, 0], 0.6, 1);
      k.path([[-0.3, -0.55, -0.2], [0.3, -0.55, -0.2], [0.3, -0.55, 0.2], [-0.3, -0.55, 0.2]], 0.9, 1, true);
      return { p: k.take(n), hw: 0.7, hh: 0.8, yaw: 0.5, sway: 0.3, elev: 0.25, roll: 0 };
    },

    /* A marketplace: a cloud with two gears turning in it, and three lines down to the
       satellites it serves. Software is deployed to the cloud and reached from below. */
    market: function (n) {
      var k = sketch(), i, UP = 0.12, BASE = -0.38 + UP, FRONT = 0.06;
      /* The cloud: three circles on a flat base. Only the outer edge of each is drawn. */
      var puff = [[-0.5, -0.08 + UP, 0.3], [-0.08, 0.2 + UP, 0.42], [0.47, -0.02 + UP, 0.36]], SEG = 48;
      function inside(x, y, skip) {
        for (var q = 0; q < puff.length; q++) {
          if (q === skip) continue;
          var ex = x - puff[q][0], ey = y - puff[q][1];
          if (ex * ex + ey * ey < puff[q][2] * puff[q][2]) return true;
        }
        return x > puff[0][0] && x < puff[2][0] && y > BASE && y < puff[0][1];
      }
      for (var c = 0; c < puff.length; c++) for (i = 0; i < SEG; i++) {
        var a0 = (i / SEG) * TAU, a1 = ((i + 1) / SEG) * TAU, am = (a0 + a1) / 2, P = puff[c];
        if (!inside(P[0] + Math.cos(am) * P[2], P[1] + Math.sin(am) * P[2], c))
          k.line([P[0] + Math.cos(a0) * P[2], P[1] + Math.sin(a0) * P[2], 0], [P[0] + Math.cos(a1) * P[2], P[1] + Math.sin(a1) * P[2], 0], 1, 1.5, 1.25);
      }
      k.line([puff[0][0], BASE, 0], [puff[2][0], BASE, 0], 1, 1.5, 1.25);
      /* A gear: teeth round the rim, and the hole for its shaft. */
      function gear(x, y, r, teeth, turn) {
        var p = [], step = TAU / teeth, root = r * 0.76, cut = [[root, 0], [root, 0.22], [r, 0.32], [r, 0.68], [root, 0.78]];
        for (var t = 0; t < teeth; t++) for (var e = 0; e < cut.length; e++) {
          var th = turn + (t + cut[e][1]) * step;
          p.push([x + Math.cos(th) * cut[e][0], y + Math.sin(th) * cut[e][0], FRONT]);
        }
        k.path(p, 1, 1.6, true, 1.2);
        k.ring(x, y, r * 0.36, FRONT, 0.9, 1.6);
      }
      gear(-0.16, -0.06 + UP, 0.225, 9, 0);
      gear(0.2, 0.17 + UP, 0.15, 7, 0.3);
      /* The lines down, each ending in a node. */
      var drop = [[-0.3, -0.7], [0, -0.86], [0.3, -0.7]];
      for (i = 0; i < drop.length; i++) {
        k.line([drop[i][0], BASE, 0], [drop[i][0], drop[i][1] + UP + 0.05, 0], 0.75, 1);
        k.ring(drop[i][0], drop[i][1] + UP, 0.05, 0, 1, 2);
      }
      return { p: k.take(n), hw: 0.84, hh: 0.84, yaw: 0, sway: 0.32, elev: 0.1, roll: 0 };
    },
  };

  /* The matrix for a yaw, an elevation and a roll: the same turns, in the same order, as draw(). */
  function rot(yaw, pit, roll) {
    var cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit), cr = Math.cos(roll), sr = Math.sin(roll);
    return [cyw * cr - syw * sp * sr, -cp * sr, syw * cr + cyw * sp * sr,
            cyw * sr + syw * sp * cr, cp * cr, syw * sr - cyw * sp * cr,
            -syw * cp, sp, cyw * cp];
  }

  function buildApps() {
    var g, i, at = 0, per = Math.floor(COUNT / APPS.length);
    for (var k = 0; k < shapes.length; k++) {
      var sh = shapes[k].s;
      if (!sh.apps) continue;
      var data = new Float32Array(COUNT * STRIDE), meta = [];
      at = 0;
      for (g = 0; g < APPS.length; g++) {
        var n = g === APPS.length - 1 ? COUNT - at : per, m = (APP[APPS[g]] || APP.market)(n), p = m.p, have = (p.length / 5) | 0;
        for (i = 0; i < n; i++) {
          var q = (at + i) * STRIDE, s = i * 5, on = i < have;
          data[q] = PART; data[q + 1] = g;
          if (on) { data[q + 2] = p[s]; data[q + 3] = p[s + 1]; data[q + 4] = p[s + 2]; }
          data[q + 7] = on ? p[s + 3] : 0; data[q + 8] = on ? p[s + 4] : 1; data[q + 9] = on && (i * 7919) % 23 === 0 ? 0.5 : 0;
        }
        /* Half the width and height of the group as seen, across its sway. */
        var hw = 0.05, hh = 0.05;
        for (var e = -1; e <= 1; e++) {
          var R = rot(m.yaw + m.sway * e, m.elev, m.roll);
          for (i = 0; i < have; i += 3) {
            s = i * 5;
            hw = Math.max(hw, Math.abs(R[0] * p[s] + R[1] * p[s + 1] + R[2] * p[s + 2])); hh = Math.max(hh, Math.abs(R[3] * p[s] + R[4] * p[s + 1] + R[5] * p[s + 2]));
          }
        }
        if (have) { m.hw = hw; m.hh = hh; }
        m.p = null; m.name = APPS[g]; meta.push(m); at += n;
      }
      sh.data = data; sh.meta = meta; sh.G = new Float32Array(APPS.length * 12); sh.slot = null;
    }
  }
  /* Where each group goes: the middle of its slot on the page, as large as the slot allows. With
     no slots on the page the groups are laid out in a row, or two rows on a tall canvas. */
  function placeApps(sh, t) {
    var c = canvas.getBoundingClientRect(), i, n = sh.meta.length;
    if (!sh.slot) {
      var root = SLOTS || SCRUB || canvas.parentNode; sh.slot = [];
      for (i = 0; i < n; i++) sh.slot.push(root && root.querySelector ? root.querySelector('[data-particle-slot="' + sh.meta[i].name + '"]') : null);
    }
    var slots = sh.slot, cols = W >= H * 1.1 ? n : Math.ceil(n / 2), rows = Math.ceil(n / cols);
    for (i = 0; i < n; i++) {
      var m = sh.meta[i], e = slots[i], x, y, w = 0, h = 0;
      if (e) {
        var r = e.getBoundingClientRect();
        w = r.width * dpr; h = r.height * dpr; x = (r.left - c.left) * dpr + w / 2; y = (r.top - c.top) * dpr + h / 2;
        if (e.isConnected === false) sh.slot = null; // gone from the page: look again next frame
      }
      if (!(w > 0 && h > 0)) {
        w = (W * 0.86) / cols; h = (H * 0.56) / rows;
        x = W * 0.07 + w * ((i % cols) + 0.5); y = H * 0.24 + h * (Math.floor(i / cols) + 0.5); w *= 0.8; h *= 0.8;
      }
      var R = rot(m.yaw + m.sway * Math.sin(t * 0.3 + i * 1.7), m.elev, m.roll), o12 = i * 12;
      for (var j = 0; j < 9; j++) sh.G[o12 + j] = R[j];
      sh.G[o12 + 9] = (x - sh.cx) / sh.U; sh.G[o12 + 10] = -(y - sh.cy) / sh.U;
      sh.G[o12 + 11] = (Math.min(w / (2 * m.hw), h / (2 * m.hh)) * 0.94) / sh.U;
    }
  }
  buildApps();
  function toInt16(v) {
    if (typeof v !== 'string') return v;
    var bin = atob(v), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Int16Array(bytes.buffer);
  }

  /* ---------- evaluation ---------- */

  var P1 = new Float32Array(COUNT * 6), P2 = new Float32Array(COUNT * 6); // x, y, z, alpha, sx, sy
  var seedR = rng(97), delay = new Float32Array(COUNT), swirl = new Float32Array(COUNT * 3), phase = new Float32Array(COUNT);
  for (var di = 0; di < COUNT; di++) {
    delay[di] = seedR() * 0.38;
    var su = seedR() * 2 - 1, sth = seedR() * TAU, sq = Math.sqrt(1 - su * su);
    swirl[di * 3] = Math.cos(sth) * sq; swirl[di * 3 + 1] = su; swirl[di * 3 + 2] = Math.sin(sth) * sq;
    phase[di] = seedR() * TAU;
  }
  var tmp = [0, 0, 0];

  function rigid(x, y, z, w, t, out, off) {
    var a = w * t, c = Math.cos(a), s = Math.sin(a);
    out[off] = x * c + z * s; out[off + 1] = y; out[off + 2] = -x * s + z * c;
  }
  function orbit(R, inc, raan, ph, w, t, out, off) {
    var a = ph + w * t, x = R * Math.cos(a), z = R * Math.sin(a);
    var y1 = -z * Math.sin(inc), z1 = z * Math.cos(inc), cr = Math.cos(raan), sr = Math.sin(raan);
    out[off] = x * cr + z1 * sr; out[off + 1] = y1; out[off + 2] = -x * sr + z1 * cr;
  }
  function evalShape(sh, t, out) {
    var d = sh.data, an = sh.anchors, A = sh.A, i, q, k;
    if (sh.apps) placeApps(sh, t);
    var G = sh.G;
    for (i = 0; i < an.length; i++) {
      q = an[i];
      if (q[0] === ORBIT) orbit(q[1], q[2], q[3], q[4], q[5], t, A, i * 3);
      else rigid(q[1], q[2], q[3], q[4], t, A, i * 3);
    }
    var sk = sh.seek, near = sh.near;
    for (i = 0; i < sk.length; i++) {
      var s3 = sk[i][0] * 3, best = sk[i][1], bestD = 1e9;
      for (k = 0; k < sk[i][2]; k++) {
        var n3 = (sk[i][1] + k) * 3, nx = A[n3] - A[s3], ny = A[n3 + 1] - A[s3 + 1], nz = A[n3 + 2] - A[s3 + 2], nd = nx * nx + ny * ny + nz * nz;
        if (nd < bestD) { bestD = nd; best = sk[i][1] + k; }
      }
      near[i] = best;
    }
    for (i = 0; i < COUNT; i++) {
      q = i * STRIDE; k = i * 6;
      var kind = d[q], al = d[q + 7];
      out[k + 4] = 0; out[k + 5] = 0;
      if (kind === RIGID) rigid(d[q + 1], d[q + 2], d[q + 3], d[q + 4], t, out, k);
      else if (kind === ORBIT) orbit(d[q + 1], d[q + 2], d[q + 3], d[q + 4], d[q + 5], t, out, k);
      else if (kind === NODE) {
        var a0 = d[q + 1] * 3;
        out[k] = A[a0]; out[k + 1] = A[a0 + 1]; out[k + 2] = A[a0 + 2]; out[k + 4] = d[q + 2]; out[k + 5] = d[q + 3];
      } else if (kind === PART) {
        /* A point of one group: turned by the group's own pose, scaled, and set down in its slot.
           It is flat by then, so its depth goes into its brightness. */
        var g = d[q + 1] * 12, lx = d[q + 2], ly = d[q + 3], lz = d[q + 4], sc = G[g + 11];
        out[k] = G[g + 9] + (G[g] * lx + G[g + 1] * ly + G[g + 2] * lz) * sc;
        out[k + 1] = G[g + 10] + (G[g + 3] * lx + G[g + 4] * ly + G[g + 5] * lz) * sc;
        out[k + 2] = 0;
        var dep = (G[g + 6] * lx + G[g + 7] * ly + G[g + 8] * lz + 1) * 0.5; dep = dep < 0 ? 0 : dep > 1 ? 1 : dep;
        al *= (0.36 + 0.64 * dep) / 0.68;
      } else {
        var end = d[q + 2]; if (end < 0) end = near[-end - 1];
        var a = d[q + 1] * 3, b = end * 3, u = d[q + 3] + d[q + 4] * t; u -= Math.floor(u);
        var dx = A[b] - A[a], dy = A[b + 1] - A[a + 1], dz = A[b + 2] - A[a + 2];
        out[k] = A[a] + dx * u; out[k + 1] = A[a + 1] + dy * u; out[k + 2] = A[a + 2] + dz * u;
        al *= 0.35 + 0.65 * Math.sin(Math.PI * u);
        var range = d[q + 5];
        if (range > 0) {
          var dist = Math.sqrt(dx * dx + dy * dy + dz * dz), f = 1 - dist / range;
          al *= f <= 0 ? 0 : f >= 0.35 ? 1 : f / 0.35;
        }
      }
      out[k + 3] = al;
    }
  }

  /* ---------- canvas ---------- */

  var ctx = canvas.getContext('2d');
  var dpr = 1, W = 0, H = 0, U = 1, cx = 0, cy = 0;
  function resize() {
    var r = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(1, Math.round(r.width * dpr)); H = Math.max(1, Math.round(r.height * dpr));
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;
    /* fit can be a pair: one value for a wide canvas, one for a tall one. */
    var tall = W < H ? 1 : 0, i;
    U = (FIT.length ? FIT[tall] : FIT) * Math.min(W, H); cx = FOCUS[0] * W; cy = FOCUS[1] * H;
    /* Each form has its own place and size. Only the model differs from the rest. */
    for (i = 0; i < shapes.length; i++) {
      var sh = shapes[i].s; sh.cx = cx; sh.cy = cy; sh.U = U;
      if (sh.model) {
        var mf = MODELS[sh.mi].focus || FOCUS, mt = MODELS[sh.mi].fit || FIT;
        if (typeof mf[0] !== 'number') mf = mf[tall];
        sh.cx = mf[0] * W; sh.cy = mf[1] * H; sh.U = (mt.length ? mt[tall] : mt) * Math.min(W, H);
      }
      if (sh.apps) { sh.cx = W / 2; sh.cy = H / 2; sh.U = 0.5 * Math.min(W, H); sh.slot = null; }
      if (sh.words) sh.data = buildWords();
    }
  }

  /* The text, drawn in particles. It is rastered off screen in the brand face and its ink is
     sampled, so the points land on the letterforms. One line on a wide canvas, a word per line
     on a narrow one. Built for the current canvas size. */
  function buildWords() {
    var data = new Float32Array(COUNT * STRIDE), r = rng(71), i;
    var cw = W / dpr, ch = H / dpr, Uc = U / dpr;
    var oneLine = cw >= 900 && cw / ch > 1.15, lines = oneLine ? [WORDS] : WORDS.split(/\s+/);
    var c = document.createElement('canvas'), g = c.getContext('2d'), probe = 100, LH = 1.1;
    function face(px) { g.font = '500 ' + px + 'px ' + FONT; if ('letterSpacing' in g) g.letterSpacing = -0.03 * px + 'px'; }
    face(probe);
    var widest = 1;
    for (i = 0; i < lines.length; i++) widest = Math.max(widest, g.measureText(lines[i]).width);
    /* The cap is 55rem, so it grows with the page's root size on a large monitor. */
    var rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    var fs = probe * Math.min(Math.min(cw * (oneLine ? 0.6 : 0.72), 55 * rem) / widest, (ch * 0.5) / (lines.length * LH * probe));
    var SS = 2, bw = Math.ceil((widest / probe) * fs) + 16, bh = Math.ceil(lines.length * LH * fs) + 16;
    c.width = bw * SS; c.height = bh * SS;
    g.scale(SS, SS); face(fs);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (i = 0; i < lines.length; i++) g.fillText(lines[i], bw / 2, 8 + (i + 0.5) * LH * fs);
    var img = g.getImageData(0, 0, c.width, c.height).data, x, y, area = 0;
    for (i = 3; i < img.length; i += 4) if (img[i] > 128) area++;
    /* Sample the ink on an even, staggered grid, pitched so the grid holds about COUNT points.
       Even spacing keeps the letters clean. */
    var pitch = Math.max(1, Math.sqrt(area / (COUNT * 0.866 * 0.97))), spots = [], row = 0; // a staggered grid holds 1 / (0.866 pitch squared) points
    for (y = pitch / 2; y < c.height; y += pitch * 0.866, row++) {
      for (x = (row % 2 ? pitch : pitch / 2); x < c.width; x += pitch) {
        if (img[((y | 0) * c.width + (x | 0)) * 4 + 3] > 128) spots.push(x / SS - bw / 2, y / SS - bh / 2);
      }
    }
    var have = spots.length / 2, dot = Math.max(1.2, Math.min(2.2, (pitch / SS) * 0.86));
    var size = dot / Math.max(0.75, Math.min(1.7, Uc / 300)), order = new Uint32Array(COUNT);
    for (i = 0; i < COUNT; i++) order[i] = i;
    for (i = COUNT - 1; i > 0; i--) { var j = (r() * (i + 1)) | 0, t = order[i]; order[i] = order[j]; order[j] = t; }
    for (i = 0; i < COUNT; i++) {
      /* One point per grid spot, handed out at random so the morph crosses the field. With more
         spots than points, spots are skipped evenly. Points left over sit unseen on a spot. */
      var seen = have > 0 && (have >= COUNT || i < have);
      var sp = !have ? -1 : (have >= COUNT ? ((i * have) / COUNT) | 0 : i < have ? i : (r() * have) | 0) * 2, q = order[i] * STRIDE;
      data[q] = RIGID; data[q + 1] = sp < 0 ? 0 : spots[sp] / Uc; data[q + 2] = sp < 0 ? 0 : -spots[sp + 1] / Uc; data[q + 3] = 0;
      data[q + 7] = seen ? 1.4 : 0; data[q + 8] = size; data[q + 9] = r() < 0.1 ? 0.5 : 0;
    }
    return data;
  }

  var px = 0, py = 0, tx = 0, ty = 0;
  /* Where the pointer or finger is, in canvas pixels. hOn is 1 while it is over the canvas. */
  var hx = 0, hy = 0, hOn = 0, hK = 0, burst = false;
  /* The glow: where the pointer is over the canvas, in canvas pixels, and how lit it is. */
  var glX = 0, glY = 0, gOn = 0, gK = 0;
  var OFF = new Float32Array(COUNT * 2), VEL = new Float32Array(COUNT * 2);
  function locate(clientX, clientY) {
    var r = canvas.getBoundingClientRect();
    hx = (clientX - r.left) * dpr; hy = (clientY - r.top) * dpr;
    return clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom;
  }
  function onPointer(e) {
    if (e.pointerType === 'touch') return; // fingers are followed through touch events, which keep firing while the page scrolls
    tx = (e.clientX / window.innerWidth - 0.5) * 2; ty = (e.clientY / window.innerHeight - 0.5) * 2;
    if (INTERACTIVE) hOn = locate(e.clientX, e.clientY) ? 1 : 0;
    if (GLOW) { var r = canvas.getBoundingClientRect(); glX = (e.clientX - r.left) * dpr; glY = (e.clientY - r.top) * dpr; gOn = glX >= 0 && glY >= 0 && glX <= W && glY <= H ? 1 : 0; }
  }
  function onDown(e) {
    if (e.pointerType === 'touch') return;
    if (locate(e.clientX, e.clientY)) burst = true;
  }
  function onOut(e) { if (!e.relatedTarget) { hOn = 0; gOn = 0; } }
  function onTouch(e) {
    var t = e.touches[0];
    if (!t) { hOn = 0; return; }
    hOn = locate(t.clientX, t.clientY) ? 1 : 0;
    if (e.type === 'touchstart' && hOn) burst = true;
  }
  function onTouchEnd() { hOn = 0; }

  function ease(v) { return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; }

  function draw(t, from, to, prog, intro, step) {
    var A = shapes[from].s, B = shapes[to].s, morphing = prog > 0 && from !== to;
    evalShape(A, t, P1);
    if (morphing) evalShape(B, t, P2);
    var K = morphing ? ease(prog) : 0, occ = A.occ + (B.occ - A.occ) * K, occ2 = occ * occ * 0.97;
    var roll = A.roll + (B.roll - A.roll) * K, elev = A.elev + (B.elev - A.elev) * K;
    var ya = (A.yaw || 0) + (A.spin ? A.spin * t : (A.sway || 0) * Math.sin(t * 0.3)), yb = (B.yaw || 0) + (B.spin ? B.spin * t : (B.sway || 0) * Math.sin(t * 0.3));
    /* A flat form does not lean with the pointer: its groups have to stay in their slots. */
    var pa = A.flat ? 0 : 1, par = PARALLAX * (pa + ((B.flat ? 0 : 1) - pa) * K);
    var yaw = px * 0.07 * par + ya + (yb - ya) * K, pit = elev + py * 0.05 * par;
    var cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit), cr = Math.cos(roll), sr = Math.sin(roll);
    /* Where the form sits and how big it is, eased from one form's to the next's. */
    var cx = A.cx + (B.cx - A.cx) * K, cy = A.cy + (B.cy - A.cy) * K, U = A.U + (B.U - A.U) * K;
    var unit = Math.max(0.75, Math.min(1.7, U / dpr / 300)) * dpr;
    var da = A.data, db = B.data, i, k, q;
    /* Reach of the pointer, how far it pushes, and the kick of a tap. */
    var RAD = Math.max(56, Math.min(120, (U / dpr) * 0.24)) * dpr, RAD2 = RAD * RAD, PUSH = RAD * 0.45;
    var BR = RAD * 2.2, kick = burst ? RAD * 0.34 : 0, damp = Math.pow(0.84, step), live = INTERACTIVE && step > 0;
    burst = false;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = paintColor();
    for (i = 0; i < COUNT; i++) {
      k = i * 6; q = i * STRIDE;
      var x = P1[k], y = P1[k + 1], z = P1[k + 2], al = P1[k + 3], sx = P1[k + 4], sy = P1[k + 5], size = da[q + 8], tw = da[q + 9];
      if (morphing) {
        var m = (prog - delay[i]) / 0.62; m = m <= 0 ? 0 : m >= 1 ? 1 : ease(m);
        if (m > 0) {
          var bend = Math.sin(Math.PI * m) * 0.2;
          x += (P2[k] - x) * m + swirl[i * 3] * bend; y += (P2[k + 1] - y) * m + swirl[i * 3 + 1] * bend; z += (P2[k + 2] - z) * m + swirl[i * 3 + 2] * bend;
          al += (P2[k + 3] - al) * m; sx += (P2[k + 4] - sx) * m; sy += (P2[k + 5] - sy) * m;
          size += (db[q + 8] - size) * m; tw += (db[q + 9] - tw) * m;
        }
      }
      if (intro < 1) {
        /* On load the particles start as a loose cloud and settle into place. */
        var mi = (intro - delay[i]) / 0.62; mi = mi <= 0 ? 0 : mi >= 1 ? 1 : 1 - Math.pow(1 - mi, 3);
        var far = (1 - mi) * 1.5;
        x += swirl[i * 3] * far; y += swirl[i * 3 + 1] * far * 0.7; z += swirl[i * 3 + 2] * far; al *= mi;
      }
      if (al <= 0.004) continue;
      var x1 = x * cyw + z * syw, z1 = -x * syw + z * cyw;
      var y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
      var x3 = x1 * cr - y2 * sr, y3 = x1 * sr + y2 * cr;
      var depth = (z2 + 1) * 0.5; depth = depth < 0 ? 0 : depth > 1 ? 1 : depth;
      al *= 0.36 + 0.64 * depth;
      if (occ > 0) {
        var rr = x3 * x3 + y3 * y3;
        if (z2 < 0 && rr < occ2) al *= 0.14;
        /* Light the limb of the globe so it reads as a solid body. */
        else if (rr + z2 * z2 < occ * occ * 1.04) { var limb = rr / (occ * occ); al *= 0.5 + 1.1 * limb * limb; }
      }
      if (tw > 0) { var s8 = Math.sin(t * 1.9 + phase[i]); s8 = s8 > 0 ? s8 * s8 : 0; al *= 0.7 + tw * s8 * s8 * 0.9; }
      if (al > 1) al = 1;
      var pers = CAM / (CAM - z2), X = cx + (x3 * pers + sx) * U, Y = cy - (y3 * pers + sy) * U, d = size * unit * pers;
      if (live) {
        /* Each particle is on a spring to its place. The pointer pushes it out; a tap kicks it. */
        var j = i * 2, ox = OFF[j], oy = OFF[j + 1], vx = VEL[j], vy = VEL[j + 1], gx = 0, gy = 0;
        var ex = X - hx, ey = Y - hy, e2 = ex * ex + ey * ey;
        if (hK > 0.01 && e2 < RAD2) {
          var ed = Math.sqrt(e2) + 0.01, ef = 1 - ed / RAD; ef = ef * ef * PUSH * hK;
          gx = (ex / ed) * ef; gy = (ey / ed) * ef;
        }
        if (kick && e2 < BR * BR) {
          var bd = Math.sqrt(e2) + 0.01, bf = (1 - bd / BR) * kick;
          vx += (ex / bd) * bf; vy += (ey / bd) * bf;
        }
        if (gx || gy || ox || oy || vx || vy) {
          vx = (vx + (gx - ox) * 0.07 * step) * damp; vy = (vy + (gy - oy) * 0.07 * step) * damp;
          ox += vx * step; oy += vy * step;
          if (!gx && !gy && ox * ox + oy * oy + vx * vx + vy * vy < 0.0004) { ox = oy = vx = vy = 0; }
          OFF[j] = ox; OFF[j + 1] = oy; VEL[j] = vx; VEL[j + 1] = vy;
          X += ox; Y += oy;
        }
      }
      if (d < 2.5 * dpr) { ctx.globalAlpha = al; ctx.fillRect(X - d * 0.5, Y - d * 0.5, d, d); }
      else {
        ctx.globalAlpha = al * 0.1; ctx.beginPath(); ctx.arc(X, Y, d * 1.7, 0, TAU); ctx.fill();
        ctx.globalAlpha = al; ctx.beginPath(); ctx.arc(X, Y, d * 0.5, 0, TAU); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    /* The glow: amethyst laid only over particles already drawn, round the pointer. */
    if (GLOW && gK > 0.01) {
      var GR = Math.max(140, Math.min(260, (U / dpr) * 0.5)) * dpr;
      var gr = ctx.createRadialGradient(glX, glY, 0, glX, glY, GR);
      /* One colour, amethyst (#9966CC), fading out towards the edge. */
      gr.addColorStop(0, 'rgba(153,102,204,1)');
      gr.addColorStop(0.55, 'rgba(153,102,204,1)');
      gr.addColorStop(1, 'rgba(153,102,204,0)');
      ctx.save(); ctx.globalCompositeOperation = 'source-atop'; ctx.globalAlpha = gK; ctx.fillStyle = gr;
      ctx.fillRect(glX - GR, glY - GR, GR * 2, GR * 2); ctx.restore();
    }
  }

  /* ---------- timeline ---------- */

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cur = 0, nxt = 0, mark = 0, state = 'hold', raf = 0, running = false, visible = true, start = 0, last = 0, clock = 0;

  function indexOf(name) { for (var i = 0; i < shapes.length; i++) if (shapes[i].name === name) return i; return -1; }
  var scrub = 0, told = -1;
  /* How far the scrub element has been scrolled through, 0 to 1. The canvas sits in a sticky
     stage inside it, so its offset from the top of the element is the distance scrolled. This
     holds for the window and for any scrolling container. */
  function scrolled() {
    var r = SCRUB.getBoundingClientRect(), c = canvas.getBoundingClientRect(), span = r.height - c.height;
    return span > 0 ? Math.max(0, Math.min(1, (c.top - r.top) / span)) : 0;
  }
  /* One frame, no motion. With scrub it shows the first form, then the second past the half way point. */
  function still() {
    if (SCRUB && shapes.length > 1) {
      var at = scrolled();
      if (onProgress) onProgress(at);
      /* No motion: show whichever form the scroll has reached. */
      var idx = 0;
      for (var ri = 0; ri < RANGES.length && ri < shapes.length - 1; ri++) if (at >= (RANGES[ri][0] + RANGES[ri][1]) / 2) idx = ri + 1;
      draw(6, idx, idx, 0, 1, 0);
      return;
    }
    var i = indexOf(STILL); draw(6, i < 0 ? 0 : i, i < 0 ? 0 : i, 0, 1, 0);
  }
  function frame(now) {
    raf = 0;
    if (!running) return;
    if (!last) last = now;
    var dt = Math.min(64, now - last); last = now; clock += dt;
    px += (tx - px) * 0.04; py += (ty - py) * 0.04;
    hK += (hOn - hK) * 0.16;
    gK += (gOn - gK) * 0.12;
    var prog = 0, step = Math.min(2.5, dt / 16.67);
    if (SCRUB && shapes.length > 1) {
      /* Scroll drives the morphs, each over its part of the scroll given by scrubRange. Between
         them a form is held. The eased value keeps it smooth on a notched wheel. */
      scrub += (scrolled() - scrub) * Math.min(1, 0.16 * step);
      if (onProgress && Math.abs(scrub - told) > 0.0004) { told = scrub; onProgress(scrub); }
      /* Which morph the scroll is in: the last one whose range has started. */
      var seg = 0, finalSeg = Math.min(RANGES.length, shapes.length - 1) - 1;
      while (seg < finalSeg && scrub >= RANGES[seg + 1][0]) seg++;
      prog = Math.max(0, Math.min(1, (scrub - RANGES[seg][0]) / (RANGES[seg][1] - RANGES[seg][0])));
      var lead = prog >= 0.5 ? seg + 1 : seg;
      if (announced !== lead) { announced = lead; if (onShape) onShape(shapes[lead].name, lead); }
      draw(clock / 1000, seg, seg + 1, prog, INTRO ? Math.min(1, clock / INTRO) : 1, step);
      raf = requestAnimationFrame(frame);
      return;
    }
    if (state === 'hold') {
      if (shapes.length > 1 && HOLD >= 0 && clock - mark >= HOLD && auto) { nxt = (cur + 1) % shapes.length; state = 'morph'; mark = clock; }
    }
    if (state === 'morph') {
      prog = (clock - mark) / MORPH;
      if (prog >= 1) { cur = nxt; state = 'hold'; mark = clock; prog = 0; }
      else if (prog >= 0.5 && announced !== nxt) { announced = nxt; if (onShape) onShape(shapes[nxt].name, nxt); }
    }
    draw(clock / 1000, cur, state === 'morph' ? nxt : cur, prog, INTRO ? Math.min(1, clock / INTRO) : 1, step);
    raf = requestAnimationFrame(frame);
  }
  var auto = o.autoplay !== false, announced = 0;
  function play() { if (running || reduce || !visible) return; running = true; last = 0; raf = requestAnimationFrame(frame); }
  function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }

  var ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(function () { resize(); if (reduce) still(); }) : null;
  if (ro) ro.observe(canvas); else window.addEventListener('resize', resize);
  var io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(function (en) {
    visible = en[0].isIntersecting; if (visible) play(); else stop();
  }) : null;
  if (io) io.observe(canvas);
  var passive = { passive: true };
  if (!reduce && (PARALLAX || INTERACTIVE || GLOW)) window.addEventListener('pointermove', onPointer, passive);
  if (!reduce && GLOW && !INTERACTIVE) document.addEventListener('pointerleave', onOut, passive);
  if (!reduce && INTERACTIVE) {
    window.addEventListener('pointerdown', onDown, passive);
    window.addEventListener('pointerout', onOut, passive);
    window.addEventListener('touchstart', onTouch, passive);
    window.addEventListener('touchmove', onTouch, passive);
    window.addEventListener('touchend', onTouchEnd, passive);
    window.addEventListener('touchcancel', onTouchEnd, passive);
  }

  resize();
  /* Draw the words again once the brand face has loaded. */
  var hasWords = shapes.some(function (sh) { return sh.s.words; }), alive = true;
  if (hasWords && document.fonts && document.fonts.load) {
    document.fonts.load('500 48px ' + FONT, WORDS).then(function () { if (alive) { resize(); if (reduce) still(); } }, function () {});
  }
  MODELS.forEach(function (M, mi) {
    if (!shapes.some(function (sh) { return sh.s.model && sh.s.mi === mi; })) return;
    if (M.data) buildModel(toInt16(M.data), mi);
    else if (M.src && window.fetch) {
      fetch(M.src).then(function (r) { return r.arrayBuffer(); }).then(function (buf) {
        if (alive) { buildModel(new Int16Array(buf, 0, (buf.byteLength >> 3) << 2), mi); if (reduce) still(); }
      }, function () {});
    }
  });
  if (reduce && SCRUB) window.addEventListener('scroll', still, { passive: true, capture: true });
  /* A still frame is redrawn when the page's theme class changes, so it takes the new colour. */
  var mo = LIVE_COLOR && reduce && typeof MutationObserver !== 'undefined'
    ? new MutationObserver(function () { colorAt = -1e9; still(); }) : null;
  if (mo) mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  if (onShape) onShape(shapes[0].name, 0);
  if (reduce) still(); else play();

  return {
    /** Morph to a form by name. */
    goTo: function (name) {
      var i = indexOf(name);
      if (i < 0 || reduce) return;
      if (state === 'morph') cur = nxt;
      if (i === cur) return;
      nxt = i; state = 'morph'; mark = clock;
    },
    /** Move or resize the form, e.g. when the layout crosses a breakpoint. */
    set: function (next) {
      if (next && next.focus) FOCUS = next.focus;
      if (next && next.fit) FIT = next.fit;
      resize();
      if (reduce) still();
    },
    /** Names of the forms, in play order. */
    shapes: shapes.map(function (s) { return s.name; }),
    pause: stop,
    resume: play,
    destroy: function () {
      alive = false;
      stop();
      window.removeEventListener('scroll', still, { capture: true });
      if (ro) ro.disconnect(); else window.removeEventListener('resize', resize);
      if (io) io.disconnect();
      if (mo) mo.disconnect();
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('pointerleave', onOut);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerout', onOut);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    },
  };
}
