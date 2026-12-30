import * as THREE from 'three';
import {
  createChiclesBoxTexture,
  createNeighborFaceTexture,
  createShirtTexture,
  createSaintFaceTexture,
  createTileTexture,
  createProductLabelTexture,
} from './textures.js';

export function createChiclesModel(level = 1) {
  const tier = level >= 5 ? 3 : level >= 3 ? 2 : 1;
  const group = new THREE.Group();
  group.name = 'producto-chicles';
  group.userData.visualTier = tier;

  const boxTex = createChiclesBoxTexture();
  const boxMat = new THREE.MeshLambertMaterial({ map: boxTex });
  const packMat = new THREE.MeshLambertMaterial({ color: 0xf5c542 });
  const mintMat = new THREE.MeshLambertMaterial({ color: 0x38c994 });
  const redMat = new THREE.MeshLambertMaterial({ color: 0xd92b2b });
  const colors = [redMat, mintMat, packMat, redMat, mintMat];

  if (tier === 1) {
    // Nivel 1-2: chicles sueltos sobre la mesa
    for (let i = 0; i < 3; i++) {
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.024, 0.08), colors[i]);
      pack.position.set(-0.065 + i * 0.065, 0.014, (i % 2) * 0.03);
      pack.rotation.y = (i - 1) * 0.25;
      pack.castShadow = true;
      group.add(pack);
    }
  } else {
    // Nivel 3+: cajita exhibidora en el mostrador
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 0.18), boxMat);
    tray.position.set(0, 0.04, 0);
    tray.castShadow = true;
    tray.receiveShadow = true;
    group.add(tray);

    const backFlap = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.02), boxMat);
    backFlap.position.set(0, 0.11, -0.08);
    backFlap.rotation.x = -0.15;
    backFlap.castShadow = true;
    group.add(backFlap);

    for (let i = 0; i < 5; i++) {
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.09, 0.022), colors[i]);
      pack.position.set(-0.085 + i * 0.042, 0.095, 0.01 + (i % 2) * 0.02);
      pack.rotation.x = 0.12;
      pack.rotation.z = (i - 2) * 0.04;
      pack.castShadow = true;
      group.add(pack);
    }

    if (tier === 3) {
      // Nivel 5+: segundo piso con paletas de colores
      const topShelf = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.025, 0.12), new THREE.MeshLambertMaterial({ color: 0xffe082 }));
      topShelf.position.set(0, 0.21, -0.03);
      group.add(topShelf);
      for (let i = 0; i < 4; i++) {
        const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.11, 5), new THREE.MeshLambertMaterial({ color: 0xffffff }));
        stick.position.set(-0.075 + i * 0.05, 0.27, -0.03);
        const candy = new THREE.Mesh(new THREE.SphereGeometry(0.028, 7, 6), colors[i]);
        candy.position.set(-0.075 + i * 0.05, 0.33, -0.03);
        group.add(stick, candy);
      }
    }
  }

  // Hitbox proportional to tier
  const hitMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, tier === 3 ? 0.38 : 0.22, 0.22),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.set(0, tier === 3 ? 0.18 : 0.1, 0);
  hitMesh.userData.productId = 'chicles';
  group.add(hitMesh);

  group.traverse((obj) => {
    if (obj.isMesh) obj.userData.productId = 'chicles';
  });

  return group;
}

export function createVecinoModel(variant = {}) {
  const {
    skin = '#c98e63',
    hair = '#1e1916',
    shirt = '#2f5d8c',
    stripe = '#e0d6c2',
    pants = 0x262933,
    hasMustache = true,
    hasGlasses = false,
    hasCap = false,
    hasHat = false,
    hasApron = false,
    hasTie = false,
    hasHelmet = false,
    hasVest = false,
    hasChain = false,
    hasBun = false,
    hasRebozo = false,
    hasSunglasses = false,
    bodyScale = 1.0,
  } = variant;

  const group = new THREE.Group();

  const faceMats = {
    calm: new THREE.MeshLambertMaterial({ map: createNeighborFaceTexture(skin, hair, hasMustache, 'calm', hasGlasses || hasSunglasses) }),
    impatient: new THREE.MeshLambertMaterial({ map: createNeighborFaceTexture(skin, hair, hasMustache, 'impatient', hasGlasses || hasSunglasses) }),
    angry: new THREE.MeshLambertMaterial({ map: createNeighborFaceTexture(skin, hair, hasMustache, 'angry', hasGlasses || hasSunglasses) }),
  };
  const shirtTex = createShirtTexture(shirt, stripe);

  const skinMat = new THREE.MeshLambertMaterial({ color: skin });
  const hairMat = new THREE.MeshLambertMaterial({ color: hair });
  const shirtMat = new THREE.MeshLambertMaterial({ map: shirtTex });
  const pantsMat = new THREE.MeshLambertMaterial({ color: pants });
  const shoeMat = new THREE.MeshLambertMaterial({ color: 0x161414 });

  // Legs (pivot at hip y = 0.72) - PS2 low-poly tapered cylinders
  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.1, 0.72, 0);
  const leftLegMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.06, 0.64, 8), pantsMat);
  leftLegMesh.position.y = -0.32;
  leftLegMesh.castShadow = true;
  const leftShoe = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.072, 0.08, 8), shoeMat);
  leftShoe.position.set(0, -0.68, 0.03);
  leftShoe.scale.set(1, 1, 1.45);
  leftLeg.add(leftLegMesh, leftShoe);
  group.add(leftLeg);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.1, 0.72, 0);
  const rightLegMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.06, 0.64, 8), pantsMat);
  rightLegMesh.position.y = -0.32;
  rightLegMesh.castShadow = true;
  const rightShoe = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.072, 0.08, 8), shoeMat);
  rightShoe.position.set(0, -0.68, 0.03);
  rightShoe.scale.set(1, 1, 1.45);
  rightLeg.add(rightLegMesh, rightShoe);
  group.add(rightLeg);

  // Torso + belt + neck - tapered PS2 barrel chest
  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.195 * bodyScale, 0.158 * bodyScale, 0.52, 8),
    shirtMat
  );
  torso.scale.set(1.05, 1, 0.72);
  torso.position.set(0, 0.98, 0);
  torso.castShadow = true;
  group.add(torso);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 0.1, 7), skinMat);
  neck.position.set(0, 1.26, 0);
  group.add(neck);

  const belt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.165 * bodyScale, 0.165 * bodyScale, 0.06, 8),
    new THREE.MeshLambertMaterial({ color: 0x1a1715 })
  );
  belt.scale.set(1.05, 1, 0.74);
  belt.position.set(0, 0.74, 0);
  group.add(belt);

  if (hasTie) {
    const tie = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.34, 0.03),
      new THREE.MeshLambertMaterial({ color: 0x9c2222 })
    );
    tie.position.set(0, 1.02, 0.12 * bodyScale);
    group.add(tie);
  }

  if (hasApron) {
    const apron = new THREE.Mesh(
      new THREE.BoxGeometry(0.32 * bodyScale, 0.44, 0.04),
      new THREE.MeshLambertMaterial({ color: 0xf5f1e6 })
    );
    apron.position.set(0, 0.88, 0.12 * bodyScale);
    group.add(apron);
  }

  if (hasVest) {
    const vest = new THREE.Mesh(
      new THREE.BoxGeometry(0.41 * bodyScale, 0.44, 0.24 * bodyScale),
      new THREE.MeshLambertMaterial({ color: 0xff6b2b })
    );
    vest.position.set(0, 1.0, 0);
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(0.42 * bodyScale, 0.06, 0.25 * bodyScale),
      new THREE.MeshBasicMaterial({ color: 0xd9ff47 })
    );
    strip.position.set(0, 0.92, 0);
    group.add(vest, strip);
  }

  if (hasRebozo) {
    const rebozo = new THREE.Mesh(
      new THREE.BoxGeometry(0.42 * bodyScale, 0.18, 0.26 * bodyScale),
      new THREE.MeshLambertMaterial({ color: 0x7b3fe4 })
    );
    rebozo.position.set(0, 1.16, 0);
    group.add(rebozo);
  }

  if (hasChain) {
    const chain = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.04, 0.03),
      new THREE.MeshBasicMaterial({ color: 0xffd859 })
    );
    chain.position.set(0, 1.16, 0.12 * bodyScale);
    group.add(chain);
  }

  // Arms (pivot at shoulder y = 1.2) - PS2 short sleeve + forearm + rounded hand
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.235 * bodyScale, 1.19, 0);
  const leftSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.06, 0.18, 7), shirtMat);
  leftSleeve.position.y = -0.09;
  leftSleeve.castShadow = true;
  const leftForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.24, 7), skinMat);
  leftForearm.position.y = -0.29;
  leftForearm.castShadow = true;
  const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.048, 6, 5), skinMat);
  leftHand.position.y = -0.43;
  leftArm.add(leftSleeve, leftForearm, leftHand);
  group.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.235 * bodyScale, 1.19, 0);
  const rightSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.06, 0.18, 7), shirtMat);
  rightSleeve.position.y = -0.09;
  rightSleeve.castShadow = true;
  const rightForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.24, 7), skinMat);
  rightForearm.position.y = -0.29;
  rightForearm.castShadow = true;
  const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.048, 6, 5), skinMat);
  rightHand.position.y = -0.43;
  rightArm.add(rightSleeve, rightForearm, rightHand);
  group.add(rightArm);

  // Head - PS2 octagonal cylinder + curved front face patch for expressions
  const head = new THREE.Group();
  head.position.set(0, 1.42, 0);
  const headCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.132, 0.118, 0.27, 8),
    [skinMat, hairMat, skinMat]
  );
  headCore.scale.set(0.96, 1, 1.05);
  headCore.castShadow = true;
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.134, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.45), hairMat);
  hairCap.position.y = 0.04;
  const facePatch = new THREE.Mesh(
    new THREE.CylinderGeometry(0.136, 0.122, 0.24, 8, 1, true, -Math.PI * 0.3, Math.PI * 0.6),
    faceMats.calm
  );
  facePatch.scale.set(0.96, 1, 1.06);
  head.add(headCore, hairCap, facePatch);
  head.userData.facePatch = facePatch;
  group.add(head);

  if (hasCap) {
    const capTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.08, 0.28),
      new THREE.MeshLambertMaterial({ color: 0xd92b2b })
    );
    capTop.position.set(0, 1.56, 0);
    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 0.03, 0.16),
      new THREE.MeshLambertMaterial({ color: 0x1a1a1a })
    );
    visor.position.set(0, 1.52, 0.18);
    group.add(capTop, visor);
  } else if (hasHat) {
    const brim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.03, 8),
      new THREE.MeshLambertMaterial({ color: 0xc2a26b })
    );
    brim.position.set(0, 1.54, 0);
    const crown = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.15, 0.14, 8),
      new THREE.MeshLambertMaterial({ color: 0xc2a26b })
    );
    crown.position.set(0, 1.62, 0);
  } else if (hasHelmet) {
    const helmet = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.17, 0.12, 8),
      new THREE.MeshLambertMaterial({ color: 0xf5c542 })
    );
    helmet.position.set(0, 1.58, 0);
    const brim = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.03, 0.12),
      new THREE.MeshLambertMaterial({ color: 0xf5c542 })
    );
    brim.position.set(0, 1.53, 0.15);
    group.add(helmet, brim);
  } else if (hasBun) {
    const bun = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.12, 0.12),
      hairMat
    );
    bun.position.set(0, 1.56, -0.1);
    group.add(bun);
  }

  // Floating 3D patience bar above head
  const patienceGroup = new THREE.Group();
  patienceGroup.position.set(0, 1.72, 0);
  patienceGroup.visible = false;

  const barBg = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.08, 0.03),
    new THREE.MeshBasicMaterial({ color: 0x11131a })
  );
  patienceGroup.add(barBg);

  const barFillMat = new THREE.MeshBasicMaterial({ color: 0x4be374 });
  const barFill = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.04), barFillMat);
  patienceGroup.add(barFill);
  group.add(patienceGroup);

  group.userData.parts = { leftLeg, rightLeg, leftArm, rightArm, head, torso };
  group.userData.faceMats = faceMats;
  group.userData.patience = { group: patienceGroup, fill: barFill, mat: barFillMat };
  return group;
}

export function createColoredLightsString(start, end, sag = 0.18, count = 10) {
  const group = new THREE.Group();
  const palette = [0xff3b3b, 0xffd93b, 0x38e54d, 0x3bc9ff, 0xff4fd8];
  const wirePoints = [];
  const bulbs = [];

  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const p = new THREE.Vector3().lerpVectors(start, end, t);
    p.y -= Math.sin(t * Math.PI) * sag;
    wirePoints.push(p);

    if (i > 0 && i < count) {
      const color = palette[i % palette.length];
      const mat = new THREE.MeshBasicMaterial({ color });
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.07, 0.055), mat);
      bulb.position.copy(p);
      bulb.position.y -= 0.035;
      bulb.userData.baseColor = new THREE.Color(color);
      bulb.userData.phase = i * 0.9;
      group.add(bulb);
      bulbs.push(bulb);
    }
  }

  const wireGeo = new THREE.BufferGeometry().setFromPoints(wirePoints);
  const wireMat = new THREE.LineBasicMaterial({ color: 0x1a1a1a });
  const wire = new THREE.Line(wireGeo, wireMat);
  group.add(wire);

  group.userData.bulbs = bulbs;
  return group;
}

export function createAltarModel() {
  const altar = new THREE.Group();
  altar.name = 'altar-fachada';

  const tileTex = createTileTexture('#cfd4d0', '#4f5654', 3, 3);
  const tileMat = new THREE.MeshLambertMaterial({ map: tileTex });
  const goldMat = new THREE.MeshLambertMaterial({ color: 0x9b8222 });
  const darkBackMat = new THREE.MeshLambertMaterial({ color: 0xd9dfd9 });

  // Tiled pedestal base
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.9, 0.5), tileMat);
  base.position.set(0, 0.45, 0);
  base.castShadow = true;
  base.receiveShadow = true;
  altar.add(base);

  // Niche back & sides
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.35, 0.14), tileMat);
  backWall.position.set(0, 1.57, -0.18);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  altar.add(backWall);

  const innerBack = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.05, 0.04), darkBackMat);
  innerBack.position.set(0, 1.48, -0.09);
  innerBack.receiveShadow = true;
  altar.add(innerBack);

  const leftSide = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.2, 0.36), tileMat);
  leftSide.position.set(-0.5, 1.5, 0);
  leftSide.castShadow = true;
  altar.add(leftSide);

  const rightSide = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.2, 0.36), tileMat);
  rightSide.position.set(0.5, 1.5, 0);
  rightSide.castShadow = true;
  altar.add(rightSide);

  // Tiled overhanging roof / canopy
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.18, 0.62), tileMat);
  roof.position.set(0, 2.22, 0.04);
  roof.castShadow = true;
  altar.add(roof);

  // Gold frame around the niche
  const frameTop = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.06, 0.06), goldMat);
  frameTop.position.set(0, 2.02, 0.16);
  const frameBottom = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.06, 0.06), goldMat);
  frameBottom.position.set(0, 0.94, 0.16);
  const frameLeft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.12, 0.06), goldMat);
  frameLeft.position.set(-0.43, 1.48, 0.16);
  const frameRight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.12, 0.06), goldMat);
  frameRight.position.set(0.43, 1.48, 0.16);
  altar.add(frameTop, frameBottom, frameLeft, frameRight);

  // Saint statue inside (San Judas style: white tunic + green mantle + staff)
  const santo = new THREE.Group();
  santo.position.set(0, 0.96, 0.01);

  const whiteRobeMat = new THREE.MeshLambertMaterial({ color: 0xeae6dc });
  const greenMantleMat = new THREE.MeshLambertMaterial({ color: 0x1d6b3c });
  const saintFaceTex = createSaintFaceTexture();
  const saintFaceMat = new THREE.MeshLambertMaterial({ map: saintFaceTex });
  const saintSkinMat = new THREE.MeshLambertMaterial({ color: 0xd9a47e });

  const robe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.56, 0.16), whiteRobeMat);
  robe.position.y = 0.28;
  santo.add(robe);

  const mantle = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.44, 0.12), greenMantleMat);
  mantle.position.set(0.02, 0.26, 0.03);
  mantle.rotation.z = -0.06;
  santo.add(mantle);

  const saintHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.16, 0.14),
    [saintSkinMat, saintSkinMat, saintSkinMat, saintSkinMat, saintFaceMat, saintSkinMat]
  );
  saintHead.position.y = 0.64;
  santo.add(saintHead);

  // Little golden flame/halo on top
  const flameHalo = new THREE.Mesh(
    new THREE.ConeGeometry(0.04, 0.09, 4),
    new THREE.MeshBasicMaterial({ color: 0xffc83b })
  );
  flameHalo.position.y = 0.76;
  santo.add(flameHalo);

  // Staff
  const staff = new THREE.Mesh(
    new THREE.BoxGeometry(0.025, 0.68, 0.025),
    new THREE.MeshLambertMaterial({ color: 0x4a2e16 })
  );
  staff.position.set(0.14, 0.36, 0.05);
  santo.add(staff);

  altar.add(santo);

  // Small framed picture on the left inside the niche
  const picFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.2, 0.03),
    new THREE.MeshLambertMaterial({ color: 0x4a3520 })
  );
  picFrame.position.set(-0.27, 1.07, 0.02);
  picFrame.rotation.y = 0.25;
  altar.add(picFrame);

  // Veladoras (candles) with flickering flames
  const candlePositions = [
    [-0.18, 0.96, 0.08],
    [0.05, 0.96, 0.11],
    [0.2, 0.96, 0.08],
    [0.32, 0.96, 0.06],
  ];
  const flames = [];
  candlePositions.forEach(([cx, cy, cz], idx) => {
    const glass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.032, 0.11, 6),
      new THREE.MeshLambertMaterial({ color: idx % 2 === 0 ? 0xf2eee4 : 0xe8d58c })
    );
    glass.position.set(cx, cy + 0.055, cz);
    altar.add(glass);

    const flame = new THREE.Mesh(
      new THREE.BoxGeometry(0.025, 0.04, 0.025),
      new THREE.MeshBasicMaterial({ color: 0xffd147 })
    );
    flame.position.set(cx, cy + 0.13, cz);
    flame.userData.phase = idx * 1.7;
    altar.add(flame);
    flames.push(flame);
  });

  // Small terracotta potted plant next to the altar base
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.065, 0.14, 6),
    new THREE.MeshLambertMaterial({ color: 0x9c4d2d })
  );
  pot.position.set(0.46, 0.07, 0.34);
  altar.add(pot);

  const bush = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.13, 0),
    new THREE.MeshLambertMaterial({ color: 0x2a662e })
  );
  bush.position.set(0.46, 0.2, 0.34);
  altar.add(bush);

  // Colored fairy lights across the altar canopy
  const altarLights = createColoredLightsString(
    new THREE.Vector3(-0.56, 2.1, 0.28),
    new THREE.Vector3(0.56, 2.1, 0.28),
    0.08,
    8
  );
  altar.add(altarLights);

  // Warm altar candle light
  const altarLight = new THREE.PointLight(0xffb44c, 1.8, 4.5, 1.6);
  altarLight.position.set(0, 1.75, 0.2);
  altar.add(altarLight);

  altar.userData.flames = flames;
  altar.userData.altarLight = altarLight;
  altar.userData.altarLights = altarLights;

  return altar;
}

export function createProductModel(product, level = 1) {
  if (product.id === 'chicles') {
    return createChiclesModel(level);
  }

  const tier = level >= 5 ? 3 : level >= 3 ? 2 : 1;
  const group = new THREE.Group();
  group.name = `producto-${product.id}`;
  group.userData.visualTier = tier;

  const labelTex = createProductLabelTexture(product.name.toUpperCase(), product.bgHex, product.stripeHex, `$${product.price}`);
  const mat = new THREE.MeshLambertMaterial({ map: labelTex });
  const accentMat = new THREE.MeshLambertMaterial({ color: product.stripeHex });
  const rackMat = new THREE.MeshLambertMaterial({ color: 0x3b4454 });
  const woodMat = new THREE.MeshLambertMaterial({ color: 0x8c5a32 });

  const buildSingleItem = (px = 0, py = 0, pz = 0) => {
    if (product.id === 'refrescos') {
      [-0.05, 0.05].forEach((bx) => {
        const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.22, 7), mat);
        bottle.position.set(px + bx, py + 0.11, pz);
        bottle.castShadow = true;
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.04, 7), accentMat);
        cap.position.set(px + bx, py + 0.23, pz);
        group.add(bottle, cap);
      });
    } else if (product.id === 'papitas') {
      const bag = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.2, 0.07), mat);
      bag.position.set(px, py + 0.1, pz);
      bag.rotation.x = -0.15;
      bag.castShadow = true;
      group.add(bag);
    } else if (product.id === 'pan_dulce') {
      const concha = new THREE.Mesh(new THREE.DodecahedronGeometry(0.06, 0), mat);
      concha.position.set(px, py + 0.06, pz);
      group.add(concha);
    } else if (product.id === 'tortillas') {
      const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.07, 8), mat);
      wrap.position.set(px, py + 0.035, pz);
      wrap.castShadow = true;
      group.add(wrap);
    } else if (product.id === 'huevo') {
      const carton = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.14), mat);
      carton.position.set(px, py + 0.04, pz);
      carton.castShadow = true;
      group.add(carton);
    } else if (product.id === 'veladoras') {
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.16, 7), mat);
      glass.position.set(px, py + 0.08, pz);
      const flame = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.035, 0.02), new THREE.MeshBasicMaterial({ color: 0xffd147 }));
      flame.position.set(px, py + 0.175, pz);
      group.add(glass, flame);
    } else {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.12), mat);
      box.position.set(px, py + 0.06, pz);
      box.castShadow = true;
      group.add(box);
    }
  };

  if (product.id === 'hielo' || product.id === 'refrescos' || product.id === 'micheladas') {
    if (tier === 1) {
      if (product.id === 'hielo') {
        // Nevera de unicel blanca básica
        const unicel = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.28, 0.28), new THREE.MeshLambertMaterial({ color: 0xf4f7fa }));
        unicel.position.set(0, 0.14, 0);
        const lid = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.04, 0.3), new THREE.MeshLambertMaterial({ color: 0xe2e8f0 }));
        lid.position.set(0, 0.29, 0);
        group.add(unicel, lid);
      } else if (product.id === 'micheladas') {
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.04, 0.18, 7), mat);
        cup.position.set(0, 0.09, 0);
        const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.064, 0.025, 7), new THREE.MeshLambertMaterial({ color: 0xd92b2b }));
        rim.position.set(0, 0.18, 0);
        group.add(cup, rim);
      } else {
        buildSingleItem(0, 0, 0);
      }
    } else if (tier === 2) {
      // Hielera / cooler mediano en el piso
      const bodyColor = product.id === 'hielo' ? 0x1e88e5 : product.id === 'refrescos' ? 0xd92b2b : 0xf59f00;
      const cooler = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.44, 0.38), new THREE.MeshLambertMaterial({ color: bodyColor }));
      cooler.position.set(0, 0.22, 0);
      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.06, 0.4), new THREE.MeshLambertMaterial({ color: 0xf8fafc }));
      lid.position.set(0, 0.46, 0);
      group.add(cooler, lid);
      buildSingleItem(-0.1, 0.49, 0);
      buildSingleItem(0.1, 0.49, 0);
    } else {
      // Nivel 5+: Refri vertical grande con puerta de vidrio iluminada
      const frameColor = product.id === 'refrescos' ? 0xc92a2a : product.id === 'hielo' ? 0x1864ab : 0xd97706;
      const fridgeBody = new THREE.Mesh(new THREE.BoxGeometry(0.66, 1.72, 0.56), new THREE.MeshLambertMaterial({ color: frameColor }));
      fridgeBody.position.set(0, 0.86, 0);
      const glassDoor = new THREE.Mesh(new THREE.BoxGeometry(0.52, 1.3, 0.05), new THREE.MeshBasicMaterial({ color: 0xb8f3ff }));
      glassDoor.position.set(0, 0.92, 0.27);
      const header = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.18, 0.06), mat);
      header.position.set(0, 1.64, 0.27);
      group.add(fridgeBody, glassDoor, header);
    }
  } else if (product.id === 'papitas' || product.id === 'jabon' || product.id === 'veladoras' || product.id === 'tortillas' || product.id === 'huevo') {
    if (tier === 1) {
      buildSingleItem(0, 0, 0);
    } else if (tier === 2) {
      // Estante mediano de 2 pisos en la tienda
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.86, 0.34), woodMat);
      frame.position.set(0, 0.43, 0);
      group.add(frame);
      [0.44, 0.86].forEach((sy) => {
        buildSingleItem(-0.14, sy, 0.04);
        buildSingleItem(0.14, sy, 0.04);
      });
    } else {
      // Nivel 5+: Exhibidor grande de 3 pisos estilo Sabritas/abarrotes
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.5, 0.06), rackMat);
      back.position.set(0, 0.75, -0.15);
      const header = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.22, 0.08), mat);
      header.position.set(0, 1.58, -0.12);
      group.add(back, header);
      [0.35, 0.78, 1.2].forEach((sy) => {
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.04, 0.34), rackMat);
        shelf.position.set(0, sy, 0);
        group.add(shelf);
        buildSingleItem(-0.2, sy + 0.02, 0.04);
        buildSingleItem(0, sy + 0.02, 0.04);
        buildSingleItem(0.2, sy + 0.02, 0.04);
      });
    }
  } else if (product.id === 'pan_dulce') {
    const basket = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 0.18), woodMat);
    basket.position.set(0, 0.035, 0);
    group.add(basket);
    buildSingleItem(-0.06, 0.04, 0);
    buildSingleItem(0.06, 0.04, 0);
    if (tier >= 2) {
      const glass = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.16, 0.19), new THREE.MeshBasicMaterial({ color: 0xdff6ff, transparent: true, opacity: 0.35 }));
      glass.position.set(0, 0.12, 0);
      group.add(glass);
    }
    if (tier === 3) {
      const topTray = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 0.16), woodMat);
      topTray.position.set(0, 0.22, 0);
      group.add(topTray);
      buildSingleItem(-0.05, 0.24, 0);
      buildSingleItem(0.05, 0.24, 0);
    }
  } else if (product.id === 'recargas') {
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.12, tier >= 2 ? 0.22 : 0.16, 0.06), mat);
    stand.position.set(0, tier >= 2 ? 0.11 : 0.08, 0);
    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.01), new THREE.MeshBasicMaterial({ color: tier === 3 ? 0x3bc9ff : 0x5eff9e }));
    screen.position.set(0, 0.13, 0.032);
    group.add(stand, screen);
    if (tier === 3) {
      const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.12, 5), accentMat);
      antenna.position.set(0.04, 0.26, 0);
      group.add(antenna);
    }
  } else if (product.id === 'elotes') {
    if (tier === 1) {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.035, 0.14, 6), accentMat);
      cup.position.set(0, 0.07, 0);
      const corn = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.1, 6), mat);
      corn.position.set(0, 0.16, 0);
      group.add(cup, corn);
    } else {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.13, 0.2, 8), new THREE.MeshLambertMaterial({ color: 0xcbd5e1 }));
      pot.position.set(0, 0.1, 0);
      group.add(pot);
      if (tier === 3) {
        const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 8), accentMat);
        lid.position.set(0, 0.21, 0);
        group.add(lid);
      }
    }
  }

  // Proportional hitbox (never oversized on counter)
  const hitW = tier >= 2 && (product.id === 'papitas' || product.id === 'hielo' || product.id === 'refrescos') ? 0.62 : 0.24;
  const hitH = tier === 3 ? 1.55 : tier === 2 ? 0.85 : 0.26;
  const hitMesh = new THREE.Mesh(
    new THREE.BoxGeometry(hitW, hitH, 0.34),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.set(0, hitH * 0.5, 0);
  group.add(hitMesh);

  group.traverse((obj) => {
    if (obj.isMesh) obj.userData.productId = product.id;
  });

  return group;
}

export function createSobrinoModel() {
  const sobrino = createVecinoModel({
    skin: '#cfa078',
    hair: '#1a1614',
    shirt: '#d96b27',
    stripe: '#f7e6c4',
    hasMustache: false,
  });
  sobrino.scale.set(0.88, 0.88, 0.88);
  sobrino.name = 'sobrino-ayudante';
  return sobrino;
}

