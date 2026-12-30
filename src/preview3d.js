import * as THREE from 'three';
import { createProductModel, createAltarModel, createSobrinoModel } from './models.js';
import { PRODUCTS } from './data/prices.js';

export function createPreview3D(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true });
  renderer.setPixelRatio(1);
  renderer.setSize(192, 128, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 192 / 128, 0.1, 20);
  camera.position.set(0, 0.65, 1.45);
  camera.lookAt(0, 0.25, 0);

  const ambient = new THREE.AmbientLight(0xffffff, 1.0);
  const dir = new THREE.DirectionalLight(0xfff1d6, 1.2);
  dir.position.set(2, 3, 2);
  scene.add(ambient, dir);

  let currentMesh = null;
  let rafId = 0;

  function buildUpgradePreview(id) {
    const g = new THREE.Group();
    if (id === 'refri') {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.8, 0.36), new THREE.MeshLambertMaterial({ color: 0x1854a8 }));
      box.position.y = 0.4;
      const glass = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.6, 0.04), new THREE.MeshBasicMaterial({ color: 0xaef0ff }));
      glass.position.set(0, 0.42, 0.18);
      g.add(box, glass);
    } else if (id === 'maquinita') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.78, 0.32), new THREE.MeshLambertMaterial({ color: 0x2b2d42 }));
      body.position.y = 0.39;
      const scr = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.2, 0.03), new THREE.MeshBasicMaterial({ color: 0x4be374 }));
      scr.position.set(0, 0.56, 0.16);
      g.add(body, scr);
    } else if (id === 'estantes') {
      const mat = new THREE.MeshLambertMaterial({ color: 0x8c5a32 });
      for (let i = 0; i < 3; i++) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.05, 0.28), mat);
        p.position.y = 0.15 + i * 0.24;
        g.add(p);
      }
    } else if (id === 'perro_guardian') {
      const dm = new THREE.MeshLambertMaterial({ color: 0x8c552b });
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.46), dm);
      b.position.y = 0.22;
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.22), dm);
      h.position.set(0, 0.38, 0.2);
      g.add(b, h);
    } else if (id === 'camaras') {
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.38), new THREE.MeshLambertMaterial({ color: 0xe2e6ed }));
      c.position.y = 0.35;
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.06), new THREE.MeshBasicMaterial({ color: 0xff2b2b }));
      led.position.set(0, 0.45, 0.18);
      g.add(c, led);
    } else if (id === 'espejos') {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.05, 12), new THREE.MeshBasicMaterial({ color: 0xbef2ff }));
      m.rotation.x = Math.PI / 2;
      m.position.y = 0.38;
      g.add(m);
    } else if (id === 'altar_pro' || id === 'altar_interior') {
      const altar = createAltarModel();
      altar.scale.set(0.42, 0.42, 0.42);
      g.add(altar);
    } else if (id === 'sobrino') {
      const sob = createSobrinoModel();
      sob.scale.set(0.5, 0.5, 0.5);
      g.add(sob);
    } else if (id === 'ventilador') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.06, 8), new THREE.MeshLambertMaterial({ color: 0x1fb8b2 }));
      base.position.y = 0.05;
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.03), new THREE.MeshLambertMaterial({ color: 0xf5c542 }));
      b1.position.y = 0.4;
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.03), new THREE.MeshLambertMaterial({ color: 0xf5c542 }));
      b2.position.y = 0.4;
      g.add(base, b1, b2);
    } else if (id === 'gato') {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.32, 0.24), new THREE.MeshLambertMaterial({ color: 0xffd859 }));
      body.position.y = 0.2;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.22), new THREE.MeshLambertMaterial({ color: 0xfff5e0 }));
      head.position.y = 0.46;
      g.add(body, head);
    } else if (id === 'tele_tienda') {
      const tvBody = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.4, 0.24), new THREE.MeshLambertMaterial({ color: 0x1e222a }));
      tvBody.position.y = 0.42;
      const tvScr = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.3, 0.04), new THREE.MeshBasicMaterial({ color: 0x3bc9ff }));
      tvScr.position.set(0, 0.42, 0.12);
      const antL = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.22, 0.03), new THREE.MeshLambertMaterial({ color: 0xc8ced6 }));
      antL.position.set(-0.08, 0.68, 0);
      antL.rotation.z = 0.35;
      const antR = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.22, 0.03), new THREE.MeshLambertMaterial({ color: 0xc8ced6 }));
      antR.position.set(0.08, 0.68, 0);
      antR.rotation.z = -0.35;
      g.add(tvBody, tvScr, antL, antR);
    } else if (id === 'local_ampliado') {
      const flr = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.06, 0.66), new THREE.MeshLambertMaterial({ color: 0x4d4640 }));
      flr.position.y = 0.1;
      const wL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.44, 0.66), new THREE.MeshLambertMaterial({ color: 0x1fb8b2 }));
      wL.position.set(-0.3, 0.32, 0);
      const wR = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.44, 0.66), new THREE.MeshLambertMaterial({ color: 0x1fb8b2 }));
      wR.position.set(0.3, 0.32, 0);
      const wB = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.44, 0.06), new THREE.MeshLambertMaterial({ color: 0xe83e8c }));
      wB.position.set(0, 0.32, -0.3);
      g.add(flr, wL, wR, wB);
    } else if (id === 'pasillo_gondolas') {
      const rack = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.62, 0.56), new THREE.MeshLambertMaterial({ color: 0x3b4454 }));
      rack.position.y = 0.34;
      const colors = [0xf5c542, 0xe83e8c, 0x3bc9ff, 0x4be374];
      for (let i = 0; i < 4; i++) {
        const pkg = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.11), new THREE.MeshLambertMaterial({ color: colors[i] }));
        pkg.position.set(0, 0.22 + (i % 2) * 0.22, -0.14 + Math.floor(i / 2) * 0.28);
        g.add(pkg);
      }
      g.add(rack);
    } else {
      // Generic colorful box for pintura, rotulo, luces, posters, radio, calendario, planta, focos
      const colorMap = {
        pintura: 0x1fb8b2,
        rotulo: 0xe83e8c,
        luces: 0xf5c542,
        posters: 0xe83e8c,
        radio: 0x2b303a,
        calendario: 0x1b6e36,
        planta_interior: 0x2f8a3e,
        focos_colores: 0x3bc9ff,
      };
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.42, 0.42),
        new THREE.MeshLambertMaterial({ color: colorMap[id] || 0xf5c542 })
      );
      box.position.y = 0.3;
      g.add(box);
    }
    return g;
  }

  function showItem(id, category) {
    if (currentMesh) {
      scene.remove(currentMesh);
      currentMesh = null;
    }

    if (category === 'product') {
      const prod = PRODUCTS.find((p) => p.id === id);
      if (prod) {
        currentMesh = createProductModel(prod);
        currentMesh.scale.set(2.1, 2.1, 2.1);
        currentMesh.position.y = 0.1;
      }
    } else {
      currentMesh = buildUpgradePreview(id);
    }

    if (currentMesh) {
      scene.add(currentMesh);
    }
  }

  function startLoop() {
    if (rafId) return;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (currentMesh) {
        currentMesh.rotation.y += 0.02;
      }
      renderer.render(scene, camera);
    };
    tick();
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  return { showItem, startLoop, stopLoop };
}

export function getItemBadgeSvg(id) {
  const icons = {
    chicles: '🍬',
    refrescos: '🥤',
    papitas: '🍟',
    pan_dulce: '🥐',
    tortillas: '🫓',
    huevo: '🥚',
    jabon: '🧼',
    recargas: '📱',
    veladoras: '🕯️',
    hielo: '🧊',
    elotes: '🌽',
    micheladas: '🍹',
    sobrino: '🧑',
    pintura: '🎨',
    rotulo: '🪧',
    luces: '💡',
    refri: '❄️',
    estantes: '🗄️',
    altar_pro: '⛩️',
    maquinita: '🕹️',
    espejos: '🪞',
    camaras: '📹',
    perro_guardian: '🐕',
    ventilador: '🌀',
    posters: '🖼️',
    radio: '📻',
    calendario: '📅',
    altar_interior: '🕯️',
    planta_interior: '🪴',
    gato: '🐱',
    focos_colores: '✨',
    local_ampliado: '🏗️',
    tele_tienda: '📺',
    pasillo_gondolas: '🛒',
  };
  return icons[id] || '📦';
}
