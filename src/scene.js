import * as THREE from 'three';
import {
  createTileTexture,
  createStuccoWallTexture,
  createSidewalkTexture,
  createAsphaltTexture,
  createWoodCounterTexture,
  createShutterTexture,
  createSignTexture,
  createPaintedMuralTexture,
} from './textures.js';
import {
  createAltarModel,
  createChiclesModel,
  createColoredLightsString,
  createProductModel,
  createSobrinoModel,
  createVecinoModel,
} from './models.js';
import { PRODUCTS, ORNAMENTS } from './data/prices.js';
import { createColonia } from './colonia.js';
import { COMPETITOR_STORES, buildStoreInterior } from './interiors.js';

export function createTienditaScene(canvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.BasicShadowMap; // Crisp retro shadows
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.LinearToneMapping;
  renderer.toneMappingExposure = 1.25;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x5ec2f2);
  scene.fog = new THREE.FogExp2(0x5ec2f2, 0.018);

  const camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.1, 110);
  camera.position.set(0, 1.48, 1.12);
  camera.rotation.order = 'YXZ';

  // Linterna (flashlight attached to camera for Apagón event)
  const flashlight = new THREE.SpotLight(0xfff1c4, 0, 18, Math.PI / 4.2, 0.45, 1.2);
  flashlight.position.set(0, 0, 0);
  flashlight.target.position.set(0, 0, -5);
  camera.add(flashlight);
  camera.add(flashlight.target);
  scene.add(camera);

  // Resize to low-res PS1/PS2 buffer (always landscape when force-landscape is active)
  function updateResolution() {
    const forced = document.body.classList.contains('force-landscape');
    const w = forced ? Math.max(window.innerWidth, window.innerHeight) : window.innerWidth;
    const h = forced ? Math.min(window.innerWidth, window.innerHeight) : window.innerHeight;
    const aspect = w / Math.max(1, h);
    const targetH = 540;
    const targetW = Math.max(360, Math.round(targetH * aspect));
    renderer.setSize(targetW, targetH, false);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  }
  updateResolution();
  window.addEventListener('resize', updateResolution);

  // Ambient + Hemisphere + Sun/Moon Directional lights for clear, vivid lighting
  const ambient = new THREE.AmbientLight(0xffffff, 0.65);
  scene.add(ambient);

  const hemiLight = new THREE.HemisphereLight(0x9be2ff, 0x5c4d3c, 0.95);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff1d6, 1.35);
  sunLight.position.set(8, 12, 6);
  scene.add(sunLight);

  const exteriorRoot = new THREE.Group();
  scene.add(exteriorRoot);

  // --- CIELO: SOL, LUNA, ESTRELLAS Y NUBES ---
  const sunMesh = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 3.2, 1.0),
    new THREE.MeshBasicMaterial({ color: 0xffe46b, fog: false })
  );
  exteriorRoot.add(sunMesh);

  const moonMesh = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 2.4, 1.0),
    new THREE.MeshBasicMaterial({ color: 0xe8f0ff, fog: false })
  );
  exteriorRoot.add(moonMesh);

  // Starfield (150 crisp stars)
  const starPositions = new Float32Array(150 * 3);
  for (let i = 0; i < 150; i++) {
    const angle = Math.random() * Math.PI * 2;
    const elev = 0.22 + Math.random() * 0.95;
    const r = 68;
    starPositions[i * 3] = Math.cos(angle) * Math.cos(elev) * r;
    starPositions[i * 3 + 1] = Math.sin(elev) * r;
    starPositions[i * 3 + 2] = Math.sin(angle) * Math.cos(elev) * r;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 2.0,
    sizeAttenuation: false,
    transparent: true,
    opacity: 0,
    fog: false,
  });
  const starField = new THREE.Points(starGeo, starMat);
  exteriorRoot.add(starField);

  // Low-poly drifting clouds
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xfff8eb, fog: false, transparent: true, opacity: 0.92 });
  const clouds = [];
  for (let i = 0; i < 7; i++) {
    const cloud = new THREE.Group();
    const b1 = new THREE.Mesh(new THREE.BoxGeometry(4.5, 1.2, 2.2), cloudMat);
    const b2 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.0, 1.8), cloudMat);
    b2.position.set(0.8, 0.7, 0);
    cloud.add(b1, b2);
    cloud.position.set(-40 + i * 13, 18 + (i % 3) * 3, -28 - (i % 2) * 14);
    exteriorRoot.add(cloud);
    clouds.push({ mesh: cloud, speed: 0.45 + (i % 3) * 0.18 });
  }

  // Hanging warm bulb inside the tiendita (foco cálido)
  const shopBulbLight = new THREE.PointLight(0xffbe66, 4.8, 9.5, 1.4);
  shopBulbLight.position.set(0, 2.02, 0.25);
  shopBulbLight.castShadow = true;
  shopBulbLight.shadow.mapSize.set(256, 256);
  shopBulbLight.shadow.bias = -0.004;
  exteriorRoot.add(shopBulbLight);

  // Cord + bulb mesh
  const cord = new THREE.Mesh(
    new THREE.BoxGeometry(0.02, 0.48, 0.02),
    new THREE.MeshBasicMaterial({ color: 0x151515 })
  );
  cord.position.set(0, 2.3, 0.25);
  exteriorRoot.add(cord);

  const shade = new THREE.Mesh(
    new THREE.ConeGeometry(0.12, 0.08, 6, 1, true),
    new THREE.MeshLambertMaterial({ color: 0x264234, side: THREE.DoubleSide })
  );
  shade.position.set(0, 2.07, 0.25);
  exteriorRoot.add(shade);

  const bulbMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.07, 0.06),
    new THREE.MeshBasicMaterial({ color: 0xffe29a })
  );
  bulbMesh.position.set(0, 2.02, 0.25);
  exteriorRoot.add(bulbMesh);

  // Textures - vivid Mexican palette (rosa mexicano, turquesa, amarillo)
  const tileTex = createTileTexture('#1fb8b2', '#126e6a', 4, 2); // Azulejo turquesa
  const stuccoTex = createStuccoWallTexture('#e83e8c', 3, 2); // Fachada rosa mexicano
  const sidewalkTex = createSidewalkTexture(10, 2);
  const asphaltTex = createAsphaltTexture(12, 8);
  const woodTex = createWoodCounterTexture();
  const shutterTex = createShutterTexture();
  const signTex = createSignTexture('CHICLES', '$5 MXN');

  const tileMat = new THREE.MeshLambertMaterial({ map: tileTex });
  const stuccoMat = new THREE.MeshLambertMaterial({ map: stuccoTex });
  const interiorWallMat = new THREE.MeshLambertMaterial({ color: 0xf5c542 }); // Amarillo vivo interior
  const floorMat = new THREE.MeshLambertMaterial({ color: 0x4d4640 });
  const ironMat = new THREE.MeshLambertMaterial({ color: 0x181b1e });
  const woodMat = new THREE.MeshLambertMaterial({ map: woodTex });
  const shutterMat = new THREE.MeshLambertMaterial({ map: shutterTex });

  // --- TIENDITA INTERIOR ---
  const interiorFloor = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), floorMat);
  interiorFloor.rotation.x = -Math.PI / 2;
  interiorFloor.position.set(0, 0, 1.4);
  interiorFloor.receiveShadow = true;
  exteriorRoot.add(interiorFloor);

  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), interiorWallMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, 2.6, 1.4);
  exteriorRoot.add(ceiling);

  // Interior side walls
  const leftIntWall = new THREE.Mesh(new THREE.BoxGeometry(0.15, 2.7, 3), interiorWallMat);
  leftIntWall.position.set(-1.6, 1.35, 1.4);
  exteriorRoot.add(leftIntWall);

  const rightIntWall = new THREE.Mesh(new THREE.BoxGeometry(0.15, 2.7, 3), interiorWallMat);
  rightIntWall.position.set(1.6, 1.35, 1.4);
  exteriorRoot.add(rightIntWall);

  const backIntWall = new THREE.Mesh(new THREE.BoxGeometry(3.35, 2.7, 0.15), interiorWallMat);
  backIntWall.position.set(0, 1.35, 2.9);
  exteriorRoot.add(backIntWall);

  const backBulbMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.08, 0.08),
    new THREE.MeshBasicMaterial({ color: 0xffe29a })
  );
  backBulbMesh.position.set(0, 2.52, 3.85);
  backBulbMesh.visible = false;
  exteriorRoot.add(backBulbMesh);

  const backIntLight = new THREE.PointLight(0xffd27d, 0, 7);
  backIntLight.position.set(0, 2.38, 3.85);
  exteriorRoot.add(backIntLight);

  // Counter (mostrador)
  const counterBase = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.92, 0.62), woodMat);
  counterBase.position.set(0, 0.46, 0.35);
  counterBase.castShadow = true;
  counterBase.receiveShadow = true;
  exteriorRoot.add(counterBase);

  const counterTop = new THREE.Mesh(new THREE.BoxGeometry(2.88, 0.06, 0.7), woodMat);
  counterTop.position.set(0, 0.94, 0.35);
  counterTop.castShadow = true;
  counterTop.receiveShadow = true;
  exteriorRoot.add(counterTop);

  // Silla detrás del mostrador (para quedarse fijo si el jugador quiere)
  const sillaGroup = new THREE.Group();
  const chairMat = new THREE.MeshLambertMaterial({ color: 0x1fb8b2 });
  const chairLegMat = new THREE.MeshLambertMaterial({ color: 0x2a2e38 });
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.4), chairMat);
  seat.position.y = 0.46;
  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.05), chairMat);
  backrest.position.set(0, 0.7, 0.18);
  backrest.rotation.x = 0.08;
  sillaGroup.add(seat, backrest);
  [[-0.17, -0.16], [0.17, -0.16], [-0.17, 0.16], [0.17, 0.16]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.46, 6), chairLegMat);
    leg.position.set(lx, 0.23, lz);
    sillaGroup.add(leg);
  });
  sillaGroup.position.set(0, 0, 1.24);
  sillaGroup.traverse((o) => { if (o.isMesh) o.userData.action = 'toggle_sit'; });
  exteriorRoot.add(sillaGroup);

  // Interactive ABIERTO / CERRADO sign hanging in the ventanilla
  const openSignTex = createSignTexture('ABIERTO', 'BIENVENIDO');
  const closedSignTex = createSignTexture('CERRADO', 'VOLVEMOS');
  const openSignMat = new THREE.MeshBasicMaterial({ map: openSignTex });
  const closedSignMat = new THREE.MeshBasicMaterial({ map: closedSignTex });

  const signMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.24, 0.03),
    openSignMat
  );
  signMesh.position.set(-0.78, 1.45, 0.06);
  signMesh.rotation.y = 0.22;
  signMesh.userData.action = 'toggle_open';
  exteriorRoot.add(signMesh);

  function setShopOpenVisual(isOpen) {
    signMesh.material = isOpen ? openSignMat : closedSignMat;
    closedShutter.visible = !isOpen;
    shutterRoll.position.y = isOpen ? 2.18 : 2.12;
  }

  function setAltarCandlesLit(lit) {
    (altar.userData.flames || []).forEach((f) => {
      f.visible = lit;
    });
    if (altar.userData.altarLight) {
      altar.userData.altarLight.intensity = lit ? 1.8 : 0.15;
    }
  }

  function setMaquinitaJammed(jammed, elapsed = 0) {
    if (!maquinitaGroup.visible) return;
    cabScreen.material.color.setHex(
      jammed ? (Math.floor(elapsed * 5) % 2 === 0 ? 0xff6b2b : 0xf5c542) : 0x4be374
    );
    maquinitaGroup.rotation.z = jammed ? Math.sin(elapsed * 14) * 0.03 : 0;
  }

  // --- FACADE & VENTANILLA (z = 0) ---
  // Lower exterior tiled wall below window
  const lowerFacade = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.96, 0.22), tileMat);
  lowerFacade.position.set(0, 0.48, 0);
  lowerFacade.receiveShadow = true;
  exteriorRoot.add(lowerFacade);

  // Upper facade + rolled metal shutter (cortina metálica)
  const upperFacade = new THREE.Mesh(new THREE.BoxGeometry(5.5, 1.2, 0.24), stuccoMat);
  upperFacade.position.set(-0.3, 2.75, 0);
  exteriorRoot.add(upperFacade);

  const shutterRoll = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.28, 0.24), shutterMat);
  shutterRoll.position.set(0, 2.18, -0.02);
  shutterRoll.castShadow = true;
  shutterRoll.userData.action = 'toggle_open';
  exteriorRoot.add(shutterRoll);

  // Full metal shutter curtain that drops down when shop is closed
  const closedShutter = new THREE.Mesh(new THREE.BoxGeometry(2.26, 1.18, 0.08), shutterMat);
  closedShutter.position.set(0, 1.56, -0.02);
  closedShutter.visible = false;
  closedShutter.userData.action = 'toggle_open';
  exteriorRoot.add(closedShutter);

  // Side facade pillars
  const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.3, 0.24), stuccoMat);
  leftPillar.position.set(-1.82, 1.15, 0);
  leftPillar.receiveShadow = true;
  exteriorRoot.add(leftPillar);

  const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.3, 0.24), stuccoMat);
  rightPillar.position.set(1.82, 1.15, 0);
  rightPillar.receiveShadow = true;
  exteriorRoot.add(rightPillar);

  // Entrance doorway (always open on right side so player & customers can walk out/in)
  const entranceFrame = new THREE.Group();
  const doorPostR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.3, 0.26), stuccoMat);
  doorPostR.position.set(2.48, 1.15, 0);
  const doorHeader = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.22, 0.26),
    new THREE.MeshLambertMaterial({ color: 0x1fb8b2 })
  );
  doorHeader.position.set(2.05, 2.19, 0);
  const doorSign = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.16, 0.04),
    new THREE.MeshBasicMaterial({ map: createSignTexture('SALIDA', 'CALLE') })
  );
  doorSign.position.set(2.05, 2.18, 0.15);
  doorSign.userData.action = 'toggle_door';
  entranceFrame.add(doorPostR, doorHeader, doorSign);
  entranceFrame.visible = true;
  exteriorRoot.add(entranceFrame);

  // --- HERRERÍA (Wrought iron window bars with central pass-through) ---
  const herreria = new THREE.Group();
  const barThickness = 0.032;

  // Outer frame
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(2.24, barThickness, barThickness), ironMat);
  topBar.position.set(0, 2.02, 0);
  const botBar = new THREE.Mesh(new THREE.BoxGeometry(2.24, barThickness, barThickness), ironMat);
  botBar.position.set(0, 0.98, 0);
  herreria.add(topBar, botBar);

  // Vertical bars on left and right, leaving center (-0.52 to +0.52) open for handing over items
  const barXs = [-1.05, -0.82, -0.58, 0.58, 0.82, 1.05];
  barXs.forEach((bx) => {
    const vBar = new THREE.Mesh(new THREE.BoxGeometry(barThickness, 1.04, barThickness), ironMat);
    vBar.position.set(bx, 1.5, 0);
    vBar.castShadow = true;
    herreria.add(vBar);
  });

  // Top arch/crossbars over the central opening
  const passHeader = new THREE.Mesh(new THREE.BoxGeometry(1.18, barThickness, barThickness), ironMat);
  passHeader.position.set(0, 1.78, 0);
  herreria.add(passHeader);

  [-0.28, 0, 0.28].forEach((bx) => {
    const shortBar = new THREE.Mesh(new THREE.BoxGeometry(barThickness, 0.24, barThickness), ironMat);
    shortBar.position.set(bx, 1.9, 0);
    herreria.add(shortBar);
  });

  exteriorRoot.add(herreria);

  // --- PRODUCTOS EN EL MOSTRADOR Y ESTANTE ---
  const productMeshes = {};
  let chicles = createChiclesModel(1);
  chicles.position.set(0.38, 0.97, 0.34);
  chicles.rotation.y = -0.25;
  exteriorRoot.add(chicles);
  productMeshes.chicles = chicles;

  // Báscula 3D en el mostrador (para Tortillas y Huevo)
  const basculaGroup = new THREE.Group();
  const scaleBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.08, 0.22),
    new THREE.MeshLambertMaterial({ color: 0x388e3c })
  );
  scaleBase.position.y = 0.04;
  const scalePlate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.1, 0.02, 8),
    new THREE.MeshLambertMaterial({ color: 0xd9dfe8 })
  );
  scalePlate.position.y = 0.1;
  const scaleDial = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.065, 0.02, 10),
    new THREE.MeshBasicMaterial({ color: 0xf5ebd1 })
  );
  scaleDial.rotation.x = Math.PI / 2;
  scaleDial.position.set(0, 0.045, 0.11);
  const basculaNeedle = new THREE.Mesh(
    new THREE.BoxGeometry(0.012, 0.05, 0.01),
    new THREE.MeshBasicMaterial({ color: 0xd92b2b })
  );
  basculaNeedle.position.set(0, 0.045, 0.125);
  basculaGroup.add(scaleBase, scalePlate, scaleDial, basculaNeedle);
  basculaGroup.position.set(-0.14, 0.97, 0.36);
  exteriorRoot.add(basculaGroup);

  function setScaleWeight(grams = 0) {
    const ratio = Math.min(1.2, Math.max(0, grams / 1000));
    basculaNeedle.rotation.z = Math.PI * 0.75 - ratio * Math.PI * 1.5;
    scalePlate.position.y = 0.1 - Math.min(1, ratio) * 0.015;
  }
  setScaleWeight(0);

  // Slots on counter & side shelf for the other 11 products (spaced cleanly to avoid accidental clicks)
  const productSlots = {
    refrescos: [0.76, 0.97, 0.22],
    papitas: [-0.46, 0.97, 0.46],
    pan_dulce: [-0.82, 0.97, 0.24],
    tortillas: [0.06, 0.97, 0.48],
    huevo: [-1.14, 0.97, 0.26],
    jabon: [1.08, 0.97, 0.24],
    recargas: [0.32, 0.97, 0.22],
    veladoras: [-0.26, 0.97, 0.22],
    hielo: [1.22, 0.97, 0.48],
    elotes: [-1.22, 0.97, 0.48],
    micheladas: [0.58, 0.97, 0.48],
  };

  const floorEvolvedSlots = {
    papitas: { x: -1.15, y: 0, z: 1.85, ry: Math.PI / 2 },
    jabon: { x: -1.15, y: 0, z: 2.55, ry: Math.PI / 2 },
    veladoras: { x: -0.55, y: 0, z: 2.55, ry: 0 },
    tortillas: { x: 0.2, y: 0, z: 2.55, ry: 0 },
    huevo: { x: 0.85, y: 0, z: 2.55, ry: 0 },
    hielo: { x: 1.85, y: 0, z: 1.85, ry: -Math.PI / 2 },
    refrescos: { x: 1.85, y: 0, z: 2.65, ry: -Math.PI / 2 },
    micheladas: { x: 1.15, y: 0, z: 1.9, ry: -Math.PI / 2 },
  };

  function syncUnlockedProducts(unlockedIds, stockMap, layoutMap = {}, productLevels = {}) {
    PRODUCTS.forEach((prod) => {
      const isUnlocked = prod.id === 'chicles' || unlockedIds.includes(prod.id);
      const lvl = Math.max(1, Number(productLevels?.[prod.id]) || 1);
      const tier = lvl >= 5 ? 3 : lvl >= 3 ? 2 : 1;
      const existing = productMeshes[prod.id];

      if (isUnlocked && (!existing || existing.userData.visualTier !== tier)) {
        if (existing) exteriorRoot.remove(existing);
        const mesh = createProductModel(prod, lvl);
        if (prod.id === 'chicles') {
          chicles = mesh;
        }
        if (tier >= 2 && floorEvolvedSlots[prod.id]) {
          defaultLayouts[prod.id] = { ...floorEvolvedSlots[prod.id] };
        } else if (productSlots[prod.id]) {
          const [px, py, pz] = productSlots[prod.id];
          defaultLayouts[prod.id] = { x: px, y: py, z: pz, ry: 0 };
        }
        const def = defaultLayouts[prod.id] || { x: 0.38, y: 0.97, z: 0.34, ry: 0 };
        mesh.position.set(def.x, def.y, def.z);
        mesh.rotation.y = def.ry || 0;
        exteriorRoot.add(mesh);
        productMeshes[prod.id] = mesh;
      }

      if (productMeshes[prod.id]) {
        productMeshes[prod.id].visible = isUnlocked && (stockMap?.[prod.id] ?? 1) > 0 && !layoutMap[prod.id]?.stored;
      }
    });
    applyLayout(layoutMap);
  }

  // Sobrino helper standing behind the counter to the left
  const sobrinoMesh = createSobrinoModel();
  sobrinoMesh.position.set(-0.92, 0.0, 0.92);
  sobrinoMesh.rotation.y = Math.PI - 0.3;
  sobrinoMesh.visible = false;
  exteriorRoot.add(sobrinoMesh);

  function setSobrinoVisible(visible) {
    sobrinoMesh.visible = visible;
  }

  // --- MEJORAS VISIBLES DE LA TIENDITA ---
  const rotuloMesh = new THREE.Mesh(
    new THREE.BoxGeometry(2.35, 0.48, 0.1),
    new THREE.MeshBasicMaterial({
      map: createPaintedMuralTexture('LA TIENDITA', 'DE LA ESQUINA', '#1fb8b2', '#e83e8c', '#fff5d6'),
    })
  );
  rotuloMesh.position.set(0, 2.52, -0.18);
  rotuloMesh.visible = false;
  exteriorRoot.add(rotuloMesh);

  const counterTrim = new THREE.Mesh(
    new THREE.BoxGeometry(2.84, 0.08, 0.04),
    new THREE.MeshLambertMaterial({ color: 0xe83e8c })
  );
  counterTrim.position.set(0, 0.86, 0.02);
  counterTrim.visible = false;
  exteriorRoot.add(counterTrim);

  // Refri grande inside right wall
  const refriGroup = new THREE.Group();
  const refriBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 1.85, 0.6),
    new THREE.MeshLambertMaterial({ color: 0x1854a8 })
  );
  refriBox.position.y = 0.92;
  const refriGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 1.4, 0.48),
    new THREE.MeshBasicMaterial({ color: 0xaef0ff })
  );
  refriGlass.position.set(-0.31, 0.98, 0);
  refriGroup.add(refriBox, refriGlass);
  refriGroup.position.set(1.22, 0, 0.95);
  refriGroup.visible = false;
  exteriorRoot.add(refriGroup);

  // Estantes amplios inside left wall
  const estantesGroup = new THREE.Group();
  const shelfMat = new THREE.MeshLambertMaterial({ color: 0x8c5a32 });
  for (let i = 0; i < 3; i++) {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.05, 1.2), shelfMat);
    plank.position.set(0, 0.65 + i * 0.48, 0);
    estantesGroup.add(plank);
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.22, 0.26),
      new THREE.MeshLambertMaterial({ color: i === 0 ? 0xe83e8c : i === 1 ? 0xf5c542 : 0x1fb8b2 })
    );
    box.position.set(0, 0.78 + i * 0.48, (i - 1) * 0.3);
    estantesGroup.add(box);
  }
  estantesGroup.position.set(-1.35, 0, 0.95);
  estantesGroup.visible = false;
  exteriorRoot.add(estantesGroup);

  // Luces festivas extra inside ventanilla
  const extraLights = createColoredLightsString(
    new THREE.Vector3(-1.1, 2.02, 0.14),
    new THREE.Vector3(1.1, 2.02, 0.14),
    0.1,
    9
  );
  extraLights.visible = false;
  exteriorRoot.add(extraLights);

  // Maquinita de videojuegos outside right of ventanilla
  const maquinitaGroup = new THREE.Group();
  const cabBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 1.45, 0.52),
    new THREE.MeshLambertMaterial({ color: 0x2b2d42 })
  );
  cabBody.position.y = 0.72;
  const cabScreen = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.34, 0.04),
    new THREE.MeshBasicMaterial({ color: 0x4be374 })
  );
  cabScreen.position.set(0, 1.05, -0.25);
  const cabMarquee = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.16, 0.05),
    new THREE.MeshBasicMaterial({ color: 0xf5c542 })
  );
  cabMarquee.position.set(0, 1.35, -0.26);
  maquinitaGroup.add(cabBody, cabScreen, cabMarquee);
  maquinitaGroup.position.set(1.42, 0.05, -0.42);
  maquinitaGroup.rotation.y = -0.35;
  maquinitaGroup.visible = false;
  exteriorRoot.add(maquinitaGroup);

  // Altar adornado extra candles & flowers (attached after altar is created)
  const altarFlowers = new THREE.Group();
  [-0.38, 0.38].forEach((fx) => {
    const flower = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.11, 0),
      new THREE.MeshLambertMaterial({ color: 0xff9f1c })
    );
    flower.position.set(fx, 0.98, 0.24);
    altarFlowers.add(flower);
  });
  altarFlowers.visible = false;

  // Seguridad: Espejos, Cámara y Perro Guardián
  const espejoMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.04, 10),
    new THREE.MeshBasicMaterial({ color: 0xbef2ff })
  );
  espejoMesh.position.set(1.02, 1.92, 0.12);
  espejoMesh.rotation.x = Math.PI / 3;
  espejoMesh.rotation.z = -0.35;
  espejoMesh.visible = false;
  exteriorRoot.add(espejoMesh);

  const camaraGroup = new THREE.Group();
  const camBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.1, 0.24),
    new THREE.MeshLambertMaterial({ color: 0xe2e6ed })
  );
  const camLed = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.04, 0.04),
    new THREE.MeshBasicMaterial({ color: 0xff2b2b })
  );
  camLed.position.set(0, 0.05, -0.11);
  camaraGroup.add(camBody, camLed);
  camaraGroup.position.set(-0.98, 2.02, 0.08);
  camaraGroup.rotation.y = 0.35;
  camaraGroup.visible = false;
  exteriorRoot.add(camaraGroup);

  const guardDogGroup = new THREE.Group();
  const dogMat = new THREE.MeshLambertMaterial({ color: 0x8c552b });
  const dogBody = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.46), dogMat);
  dogBody.position.y = 0.24;
  const dogHead = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.22), dogMat);
  dogHead.position.set(0, 0.4, 0.22);
  const dogCollar = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.05, 0.23),
    new THREE.MeshBasicMaterial({ color: 0xe83e8c })
  );
  dogCollar.position.set(0, 0.32, 0.16);
  guardDogGroup.add(dogBody, dogHead, dogCollar);
  guardDogGroup.position.set(1.15, 0.05, -0.35);
  guardDogGroup.rotation.y = -0.5;
  guardDogGroup.visible = false;
  exteriorRoot.add(guardDogGroup);

  // Pasillo de góndolas (central retail aisle in expanded back room)
  const gondolaGroup = new THREE.Group();
  const gondolaSpine = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 1.48, 1.5),
    new THREE.MeshLambertMaterial({ color: 0x3b4454 })
  );
  gondolaSpine.position.y = 0.74;
  gondolaGroup.add(gondolaSpine);
  const gondolaShelfMat = new THREE.MeshLambertMaterial({ color: 0xd9dfe8 });
  const gondolaColors = [0xf5c542, 0xe83e8c, 0x3bc9ff, 0x4be374, 0xff6b2b, 0x1fb8b2];
  for (let row = 0; row < 3; row++) {
    const sy = 0.36 + row * 0.42;
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.05, 1.46), gondolaShelfMat);
    shelf.position.y = sy;
    gondolaGroup.add(shelf);
    for (let slot = 0; slot < 4; slot++) {
      const sz = -0.5 + slot * 0.34;
      [-0.16, 0.16].forEach((sx, sideIdx) => {
        const box = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.22, 0.22),
          new THREE.MeshLambertMaterial({ color: gondolaColors[(row * 4 + slot + sideIdx) % gondolaColors.length] })
        );
        box.position.set(sx, sy + 0.13, sz);
        gondolaGroup.add(box);
      });
    }
  }
  gondolaGroup.position.set(0, 0, 3.65);
  gondolaGroup.visible = false;
  exteriorRoot.add(gondolaGroup);

  // Tele en la tiendita (mounted on upper right interior wall)
  const teleGroup = new THREE.Group();
  const tvMount = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.08, 0.08),
    new THREE.MeshLambertMaterial({ color: 0x181b1e })
  );
  tvMount.position.set(0.16, 0, 0);
  const tvCase = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.46, 0.68),
    new THREE.MeshLambertMaterial({ color: 0x1e222a })
  );
  const tvScreenMat = new THREE.MeshBasicMaterial({ color: 0x3bc9ff });
  const tvScreen = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.36, 0.56), tvScreenMat);
  tvScreen.position.set(-0.095, 0, 0);
  teleGroup.add(tvMount, tvCase, tvScreen);
  teleGroup.position.set(1.42, 2.02, 1.45);
  teleGroup.rotation.y = 0.28;
  teleGroup.visible = false;
  exteriorRoot.add(teleGroup);

  function setTeleScreen(elapsed, isBlackout = false) {
    if (!teleGroup.visible) return;
    if (isBlackout) {
      tvScreenMat.color.setHex(0x0b0e14);
      return;
    }
    const tvPalette = [0x3bc9ff, 0x4be374, 0xf5c542, 0xe83e8c, 0x9cf0ff];
    const idx = Math.floor(elapsed * 1.4) % tvPalette.length;
    tvScreenMat.color.setHex(tvPalette[idx]);
  }

  // Tag furniture for Organize Mode + interactive actions
  refriGroup.traverse((o) => { if (o.isMesh) { o.userData.arrangeId = 'refri'; o.userData.interactAction = 'open_shop'; } });
  estantesGroup.traverse((o) => { if (o.isMesh) { o.userData.arrangeId = 'estantes'; o.userData.interactAction = 'open_shop'; } });
  gondolaGroup.traverse((o) => { if (o.isMesh) { o.userData.arrangeId = 'gondola'; o.userData.interactAction = 'open_shop'; } });
  teleGroup.traverse((o) => { if (o.isMesh) { o.userData.arrangeId = 'tele'; o.userData.interactAction = 'tv_channel'; } });

  const defaultLayouts = {
    refri: { x: 1.22, y: 0, z: 0.95, ry: 0 },
    estantes: { x: -1.35, y: 0, z: 0.95, ry: 0 },
    gondola: { x: 0, y: 0, z: 3.65, ry: 0 },
    tele: { x: 1.42, y: 2.02, z: 1.45, ry: 0.28 },
    chicles: { x: 0.38, y: 0.97, z: 0.34, ry: -0.25 },
  };
  Object.entries(productSlots).forEach(([pid, [px, py, pz]]) => {
    defaultLayouts[pid] = { x: px, y: py, z: pz, ry: 0 };
  });

  // --- CATÁLOGO DE ADORNOS COLOCABLES (8 adornos) ---
  const ornamentMeshes = {};
  let fanBlades = null;
  let catPaw = null;
  let ornamentLights = null;

  function createOrnamentMesh(orn) {
    const g = new THREE.Group();
    if (orn.id === 'ventilador') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.04, 6), new THREE.MeshLambertMaterial({ color: 0x1fb8b2 }));
      base.position.y = 0.02;
      const neck = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.18, 0.04), new THREE.MeshLambertMaterial({ color: 0xd9dfe8 }));
      neck.position.y = 0.11;
      fanBlades = new THREE.Group();
      fanBlades.position.set(0, 0.2, 0.04);
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.015), new THREE.MeshLambertMaterial({ color: 0xf5c542 }));
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.015), new THREE.MeshLambertMaterial({ color: 0xf5c542 }));
      fanBlades.add(b1, b2);
      g.add(base, neck, fanBlades);
    } else if (orn.id === 'posters') {
      const poster = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.72, 0.02),
        new THREE.MeshBasicMaterial({ map: createPaintedMuralTexture('LUCHA LIBRE', 'ARENA MEXICO', '#e83e8c', '#f5c542', '#1c1b18') })
      );
      g.add(poster);
    } else if (orn.id === 'radio') {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.12), new THREE.MeshLambertMaterial({ color: 0x2b303a }));
      box.position.y = 0.08;
      const spk1 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.02, 6), new THREE.MeshBasicMaterial({ color: 0xf5c542 }));
      spk1.rotation.x = Math.PI / 2;
      spk1.position.set(-0.07, 0.08, 0.06);
      const spk2 = spk1.clone();
      spk2.position.x = 0.07;
      g.add(box, spk1, spk2);
    } else if (orn.id === 'calendario') {
      const cal = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 0.62, 0.02),
        new THREE.MeshBasicMaterial({ map: createPaintedMuralTexture('DICIEMBRE', 'FELICES FIESTAS', '#ffffff', '#1b6e36', '#c92a2a') })
      );
      g.add(cal);
    } else if (orn.id === 'altar_interior') {
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.18), new THREE.MeshLambertMaterial({ color: 0x6e472b }));
      stand.position.y = 0.02;
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.12, 6), new THREE.MeshLambertMaterial({ color: 0xf5ebd1 }));
      candle.position.y = 0.1;
      const flame = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.04, 0.025), new THREE.MeshBasicMaterial({ color: 0xffd147 }));
      flame.position.y = 0.18;
      g.add(stand, candle, flame);
    } else if (orn.id === 'planta_interior') {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.24, 6), new THREE.MeshLambertMaterial({ color: 0xb55933 }));
      pot.position.y = 0.12;
      const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), new THREE.MeshLambertMaterial({ color: 0x2f8a3e }));
      bush.position.y = 0.34;
      g.add(pot, bush);
    } else if (orn.id === 'gato') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.15, 0.12), new THREE.MeshLambertMaterial({ color: 0xffd859 }));
      body.position.y = 0.075;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.1, 0.11), new THREE.MeshLambertMaterial({ color: 0xfff5e0 }));
      head.position.y = 0.19;
      catPaw = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.09, 0.035), new THREE.MeshLambertMaterial({ color: 0xe83e8c }));
      catPaw.position.set(0.07, 0.16, 0.04);
      g.add(body, head, catPaw);
    } else if (orn.id === 'focos_colores') {
      ornamentLights = createColoredLightsString(new THREE.Vector3(-1.3, 0, 0), new THREE.Vector3(1.3, 0, 0), 0.12, 10);
      g.add(ornamentLights);
    }

    g.traverse((o) => {
      if (o.isMesh) o.userData.arrangeId = orn.id;
    });
    return g;
  }

  ORNAMENTS.forEach((orn) => {
    defaultLayouts[orn.id] = { ...orn.defaultPos };
    const mesh = createOrnamentMesh(orn);
    mesh.position.set(orn.defaultPos.x, orn.defaultPos.y, orn.defaultPos.z);
    mesh.rotation.y = orn.defaultPos.ry;
    mesh.visible = false;
    exteriorRoot.add(mesh);
    ornamentMeshes[orn.id] = mesh;
  });

  function applyLayout(layoutMap = {}) {
    const applyTo = (id, obj) => {
      if (!obj) return;
      const saved = layoutMap[id];
      const def = defaultLayouts[id];
      if (!def) return;
      const cfg = saved || def;
      obj.position.set(cfg.x ?? def.x, cfg.y ?? def.y, cfg.z ?? def.z);
      obj.rotation.y = cfg.ry ?? def.ry;
      if (saved?.stored) obj.visible = false;
    };

    applyTo('refri', refriGroup);
    applyTo('estantes', estantesGroup);
    applyTo('gondola', gondolaGroup);
    applyTo('tele', teleGroup);
    Object.entries(productMeshes).forEach(([pid, mesh]) => applyTo(pid, mesh));
    Object.entries(ornamentMeshes).forEach(([oid, mesh]) => applyTo(oid, mesh));
  }

  function getArrangeableObjects() {
    const list = [];
    if (refriGroup.visible) list.push(refriGroup);
    if (estantesGroup.visible) list.push(estantesGroup);
    if (gondolaGroup.visible) list.push(gondolaGroup);
    if (teleGroup.visible) list.push(teleGroup);
    Object.values(productMeshes).forEach((m) => {
      if (m.visible) list.push(m);
    });
    Object.values(ornamentMeshes).forEach((m) => {
      if (m.visible) list.push(m);
    });
    return list;
  }

  function syncOrnaments(ornamentIds = [], layoutMap = {}) {
    ORNAMENTS.forEach((orn) => {
      const m = ornamentMeshes[orn.id];
      if (!m) return;
      m.visible = ornamentIds.includes(orn.id) && !layoutMap[orn.id]?.stored;
    });
    applyLayout(layoutMap);
  }

  let isShopExpanded = false;

  function isValidShopPlacement(id, x, z) {
    const maxZ = isShopExpanded ? 4.75 : 2.55;
    const maxX = 2.25;
    const isFurniture = id === 'refri' || id === 'estantes' || id === 'planta_interior' || id === 'gondola' || id === 'tele';
    if (isFurniture) {
      if (x < -1.4 || x > maxX || z < 0.72 || z > maxZ) return { ok: false, reason: 'Fuera del local.' };
      if (Math.abs(x) < 0.75 && z < 0.95) return { ok: false, reason: '¡No puedes tapar la ventanilla!' };
      if (x > 1.55 && z < 1.25) return { ok: false, reason: '¡No puedes tapar la puerta de salida!' };
      return { ok: true };
    }
    if (id === 'posters' || id === 'calendario' || id === 'focos_colores') {
      if (x < -1.55 || x > maxX + 0.15 || z < 0.25 || z > maxZ) return { ok: false, reason: 'Colócalo dentro de la tienda.' };
      return { ok: true };
    }
    // Products & counter ornaments can now be placed anywhere around the shop!
    if (x < -1.42 || x > maxX || z < 0.08 || z > maxZ) {
      return { ok: false, reason: 'Colócalo dentro de la tienda.' };
    }
    if (x > 1.55 && z < 1.25) {
      return { ok: false, reason: '¡No tapes la puerta de salida!' };
    }
    return { ok: true };
  }

  const dragRaycaster = new THREE.Raycaster();
  const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const dragTarget = new THREE.Vector3();

  function getPointerPlaneHit(ndcX, ndcY, yHeight) {
    dragPlane.constant = -yHeight;
    dragRaycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), camera);
    const hit = dragRaycaster.ray.intersectPlane(dragPlane, dragTarget);
    return hit ? { x: dragTarget.x, z: dragTarget.z } : null;
  }

  function nearestSnap(val, options) {
    let best = options[0];
    let bestDist = Math.abs(val - best);
    for (let i = 1; i < options.length; i++) {
      const d = Math.abs(val - options[i]);
      if (d < bestDist) {
        best = options[i];
        bestDist = d;
      }
    }
    return best;
  }

  function getOrganizeSurfaceHit(ndcX, ndcY, itemId) {
    const isFloorFurniture = itemId === 'refri' || itemId === 'estantes' || itemId === 'gondola' || itemId === 'planta_interior';
    if (isFloorFurniture) {
      const hit = getPointerPlaneHit(ndcX, ndcY, 0);
      return hit ? { x: hit.x, y: 0, z: hit.z } : null;
    }
    if (itemId === 'posters' || itemId === 'calendario' || itemId === 'focos_colores' || itemId === 'tele') {
      const yH = itemId === 'tele' ? 2.02 : 1.55;
      const hit = getPointerPlaneHit(ndcX, ndcY, yH);
      return hit ? { x: hit.x, y: yH, z: hit.z } : null;
    }

    // Products & counter items: raycast against counter, shelves, refri, gondola, and floor
    dragRaycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), camera);
    const surfaces = [counterTop, interiorFloor];
    if (estantesGroup.visible) surfaces.push(estantesGroup);
    if (gondolaGroup.visible) surfaces.push(gondolaGroup);
    if (refriGroup.visible) surfaces.push(refriGroup);

    const hits = dragRaycaster.intersectObjects(surfaces, true);
    if (hits.length > 0) {
      const h = hits[0];
      let root = h.object;
      while (root.parent && root.parent !== exteriorRoot) root = root.parent;

      if (root === estantesGroup) {
        return { x: h.point.x, y: nearestSnap(h.point.y, [0.68, 1.16, 1.64]), z: h.point.z };
      }
      if (root === gondolaGroup) {
        return { x: h.point.x, y: nearestSnap(h.point.y, [0.39, 0.81, 1.23]), z: h.point.z };
      }
      if (root === refriGroup) {
        const ySnap = nearestSnap(h.point.y, [0.65, 1.1, 1.55, 1.86]);
        const rx = ySnap < 1.8 ? refriGroup.position.x - 0.36 : h.point.x;
        return { x: rx, y: ySnap, z: h.point.z };
      }
      if (h.object === counterTop) {
        return { x: h.point.x, y: 0.97, z: h.point.z };
      }
      return { x: h.point.x, y: 0.05, z: h.point.z };
    }

    const fallback = getPointerPlaneHit(ndcX, ndcY, 0.97);
    return fallback ? { x: fallback.x, y: 0.97, z: fallback.z } : null;
  }

  function syncUpgrades(upgrades = [], layoutMap = {}) {
    const has = (id) => upgrades.includes(id);
    isShopExpanded = has('local_ampliado');
    interiorFloor.scale.set(1.25, isShopExpanded ? 1.75 : 1, 1);
    interiorFloor.position.set(0.42, 0, isShopExpanded ? 2.52 : 1.4);
    ceiling.scale.set(1.25, isShopExpanded ? 1.75 : 1, 1);
    ceiling.position.set(0.42, 2.6, isShopExpanded ? 2.52 : 1.4);
    leftIntWall.scale.z = isShopExpanded ? 1.75 : 1;
    leftIntWall.position.z = isShopExpanded ? 2.52 : 1.4;
    rightIntWall.scale.z = isShopExpanded ? 1.75 : 1;
    rightIntWall.position.set(2.48, 1.35, isShopExpanded ? 2.52 : 1.4);
    backIntWall.scale.x = 1.28;
    backIntWall.position.set(0.42, 1.35, isShopExpanded ? 5.08 : 2.9);
    rightPillar.scale.x = 0.42;
    rightPillar.position.x = 1.41;
    entranceFrame.visible = true;
    backBulbMesh.visible = isShopExpanded;
    backIntLight.intensity = isShopExpanded ? 1.6 : 0;

    interiorWallMat.color.setHex(has('pintura') ? 0x1fb8b2 : 0xf5c542);
    counterTrim.visible = has('pintura');
    rotuloMesh.visible = has('rotulo');
    refriGroup.visible = has('refri') && !layoutMap.refri?.stored;
    estantesGroup.visible = has('estantes') && !layoutMap.estantes?.stored;
    extraLights.visible = has('luces');
    maquinitaGroup.visible = has('maquinita');
    maquinitaGroup.position.x = 2.82;
    altarFlowers.visible = has('altar_pro');
    espejoMesh.visible = has('espejos');
    camaraGroup.visible = has('camaras');
    guardDogGroup.visible = has('perro_guardian');
    teleGroup.visible = has('tele_tienda') && !layoutMap.tele?.stored;
    gondolaGroup.visible = has('pasillo_gondolas') && !layoutMap.gondola?.stored;
    defaultLayouts.gondola.z = isShopExpanded ? 3.65 : 1.95;
    applyLayout(layoutMap);
  }

  // --- CALLE MEXICANA DE NOCHE ---
  // Sidewalk (banqueta)
  const sidewalk = new THREE.Mesh(
    new THREE.BoxGeometry(18, 0.1, 2.3),
    new THREE.MeshLambertMaterial({ map: sidewalkTex })
  );
  sidewalk.position.set(0, 0.0, -1.15);
  sidewalk.receiveShadow = true;
  exteriorRoot.add(sidewalk);

  // Curb (guarnición)
  const curb = new THREE.Mesh(
    new THREE.BoxGeometry(18, 0.12, 0.14),
    new THREE.MeshLambertMaterial({ color: 0x625f58 })
  );
  curb.position.set(0, 0.01, -2.32);
  curb.receiveShadow = true;
  exteriorRoot.add(curb);

  // Asphalt street
  const street = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 14),
    new THREE.MeshLambertMaterial({ map: asphaltTex })
  );
  street.rotation.x = -Math.PI / 2;
  street.position.set(0, -0.04, -9.2);
  street.receiveShadow = true;
  exteriorRoot.add(street);

  // --- ALTAR EN LA FACHADA (left corner, angled toward street/window) ---
  const altar = createAltarModel();
  altar.position.set(-1.58, 0.05, -0.62);
  altar.rotation.y = 0.62;
  altar.add(altarFlowers);
  exteriorRoot.add(altar);

  // --- LUCES DE COLORES ---
  const awningLights = createColoredLightsString(
    new THREE.Vector3(-1.35, 2.15, -0.18),
    new THREE.Vector3(1.35, 2.15, -0.18),
    0.14,
    11
  );
  exteriorRoot.add(awningLights);

  const streetLightsString = createColoredLightsString(
    new THREE.Vector3(-1.2, 2.85, -0.2),
    new THREE.Vector3(2.45, 3.25, -2.1),
    0.35,
    12
  );
  exteriorRoot.add(streetLightsString);

  // --- POSTE DE LUZ (Streetlamp) ---
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.08, 3.8, 6),
    ironMat
  );
  pole.position.set(2.5, 1.9, -2.1);
  pole.castShadow = true;
  exteriorRoot.add(pole);

  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.06, 0.06), ironMat);
  arm.position.set(2.2, 3.7, -2.1);
  exteriorRoot.add(arm);

  const lampHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.1, 0.16),
    new THREE.MeshBasicMaterial({ color: 0xffd27d })
  );
  lampHead.position.set(1.9, 3.64, -2.1);
  exteriorRoot.add(lampHead);

  const streetLight = new THREE.PointLight(0xffaa44, 3.0, 12, 1.4);
  streetLight.position.set(1.9, 3.45, -2.1);
  exteriorRoot.add(streetLight);

  // --- COLONIA MEXICANA ---
  const colonia = createColonia(exteriorRoot);

  // --- VISUALES DE EVENTOS OCASIONALES ---
  // 1. Lluvia: calle inundada + gotas + cliente refugiado
  const floodPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(44, 9.0),
    new THREE.MeshBasicMaterial({ color: 0x2f5373, transparent: true, opacity: 0.55 })
  );
  floodPlane.rotation.x = -Math.PI / 2;
  floodPlane.position.set(0, 0.06, -4.8);
  floodPlane.visible = false;
  floodPlane.raycast = () => {};
  exteriorRoot.add(floodPlane);

  const rainCount = 120;
  const rainPos = new Float32Array(rainCount * 3);
  for (let i = 0; i < rainCount; i++) {
    rainPos[i * 3] = (Math.random() - 0.5) * 18;
    rainPos[i * 3 + 1] = Math.random() * 6;
    rainPos[i * 3 + 2] = (Math.random() - 0.5) * 12 - 3;
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainPoints = new THREE.Points(
    rainGeo,
    new THREE.PointsMaterial({ color: 0x9ed8ff, size: 2.0, sizeAttenuation: false })
  );
  rainPoints.visible = false;
  rainPoints.raycast = () => {};
  exteriorRoot.add(rainPoints);

  const shelterVecino = createVecinoModel({
    skin: '#d49d73',
    hair: '#1e1916',
    shirt: '#1fb8b2',
    stripe: '#fff',
    hasMustache: false,
  });
  shelterVecino.position.set(0.95, 0.05, -0.58);
  shelterVecino.rotation.y = 0.25;
  shelterVecino.visible = false;
  exteriorRoot.add(shelterVecino);

  // 2. Posada: piñata 3D jugable colgando en la ventanilla
  const pinataGroup = new THREE.Group();
  const pinataCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.22, 0),
    new THREE.MeshLambertMaterial({ color: 0xe83e8c })
  );
  const pinataConeMat = new THREE.MeshLambertMaterial({ color: 0xf5c542 });
  [
    [0, 0.26, 0, 0, 0],
    [0, -0.26, 0, Math.PI, 0],
    [0.26, 0, 0, 0, -Math.PI / 2],
    [-0.26, 0, 0, 0, Math.PI / 2],
  ].forEach(([cx, cy, cz, rx, rz]) => {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.22, 5), pinataConeMat);
    cone.position.set(cx, cy, cz);
    cone.rotation.set(rx, 0, rz);
    pinataGroup.add(cone);
  });
  pinataGroup.add(pinataCore);
  pinataGroup.position.set(-0.48, 1.66, -0.35);
  pinataGroup.visible = false;
  exteriorRoot.add(pinataGroup);

  // 3. Perro suelto que se lleva mercancía
  const rogueDog = new THREE.Group();
  const rDogMat = new THREE.MeshLambertMaterial({ color: 0xd9822b });
  const rBody = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.26, 0.54), rDogMat);
  rBody.position.y = 0.28;
  const rHead = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.24), rDogMat);
  rHead.position.set(0, 0.44, 0.28);
  const rLoot = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.14, 0.14),
    new THREE.MeshBasicMaterial({ color: 0xf5c542 })
  );
  rLoot.position.set(0, 0.4, 0.42);
  rogueDog.add(rBody, rHead, rLoot);
  rogueDog.position.set(0, 0.05, -2.2);
  rogueDog.visible = false;
  exteriorRoot.add(rogueDog);

  // --- INTERIORES VISITABLES DE COMPETENCIA ---
  const interiorMeshes = {};
  COMPETITOR_STORES.forEach((cfg) => {
    const intGroup = buildStoreInterior(cfg);
    intGroup.visible = false;
    scene.add(intGroup);
    interiorMeshes[cfg.id] = intGroup;
  });

  // --- CAMERA LOOK-AROUND & WALKING CONTROLS ---
  let cameraMode = 'counter'; // 'counter' | 'street' | 'interior'
  let isSeated = false;
  let activeStoreId = null;
  let targetYaw = 0;
  let targetPitch = -0.06;
  let currentYaw = 0;
  let currentPitch = -0.06;

  const COUNTER_POS = new THREE.Vector3(0, 1.48, 1.55);
  const SEATED_POS = new THREE.Vector3(0, 1.45, 1.12);
  const streetPos = new THREE.Vector3(0, 1.55, -1.6);
  const interiorPos = new THREE.Vector3(0, 1.55, 2.2);

  const MAX_COUNTER_YAW = 0.72;
  const MIN_PITCH = -0.45;
  const MAX_PITCH = 0.4;

  function setSeated(val) {
    isSeated = Boolean(val);
    if (cameraMode === 'counter') {
      if (isSeated) {
        camera.position.copy(SEATED_POS);
        targetYaw = 0;
        targetPitch = -0.06;
        currentYaw = 0;
        currentPitch = -0.06;
      } else {
        camera.position.set(0, 1.48, 1.65);
      }
    }
  }

  function getSeated() {
    return isSeated;
  }

  function setCameraMode(mode, storeId = null) {
    cameraMode = mode;
    Object.values(interiorMeshes).forEach((m) => { m.visible = false; });

    if (mode === 'counter') {
      exteriorRoot.visible = true;
      activeStoreId = null;
      camera.position.copy(isSeated ? SEATED_POS : COUNTER_POS);
      targetYaw = 0;
      targetPitch = -0.06;
      currentYaw = 0;
      currentPitch = -0.06;
    } else if (mode === 'interior' && storeId && interiorMeshes[storeId]) {
      exteriorRoot.visible = false;
      activeStoreId = storeId;
      interiorMeshes[storeId].visible = true;
      interiorPos.set(0, 1.55, 2.2);
      camera.position.copy(interiorPos);
      targetYaw = 0;
      targetPitch = -0.04;
      currentYaw = 0;
      currentPitch = -0.04;
    } else {
      exteriorRoot.visible = true;
      if (activeStoreId) {
        const prev = COMPETITOR_STORES.find((s) => s.id === activeStoreId);
        if (prev) streetPos.set(prev.doorX, 1.55, prev.doorZ + 0.5);
      } else {
        streetPos.set(0, 1.55, -1.6);
      }
      activeStoreId = null;
      camera.position.copy(streetPos);
      targetYaw = -0.35;
      targetPitch = -0.04;
      currentYaw = -0.35;
      currentPitch = -0.04;
    }
  }

  function getCameraMode() {
    return cameraMode;
  }

  function getNearbyStore() {
    if (cameraMode !== 'street') return null;
    for (const store of COMPETITOR_STORES) {
      const dist = Math.hypot(streetPos.x - store.doorX, streetPos.z - store.doorZ);
      if (dist < 2.2) return store;
    }
    return null;
  }

  function getActiveStore() {
    if (cameraMode !== 'interior' || !activeStoreId) return null;
    return COMPETITOR_STORES.find((s) => s.id === activeStoreId) || null;
  }

  function getStreetPos() {
    return streetPos;
  }

  function setLookDelta(dx, dy) {
    if (cameraMode === 'counter' && isSeated) {
      targetYaw = THREE.MathUtils.clamp(targetYaw + dx, -MAX_COUNTER_YAW, MAX_COUNTER_YAW);
    } else {
      targetYaw += dx;
    }
    targetPitch = THREE.MathUtils.clamp(targetPitch + dy, MIN_PITCH, MAX_PITCH);
  }

  function movePlayer(forward, strafe, dt) {
    if (cameraMode === 'counter' && isSeated) return null;
    const speed = cameraMode === 'street' ? 3.6 : 2.6;
    const sinY = Math.sin(currentYaw);
    const cosY = Math.cos(currentYaw);

    // Forward vector is (-sinY, -cosY) in Three.js YXZ
    const moveX = (-sinY * forward + cosY * strafe) * speed * dt;
    const moveZ = (-cosY * forward - sinY * strafe) * speed * dt;

    if (cameraMode === 'counter') {
      const nextX = THREE.MathUtils.clamp(camera.position.x + moveX, -1.35, 2.25);
      const minZ = nextX >= 1.55 ? 0.12 : 0.92;
      const maxZ = isShopExpanded ? 4.75 : 2.55;
      const nextZ = THREE.MathUtils.clamp(camera.position.z + moveZ, minZ, maxZ);
      camera.position.x = nextX;
      camera.position.z = nextZ;
      if (nextX >= 1.55 && nextZ <= 0.25) {
        cameraMode = 'street';
        streetPos.set(2.0, 1.55, -0.78);
        camera.position.copy(streetPos);
        return 'street';
      }
    } else if (cameraMode === 'interior') {
      interiorPos.x = THREE.MathUtils.clamp(interiorPos.x + moveX, -2.8, 2.8);
      interiorPos.z = THREE.MathUtils.clamp(interiorPos.z + moveZ, -2.6, 2.8);
      camera.position.copy(interiorPos);
    } else {
      const nextX = THREE.MathUtils.clamp(streetPos.x + moveX, -18.5, 18.5);
      const atDoorX = nextX >= 1.55 && nextX <= 2.42;
      const maxStreetZ = atDoorX ? 0.45 : -0.75;
      const nextZ = THREE.MathUtils.clamp(streetPos.z + moveZ, -9.8, maxStreetZ);
      streetPos.x = nextX;
      streetPos.z = nextZ;
      camera.position.copy(streetPos);
      if (atDoorX && nextZ >= -0.25) {
        cameraMode = 'counter';
        camera.position.set(2.0, 1.48, 0.72);
        return 'counter';
      }
    }
    return null;
  }

  function updateCamera(dt, inMenu = false, elapsed = 0) {
    if (inMenu) {
      camera.position.set(Math.sin(elapsed * 0.28) * 1.4, 2.05, -5.8);
      camera.rotation.y = Math.PI + Math.sin(elapsed * 0.28) * 0.16;
      camera.rotation.x = -0.06;
      return;
    }
    const lerpFactor = 1 - Math.exp(-12 * dt);
    currentYaw += (targetYaw - currentYaw) * lerpFactor;
    currentPitch += (targetPitch - currentPitch) * lerpFactor;
    camera.rotation.y = currentYaw;
    camera.rotation.x = currentPitch;
  }

  // 8-minute (480s) Day/Night cycle: starts at morning/day so vivid colors shine immediately
  const CYCLE_DURATION = 480;
  const CYCLE_START_OFFSET = 90;

  const SKY_DAWN = new THREE.Color(0xf29f79);
  const SKY_DAY = new THREE.Color(0x5ec2f2);
  const SKY_DUSK = new THREE.Color(0xd96559);
  const SKY_NIGHT = new THREE.Color(0x1c284d); // Clear, well-lit indigo night

  const SUN_DAWN = new THREE.Color(0xffb88c);
  const SUN_DAY = new THREE.Color(0xfff5e0);
  const SUN_DUSK = new THREE.Color(0xff8c5a);
  const SUN_NIGHT = new THREE.Color(0x9cb8ff);

  const tmpSky = new THREE.Color();
  const tmpSun = new THREE.Color();

  function setBrightness(value) {
    renderer.toneMappingExposure = value;
  }

  function updateAtmosphere(elapsed, shopShare = 0.25, dt = 0.016, activeEventId = null) {
    const isBlackout = activeEventId === 'apagon';
    const isRain = activeEventId === 'lluvia';
    const isPosada = activeEventId === 'posada';
    const isTianguis = activeEventId === 'tianguis';
    const isRogueDog = activeEventId === 'perro_suelto';

    const totalSec = elapsed + CYCLE_START_OFFSET;
    const gameDay = Math.floor(totalSec / CYCLE_DURATION) + 1;
    const cycleT = (totalSec % CYCLE_DURATION) / CYCLE_DURATION;

    let phaseName = 'Día';
    let nightFactor = 0;

    if (cycleT < 0.15) {
      const k = cycleT / 0.15;
      phaseName = 'Amanecer';
      tmpSky.copy(SKY_NIGHT).lerp(SKY_DAWN, Math.min(1, k * 1.4));
      if (k > 0.5) tmpSky.lerp(SKY_DAY, (k - 0.5) * 2);
      tmpSun.copy(SUN_NIGHT).lerp(SUN_DAWN, k);
      nightFactor = 1 - k;
    } else if (cycleT < 0.6) {
      const k = (cycleT - 0.15) / 0.45;
      phaseName = 'Día';
      tmpSky.copy(SKY_DAY);
      tmpSun.copy(SUN_DAY);
      nightFactor = 0;
      sunLight.position.set(10 - k * 20, 14, 6);
    } else if (cycleT < 0.75) {
      const k = (cycleT - 0.6) / 0.15;
      phaseName = 'Atardecer';
      tmpSky.copy(SKY_DAY).lerp(SKY_DUSK, Math.min(1, k * 1.5));
      if (k > 0.55) tmpSky.lerp(SKY_NIGHT, (k - 0.55) / 0.45);
      tmpSun.copy(SUN_DAY).lerp(SUN_DUSK, k);
      nightFactor = k;
    } else {
      phaseName = 'Noche';
      tmpSky.copy(SKY_NIGHT);
      tmpSun.copy(SUN_NIGHT);
      nightFactor = 1;
      sunLight.position.set(-6, 11, -4);
    }

    if (isBlackout) {
      scene.background.setHex(0x04060c);
      scene.fog.color.setHex(0x04060c);
      scene.fog.density = 0.045;
      ambient.intensity = 0.06;
      hemiLight.intensity = 0.06;
      sunLight.intensity = 0.04;
      flashlight.intensity = 6.5;
      refriGlass.material.color.setHex(0x13222b);
    } else {
      scene.background.copy(tmpSky);
      scene.fog.color.copy(tmpSky);
      scene.fog.density = (isRain ? 0.028 : 0.013) + nightFactor * 0.015;
      ambient.intensity = (isRain ? 0.48 : 0.72) - nightFactor * 0.24;
      hemiLight.intensity = (isRain ? 0.65 : 1.0) - nightFactor * 0.38;
      sunLight.color.copy(tmpSun);
      sunLight.intensity = (isRain ? 0.55 : 1.35) - nightFactor * 0.7;
      flashlight.intensity = 0;
      refriGlass.material.color.setHex(0xaef0ff);
    }

    streetLight.intensity = isBlackout ? 0 : 0.3 + nightFactor * 3.8;
    lampHead.material.color.setHex(!isBlackout && nightFactor > 0.3 ? 0xffd27d : 0x45433e);

    // Event visuals
    floodPlane.visible = isRain;
    rainPoints.visible = isRain;
    shelterVecino.visible = isRain;
    if (isRain) {
      const posAttr = rainGeo.getAttribute('position');
      for (let i = 0; i < rainCount; i++) {
        let ry = posAttr.getY(i) - dt * 11;
        if (ry < 0) ry = 5.8;
        posAttr.setY(i, ry);
      }
      posAttr.needsUpdate = true;
    }

    pinataGroup.visible = isPosada;
    if (isPosada) {
      pinataGroup.rotation.z = Math.sin(elapsed * 3.2) * 0.18;
      pinataGroup.rotation.y = elapsed * 1.4;
    }

    colonia.tianguisGroup.visible = isTianguis;
    rogueDog.visible = isRogueDog;
    if (isRogueDog) {
      rogueDog.position.x = Math.sin(elapsed * 1.6) * 8.5;
      rogueDog.rotation.y = Math.cos(elapsed * 1.6) >= 0 ? Math.PI / 2 : -Math.PI / 2;
    }

    // Update sun, moon, stars & drifting clouds
    const sunAngle = cycleT * Math.PI * 2 - Math.PI * 0.3;
    sunMesh.position.set(Math.cos(sunAngle) * 55, Math.sin(sunAngle) * 38, -42);
    sunMesh.visible = sunMesh.position.y > -2;
    moonMesh.position.set(-Math.cos(sunAngle) * 55, -Math.sin(sunAngle) * 38, -42);
    moonMesh.visible = moonMesh.position.y > -2;

    starMat.opacity = Math.max(0, (nightFactor - 0.25) / 0.75) * 0.9;
    cloudMat.color.setHex(nightFactor > 0.6 ? 0x627099 : 0xfff8eb);
    clouds.forEach((c) => {
      c.mesh.position.x += c.speed * dt;
      if (c.mesh.position.x > 48) c.mesh.position.x = -48;
    });

    colonia.updateColonia(elapsed, shopShare, isBlackout ? 0.15 : nightFactor, dt);

    // Flicker altar veladoras & altar light
    const flames = altar.userData.flames || [];
    flames.forEach((flame) => {
      const s = 0.85 + Math.sin(elapsed * 11 + flame.userData.phase) * 0.2;
      flame.scale.set(1, s, 1);
    });
    if (altar.userData.altarLight) {
      altar.userData.altarLight.intensity = (0.7 + nightFactor * 1.4) + Math.sin(elapsed * 9.5) * 0.18;
    }

    // Colored festoon lights glow brighter at dusk/night or posada
    const lightBoost = isPosada ? 1.0 : nightFactor;
    const allStrings = [awningLights, streetLightsString, altar.userData.altarLights, extraLights, ornamentLights];
    allStrings.forEach((str) => {
      if (!str || !str.userData.bulbs) return;
      str.userData.bulbs.forEach((bulb) => {
        const pulse = (0.45 + lightBoost * 0.55) * (0.78 + 0.22 * Math.sin(elapsed * 2.8 + bulb.userData.phase));
        bulb.material.color.copy(bulb.userData.baseColor).multiplyScalar(pulse);
      });
    });

    if (fanBlades && ornamentMeshes.ventilador?.visible) {
      fanBlades.rotation.z = elapsed * 10;
    }
    if (catPaw && ornamentMeshes.gato?.visible) {
      catPaw.rotation.x = Math.sin(elapsed * 5) * 0.55;
    }

    shopBulbLight.intensity = isBlackout
      ? 0
      : (2.6 + nightFactor * 2.6) + Math.sin(elapsed * 24) * 0.05;

    return { phaseName, nightFactor, gameDay };
  }

  return {
    renderer,
    scene,
    exteriorRoot,
    camera,
    chicles,
    signMesh,
    shutterRoll,
    closedShutter,
    maquinitaGroup,
    basculaGroup,
    pinataGroup,
    rogueDog,
    productMeshes,
    sobrinoMesh,
    altar,
    colonia,
    syncUnlockedProducts,
    syncUpgrades,
    syncOrnaments,
    setScaleWeight,
    defaultLayouts,
    getArrangeableObjects,
    isValidShopPlacement,
    getPointerPlaneHit,
    getOrganizeSurfaceHit,
    setSobrinoVisible,
    setShopOpenVisual,
    setAltarCandlesLit,
    setMaquinitaJammed,
    setTeleScreen,
    sillaGroup,
    entranceFrame,
    refriGroup,
    estantesGroup,
    gondolaGroup,
    teleGroup,
    setSeated,
    getSeated,
    setCameraMode,
    getCameraMode,
    getNearbyStore,
    getActiveStore,
    getStreetPos,
    movePlayer,
    setLookDelta,
    updateCamera,
    updateAtmosphere,
    updateResolution,
    setBrightness,
  };
}
