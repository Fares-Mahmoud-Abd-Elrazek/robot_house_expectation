/* =====================================================================
   scene.js — المشهد ثلاثي الأبعاد (الدور رقم 2: الـ3D)
   محتاج: three.js (r149) متحمّل قبله. ولازم يتحمّل قبل app.js.

   اللي app.js بيستخدمه:
     Scene3D.init(canvas)                 تشغيل المشهد (بترجع false لو WebGL مش شغال)
     Scene3D.setRound(listing, seed, all) بناء الشارع والبيت لجولة جديدة
     Scene3D.setView(name)                'street' | 'side' | 'top' | 'reset'
     Scene3D.setTagText(text)             الاسم اللي فوق البيت (#houseTag)
     Scene3D.resize()                     لو مقاس الـcanvas اتغير
     Scene3D.debug() / Scene3D.bench(n)   أرقام الأداء

   listing = { id, area, bedrooms, floor, condition }
   all     = كل البيوت (للجيران). لو مش مبعوتة بناخد DEMO_LISTINGS لو موجودة.

   الملف 3 أجزاء: (1) شكل البيت من البيانات (2) الكاميرا (3) الأداء
   ===================================================================== */
window.Scene3D = (function () {
  'use strict';

  let renderer, scene, camera, canvas;
  let roundGroup = null;          // كل حاجة بتتغير مع الجولة
  let highlight = null;           // حلقتين التمييز حوالين البيت
  let house = null;               // { w, d, h, storeys, z }
  let unit = null;                // الأشكال الأساسية المشتركة
  let ready = false, dirty = true, lastT = 0, lastDraw = 0;
  let W = 1, H = 1, calm = false;

  const FRONT_Z = 6.4;            // خط واجهات البيوت على الشارع

  // ---------- شكل البيت حسب الحالة ----------
  const PALETTE = {
    'ممتاز':       { wall: 0xf6e8ca, trim: 0xfffaf0, roof: 0xe0d2b4, glass: 0xffd79a, patch: 0xeadcc0, glow: 1.0 },
    'جيد جداً':    { wall: 0xe8d9b8, trim: 0xf7efdd, roof: 0xd2c3a3, glass: 0xf7c983, patch: 0xdccdaa, glow: 0.85 },
    'جيد':         { wall: 0xd6c6a6, trim: 0xe6dbc2, roof: 0xc2b394, glass: 0xd8a868, patch: 0xc9b995, glow: 0.55 },
    'يحتاج ترميم': { wall: 0xa89c8a, trim: 0xbcb2a2, roof: 0x968b7a, glass: 0x33414f, patch: 0x7d7364, glow: 0.12 }
  };
  const NEIGHBOUR_WALLS = [0xd8c9ad, 0xbfae90, 0xc9b79c, 0x9fa6a8, 0xd6b49a, 0xa9b0a2, 0xc4a98c, 0xb9b3a6];

  // المساحة → العرض والعمق (بحد أدنى وأقصى) ، الطابق → عدد الأدوار
  const widthFor = (area) => Math.min(14, Math.max(7, Math.sqrt(area) * 0.80));
  const depthFor = (area) => Math.min(13, Math.max(6.5, Math.sqrt(area) * 0.74));
  const storeysFor = (floor) => (floor >= 8 ? 4 : floor >= 4 ? 3 : 2);

  // عشوائية بالبذرة: نفس البذرة = نفس الشارع بالظبط
  function seeded(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* =================================================================
     الأداء: Instancing
     بدل ما كل شباك وحيطة يبقى Mesh لوحده (رسمة لوحده للكارت)،
     بنجمّع كل القطع اللي ليها نفس الشكل والخامة في InstancedMesh واحد.
     ================================================================= */
  const materials = new Map();
  function material(key) {
    if (materials.has(key)) return materials.get(key);
    let m;
    if (key === 'solid') {
      m = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true });
    } else if (key === 'shadow') {
      m = new THREE.MeshBasicMaterial({ color: 0x1a1c26, transparent: true, opacity: 0.22, depthWrite: false });
    } else {                                   // "glow:لون:شدة"
      const [, color, power] = key.split(':');
      m = new THREE.MeshLambertMaterial({
        color: Number(color), emissive: Number(color), emissiveIntensity: Number(power), flatShading: true
      });
    }
    materials.set(key, m);
    return m;
  }
  const glow = (color, power) => 'glow:' + color + ':' + power;

  function createBuilder() {
    const batches = new Map();
    const obj = new THREE.Object3D();
    const place = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    const one = new THREE.Vector3(1, 1, 1);
    const tint = new THREE.Color();
    let tintOn = false;

    function add(shape, mat, color, s, p, r) {
      const key = shape + '|' + mat;
      if (!batches.has(key)) batches.set(key, { shape, mat, matrices: [], colors: [] });
      const b = batches.get(key);
      obj.position.set(p[0], p[1], p[2]);
      obj.rotation.set(r ? r[0] : 0, r ? r[1] : 0, r ? r[2] : 0);
      obj.scale.set(s[0], s[1], s[2]);
      obj.updateMatrix();
      b.matrices.push(new THREE.Matrix4().multiplyMatrices(place, obj.matrix));
      if (mat === 'solid') {
        const c = new THREE.Color(color);
        if (tintOn) c.lerp(tint, 0.22);
        b.colors.push(c);
      }
    }

    return {
      // مكان واتجاه المجسم اللي هنبنيه دلوقتي (بيت / شجرة / عربية)
      at(x, y, z, rotY, tintColor) {
        place.compose(new THREE.Vector3(x, y, z), q.setFromAxisAngle(up, rotY || 0), one);
        tintOn = tintColor !== undefined;
        if (tintOn) tint.setHex(tintColor);
      },
      box(w, h, d, color, x, y, z) { add('box', 'solid', color, [w, h, d], [x, y, z]); },
      glass(w, h, d, mat, x, y, z) { add('box', mat, 0, [w, h, d], [x, y, z]); },
      cyl(radius, h, color, x, y, z, r) { add('cyl', 'solid', color, [radius, h, radius], [x, y, z], r); },
      leaf(radius, color, x, y, z) { add('leaf', 'solid', color, [radius, radius, radius], [x, y, z]); },
      shadow(radius, x, y, z) { add('disc', 'shadow', 0, [radius, radius * 0.85, 1], [x, y, z], [-Math.PI / 2, 0, 0]); },
      flush(group) {
        batches.forEach(b => {
          const mesh = new THREE.InstancedMesh(unit[b.shape], material(b.mat), b.matrices.length);
          b.matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
          b.colors.forEach((c, i) => mesh.setColorAt(i, c));
          mesh.frustumCulled = false;   // القطع متوزعة في الشارع كله
          group.add(mesh);
        });
      }
    };
  }

  /* =================================================================
     (1) بناء بيت من مواصفاته
     ================================================================= */
  function buildHouse(B, l, seed, hero) {
    const condition = {
      Excellent: 'ممتاز',
      'Very good': 'جيد جداً',
      Good: 'جيد',
      'Needs renovation': 'يحتاج ترميم'
    }[l.condition] || l.condition;
    const p = PALETTE[condition] || PALETTE['جيد'];
    const rnd = seeded(seed);
    const w = widthFor(l.area), d = depthFor(l.area);
    const storeys = storeysFor(l.floor || 0);
    const storeyH = 2.9, totalH = storeys * storeyH, base = 0.45;

    // بيت الجولة أفتح من جيرانه عشان يبان هو البطل
    const lighten = (hex, k) => new THREE.Color(hex).lerp(new THREE.Color(0xffffff), k);
    const wall = hero ? lighten(p.wall, 0.14) : p.wall;
    const trim = hero ? lighten(p.trim, 0.084) : p.trim;
    const glass = glow(p.glass, p.glow * 0.45);

    B.box(w + 0.7, base, d + 0.7, 0x8e8578, 0, 0.22, 0);                 // القاعدة

    // الأدوار والشبابيك: عدد الشبابيك من غرف النوم
    const perFloor = Math.max(2, Math.min(5, (l.bedrooms || 2) + 1));
    const winW = Math.min(1.05, (w - 1.2) / perFloor * 0.68), winH = 1.12;
    const sideN = d > 7 ? 2 : 1;
    for (let i = 0; i < storeys; i++) {
      const y0 = base + i * storeyH, wy = y0 + storeyH * 0.58;
      B.box(w, storeyH, d, wall, 0, y0 + storeyH / 2, 0);
      B.box(w + 0.16, 0.16, d + 0.16, trim, 0, y0 + storeyH - 0.08, 0);
      for (let k = 0; k < perFloor; k++) {
        const x = (k / (perFloor - 1) - 0.5) * (w - 1.1);
        B.box(winW + 0.26, winH + 0.26, 0.06, 0x4a4234, x, wy, d / 2 + 0.02);
        B.box(winW + 0.1, 0.08, 0.1, trim, x, wy - winH / 2 - 0.1, d / 2 + 0.08);
        // بيت محتاج ترميم: شوية شبابيك مطفية في الدور الأرضي
        if (i === 0 && l.condition === 'يحتاج ترميم' && k % 3 === 1) {
          B.box(winW, winH, 0.1, 0x2a2b33, x, wy, d / 2 + 0.06);
        } else {
          B.glass(winW, winH, 0.1, glass, x, wy, d / 2 + 0.06);
        }
        B.box(0.06, winH, 0.12, trim, x, wy, d / 2 + 0.08);
      }
      for (let k = 0; k < sideN; k++) {
        const z = (k + 1) / (sideN + 1) * d - d / 2;
        B.box(0.06, winH * 1.05, winW * 1.05, 0x4a4234, w / 2 + 0.02, wy, z);
        B.glass(0.1, winH * 0.8, winW * 0.75, glass, w / 2 + 0.06, wy, z);
      }
    }

    // بلكونة للحالة الممتازة والجيدة جداً
    if (l.condition === 'ممتاز' || l.condition === 'جيد جداً') {
      const by = base + storeyH * 1.05, bw = Math.min(w * 0.5, 3.2), bx = -w * 0.16;
      B.box(bw, 0.16, 1.15, trim, bx, by, d / 2 + 0.55);
      for (let k = 0; k <= 6; k++) B.box(0.06, 0.85, 0.06, trim, bx - bw / 2 + (bw / 6) * k, by + 0.5, d / 2 + 1.1);
      B.box(bw, 0.08, 0.08, trim, bx, by + 0.9, d / 2 + 1.1);
    }

    // المدخل والسلمة والمظلة
    const doorW = 1.25, doorH = 2.15, dx = w * 0.24;
    B.box(doorW + 0.2, doorH + 0.16, 0.1, trim, dx, base + doorH / 2, d / 2 + 0.04);
    B.box(doorW, doorH, 0.12, 0x5a4634, dx, base + doorH / 2, d / 2 + 0.07);
    B.box(doorW + 0.7, 0.14, 0.9, 0x9c9384, dx, 0.52, d / 2 + 0.5);
    B.box(doorW + 1.1, 0.12, 1.0, trim, dx, base + doorH + 0.35, d / 2 + 0.45);

    // السطح: سور + خزان + طبق دش
    const roofY = base + totalH, parH = 0.55, py = roofY + parH / 2;
    B.box(w + 0.2, parH, 0.16, trim, 0, py, d / 2 + 0.02);
    B.box(w + 0.2, parH, 0.16, trim, 0, py, -d / 2 - 0.02);
    B.box(0.16, parH, d + 0.2, trim, w / 2 + 0.02, py, 0);
    B.box(0.16, parH, d + 0.2, trim, -w / 2 - 0.02, py, 0);
    B.box(w, 0.12, d, p.roof, 0, roofY + 0.06, 0);
    B.cyl(0.75, 1.5, 0xd8dde4, -w * 0.24, roofY + 0.85, -d * 0.18);
    B.cyl(0.55, 0.1, 0xc9ced6, w * 0.28, roofY + 0.55, d * 0.1, [-0.9, 0.4, 0]);
    B.box(0.07, 0.5, 0.07, 0x8a8f98, w * 0.28, roofY + 0.28, d * 0.1);

    if (l.condition === 'يحتاج ترميم') {              // بقع في الواجهة + أنقاض
      for (let i = 0; i < 3; i++) {
        const pw = 1.2 + rnd() * 1.8, ph = 0.8 + rnd() * 1.6;
        const px = (rnd() - 0.5) * (w - pw - 0.4);
        const y = base + rnd() * (totalH - ph - 0.4);
        B.box(pw, ph, 0.06, p.patch, px, y + ph / 2, d / 2 + 0.02);
      }
      B.box(1.4, 0.18, 0.9, 0x6d6357, w * 0.1, roofY + 0.2, -d * 0.2);
    } else if (l.condition === 'ممتاز') {             // زرع على السطح
      for (let i = 0; i < 3; i++) B.leaf(0.42, 0x4e7d4a, -w / 2 + 0.7 + i * 0.9, roofY + 0.45, -d / 2 + 0.7);
    }

    B.shadow(Math.max(w, d) * 0.78, 0, 0.02, 0);      // ظل رخيص بدل shadow maps
    return { w: w, d: d, h: totalH, storeys: storeys };
  }

  // ---------- الشارع والحي ----------
  function buildStreet(B, seed, neighbours, curW) {
    const rnd = seeded(seed ^ 0x9e3779b9);

    B.at(0, 0, 0);
    B.box(180, 0.12, 7.6, 0x24272e, 0, 0.06, 0);                        // أسفلت
    [-1, 1].forEach(s => {
      B.box(180, 0.2, 2.6, 0x6b665a, 0, 0.1, s * (FRONT_Z - 1.3));      // رصيف
      B.box(180, 0.3, 0.22, 0x8f8a7c, 0, 0.15, s * 3.9);
    });
    for (let i = -16; i <= 16; i++) if (i) B.box(3.2, 0.04, 0.16, 0xd9d3bf, i * 5.2, 0.14, 0);

    // جيران نفس الصف
    let idx = 0;
    [-1, 1].forEach(side => {
      let x = side * (curW / 2 + 3.4);
      for (let k = 0; k < 3; k++) {
        const l = neighbours[idx % neighbours.length]; idx++;
        const w = widthFor(l.area), d = depthFor(l.area);
        B.at(x + side * w / 2, 0, FRONT_Z + d / 2, Math.PI, NEIGHBOUR_WALLS[idx % NEIGHBOUR_WALLS.length]);
        buildHouse(B, l, seed + idx * 131, false);
        x += side * (w + 2.0);
      }
    });
    // الصف المقابل: بعيد عن النص عشان الكاميرا تشوف بحرية
    [-46, -28, 28, 46].forEach((x, k) => {
      const l = neighbours[(idx + k * 3) % neighbours.length];
      B.at(x, 0, -(FRONT_Z + depthFor(l.area) / 2), 0, NEIGHBOUR_WALLS[(idx + k) % NEIGHBOUR_WALLS.length]);
      buildHouse(B, l, seed + 900 + k * 61, false);
    });

    // شجر
    [[-16, 5.2, 1.0], [18, 5.2, 1.1], [9, 5.2, 0.85], [-9, -5.2, 0.95], [6, -5.2, 0.9]].forEach(([x, z, s]) => {
      B.at(x, 0.2, z);
      B.box(0.26 * s, 2.8 * s, 0.26 * s, 0x5a4331, 0, 1.4 * s, 0);
      B.leaf(1.55 * s, 0x3f6b3a, 0, 3.4 * s, 0);
      B.leaf(1.0 * s, 0x4c7c44, 0.85 * s, 2.9 * s, 0.45 * s);
    });
    // أعمدة نور
    [-6, 7, -22, 24].forEach(x => {
      B.at(x, 0.2, 4.9);
      B.box(0.15, 5.6, 0.15, 0x2f333c, 0, 2.8, 0);
      B.box(1.4, 0.12, 0.12, 0x2f333c, 0.65, 5.6, 0);
      B.glass(0.45, 0.14, 0.28, glow(0xffe6b8, 1.6), 1.25, 5.5, 0);
    });
    // عربيات
    [[-7.5, 2.4, 0x8c3b3b, 0], [11, -2.4, 0x2f4a6b, Math.PI], [-25, -2.4, 0x4a4f5a, Math.PI]].forEach(([x, z, c, r]) => {
      B.at(x, 0.1, z, r);
      B.box(3.9, 0.75, 1.75, c, 0, 0.62, 0);
      B.box(2.1, 0.62, 1.6, 0x1b1f28, -0.15, 1.22, 0);
      [[-1.25, 0.85], [1.25, 0.85], [-1.25, -0.85], [1.25, -0.85]].forEach(([wx, wz]) => {
        B.cyl(0.34, 0.22, 0x14161c, wx, 0.34, wz, [Math.PI / 2, 0, 0]);
      });
    });
    // مباني بعيدة وأفق
    B.at(0, 0, 0);
    [[-58, 14], [-72, -16], [58, 14], [74, -18], [-40, 26], [42, 26]].forEach(([x, z]) => {
      const h = 8 + rnd() * 14;
      B.box(16 + rnd() * 10, h, 14 + rnd() * 8, 0x3a4460, x, h / 2, z);
    });
    for (let i = 0; i < 18; i++) {
      const w = 5 + rnd() * 9, h = 9 + rnd() * 26;
      B.box(w, h, 7 + rnd() * 6, 0x2b3552, (rnd() - 0.5) * 190, h / 2, -40 - rnd() * 40);
    }
  }

  // ---------- جولة جديدة: امسح القديم وابنِ ----------
  function clearRound() {
    if (!roundGroup) return;
    scene.remove(roundGroup);
    roundGroup.traverse(o => {
      if (o.isInstancedMesh) o.dispose();                 // الأشكال المشتركة بتفضل
      else if (o.userData.own) { o.geometry.dispose(); o.material.dispose(); }
    });
    roundGroup = null;
    highlight = null;
  }

  function makeRing(radius, tube, color, opacity, y) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, tube, 6, 48),
      new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: opacity })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, y, house.z);
    ring.userData.own = true;
    roundGroup.add(ring);
    return ring;
  }

  function setRound(listing, seed, all) {
    if (!ready) return;
    clearRound();
    seed = seed >>> 0;
    const pool = all || (typeof DEMO_LISTINGS !== 'undefined' ? DEMO_LISTINGS : []);

    // الجيران: بيوت قريبة في المساحة عشان الشارع يبان متجانس
    let others = pool.filter(x => x.id !== listing.id)
      .sort((a, b) => Math.abs(a.area - listing.area) - Math.abs(b.area - listing.area))
      .slice(0, 10);
    if (!others.length) others = [listing];
    const start = Math.floor((seed % 100000) / 100000 * others.length);
    const neighbours = [];
    for (let i = 0; i < 8; i++) neighbours.push(others[(start + i * 3) % others.length]);

    roundGroup = new THREE.Group();
    const B = createBuilder();
    buildStreet(B, seed, neighbours, widthFor(listing.area));

    const z = FRONT_Z + depthFor(listing.area) / 2;
    B.at(0, 0, z, Math.PI);
    house = buildHouse(B, listing, seed, true);
    house.z = z;
    B.flush(roundGroup);

    const r = Math.max(house.w, house.d) * 0.5;
    highlight = {
      a: makeRing(r + 1.9, 0.10, 0xf7bd4b, 0.90, 0.30),
      b: makeRing(r + 2.9, 0.05, 0xffd98a, 0.35, 0.27)
    };
    scene.add(roundGroup);

    cam.target.set(0, Math.min(4.2, Math.max(1.8, house.h * 0.42)), house.z);
    cam.minR = Math.max(7, Math.max(house.w, house.d) * 0.9);
    cam.radius = frameRadius();
    cam.theta = VIEWS.reset.theta;
    cam.phi = VIEWS.reset.phi;
    cam.goal = null;
    applyCamera();
  }

  /* =================================================================
     (2) الكاميرا: بتلف حوالين البيت (theta أفقي، phi رأسي، radius بُعد)
     ================================================================= */
  const cam = { target: null, theta: 0, phi: 1.22, radius: 26, minR: 9, maxR: 70, goal: null, lastInput: 0 };

  const VIEWS = {
    street: { theta: Math.PI,        phi: 1.40, k: 1.00 },
    side:   { theta: Math.PI - 0.92, phi: 1.30, k: 0.98 },
    top:    { theta: Math.PI - 0.5,  phi: 0.94, k: 1.06 },
    reset:  { theta: Math.PI + 0.22, phi: 1.33, k: 1.00 }
  };
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  function applyCamera() {
    const sp = Math.sin(cam.phi), cp = Math.cos(cam.phi);
    camera.position.set(
      cam.target.x + cam.radius * sp * Math.sin(cam.theta),
      cam.target.y + cam.radius * cp,
      cam.target.z + cam.radius * sp * Math.cos(cam.theta)
    );
    camera.lookAt(cam.target);
    camera.updateMatrixWorld();
    dirty = true;
  }

  // نبعّد الكاميرا لحد ما البيت كله يدخل في الكادر (بنقيسه بالإسقاط على الشاشة)
  function frameRadius() {
    const hw = house.w / 2 + 0.6, hd = house.d / 2 + 0.6, hh = house.h + 0.6;
    const v = new THREE.Vector3();
    let r = Math.max(11, Math.max(house.w, house.d) * 1.2);
    for (let i = 0; i < 26; i++) {
      cam.radius = r;
      applyCamera();
      let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
      for (let c = 0; c < 8; c++) {
        v.set(c & 1 ? hw : -hw, c & 2 ? hh : 0, (c & 4 ? hd : -hd) + house.z).project(camera);
        minX = Math.min(minX, v.x); maxX = Math.max(maxX, v.x);
        minY = Math.min(minY, v.y); maxY = Math.max(maxY, v.y);
      }
      if ((maxX - minX) / 2 <= 0.46 && (maxY - minY) / 2 <= 0.50) break;
      r *= 1.055;
    }
    return r;
  }

  function setView(name) {
    if (!ready || !house) return;
    const v = VIEWS[name] || VIEWS.reset;
    const now = cam.radius;
    const base = frameRadius();
    cam.radius = now;                       // نبدأ الحركة من مكاننا الحالي
    applyCamera();
    cam.goal = { theta: v.theta, phi: v.phi, radius: Math.min(cam.maxR, base * v.k), t: 0 };
    cam.lastInput = performance.now();
  }

  function zoomBy(k) {
    cam.radius = clamp(cam.radius * k, cam.minR, cam.maxR);
    applyCamera();
  }

  // ماوس ولمس: سحب = لف ، عجلة أو صباعين = زوم
  function bindControls() {
    const pts = new Map();
    let pinch = 0;
    const stage = () => canvas.parentElement;
    const touched = () => { cam.goal = null; cam.lastInput = performance.now(); };

    canvas.addEventListener('pointerdown', e => {
      canvas.setPointerCapture(e.pointerId);
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      touched();
      stage().classList.add('dragging');
    });
    canvas.addEventListener('pointermove', e => {
      const prev = pts.get(e.pointerId);
      if (!prev) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      touched();
      if (pts.size >= 2) {
        const [a, b] = [...pts.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch && dist) zoomBy(pinch / dist);
        pinch = dist;
        return;
      }
      // حدود اللف عشان اللاعب ما يروحش ورا البيوت أو تحت الأرض
      cam.theta = clamp(cam.theta - (e.clientX - prev.x) * 0.0045, Math.PI - 0.92, Math.PI + 0.92);
      cam.phi = clamp(cam.phi - (e.clientY - prev.y) * 0.0038, 0.42, 1.42);
      applyCamera();
    });
    const release = e => {
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch = 0;
      if (!pts.size) stage().classList.remove('dragging');
    };
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
    canvas.addEventListener('wheel', e => {
      e.preventDefault();
      touched();
      zoomBy(1 + e.deltaY * 0.0012);
    }, { passive: false });
    window.addEventListener('resize', resize);
  }

  /* =================================================================
     (3) حلقة الرسم: بنرسم بس لما يكون فيه تغيير
     ================================================================= */
  function tick(t) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, Math.max(0, (t - lastT) / 1000));
    lastT = t;

    if (cam.goal) {                                    // انتقال سلس لزاوية جاهزة
      cam.goal.t = Math.min(1, cam.goal.t + dt * 1.6);
      const k = 0.14 + (1 - Math.pow(1 - cam.goal.t, 3)) * 0.3;
      cam.theta += (cam.goal.theta - cam.theta) * k;
      cam.phi += (cam.goal.phi - cam.phi) * k;
      cam.radius += (cam.goal.radius - cam.radius) * k;
      applyCamera();
      if (cam.goal.t >= 1) cam.goal = null;
    } else if (!calm && t - cam.lastInput > 9000 &&
               !document.querySelector('.drawer.open, #resultWrap:not(.hidden)')) {
      // لف هادي وقت السكون، رايح جاي جوه نفس حدود السحب
      cam.theta = Math.min(Math.PI + 0.92, cam.theta + dt * 0.045);
      if (cam.theta >= Math.PI + 0.92) cam.lastInput = t;
      applyCamera();
    }

    // نبض الحلقة لوحده يكفيه 30 إطار في الثانية
    const pulse = highlight && !calm && t - lastDraw >= 33;
    if (pulse) {
      const s = Math.sin(t * 0.0022);
      highlight.a.scale.set(1 + s * 0.035, 1 + s * 0.035, 1);
      highlight.b.scale.set(1 - s * 0.035, 1 - s * 0.035, 1);
      highlight.b.material.opacity = 0.22 + 0.18 * (s + 1) / 2;
    }

    if (dirty || pulse) {
      renderer.render(scene, camera);
      dirty = false;
      lastDraw = t;
      updateTag();
    }
  }

  // ---------- اسم البيت فوق المشهد ----------
  function updateTag() {
    const tag = document.getElementById('houseTag');
    if (!tag || !house) return;
    const v = new THREE.Vector3(0, house.h + 2.2, house.z).project(camera);
    const px = (v.x * 0.5 + 0.5) * W, py = (-v.y * 0.5 + 0.5) * H;
    const pad = W < 900 ? 20 : 300;          // ما يتغطاش بالكروت الجانبية
    if (v.z > 1 || px < pad || px > W - pad || py < 80) { tag.style.opacity = '0'; return; }
    tag.style.opacity = '1';
    tag.style.left = px + 'px';
    tag.style.top = py + 'px';
  }

  function setTagText(text) {
    const tag = document.getElementById('houseTag');
    if (tag) tag.textContent = text;
  }

  // ---------- التهيئة ----------
  function skyTexture() {
    const c = document.createElement('canvas');
    c.width = 4; c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    [[0, '#0d1530'], [0.34, '#1d2a52'], [0.62, '#4a3f6b'], [0.82, '#a25c52'], [0.93, '#d07f4c'], [1, '#e8a463']]
      .forEach(([stop, color]) => g.addColorStop(stop, color));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 4, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function init(canvasEl) {
    try {
      canvas = canvasEl;
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'high-performance' });
    } catch (err) {
      console.warn('المشهد ثلاثي الأبعاد مش متاح:', err);
      return false;                        // اللعبة تكمل من غير 3D
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;

    scene = new THREE.Scene();
    scene.background = skyTexture();
    scene.fog = new THREE.Fog(0x3a3450, 42, 135);
    camera = new THREE.PerspectiveCamera(42, 1, 0.5, 400);
    cam.target = new THREE.Vector3(0, 3, 0);
    calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // إضاءتين بس
    scene.add(new THREE.HemisphereLight(0x93aede, 0x4a3f31, 0.62));
    const sun = new THREE.DirectionalLight(0xffd2a0, 1.15);
    sun.position.set(-24, 18, -26);
    scene.add(sun);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(300, 300), new THREE.MeshLambertMaterial({ color: 0x5e5342 }));
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    // الأشكال الأساسية بمقاس 1، وكل قطعة بتكبّرها على مقاسها
    unit = {
      box: new THREE.BoxGeometry(1, 1, 1),
      cyl: new THREE.CylinderGeometry(1, 1, 1, 12),
      leaf: new THREE.IcosahedronGeometry(1, 0),
      disc: new THREE.CircleGeometry(1, 22)
    };

    ready = true;
    resize();
    bindControls();
    requestAnimationFrame(tick);
    return true;
  }

  function resize() {
    if (!ready) return;
    const r = canvas.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width));
    H = Math.max(1, Math.round(r.height));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    if (house) { cam.goal = null; cam.radius = frameRadius(); applyCamera(); }
    dirty = true;
  }

  return {
    init, setRound, setView, resize, setTagText,
    get ready() { return ready; },
    bench(n) {
      if (!ready) return 0;
      n = n || 60;
      const t0 = performance.now();
      for (let i = 0; i < n; i++) renderer.render(scene, camera);
      renderer.getContext().finish();
      return +((performance.now() - t0) / n).toFixed(2);   // ملّي ثانية للإطار
    },
    debug() {
      if (!ready) return null;
      return {
        radius: +cam.radius.toFixed(2), phi: +cam.phi.toFixed(2), theta: +cam.theta.toFixed(2),
        house: house && Object.assign({}, house),
        drawCalls: renderer.info.render.calls, tris: renderer.info.render.triangles,
        geometries: renderer.info.memory.geometries
      };
    }
  };
})();
