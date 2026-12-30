import * as THREE from 'three';
import {
  createHouseFacadeTexture,
  createTarpTexture,
  createSidewalkTexture,
  createAsphaltTexture,
  createCompetitorLogoTexture,
  createPaintedMuralTexture,
  createPapelPicadoTexture,
} from './textures.js';
import { createVecinoModel } from './models.js';

function createTinaco(colorHex = 0x16181c) {
  const group = new THREE.Group();
  const mat = new THREE.MeshLambertMaterial({ color: colorHex });
  const baseMat = new THREE.MeshLambertMaterial({ color: 0x5c5954 });

  // Concrete support legs/base
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.28, 0.95), baseMat);
  base.position.y = 0.14;
  group.add(base);

  // Tank body
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.95, 8), mat);
  body.position.y = 0.75;
  group.add(body);

  // Lid
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.42, 0.14, 8), mat);
  lid.position.y = 1.28;
  group.add(lid);

  return group;
}

function createColoredHouse(width, height, depth, wallHex, tinacoColor = 0x16181c) {
  const group = new THREE.Group();
  const tex = createHouseFacadeTexture(wallHex, '#3a2417');
  const mat = new THREE.MeshLambertMaterial({ map: tex });

  const body = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), mat);
  body.position.y = height / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Roof parapet (pretil)
  const parapet = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.12, 0.18, depth + 0.12),
    new THREE.MeshLambertMaterial({ color: 0x4b4844 })
  );
  parapet.position.y = height + 0.09;
  group.add(parapet);

  // Tinaco on rooftop
  const tinaco = createTinaco(tinacoColor);
  tinaco.position.set(width * 0.22, height + 0.18, 0);
  group.add(tinaco);

  return group;
}

function createCableSpan(start, end, sag = 0.45) {
  const points = [];
  const steps = 10;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const p = new THREE.Vector3().lerpVectors(start, end, t);
    p.y -= Math.sin(t * Math.PI) * sag;
    points.push(p);
  }
  const geo = new THREE.BufferGeometry().setFromPoints(points);
  const mat = new THREE.LineBasicMaterial({ color: 0x0b0c10 });
  return new THREE.Line(geo, mat);
}

function createPuesto(tarpColorA = '#d93870', tarpColorB = '#f2e8cf') {
  const group = new THREE.Group();
  const ironMat = new THREE.MeshLambertMaterial({ color: 0x26292e });
  const tarpMat = new THREE.MeshLambertMaterial({
    map: createTarpTexture(tarpColorA, tarpColorB),
    side: THREE.DoubleSide,
  });
  const tableMat = new THREE.MeshLambertMaterial({ color: 0x6e472b });

  // 4 corner poles
  [
    [-0.9, -0.55],
    [0.9, -0.55],
    [-0.9, 0.55],
    [0.9, 0.55],
  ].forEach(([px, pz]) => {
    const pole = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.05, 0.05), ironMat);
    pole.position.set(px, 1.02, pz);
    group.add(pole);
  });

  // Slanted tarp roof
  const roof = new THREE.Mesh(new THREE.PlaneGeometry(2.05, 1.35), tarpMat);
  roof.position.set(0, 2.08, 0);
  roof.rotation.x = -Math.PI / 2 + 0.14;
  group.add(roof);

  // Stall counter + pots/crates
  const counter = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.85, 0.85), tableMat);
  counter.position.set(0, 0.42, 0);
  counter.castShadow = true;
  group.add(counter);

  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.15, 0.22, 8),
    new THREE.MeshLambertMaterial({ color: 0x9aa3ab })
  );
  pot.position.set(-0.4, 0.96, 0);
  group.add(pot);

  // Warm stall bulb
  const bulb = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.08, 0.06),
    new THREE.MeshBasicMaterial({ color: 0xffe08a })
  );
  bulb.position.set(0, 1.88, 0);
  group.add(bulb);

  const light = new THREE.PointLight(0xffb44c, 2.2, 5.5, 1.6);
  light.position.set(0, 1.82, 0);
  group.add(light);
  group.userData.stallLight = light;
  group.userData.stallBulb = bulb;

  return group;
}

function createPerroModel(furHex = 0xa66b38) {
  const group = new THREE.Group();
  const furMat = new THREE.MeshLambertMaterial({ color: furHex });
  const darkMat = new THREE.MeshLambertMaterial({ color: 0x1a1512 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.52), furMat);
  body.position.set(0, 0.3, 0);
  body.castShadow = true;
  group.add(body);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.24), furMat);
  head.position.set(0, 0.44, 0.26);
  group.add(head);

  const snout = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.12), darkMat);
  snout.position.set(0, 0.4, 0.4);
  group.add(snout);

  // Ears
  [-0.08, 0.08].forEach((ex) => {
    const ear = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.09, 0.05), darkMat);
    ear.position.set(ex, 0.56, 0.22);
    group.add(ear);
  });

  // 4 legs (with hip pivots for walking animation)
  const dogLegs = [];
  [
    [-0.09, 0.18],
    [0.09, 0.18],
    [-0.09, -0.18],
    [0.09, -0.18],
  ].forEach(([lx, lz]) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(lx, 0.2, lz);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.2, 0.07), furMat);
    leg.position.y = -0.1;
    legPivot.add(leg);
    group.add(legPivot);
    dogLegs.push(legPivot);
  });

  // Collar
  const collar = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.05, 0.06),
    new THREE.MeshBasicMaterial({ color: 0xe83e8c })
  );
  collar.position.set(0, 0.36, 0.18);
  group.add(collar);

  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.2), furMat);
  tail.position.set(0, 0.38, -0.32);
  tail.rotation.x = 0.5;
  group.add(tail);

  group.userData.tail = tail;
  group.userData.legs = dogLegs;
  return group;
}

function createCompetitorStore({ title, subtitle, bgHex, accentHex, textHex, wallHex, lightHex, extraType }) {
  const store = new THREE.Group();

  // Building shell
  const building = new THREE.Mesh(
    new THREE.BoxGeometry(4.0, 3.3, 2.4),
    new THREE.MeshLambertMaterial({ color: wallHex })
  );
  building.position.set(0, 1.65, 0);
  building.receiveShadow = true;
  store.add(building);

  // Illuminated sign board facing the street (+Z)
  const logoTex = createCompetitorLogoTexture(title, subtitle, bgHex, accentHex, textHex);
  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 0.9, 0.14),
    new THREE.MeshBasicMaterial({ map: logoTex })
  );
  sign.position.set(0, 2.7, 1.24);
  store.add(sign);

  // Glass storefront window
  const windowPane = new THREE.Mesh(
    new THREE.BoxGeometry(3.1, 1.55, 0.08),
    new THREE.MeshBasicMaterial({ color: lightHex })
  );
  windowPane.position.set(0, 1.15, 1.18);
  store.add(windowPane);

  // Entrance door frame
  const door = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 1.65, 0.1),
    new THREE.MeshLambertMaterial({ color: 0x1d232b })
  );
  door.position.set(-0.9, 0.85, 1.21);
  store.add(door);

  if (extraType === 'oxido') {
    // 2 registers visible inside: 1 open (green), 1 closed with orange cone
    const regOpen = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.45, 0.2),
      new THREE.MeshBasicMaterial({ color: 0x2ecc71 })
    );
    regOpen.position.set(0.3, 0.85, 1.23);
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.35, 5),
      new THREE.MeshBasicMaterial({ color: 0xff6b2b })
    );
    cone.position.set(1.0, 0.82, 1.24);
    store.add(regOpen, cone);
  } else if (extraType === 'farmacia') {
    // Dancing Doctor Simi-style mascot outside Farmacia Los Parecidos
    const mascot = new THREE.Group();
    const whiteMat = new THREE.MeshLambertMaterial({ color: 0xf6f8fa });
    const skinMat = new THREE.MeshLambertMaterial({ color: 0xf0c29e });
    const blueMat = new THREE.MeshLambertMaterial({ color: 0x1854a8 });

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.72, 8), whiteMat);
    body.position.y = 0.56;
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.06), blueMat);
    tie.position.set(0, 0.66, 0.29);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.36, 0.34), skinMat);
    head.position.y = 1.12;
    const hair = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.1, 0.36), whiteMat);
    hair.position.set(0, 1.32, -0.02);
    const mustache = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.07, 0.06), whiteMat);
    mustache.position.set(0, 1.04, 0.18);
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.04), new THREE.MeshBasicMaterial({ color: 0x111111 }));
    eyeL.position.set(-0.08, 1.16, 0.17);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.08;

    const armL = new THREE.Group();
    armL.position.set(-0.34, 0.82, 0);
    const armLMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.44, 0.14), whiteMat);
    armLMesh.position.y = -0.18;
    armL.add(armLMesh);

    const armR = new THREE.Group();
    armR.position.set(0.34, 0.82, 0);
    const armRMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.44, 0.14), whiteMat);
    armRMesh.position.y = -0.18;
    armR.add(armRMesh);

    mascot.add(body, tie, head, hair, mustache, eyeL, eyeR, armL, armR);
    mascot.position.set(1.42, 0.05, 1.72);
    mascot.userData.armL = armL;
    mascot.userData.armR = armR;
    store.add(mascot);
    store.userData.mascot = mascot;
  } else if (extraType === 'bodega') {
    // Stacked bargain crates outside
    const crateMat = new THREE.MeshLambertMaterial({ color: 0x3b873e });
    const crate1 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.4, 0.45), crateMat);
    crate1.position.set(1.1, 0.25, 1.5);
    const crate2 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.35, 0.4), crateMat);
    crate2.position.set(1.1, 0.62, 1.5);
    store.add(crate1, crate2);
  }

  // Subtle storefront glow
  const glow = new THREE.PointLight(lightHex, 1.4, 5.5, 1.6);
  glow.position.set(0, 2.0, 1.8);
  store.add(glow);
  store.userData.glow = glow;

  // Tiny low-poly silhouettes representing competitor customers outside
  const customers = [];
  for (let i = 0; i < 3; i++) {
    const cust = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 1.25, 0.22),
      new THREE.MeshLambertMaterial({ color: i === 0 ? 0x455a64 : i === 1 ? 0x6d4c41 : 0x37474f })
    );
    cust.position.set(-0.5 + i * 0.55, 0.67, 1.7 + (i % 2) * 0.35);
    store.add(cust);
    customers.push(cust);
  }
  store.userData.customers = customers;

  return store;
}

function createPapelPicadoBanner(start, end, sag = 0.25, count = 10) {
  const group = new THREE.Group();
  const colors = ['#e83e8c', '#1fb8b2', '#f5c542', '#ff6b2b', '#7b3fe4', '#38c994'];
  const flags = [];
  const wirePoints = [];

  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const p = new THREE.Vector3().lerpVectors(start, end, t);
    p.y -= Math.sin(t * Math.PI) * sag;
    wirePoints.push(p);

    if (i > 0 && i < count) {
      const tex = createPapelPicadoTexture(colors[i % colors.length]);
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide });
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.24), mat);
      flag.position.copy(p);
      flag.position.y -= 0.12;
      flag.userData.phase = i * 0.7;
      group.add(flag);
      flags.push(flag);
    }
  }

  const line = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(wirePoints),
    new THREE.LineBasicMaterial({ color: 0x222222 })
  );
  group.add(line);
  group.userData.flags = flags;
  return group;
}

function createSidewalkPlant(scale = 1) {
  const group = new THREE.Group();
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22 * scale, 0.16 * scale, 0.3 * scale, 6),
    new THREE.MeshLambertMaterial({ color: 0xb55933 })
  );
  pot.position.y = 0.15 * scale;
  const leaves = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.28 * scale, 0),
    new THREE.MeshLambertMaterial({ color: 0x2f8a3e })
  );
  leaves.position.y = 0.44 * scale;
  group.add(pot, leaves);
  return group;
}

function createVehicleModel(bodyHex = 0x2e8b57, roofHex = 0xf5f5f5, isVan = false) {
  const car = new THREE.Group();
  const bodyMat = new THREE.MeshLambertMaterial({ color: bodyHex });
  const roofMat = new THREE.MeshLambertMaterial({ color: roofHex });
  const wheelMat = new THREE.MeshLambertMaterial({ color: 0x181a1f });
  const glassMat = new THREE.MeshBasicMaterial({ color: 0x2a3b4c });
  const headMat = new THREE.MeshBasicMaterial({ color: 0xfff3b0 });

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(isVan ? 2.4 : 2.1, isVan ? 0.85 : 0.52, isVan ? 1.15 : 1.05),
    bodyMat
  );
  body.position.y = isVan ? 0.62 : 0.45;
  body.castShadow = true;
  car.add(body);

  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(isVan ? 2.2 : 1.15, isVan ? 0.55 : 0.42, isVan ? 1.1 : 0.96),
    roofMat
  );
  cabin.position.set(isVan ? 0 : -0.1, isVan ? 1.25 : 0.9, 0);
  car.add(cabin);

  // Windshield
  const win = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.88), glassMat);
  win.position.set(isVan ? 1.11 : 0.49, isVan ? 1.15 : 0.88, 0);
  car.add(win);

  // Wheels
  [
    [-0.65, 0.52],
    [0.65, 0.52],
    [-0.65, -0.52],
    [0.65, -0.52],
  ].forEach(([wx, wz]) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.14, 8), wheelMat);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(wx, 0.2, wz);
    car.add(wheel);
  });

  // Headlights (+X front)
  const headlights = [];
  [-0.32, 0.32].forEach((hz) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.14), headMat);
    hl.position.set(isVan ? 1.21 : 1.06, 0.48, hz);
    car.add(hl);
    headlights.push(hl);
  });

  car.userData.headlights = headlights;
  return car;
}

function createIglesiaLandmark() {
  const g = new THREE.Group();
  const wallMat = new THREE.MeshLambertMaterial({ color: 0xf2dfc4 });
  const trimMat = new THREE.MeshLambertMaterial({ color: 0xd96b43 });
  const roofMat = new THREE.MeshLambertMaterial({ color: 0x9c3d28 });
  const crossMat = new THREE.MeshBasicMaterial({ color: 0xffd859 });

  // Main nave
  const nave = new THREE.Mesh(new THREE.BoxGeometry(4.5, 5.2, 6.2), wallMat);
  nave.position.set(0, 2.6, 0);
  g.add(nave);

  // Twin bell towers
  [-2.0, 2.0].forEach((tz) => {
    const tower = new THREE.Mesh(new THREE.BoxGeometry(1.5, 7.6, 1.5), wallMat);
    tower.position.set(1.6, 3.8, tz);
    const dome = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.4, 6), roofMat);
    dome.position.set(1.6, 8.3, tz);
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.7, 0.12), crossMat);
    crossV.position.set(1.6, 9.25, tz);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.45), crossMat);
    crossH.position.set(1.6, 9.35, tz);
    g.add(tower, dome, crossV, crossH);
  });

  // Front arched door & rose window
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.3, 1.5), trimMat);
  door.position.set(2.25, 1.15, 0);
  const rose = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.2, 8), crossMat);
  rose.rotation.z = Math.PI / 2;
  rose.position.set(2.25, 3.6, 0);
  g.add(door, rose);

  return g;
}

function createMercadoLandmark() {
  const g = new THREE.Group();
  const wallMat = new THREE.MeshLambertMaterial({ color: 0xe83e8c });
  const roofMat = new THREE.MeshLambertMaterial({ color: 0x1fb8b2 });
  const bannerMat = new THREE.MeshBasicMaterial({
    map: createPaintedMuralTexture('MERCADO', 'FRUTA Y VERDURA', '#fff3b0', '#e83e8c', '#1b6e36'),
  });

  const hall = new THREE.Mesh(new THREE.BoxGeometry(4.8, 4.2, 7.6), wallMat);
  hall.position.set(0, 2.1, 0);
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.8, 5.2, 6, 1, false, 0, Math.PI), roofMat);
  roof.rotation.z = Math.PI / 2;
  roof.rotation.y = Math.PI / 2;
  roof.position.set(0, 4.2, 0);

  const sign = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.1, 4.2), bannerMat);
  sign.position.set(-2.45, 3.2, 0);
  const awning = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.15, 6.8),
    new THREE.MeshLambertMaterial({ color: 0xf5c542 })
  );
  awning.position.set(-2.85, 2.3, 0);

  g.add(hall, roof, sign, awning);
  return g;
}

function createCanchaLandmark() {
  const g = new THREE.Group();
  const court = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 4.6),
    new THREE.MeshLambertMaterial({ color: 0x2b6b52 })
  );
  court.rotation.x = -Math.PI / 2;
  court.position.y = 0.04;
  g.add(court);

  // White court lines
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const midLine = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 4.4), lineMat);
  midLine.rotation.x = -Math.PI / 2;
  midLine.position.y = 0.05;
  g.add(midLine);

  // 2 Goals
  const goalMat = new THREE.MeshLambertMaterial({ color: 0xf2f2f2 });
  [-3.3, 3.3].forEach((gx) => {
    const crossbar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 1.5), goalMat);
    crossbar.position.set(gx, 1.25, 0);
    const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.25, 0.1), goalMat);
    p1.position.set(gx, 0.62, -0.75);
    const p2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.25, 0.1), goalMat);
    p2.position.set(gx, 0.62, 0.75);
    g.add(crossbar, p1, p2);
  });

  // Back fence
  const fence = new THREE.Mesh(
    new THREE.BoxGeometry(7.4, 2.0, 0.1),
    new THREE.MeshLambertMaterial({ color: 0x264234, transparent: true, opacity: 0.65 })
  );
  fence.position.set(0, 1.0, -2.35);
  g.add(fence);

  return g;
}

function createHorizonHillsAndHouses() {
  const g = new THREE.Group();
  const hillColors = [0x3d4d6b, 0x4b5c7a, 0x355c58, 0x52466e];
  const hillConfigs = [
    [-42, -38, 16, 14],
    [-22, -45, 20, 18],
    [0, -48, 22, 16],
    [24, -44, 19, 19],
    [45, -38, 17, 15],
    [-46, 8, 16, 14],
    [46, 8, 16, 14],
    [-18, 36, 20, 15],
    [18, 36, 20, 15],
  ];

  hillConfigs.forEach(([hx, hz, rad, h], idx) => {
    const hill = new THREE.Mesh(
      new THREE.ConeGeometry(rad, h, 7),
      new THREE.MeshLambertMaterial({ color: hillColors[idx % hillColors.length] })
    );
    hill.position.set(hx, h / 2 - 1.5, hz);
    g.add(hill);
  });

  // Distant hillside houses
  const housePalette = [0xe83e8c, 0x1fb8b2, 0xf5c542, 0xf28c38, 0xe8dec3];
  for (let i = 0; i < 18; i++) {
    const hx = -34 + i * 4.0 + (i % 2) * 1.1;
    const hz = -26 - (i % 4) * 3.5;
    const hy = 0.8 + (i % 3) * 1.4;
    const house = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 1.8, 2.0),
      new THREE.MeshLambertMaterial({ color: housePalette[i % housePalette.length] })
    );
    house.position.set(hx, hy, hz);
    g.add(house);
  }

  return g;
}

export function createColonia(scene) {
  const group = new THREE.Group();
  group.name = 'colonia';

  const sidewalkTex = createSidewalkTexture(28, 2);
  const asphaltTex = createAsphaltTexture(28, 8);
  const ironMat = new THREE.MeshLambertMaterial({ color: 0x1b1e24 });

  // Extended sidewalks & street (-22 to +22 on X)
  const nearSidewalk = new THREE.Mesh(
    new THREE.BoxGeometry(44, 0.1, 2.3),
    new THREE.MeshLambertMaterial({ map: sidewalkTex })
  );
  nearSidewalk.position.set(0, 0, -1.15);
  nearSidewalk.receiveShadow = true;
  group.add(nearSidewalk);

  const farSidewalk = new THREE.Mesh(
    new THREE.BoxGeometry(44, 0.1, 2.4),
    new THREE.MeshLambertMaterial({ map: sidewalkTex })
  );
  farSidewalk.position.set(0, 0, -9.2);
  farSidewalk.receiveShadow = true;
  group.add(farSidewalk);

  const extendedStreet = new THREE.Mesh(
    new THREE.PlaneGeometry(44, 6.0),
    new THREE.MeshLambertMaterial({ map: asphaltTex })
  );
  extendedStreet.rotation.x = -Math.PI / 2;
  extendedStreet.position.set(0, -0.04, -5.2);
  extendedStreet.receiveShadow = true;
  group.add(extendedStreet);

  // Colored Mexican houses on near side (left and right of tiendita) - vivid Mexican palette
  const nearHouses = [
    { x: -5.4, z: 1.4, w: 4.4, h: 3.6, d: 3.0, color: '#e83e8c', tinaco: 0x16181c }, // Rosa mexicano
    { x: -10.2, z: 1.4, w: 4.8, h: 4.2, d: 3.0, color: '#1fb8b2', tinaco: 0x1c4b82 }, // Turquesa
    { x: -15.4, z: 1.4, w: 5.0, h: 3.3, d: 3.0, color: '#f5c542', tinaco: 0x16181c }, // Amarillo vivo
    { x: 5.4, z: 1.4, w: 4.4, h: 3.8, d: 3.0, color: '#24a8a2', tinaco: 0x16181c }, // Turquesa
    { x: 10.4, z: 1.4, w: 5.0, h: 3.4, d: 3.0, color: '#e64c94', tinaco: 0x1c4b82 }, // Rosa mexicano
    { x: 15.8, z: 1.4, w: 5.2, h: 4.0, d: 3.0, color: '#f2b830', tinaco: 0x16181c }, // Amarillo cálido
  ];

  nearHouses.forEach((h) => {
    const house = createColoredHouse(h.w, h.h, h.d, h.color, h.tinaco);
    house.position.set(h.x, 0, h.z);
    group.add(house);
  });

  // Colored houses on far side of street (z = -11.9, facing +Z)
  const farHouses = [
    { x: -14.5, z: -11.9, w: 5.0, h: 3.7, d: 3.0, color: '#e83e8c', tinaco: 0x16181c },
    { x: -9.2, z: -11.9, w: 4.8, h: 4.1, d: 3.0, color: '#f5c542', tinaco: 0x1c4b82 },
    { x: 9.2, z: -11.9, w: 4.8, h: 3.5, d: 3.0, color: '#1fb8b2', tinaco: 0x16181c },
    { x: 14.5, z: -11.9, w: 5.0, h: 3.9, d: 3.0, color: '#f28c38', tinaco: 0x1c4b82 },
  ];

  farHouses.forEach((h) => {
    const house = createColoredHouse(h.w, h.h, h.d, h.color, h.tinaco);
    house.position.set(h.x, 0, h.z);
    house.rotation.y = Math.PI;
    group.add(house);
  });

  // Utility poles & overhead tangled cables
  const poleXs = [-14, -7, 2.5, 9.5, 16];
  poleXs.forEach((px, idx) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 4.6, 6), ironMat);
    pole.position.set(px, 2.3, -2.15);
    group.add(pole);

    if (idx > 0) {
      const prevX = poleXs[idx - 1];
      group.add(createCableSpan(new THREE.Vector3(prevX, 4.4, -2.15), new THREE.Vector3(px, 4.4, -2.15), 0.45));
      group.add(createCableSpan(new THREE.Vector3(prevX, 4.15, -2.15), new THREE.Vector3(px, 4.15, -2.15), 0.6));
      group.add(createCableSpan(new THREE.Vector3(prevX, 3.9, -2.15), new THREE.Vector3(px, 3.9, -2.15), 0.35));
    }

    // Cross-street cable to far side
    if (idx % 2 === 0) {
      group.add(createCableSpan(new THREE.Vector3(px, 4.2, -2.15), new THREE.Vector3(px, 4.0, -8.3), 0.55));
    }
  });

  // Street stalls (puestos)
  const puestoTacos = createPuesto('#d93870', '#f2e8cf');
  puestoTacos.position.set(-5.8, 0.05, -1.25);
  group.add(puestoTacos);

  const puestoFrutas = createPuesto('#2b8a57', '#f5c542');
  puestoFrutas.position.set(6.5, 0.05, -1.25);
  group.add(puestoFrutas);

  // Street dogs (perros callejeros caminando)
  const perros = [
    { mesh: createPerroModel(0xa66b38), baseX: -3.2, z: -1.45, range: 2.2, speed: 0.75, phase: 0 },
    { mesh: createPerroModel(0x3a322c), baseX: 4.4, z: -1.35, range: 2.5, speed: 0.6, phase: 2.1 },
    { mesh: createPerroModel(0xd4b88c), baseX: 0.8, z: -8.6, range: 2.8, speed: 0.7, phase: 4.2 },
    { mesh: createPerroModel(0xc97b38), baseX: -9.5, z: -1.5, range: 2.0, speed: 0.8, phase: 1.1 },
  ];

  // City details: sidewalk trees (jacarandas & ficus), speed bumps (topes), trash bins & bench
  const treeCoords = [
    [-7.8, -1.9, 0x9b5de5], // Jacaranda morada
    [8.2, -1.9, 0x2f8a3e],
    [-13.0, -8.5, 0x2f8a3e],
    [13.0, -8.5, 0x9b5de5],
  ];
  treeCoords.forEach(([tx, tz, leafColor]) => {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.18, 1.6, 6),
      new THREE.MeshLambertMaterial({ color: 0x5c3a21 })
    );
    trunk.position.set(tx, 0.85, tz);
    const crown = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.95, 0),
      new THREE.MeshLambertMaterial({ color: leafColor })
    );
    crown.position.set(tx, 2.05, tz);
    group.add(trunk, crown);
  });

  // Yellow street speed bumps (topes)
  [-6.5, 6.5].forEach((tx) => {
    const tope = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.08, 5.6),
      new THREE.MeshLambertMaterial({ color: 0xf5c542 })
    );
    tope.position.set(tx, -0.01, -5.2);
    group.add(tope);
  });

  // Trash bins & bench
  [-2.5, 3.2].forEach((bx) => {
    const bin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.15, 0.55, 6),
      new THREE.MeshLambertMaterial({ color: 0x3b6ea5 })
    );
    bin.position.set(bx, 0.32, -2.0);
    group.add(bin);
  });

  perros.forEach((p) => {
    p.mesh.position.set(p.baseX, 0.05, p.z);
    group.add(p.mesh);
  });

  // 3 Competitor stores across the street (z = -11.4, facing +Z)
  const oxidoStore = createCompetitorStore({
    title: 'EL OXIDO 24',
    subtitle: 'SOLO 1 CAJA ABIERTA',
    bgHex: '#b8251e',
    accentHex: '#f5b82e',
    textHex: '#fff5e1',
    wallHex: '#63433e',
    lightHex: 0xffd299,
    extraType: 'oxido',
  });
  oxidoStore.position.set(-4.5, 0, -11.4);

  const farmaciaStore = createCompetitorStore({
    title: 'LOS PARECIDOS',
    subtitle: 'FARMACIA ECONOMICA',
    bgHex: '#1854a8',
    accentHex: '#e6f0ff',
    textHex: '#ffffff',
    wallHex: '#4f647d',
    lightHex: 0xcce8ff,
    extraType: 'farmacia',
  });
  farmaciaStore.position.set(0.0, 0, -11.4);

  const bodegaStore = createCompetitorStore({
    title: 'LA AHORRADORA',
    subtitle: 'BODEGA DE OFERTAS',
    bgHex: '#1b6e36',
    accentHex: '#f2c938',
    textHex: '#ffffff',
    wallHex: '#465c4a',
    lightHex: 0xd9ffd6,
    extraType: 'bodega',
  });
  bodegaStore.position.set(4.5, 0, -11.4);

  const competitors = [oxidoStore, farmaciaStore, bodegaStore];
  competitors.forEach((c) => group.add(c));

  // Painted neighborhood signs (anuncios pintados)
  const mural1 = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.65, 0.06),
    new THREE.MeshBasicMaterial({ map: createPaintedMuralTexture('LA ESQUINA', 'ABARROTES Y RECARGAS', '#f5e8c7', '#e83e8c', '#1c3b7a') })
  );
  mural1.position.set(1.6, 2.75, -0.14);
  group.add(mural1);

  const mural2 = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.6, 0.06),
    new THREE.MeshBasicMaterial({ map: createPaintedMuralTexture('TACOS Y ANTOJOS', 'DESDE LAS 6 PM', '#fff3b0', '#d92b2b', '#1b6e36') })
  );
  mural2.position.set(-5.4, 2.35, -0.11);
  group.add(mural2);

  // Papel picado banners across street & above tiendita
  const papelBanners = [
    createPapelPicadoBanner(new THREE.Vector3(-2.5, 2.9, -0.2), new THREE.Vector3(2.5, 2.9, -0.2), 0.18, 12),
    createPapelPicadoBanner(new THREE.Vector3(-7.0, 3.6, -2.1), new THREE.Vector3(-7.0, 3.6, -8.3), 0.35, 11),
    createPapelPicadoBanner(new THREE.Vector3(2.5, 3.6, -2.1), new THREE.Vector3(2.5, 3.6, -8.3), 0.35, 11),
  ];
  papelBanners.forEach((b) => group.add(b));

  // Sidewalk potted plants
  [
    [-2.7, 0.05, -0.6, 1.0],
    [2.7, 0.05, -0.6, 1.15],
    [-8.2, 0.05, -0.65, 1.2],
    [8.6, 0.05, -0.65, 1.0],
  ].forEach(([px, py, pz, sc]) => {
    const plant = createSidewalkPlant(sc);
    plant.position.set(px, py, pz);
    group.add(plant);
  });

  // Vehicles driving along the street
  const vehicles = [
    { mesh: createVehicleModel(0x2e8b57, 0xf5f5f5, false), x: -16, z: -4.1, speed: 3.4, dir: 1 }, // Taxi/Vocho
    { mesh: createVehicleModel(0xf2f2f2, 0x1fb8b2, true), x: 14, z: -6.4, speed: 2.6, dir: -1 }, // Combi/Pesero
  ];
  vehicles.forEach((v) => {
    v.mesh.position.set(v.x, -0.02, v.z);
    v.mesh.rotation.y = v.dir === 1 ? 0 : Math.PI;
    group.add(v.mesh);
  });

  // Ambient walking neighbors on sidewalks
  const strollers = [
    {
      mesh: createVecinoModel({ skin: '#d49d73', hair: '#1e1916', shirt: '#e83e8c', stripe: '#fff', hasMustache: false }),
      x: -10,
      z: -8.9,
      speed: 1.05,
      dir: 1,
      phase: 0,
    },
    {
      mesh: createVecinoModel({ skin: '#b57b52', hair: '#4a4542', shirt: '#1fb8b2', stripe: '#f5c542', hasMustache: true }),
      x: 11,
      z: -8.7,
      speed: 0.9,
      dir: -1,
      phase: 1.5,
    },
    {
      mesh: createVecinoModel({ skin: '#c98e63', hair: '#121214', shirt: '#f5c542', stripe: '#222', hasMustache: false }),
      x: 8,
      z: -1.7,
      speed: 0.95,
      dir: -1,
      phase: 2.8,
    },
  ];
  strollers.forEach((s) => {
    s.mesh.position.set(s.x, 0.05, s.z);
    s.mesh.rotation.y = s.dir === 1 ? Math.PI / 2 : -Math.PI / 2;
    group.add(s.mesh);
  });

  // Street-closing landmarks: Iglesia (west), Mercado (east), Cancha (cross-lot)
  const iglesia = createIglesiaLandmark();
  iglesia.position.set(-22.5, 0, -5.2);
  group.add(iglesia);

  const mercado = createMercadoLandmark();
  mercado.position.set(22.5, 0, -5.2);
  group.add(mercado);

  const cancha = createCanchaLandmark();
  cancha.position.set(0, 0, -16.8);
  group.add(cancha);

  // Distant hills (cerros) & hillside houses
  group.add(createHorizonHillsAndHouses());

  // Vendedor ambulante (pushcart vendor walking along the street)
  const ambulanteGroup = new THREE.Group();
  const vendorNpc = createVecinoModel({
    skin: '#c4895e',
    hair: '#2a2421',
    shirt: '#f5c542',
    stripe: '#e83e8c',
    hasMustache: true,
    hasApron: true,
    hasHat: true,
  });
  const cart = new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 0.72, 0.55),
    new THREE.MeshLambertMaterial({ color: 0x1fb8b2 })
  );
  cart.position.set(0.65, 0.42, 0);
  const cartPot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.16, 0.28, 8),
    new THREE.MeshLambertMaterial({ color: 0xc9cdd4 })
  );
  cartPot.position.set(0.65, 0.92, 0);
  ambulanteGroup.add(vendorNpc, cart, cartPot);
  ambulanteGroup.position.set(-8, 0.05, -2.55);
  group.add(ambulanteGroup);

  // 3 Hidden Secrets in the colonia
  const secretsData = [
    { id: 'sec_iglesia', name: 'Moneda antigua tras la Iglesia', x: -19.2, z: -2.0, reward: 50 },
    { id: 'sec_mercado', name: 'Alcancía olvidada en el Mercado', x: 19.2, z: -2.0, reward: 50 },
    { id: 'sec_cancha', name: 'Balón dorado en la Cancha', x: 0.0, z: -9.5, reward: 60 },
  ];
  const secretMeshes = {};
  secretsData.forEach((sec) => {
    const mesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 0),
      new THREE.MeshBasicMaterial({ color: 0xffd859 })
    );
    mesh.position.set(sec.x, 0.55, sec.z);
    group.add(mesh);
    secretMeshes[sec.id] = mesh;
  });

  // Tianguis extra stalls (only visible during 'tianguis' event)
  const tianguisGroup = new THREE.Group();
  const tianguisStalls = [
    { x: -11.5, z: -2.6, a: '#e83e8c', b: '#fff3b0', name: 'Puesto de Ropa' },
    { x: -3.2, z: -2.6, a: '#1fb8b2', b: '#ffffff', name: 'Puesto de Frutas' },
    { x: 3.4, z: -2.6, a: '#f5c542', b: '#d92b2b', name: 'Puesto de Aguas' },
    { x: 11.8, z: -2.6, a: '#7b3fe4', b: '#f2e8cf', name: 'Puesto de Chucherías' },
  ];
  tianguisStalls.forEach((st) => {
    const p = createPuesto(st.a, st.b);
    p.position.set(st.x, 0.02, st.z);
    tianguisGroup.add(p);
  });
  tianguisGroup.visible = false;
  group.add(tianguisGroup);

  scene.add(group);

  let ambulanteX = -8;
  let ambulanteDir = 1;

  function syncSecrets(foundIds = []) {
    secretsData.forEach((sec) => {
      if (secretMeshes[sec.id]) {
        secretMeshes[sec.id].visible = !foundIds.includes(sec.id);
      }
    });
  }

  function updateColonia(elapsed, shopShare = 0.25, nightFactor = 0.5, dt = 0.016) {
    perros.forEach((p) => {
      const wave = Math.sin(elapsed * p.speed + p.phase);
      const dir = Math.cos(elapsed * p.speed + p.phase);
      p.mesh.position.x = p.baseX + wave * p.range;
      p.mesh.rotation.y = dir >= 0 ? Math.PI / 2 : -Math.PI / 2;
      if (p.mesh.userData.tail) {
        p.mesh.userData.tail.rotation.y = Math.sin(elapsed * 9 + p.phase) * 0.45;
      }
      if (p.mesh.userData.legs) {
        const legSwing = Math.sin(elapsed * 10 + p.phase) * 0.42;
        p.mesh.userData.legs[0].rotation.x = legSwing;
        p.mesh.userData.legs[1].rotation.x = -legSwing;
        p.mesh.userData.legs[2].rotation.x = -legSwing;
        p.mesh.userData.legs[3].rotation.x = legSwing;
      }
    });

    // Doctor Simi-style mascot dancing happily outside Farmacia Los Parecidos
    if (farmaciaStore.userData.mascot) {
      const m = farmaciaStore.userData.mascot;
      m.position.y = 0.05 + Math.abs(Math.sin(elapsed * 5.2)) * 0.14;
      m.rotation.z = Math.sin(elapsed * 3.8) * 0.14;
      m.rotation.y = Math.sin(elapsed * 2.2) * 0.35;
      if (m.userData.armL) m.userData.armL.rotation.z = 0.6 + Math.sin(elapsed * 7) * 0.55;
      if (m.userData.armR) m.userData.armR.rotation.z = -0.6 - Math.sin(elapsed * 7) * 0.55;
    }

    // Stall & competitor lights brighten at dusk/night
    [puestoTacos, puestoFrutas].forEach((puesto) => {
      if (puesto.userData.stallLight) {
        puesto.userData.stallLight.intensity = 0.4 + nightFactor * 2.4;
      }
    });

    // Competitors lose visible customers as our tiendita grows (shopShare 0..1)
    const visiblePerStore = shopShare >= 0.8 ? 0 : shopShare >= 0.55 ? 1 : shopShare >= 0.35 ? 2 : 3;
    competitors.forEach((comp) => {
      if (comp.userData.glow) {
        comp.userData.glow.intensity = 0.4 + nightFactor * 1.6;
      }
      (comp.userData.customers || []).forEach((cust, idx) => {
        cust.visible = idx < visiblePerStore;
      });
    });

    // Sway papel picado gently
    papelBanners.forEach((b) => {
      (b.userData.flags || []).forEach((flag) => {
        flag.rotation.x = Math.sin(elapsed * 2.5 + flag.userData.phase) * 0.16;
      });
    });

    // Move vehicles along the street
    vehicles.forEach((v) => {
      v.x += v.dir * v.speed * dt;
      if (v.dir === 1 && v.x > 21) v.x = -21;
      if (v.dir === -1 && v.x < -21) v.x = 21;
      v.mesh.position.x = v.x;
    });

    // Move ambient pedestrians along sidewalks
    strollers.forEach((s) => {
      s.x += s.dir * s.speed * dt;
      if (s.dir === 1 && s.x > 18) s.x = -18;
      if (s.dir === -1 && s.x < -18) s.x = 18;
      s.mesh.position.x = s.x;
      const swing = Math.sin(elapsed * 6 + s.phase) * 0.4;
      const parts = s.mesh.userData.parts;
      if (parts) {
        parts.leftLeg.rotation.x = swing;
        parts.rightLeg.rotation.x = -swing;
        parts.leftArm.rotation.x = -swing * 0.6;
        parts.rightArm.rotation.x = swing * 0.6;
      }
    });

    // Move ambulante vendor along the street
    ambulanteX += ambulanteDir * 0.85 * dt;
    if (ambulanteX > 15) ambulanteDir = -1;
    if (ambulanteX < -15) ambulanteDir = 1;
    ambulanteGroup.position.x = ambulanteX;
    ambulanteGroup.rotation.y = ambulanteDir === 1 ? 0 : Math.PI;

    // Spin hidden secrets
    Object.values(secretMeshes).forEach((m) => {
      if (m.visible) {
        m.rotation.y = elapsed * 2.4;
        m.position.y = 0.55 + Math.sin(elapsed * 3) * 0.1;
      }
    });
  }

  return {
    group,
    ambulanteGroup,
    tianguisGroup,
    tianguisStalls,
    strollers,
    secretsData,
    syncSecrets,
    updateColonia,
  };
}
