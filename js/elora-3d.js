/* ==========================================================================
   ELORA — Model 3D Interaktif Multi-Sisi (Three.js UMD, bekerja di file:// & HTTP)
   Dirakit dari 4 sudut referensi produk ELORA (Depan, Kanan, Belakang, Kiri).
   Bila Three.js CDN offline / WebGL tidak tersedia, fallback 4-sudut 2D tetap aktif.
   ========================================================================== */
(function () {
  'use strict';

  function createRoundedBoxGeometry(THREE, width, height, depth, radius, smoothness) {
    smoothness = smoothness || 6;
    var shape = new THREE.Shape();
    var eps = 0.00001;
    var r = Math.min(radius, width / 2 - eps, depth / 2 - eps);
    var hw = width / 2 - r;
    var hd = depth / 2 - r;

    shape.absarc(-hw, -hd, r, Math.PI, Math.PI * 1.5, false);
    shape.absarc(hw, -hd, r, Math.PI * 1.5, Math.PI * 2, false);
    shape.absarc(hw, hd, r, 0, Math.PI * 0.5, false);
    shape.absarc(-hw, hd, r, Math.PI * 0.5, Math.PI, false);

    var geo = new THREE.ExtrudeGeometry(shape, {
      depth: height - r * 0.36,
      bevelEnabled: true,
      bevelSegments: smoothness,
      steps: 1,
      bevelSize: r * 0.24,
      bevelThickness: r * 0.18
    });
    geo.rotateX(-Math.PI / 2);
    geo.center();
    return geo;
  }

  function drawLeafCluster(ctx, cx, cy, rot, scale) {
    scale = scale || 1;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.scale(scale, scale);
    var leaves = [
      { x: 0, y: 0, rx: 28, ry: 10, a: -0.35, color: 'rgba(128,161,212,0.62)' },
      { x: 26, y: 18, rx: 22, ry: 8, a: 0.25, color: 'rgba(90,79,140,0.58)' },
      { x: -16, y: 24, rx: 20, ry: 7, a: -0.75, color: 'rgba(117,201,200,0.62)' }
    ];
    leaves.forEach(function (l) {
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.a);
      ctx.fillStyle = l.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, l.rx, l.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    ctx.restore();
  }

  function createTopPlateTexture(THREE) {
    var c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    var ctx = c.getContext('2d');

    function drawBase() {
      var grad = ctx.createLinearGradient(0, 0, 512, 512);
      grad.addColorStop(0, '#F4F7FC');
      grad.addColorStop(0.5, '#FFFFFF');
      grad.addColorStop(1, '#EFEBF7');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 512);

      // Kilau diagonal halus seperti stiker laminasi foto asli
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(360, 0);
      ctx.lineTo(140, 512);
      ctx.lineTo(0, 512);
      ctx.closePath();
      ctx.fill();

      drawLeafCluster(ctx, 74, 74, 0.4, 0.95);
      drawLeafCluster(ctx, 438, 84, 2.2, 0.95);
      drawLeafCluster(ctx, 432, 432, -2.5, 0.95);
      drawLeafCluster(ctx, 84, 422, -0.7, 0.95);

      ctx.fillStyle = '#3B3368';
      ctx.font = '700 46px Montserrat, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('ELORA', 256, 292);

      ctx.fillStyle = '#524B78';
      ctx.font = '600 12px Montserrat, sans-serif';
      ctx.fillText('— SMART WEIGHING SMART LIVING —', 256, 326);
    }

    drawBase();

    var tex = new THREE.CanvasTexture(c);
    if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;

    if (window.ELORA_LOGO_DATA_URI) {
      var logoImg = new Image();
      logoImg.onload = function () {
        drawBase();
        ctx.drawImage(logoImg, 184, 114, 144, 144);
        tex.needsUpdate = true;
      };
      logoImg.src = window.ELORA_LOGO_DATA_URI;
    } else {
      ctx.strokeStyle = '#534A80';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(256, 192, 38, 0.25, Math.PI * 1.9);
      ctx.stroke();
    }

    return tex;
  }

  function createSideBandTexture(THREE, vertical, variant) {
    var c = document.createElement('canvas');
    c.width = vertical ? 256 : 512;
    c.height = vertical ? 512 : 128;
    var ctx = c.getContext('2d');

    ctx.fillStyle = '#F7F6FB';
    ctx.fillRect(0, 0, c.width, c.height);

    // Pita gelombang ungu-biru di tepi (sesuai foto depan, kiri, belakang)
    ctx.fillStyle = 'rgba(90, 79, 140, 0.42)';
    ctx.beginPath();
    if (vertical) {
      ctx.moveTo(c.width, 0);
      ctx.quadraticCurveTo(c.width * 0.55, c.height * 0.28, c.width, c.height * 0.48);
      ctx.closePath();
    } else {
      ctx.moveTo(0, c.height);
      ctx.quadraticCurveTo(c.width * 0.24, c.height * 0.38, c.width * 0.42, c.height);
      ctx.closePath();
    }
    ctx.fill();

    ctx.fillStyle = 'rgba(128, 161, 212, 0.42)';
    ctx.beginPath();
    if (vertical) {
      ctx.moveTo(0, c.height);
      ctx.quadraticCurveTo(c.width * 0.48, c.height * 0.72, 0, c.height * 0.52);
      ctx.closePath();
    } else {
      ctx.moveTo(c.width, c.height);
      ctx.quadraticCurveTo(c.width * 0.78, c.height * 0.35, c.width * 0.62, c.height);
      ctx.closePath();
    }
    ctx.fill();

    if (vertical) {
      drawLeafCluster(ctx, c.width * 0.32, 64, 0.4, 0.75);
      drawLeafCluster(ctx, c.width * 0.68, c.height - 64, -2.4, 0.75);
    } else {
      drawLeafCluster(ctx, 46, 36, 0.3, 0.65);
      drawLeafCluster(ctx, c.width - 46, 36, 2.5, 0.65);
    }

    ctx.save();
    ctx.translate(c.width / 2, c.height / 2);
    if (vertical) ctx.rotate(variant === 'back' ? -Math.PI / 2 : -Math.PI / 2);
    ctx.fillStyle = '#534A80';
    ctx.font = '700 ' + (vertical ? '36px' : '32px') + ' Montserrat, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ELORA', 0, -6);

    ctx.fillStyle = '#6B6490';
    ctx.font = '600 9.5px Montserrat, sans-serif';
    ctx.fillText('— SMART WEIGHING SMART LIVING —', 0, 18);
    ctx.restore();

    var tex = new THREE.CanvasTexture(c);
    if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  function buildEloraModel(THREE) {
    var group = new THREE.Group();

    var bodyMat = new THREE.MeshStandardMaterial({
      color: 0xd9d1e0,
      roughness: 0.48,
      metalness: 0.14
    });
    var trimMat = new THREE.MeshStandardMaterial({
      color: 0xc9bfd4,
      roughness: 0.44,
      metalness: 0.18
    });
    var darkGapMat = new THREE.MeshStandardMaterial({
      color: 0x161a24,
      roughness: 0.62,
      metalness: 0.14
    });
    var metalMat = new THREE.MeshStandardMaterial({
      color: 0xbcc3d0,
      roughness: 0.24,
      metalness: 0.88
    });
    var edgeMat = new THREE.LineBasicMaterial({
      color: 0x6b6490,
      transparent: true,
      opacity: 0.22
    });

    function addOutline(mesh) {
      var edges = new THREE.EdgesGeometry(mesh.geometry, 28);
      var line = new THREE.LineSegments(edges, edgeMat);
      mesh.add(line);
      return mesh;
    }

    var topPlateMat = new THREE.MeshStandardMaterial({
      map: createTopPlateTexture(THREE),
      roughness: 0.24,
      metalness: 0.06
    });
    var sideStickerMat = new THREE.MeshStandardMaterial({
      map: createSideBandTexture(THREE, false, 'side'),
      roughness: 0.32
    });
    var armFrontMat = new THREE.MeshStandardMaterial({
      map: createSideBandTexture(THREE, true, 'front'),
      roughness: 0.32
    });
    var armBackMat = new THREE.MeshStandardMaterial({
      map: createSideBandTexture(THREE, true, 'back'),
      roughness: 0.32
    });

    // 1. Alas bawah (Base rim)
    var base = addOutline(new THREE.Mesh(createRoundedBoxGeometry(THREE, 2.38, 0.13, 2.38, 0.15), trimMat));
    base.position.y = -0.68;
    base.castShadow = true;
    base.receiveShadow = true;
    group.add(base);

    // 2. Bodi utama timbangan
    var chassis = addOutline(new THREE.Mesh(createRoundedBoxGeometry(THREE, 2.1, 0.44, 2.1, 0.12), bodyMat));
    chassis.position.y = -0.43;
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    group.add(chassis);

    // Stiker SISI DEPAN (+Z)
    var frontSticker = new THREE.Mesh(new THREE.PlaneGeometry(1.78, 0.34), sideStickerMat);
    frontSticker.position.set(0, -0.43, 1.062);
    group.add(frontSticker);

    // Stiker SISI KIRI (-X) — sesuai hasil rekayasa sisi kiri
    var leftSticker = new THREE.Mesh(new THREE.PlaneGeometry(1.78, 0.34), sideStickerMat);
    leftSticker.rotation.y = -Math.PI / 2;
    leftSticker.position.set(-1.062, -0.43, 0);
    group.add(leftSticker);

    // Stiker SISI BELAKANG (-Z) — di samping tiang, sesuai rekayasa sisi belakang
    var backStickerL = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.32), sideStickerMat);
    backStickerL.rotation.y = Math.PI;
    backStickerL.position.set(-0.56, -0.43, -1.062);
    group.add(backStickerL);

    var backStickerR = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.32), sideStickerMat);
    backStickerR.rotation.y = Math.PI;
    backStickerR.position.set(0.56, -0.43, -1.062);
    group.add(backStickerR);

    // 3. Celah gelap load-cell di bawah baki
    var gap = new THREE.Mesh(createRoundedBoxGeometry(THREE, 1.94, 0.08, 1.94, 0.09), darkGapMat);
    gap.position.y = -0.19;
    group.add(gap);

    // 4. Baki penimbang atas
    var tray = new THREE.Mesh(createRoundedBoxGeometry(THREE, 1.98, 0.09, 1.98, 0.1), bodyMat);
    tray.position.y = -0.12;
    tray.castShadow = true;
    tray.receiveShadow = true;
    group.add(tray);

    var trayTop = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.8), topPlateMat);
    trayTop.rotation.x = -Math.PI / 2;
    trayTop.position.y = -0.068;
    group.add(trayTop);

    // 2 baut metalik persis foto asli
    [-0.085, 0.085].forEach(function (ox) {
      var screw = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.02, 18), metalMat);
      screw.position.set(ox, -0.062, 0.28);
      group.add(screw);
    });

    // 5. Panel SISI KANAN (+X): tombol hijau, sakelar hitam I/O, & port USB (sesuai rekayasa sisi kanan)
    var btnBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.025, 22), darkGapMat);
    btnBezel.rotation.z = -Math.PI / 2;
    btnBezel.position.set(1.055, -0.43, 0.18);
    group.add(btnBezel);

    var btnMat = new THREE.MeshStandardMaterial({ color: 0x16803c, roughness: 0.3, metalness: 0.08 });
    var greenBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.05, 0.075, 22), btnMat);
    greenBtn.rotation.z = -Math.PI / 2;
    greenBtn.position.set(1.078, -0.43, 0.18);
    group.add(greenBtn);

    var switchFrame = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.1, 0.15), darkGapMat);
    switchFrame.position.set(1.052, -0.43, -0.06);
    group.add(switchFrame);

    var switchToggle = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.062, 0.072), darkGapMat);
    switchToggle.rotation.x = 0.24;
    switchToggle.position.set(1.074, -0.43, -0.06);
    group.add(switchToggle);

    var usbBezel = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.038, 0.105), metalMat);
    usbBezel.position.set(1.052, -0.43, -0.28);
    group.add(usbBezel);

    var usbHole = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.022, 0.082), darkGapMat);
    usbHole.position.set(1.056, -0.43, -0.28);
    group.add(usbHole);

    // 6. Dudukan hitam belakang bawah tiang (sesuai rekayasa sisi belakang & kanan)
    var footBracket = new THREE.Mesh(createRoundedBoxGeometry(THREE, 0.36, 0.1, 0.22, 0.03), darkGapMat);
    footBracket.position.set(0, -0.66, -1.07);
    group.add(footBracket);

    // 7. Tiang vertikal & lengan horizontal L-shaped (semua sisi berstiker)
    var mast = addOutline(new THREE.Mesh(createRoundedBoxGeometry(THREE, 0.32, 1.94, 0.16, 0.03), bodyMat));
    mast.position.set(0, 0.27, -1.05);
    mast.castShadow = true;
    mast.receiveShadow = true;
    group.add(mast);

    // Stiker sisi depan tiang (+Z)
    var mastFront = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 1.56), armFrontMat);
    mastFront.position.set(0, 0.36, -0.962);
    group.add(mastFront);

    // Stiker punggung belakang tiang (-Z) — sesuai rekayasa sisi belakang
    var mastBack = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 1.56), armBackMat);
    mastBack.rotation.y = Math.PI;
    mastBack.position.set(0, 0.36, -1.138);
    group.add(mastBack);

    // Lengan horizontal atas
    var arm = addOutline(new THREE.Mesh(createRoundedBoxGeometry(THREE, 0.32, 0.13, 1.08, 0.03), bodyMat));
    arm.position.set(0, 1.19, -0.59);
    arm.castShadow = true;
    group.add(arm);

    // Stiker atas lengan horizontal (+Y)
    var armTop = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.96), armFrontMat);
    armTop.rotation.x = -Math.PI / 2;
    armTop.position.set(0, 1.264, -0.59);
    group.add(armTop);

    // Modul kamera ESP32-CAM di bawah ujung lengan (sesuai rekayasa sisi kiri)
    var camBody = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.082, 0.06, 24), darkGapMat);
    camBody.position.set(0, 1.095, -0.22);
    group.add(camBody);

    var lensMat = new THREE.MeshStandardMaterial({
      color: 0x0d1b36,
      roughness: 0.06,
      metalness: 0.92
    });
    var camLens = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.068, 24), lensMat);
    camLens.position.set(0, 1.088, -0.22);
    group.add(camLens);

    var ledMat = new THREE.MeshStandardMaterial({
      color: 0x75c9c8,
      emissive: 0x75c9c8,
      emissiveIntensity: 1.5
    });
    var led = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 12), ledMat);
    led.position.set(0.098, 1.11, -0.22);
    group.add(led);

    return group;
  }

  function initElora3D() {
    var stage = document.querySelector('[data-orbit]');
    var viewport = stage ? stage.querySelector('.product-stage__viewport') : null;
    var THREE = window.THREE;
    if (!THREE) {
      if (viewport) viewport.classList.add('is-fallback');
      return; // Bila CDN offline, tampilkan fallback 4-sudut 2D
    }
    if (!stage || !viewport) return;

    var fallbackModel = stage.querySelector('[data-orbit-model]');
    var fallbackShadow = stage.querySelector('[data-orbit-shadow]');
    var spinBtn = stage.querySelector('[data-orbit-spin]');
    var resetBtn = stage.querySelector('[data-orbit-reset]');
    var viewBtns = Array.prototype.slice.call(stage.querySelectorAll('[data-orbit-view]'));

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
      viewport.classList.add('is-fallback');
      return;
    }

    var width = viewport.clientWidth || 380;
    var height = Math.max(360, Math.round(width * 1.04));

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if (THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
    if (THREE.ACESFilmicToneMapping) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.94;
    }

    var canvas = renderer.domElement;
    canvas.className = 'product-stage__canvas';
    canvas.setAttribute('aria-hidden', 'true');

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);

    // Pencahayaan studio berimbang agar kontras & detail 3D tegas (tidak overexposed)
    scene.add(new THREE.HemisphereLight(0xf6f4fc, 0x8a82ab, 0.72));

    var keyLight = new THREE.DirectionalLight(0xfff7ec, 0.95);
    keyLight.position.set(3.8, 5.8, 4.4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0006;
    scene.add(keyLight);

    var fillLight = new THREE.DirectionalLight(0x9ea8d6, 0.38);
    fillLight.position.set(-4.2, 2.4, 2.5);
    scene.add(fillLight);

    var rimLight = new THREE.DirectionalLight(0x52b6b5, 0.45);
    rimLight.position.set(-2.5, 3.0, -4.5);
    scene.add(rimLight);

    var floor = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 10),
      new THREE.ShadowMaterial({ opacity: 0.24, color: 0x2e4470 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.76;
    floor.receiveShadow = true;
    scene.add(floor);

    var eloraModel = buildEloraModel(THREE);
    scene.add(eloraModel);

    // State orbit sferis dengan damping halus (tanpa perlu addon eksternal)
    var radius = 6.65;
    var targetY = 0.22;
    var azimuth = 0.62;       // sudut horizontal (radian)
    var polar = 1.16;         // sudut vertikal (radian)
    var goalAzimuth = azimuth;
    var goalPolar = polar;
    var dragging = false;
    var autoSpin = false;
    var lastX = 0;
    var lastY = 0;

    var PRESETS = {
      front: { az: 0.58, pol: 1.15 },
      right: { az: 1.52, pol: 1.18 },
      back:  { az: 3.12, pol: 1.14 },
      left:  { az: -1.52, pol: 1.18 },
      top:   { az: 0.45, pol: 0.36 }
    };

    function setActiveView(key) {
      viewBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-orbit-view') === key));
      });
    }

    function updateCamera() {
      camera.position.x = radius * Math.sin(polar) * Math.sin(azimuth);
      camera.position.y = targetY + radius * Math.cos(polar);
      camera.position.z = radius * Math.sin(polar) * Math.cos(azimuth);
      camera.lookAt(0, targetY, 0);
    }

    updateCamera();

    // Sembunyikan fallback 2D, tampilkan 3D WebGL
    viewport.classList.add('is-3d-ready');
    stage.dataset.has3d = '1';
    if (fallbackModel) fallbackModel.hidden = true;
    if (fallbackShadow) fallbackShadow.hidden = true;
    viewport.appendChild(canvas);

    canvas.addEventListener('pointerdown', function (e) {
      dragging = true;
      autoSpin = false;
      syncSpinBtn();
      setActiveView('');
      lastX = e.clientX;
      lastY = e.clientY;
      viewport.classList.add('is-dragging');
      if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      goalAzimuth -= dx * 0.011;
      goalPolar = Math.max(0.28, Math.min(1.52, goalPolar - dy * 0.008));
    });

    function endDrag() {
      dragging = false;
      viewport.classList.remove('is-dragging');
    }
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft')  { e.preventDefault(); autoSpin = false; syncSpinBtn(); goalAzimuth += 0.35; }
      if (e.key === 'ArrowRight') { e.preventDefault(); autoSpin = false; syncSpinBtn(); goalAzimuth -= 0.35; }
      if (e.key === 'ArrowUp')    { e.preventDefault(); goalPolar = Math.max(0.28, goalPolar - 0.15); }
      if (e.key === 'ArrowDown')  { e.preventDefault(); goalPolar = Math.min(1.52, goalPolar + 0.15); }
    });

    function syncSpinBtn() {
      var btn = stage.querySelector('[data-orbit-spin]');
      if (!btn) return;
      btn.setAttribute('aria-pressed', String(autoSpin));
      var lbl = btn.querySelector('span:last-child');
      if (lbl) {
        var en = window.eloraLang === 'en';
        lbl.textContent = autoSpin ? (en ? 'Pause spin' : 'Hentikan putaran') : (en ? 'Auto spin' : 'Putar otomatis');
      }
    }

    if (spinBtn) {
      var freshSpin = spinBtn.cloneNode(true);
      spinBtn.parentNode.replaceChild(freshSpin, spinBtn);
      freshSpin.addEventListener('click', function () {
        autoSpin = !autoSpin;
        if (autoSpin) setActiveView('');
        syncSpinBtn();
      });
    }

    if (resetBtn) {
      var freshReset = resetBtn.cloneNode(true);
      resetBtn.parentNode.replaceChild(freshReset, resetBtn);
      freshReset.addEventListener('click', function () {
        autoSpin = false;
        syncSpinBtn();
        goalAzimuth = PRESETS.front.az;
        goalPolar = PRESETS.front.pol;
        setActiveView('front');
      });
    }

    viewBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-orbit-view');
        var preset = PRESETS[key];
        if (!preset) return;
        autoSpin = false;
        syncSpinBtn();
        // Putar lewat jarak sudut terdekat
        var diff = ((preset.az - goalAzimuth + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        goalAzimuth = goalAzimuth + diff;
        goalPolar = preset.pol;
        setActiveView(key);
      });
    });

    setActiveView('front');

    function onResize() {
      var w = viewport.clientWidth || 380;
      var h = Math.max(360, Math.round(w * 1.04));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener('resize', onResize);

    var visible = true;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      });
      io.observe(viewport);
    }

    function animate() {
      window.requestAnimationFrame(animate);
      if (!visible) return;
      if (autoSpin) goalAzimuth += 0.0085;
      azimuth += (goalAzimuth - azimuth) * 0.1;
      polar += (goalPolar - polar) * 0.1;
      updateCamera();
      renderer.render(scene, camera);
    }
    animate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initElora3D);
  } else {
    initElora3D();
  }
})();
