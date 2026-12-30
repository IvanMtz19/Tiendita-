import * as THREE from 'three';
import { createTileTexture, createPaintedMuralTexture } from './textures.js';
import { createVecinoModel } from './models.js';

export const COMPETITOR_STORES = [
  {
    id: 'oxido',
    name: 'El Óxido 24',
    doorX: -4.5,
    doorZ: -9.6,
    floorColor: '#d9d4c7',
    wallColor: 0xf2e4c9,
    accentColor: 0xc92a2a,
    clerkName: 'Chava (El Óxido 24)',
    clerkLine: 'Bienvenido al Óxido... no hay sistema pa recargas, pero sí tengo mayoreo de refrescos y botanas.',
    sign1: ['SOLO 1 CAJA', 'NO HAY SISTEMA'],
    sign2: ['REFRI GIGANTE', 'BIEN FRÍO'],
    offerProductId: 'refrescos',
    offerLabel: 'Proveedor: 12 Refrescos ($95)',
    offerCost: 95,
    offerQty: 12,
    clerkVariant: { skin: '#c98e63', hair: '#1c1816', shirt: '#c92a2a', stripe: '#f5c542', hasMustache: false },
  },
  {
    id: 'farmacia',
    name: 'Farmacia Los Parecidos',
    doorX: 0.0,
    doorZ: -9.6,
    floorColor: '#dbe9f5',
    wallColor: 0xeaf4fc,
    accentColor: 0x1854a8,
    clerkName: 'Dra. Pati (Los Parecidos)',
    clerkLine: 'Lo mismo pero más barato. Si necesitas jabón o veladoras para tu tiendita, aquí te surto.',
    sign1: ['GENÉRICOS', 'MISMA FÓRMULA'],
    sign2: ['CONSULTA $50', 'SIN RECETA'],
    offerProductId: 'jabon',
    offerLabel: 'Proveedor: 10 Jabones ($105)',
    offerCost: 105,
    offerQty: 10,
    clerkVariant: { skin: '#d9a782', hair: '#3b2417', shirt: '#ffffff', stripe: '#1854a8', hasMustache: false },
  },
  {
    id: 'bodega',
    name: 'Bodega La Ahorradora',
    doorX: 4.5,
    doorZ: -9.6,
    floorColor: '#d5dfd3',
    wallColor: 0xe4f0e1,
    accentColor: 0x1b6e36,
    clerkName: 'Don Tino (La Ahorradora)',
    clerkLine: '¡Puro precio de bodega! Llévate huevo y tortillas por volumen para tu changarro.',
    sign1: ['MAYOREO', 'PRECIO DE BODEGA'],
    sign2: ['PROVEEDORES', 'SURTIDO DIRECTO'],
    offerProductId: 'tortillas',
    offerLabel: 'Proveedor: 12 Tortillas ($110)',
    offerCost: 110,
    offerQty: 12,
    clerkVariant: { skin: '#b57b52', hair: '#4a4542', shirt: '#1b6e36', stripe: '#f2c938', hasMustache: true },
  },
];

export function buildStoreInterior(storeCfg) {
  const group = new THREE.Group();
  group.name = `interior-${storeCfg.id}`;

  const floorTex = createTileTexture(storeCfg.floorColor, '#6e7378', 6, 6);
  const floorMat = new THREE.MeshLambertMaterial({ map: floorTex });
  const wallMat = new THREE.MeshLambertMaterial({ color: storeCfg.wallColor });
  const accentMat = new THREE.MeshLambertMaterial({ color: storeCfg.accentColor });

  // Room: 7m wide (x: -3.5..3.5), 3.2m tall, 7m deep (z: -3.5..3.5)
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);

  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), wallMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 3.2;
  group.add(ceiling);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(7, 3.2, 0.2), wallMat);
  backWall.position.set(0, 1.6, -3.5);
  group.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.2, 7), wallMat);
  leftWall.position.set(-3.5, 1.6, 0);
  group.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.2, 7), wallMat);
  rightWall.position.set(3.5, 1.6, 0);
  group.add(rightWall);

  // Bright fluorescent interior light
  const roomLight = new THREE.PointLight(0xffffff, 2.8, 12, 1.2);
  roomLight.position.set(0, 2.8, 0);
  group.add(roomLight);

  // Refri más grande (tall glowing cooler on the right/back)
  const refri = new THREE.Group();
  const refriBody = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.2, 0.75), accentMat);
  refriBody.position.set(1.8, 1.1, -2.9);
  const refriGlass = new THREE.Mesh(
    new THREE.BoxGeometry(1.65, 1.7, 0.06),
    new THREE.MeshBasicMaterial({ color: 0xbef2ff })
  );
  refriGlass.position.set(1.8, 1.15, -2.51);
  refri.add(refriBody, refriGlass);
  group.add(refri);

  // Counter & Caja Registradora on the left
  const counter = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.95, 0.75), accentMat);
  counter.position.set(-1.5, 0.47, -1.6);
  group.add(counter);

  const register = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.32, 0.38),
    new THREE.MeshLambertMaterial({ color: 0x2b303a })
  );
  register.position.set(-1.1, 1.1, -1.55);
  const regScreen = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.14, 0.04),
    new THREE.MeshBasicMaterial({ color: 0x5eff9e })
  );
  regScreen.position.set(-1.1, 1.3, -1.52);
  group.add(register, regScreen);

  // Rótulos (signs inside the store)
  const sign1 = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.6, 0.06),
    new THREE.MeshBasicMaterial({
      map: createPaintedMuralTexture(storeCfg.sign1[0], storeCfg.sign1[1], '#ffffff', '#c92a2a', '#1c3b7a'),
    })
  );
  sign1.position.set(-1.4, 2.35, -3.35);
  group.add(sign1);

  const sign2 = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.6, 0.06),
    new THREE.MeshBasicMaterial({
      map: createPaintedMuralTexture(storeCfg.sign2[0], storeCfg.sign2[1], '#fff3b0', '#1b6e36', '#111111'),
    })
  );
  sign2.position.set(1.6, 2.5, -3.35);
  group.add(sign2);

  // Proveedor / Estante de artículos propios
  const shelf = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 1.9, 2.6),
    new THREE.MeshLambertMaterial({ color: 0x6b7078 })
  );
  shelf.position.set(3.0, 0.95, 0.2);
  group.add(shelf);

  // Encargado behind the counter
  const clerk = createVecinoModel(storeCfg.clerkVariant);
  clerk.position.set(-1.6, 0, -2.35);
  clerk.rotation.y = 0;
  group.add(clerk);

  return group;
}
