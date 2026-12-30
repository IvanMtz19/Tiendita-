import * as THREE from 'three';
import './style.css';
import { createTienditaScene } from './scene.js';
import { createVecinoModel } from './models.js';
import { PRODUCTS, SOBRINO_COST, SOBRINO_INTERVAL_SEC, UPGRADES, ORNAMENTS } from './data/prices.js';
import { NEIGHBORS, pickDialogueWithKey } from './data/dialogues.js';
import { EVENTS } from './data/events.js';
import {
  loadGameState,
  saveGameState,
  getMaxedState,
  getShopGrowthInfo,
  getProductEffectivePrice,
  getProductLevelCost,
  getPassiveIncomePerSec,
} from './state.js';
import { mountMinigames } from './minigames.js';
import { createPreview3D, getItemBadgeSvg } from './preview3d.js';
import {
  playCoinSound,
  playBuzzSound,
  playArriveSound,
  playShutterSound,
  playBarkSound,
  playAlarmSound,
  setMusicEnabled,
  setVoiceMode,
  speakDialogue,
  preloadVoice,
  isVoicePlaying,
  unlockAudio,
} from './audio.js';

const startScreen = document.getElementById('start-screen');
const startSaveInfo = document.getElementById('start-save-info');
const startMainBtns = document.getElementById('start-main-btns');
const playGameBtn = document.getElementById('play-game-btn');
const startMaxBtn = document.getElementById('start-max-btn');
const startOptionsBtn = document.getElementById('start-options-btn');
const startOptionsPanel = document.getElementById('start-options-panel');
const optMusicBtn = document.getElementById('opt-music-btn');
const optVoiceBtn = document.getElementById('opt-voice-btn');
const optProfanityBtn = document.getElementById('opt-profanity-btn');
const optBrightnessRange = document.getElementById('opt-brightness-range');
const optResetBtn = document.getElementById('opt-reset-btn');
const optBackBtn = document.getElementById('opt-back-btn');
const exitMenuBtn = document.getElementById('exit-menu-btn');
const hudEl = document.getElementById('hud');

const canvas = document.getElementById('game-canvas');
const crosshairEl = document.getElementById('crosshair');
const pesosDisplay = document.getElementById('pesos-display');
const ppsDisplay = document.getElementById('pps-display');
const shareDisplay = document.getElementById('share-display');
const repDisplay = document.getElementById('rep-display');
const timePhaseDisplay = document.getElementById('time-phase-display');
const brightnessBtn = document.getElementById('brightness-btn');
const brightnessBar = document.getElementById('brightness-bar');
const brightnessRange = document.getElementById('brightness-range');
const brightnessVal = document.getElementById('brightness-val');
const storePromptEl = document.getElementById('store-prompt');
const enterStoreBtn = document.getElementById('enter-store-btn');
const talkClerkBtn = document.getElementById('talk-clerk-btn');
const buySupplierBtn = document.getElementById('buy-supplier-btn');
const heistBodegaBtn = document.getElementById('heist-bodega-btn');
const exitStoreBtn = document.getElementById('exit-store-btn');
const deliveryBtn = document.getElementById('delivery-btn');
const deliverHereBtn = document.getElementById('deliver-here-btn');
const vendorBuyBtn = document.getElementById('vendor-buy-btn');
const minigamesBtn = document.getElementById('minigames-btn');
const minigameDialog = document.getElementById('minigame-dialog');
const closeMgBtn = document.getElementById('close-mg-btn');
const mgDialogTitle = document.getElementById('mg-dialog-title');
const mgBody = document.getElementById('mg-body');
const eventBanner = document.getElementById('event-banner');
const eventTitleEl = document.getElementById('event-title');
const eventDescEl = document.getElementById('event-desc');
const eventActionBtn = document.getElementById('event-action-btn');
const speechBubble = document.getElementById('speech-bubble');
const vecinoNameEl = document.getElementById('vecino-name');
const vecinoRoleEl = document.getElementById('vecino-role');
const vecinoTextEl = document.getElementById('vecino-text');
const fiadoActionsEl = document.getElementById('fiado-actions');
const fiadoYesBtn = document.getElementById('fiado-yes-btn');
const fiadoNoBtn = document.getElementById('fiado-no-btn');
const thiefActionsEl = document.getElementById('thief-actions');
const yellThiefBtn = document.getElementById('yell-thief-btn');
const catchThiefBtn = document.getElementById('catch-thief-btn');
const counterTaskUi = document.getElementById('counter-task-ui');
const counterTaskLabel = document.getElementById('counter-task-label');
const taskScaleWrap = document.getElementById('task-scale-wrap');
const scaleAddBtn = document.getElementById('scale-add-btn');
const taskPrepWrap = document.getElementById('task-prep-wrap');
const prepFill = document.getElementById('prep-fill');
const taskKeypadWrap = document.getElementById('task-keypad-wrap');
const floatingGainEl = document.getElementById('floating-gain');
const hintTextEl = document.getElementById('hint-text');

const shopOpenBtn = document.getElementById('shop-open-btn');
const shopOpenLabel = document.getElementById('shop-open-label');
const moreMenuBtn = document.getElementById('more-menu-btn');
const moreDrawer = document.getElementById('more-drawer');
const deliveryBtnLabel = document.getElementById('delivery-btn-label');
const organizeBtn = document.getElementById('organize-btn');
const organizeBar = document.getElementById('organize-bar');
const orgSelectedLabel = document.getElementById('org-selected-label');
const orgRotateBtn = document.getElementById('org-rotate-btn');
const orgStoreBtn = document.getElementById('org-store-btn');
const orgRestoreBtn = document.getElementById('org-restore-btn');
const orgDoneBtn = document.getElementById('org-done-btn');
const profanityBtn = document.getElementById('profanity-btn');
const profanityLabel = document.getElementById('profanity-label');
const shortcutsBtn = document.getElementById('shortcuts-btn');
const shortcutsDialog = document.getElementById('shortcuts-dialog');
const closeShortcutsBtn = document.getElementById('close-shortcuts-btn');
const musicBtn = document.getElementById('music-btn');
const musicLabel = document.getElementById('music-label');
const voiceBtn = document.getElementById('voice-btn');
const voiceLabel = document.getElementById('voice-label');
const shopPanelBtn = document.getElementById('shop-panel-btn');
const shopDialog = document.getElementById('shop-dialog');
const closeShopBtn = document.getElementById('close-shop-btn');
const previewCanvas = document.getElementById('preview-canvas');
const previewTitle = document.getElementById('preview-title');
const previewDesc = document.getElementById('preview-desc');
const previewBuyBtn = document.getElementById('preview-buy-btn');
const previewLvlBtn = document.getElementById('preview-lvl-btn');
const catalogGrid = document.getElementById('catalog-grid');
const streetDpad = document.getElementById('street-dpad');

const gameState = loadGameState();

const {
  renderer,
  scene,
  exteriorRoot,
  camera,
  signMesh,
  shutterRoll,
  closedShutter,
  maquinitaGroup,
  basculaGroup,
  altar,
  pinataGroup,
  rogueDog,
  colonia,
  productMeshes,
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
} = createTienditaScene(canvas);

function updateBrightnessUI() {
  setBrightness(gameState.brightness);
  brightnessRange.value = String(gameState.brightness);
  brightnessVal.textContent = `${Math.round(gameState.brightness * 100)}%`;
}

brightnessBtn.addEventListener('click', () => {
  brightnessBar.classList.toggle('hidden');
});

brightnessRange.addEventListener('input', () => {
  gameState.brightness = Number(brightnessRange.value);
  updateBrightnessUI();
  saveGameState(gameState);
});

updateBrightnessUI();

function updateHUD() {
  pesosDisplay.textContent = `$${gameState.pesos}`;
  const pps = getPassiveIncomePerSec(gameState);
  ppsDisplay.textContent = `+$${pps.toFixed(1)}/s`;
  const { share } = getShopGrowthInfo(gameState);
  shareDisplay.textContent = `${Math.round(share * 100)}%`;
  repDisplay.textContent = `${Math.round(gameState.reputation)}%`;
  profanityLabel.textContent = `Modismos: ${gameState.groserias ? 'SÍ' : 'NO'}`;
  musicLabel.textContent = `Música: ${gameState.musicEnabled ? 'SÍ' : 'NO'}`;
  const vLabels = { system: 'Mexicana', retro: 'Retro', off: 'NO' };
  voiceLabel.textContent = `Voz: ${vLabels[gameState.voiceMode] || 'Mexicana'}`;
  optMusicBtn.textContent = gameState.musicEnabled ? 'SÍ' : 'NO';
  optVoiceBtn.textContent = vLabels[gameState.voiceMode] || 'Mexicana';
  optProfanityBtn.textContent = gameState.groserias ? 'SÍ' : 'NO';
  optBrightnessRange.value = String(gameState.brightness);
  startSaveInfo.textContent = gameState.despachados > 0 || gameState.pesos > 0
    ? `Partida guardada: $${gameState.pesos} • ${gameState.despachados} ventas`
    : '¡Bienvenido a tu tiendita de la esquina!';
  playGameBtn.textContent = gameState.despachados > 0 ? '▶ Continuar' : '▶ Jugar';
  setMusicEnabled(gameState.musicEnabled);
  setVoiceMode(gameState.voiceMode);
  shopOpenLabel.textContent = gameState.shopOpen ? 'Abierta' : 'Cerrada';
  shopOpenBtn.firstElementChild.textContent = gameState.shopOpen ? '🟢' : '🔴';
  shopOpenBtn.style.borderColor = gameState.shopOpen ? '#4be374' : '#e83b3b';
  setShopOpenVisual(gameState.shopOpen);
  syncUnlockedProducts(gameState.unlocked, gameState.stock, gameState.layout, gameState.productLevels);
  syncUpgrades(gameState.upgrades, gameState.layout);
  syncOrnaments(gameState.ornaments, gameState.layout);
  colonia.syncSecrets(gameState.secretsFound);
  setSobrinoVisible(gameState.sobrinoHired);
  if (!inStartMenu && getCameraMode() === 'counter') {
    streetDpad.classList.toggle('hidden', getSeated());
  }
}

// Start Menu & Entry / Exit Animations
let inStartMenu = true;

function enterGameFromMenu() {
  if (!inStartMenu) return;
  unlockAudio();
  playShutterSound();
  startScreen.classList.add('is-leaving');
  setTimeout(() => {
    inStartMenu = false;
    startScreen.classList.add('hidden');
    startScreen.classList.remove('is-leaving');
    setCameraMode('counter');
    streetDpad.classList.toggle('hidden', getSeated());
    hudEl.classList.remove('is-hidden');
  }, 420);
}

function exitGameToMenu() {
  if (inStartMenu) return;
  if (document.pointerLockElement === canvas && document.exitPointerLock) {
    document.exitPointerLock();
  }
  playShutterSound();
  moreDrawer.classList.add('hidden');
  speechBubble.classList.add('hidden');
  hudEl.classList.add('is-hidden');
  inStartMenu = true;
  startScreen.classList.remove('hidden');
  startScreen.classList.add('is-leaving');
  requestAnimationFrame(() => {
    startScreen.classList.remove('is-leaving');
  });
}

playGameBtn.addEventListener('click', enterGameFromMenu);
exitMenuBtn.addEventListener('click', exitGameToMenu);

startMaxBtn.addEventListener('click', () => {
  const maxed = getMaxedState(gameState);
  Object.assign(gameState, maxed);
  saveGameState(gameState);
  updateHUD();
  enterGameFromMenu();
  hintTextEl.textContent = '¡Demo al máximo cargada! Local ampliado, tele, góndolas, Sobrino y productos Nv.10.';
});

startOptionsBtn.addEventListener('click', () => {
  startMainBtns.classList.add('hidden');
  startOptionsPanel.classList.remove('hidden');
});

optBackBtn.addEventListener('click', () => {
  startOptionsPanel.classList.add('hidden');
  startMainBtns.classList.remove('hidden');
});

startScreen.addEventListener('click', (e) => {
  if (e.target === startScreen && !startOptionsPanel.classList.contains('hidden')) {
    startOptionsPanel.classList.add('hidden');
    startMainBtns.classList.remove('hidden');
  }
});

optMusicBtn.addEventListener('click', () => {
  gameState.musicEnabled = !gameState.musicEnabled;
  saveGameState(gameState);
  updateHUD();
});

optVoiceBtn.addEventListener('click', () => {
  const order = ['system', 'retro', 'off'];
  const idx = order.indexOf(gameState.voiceMode);
  gameState.voiceMode = order[(idx + 1) % order.length];
  saveGameState(gameState);
  updateHUD();
});

optProfanityBtn.addEventListener('click', () => {
  gameState.groserias = !gameState.groserias;
  saveGameState(gameState);
  updateHUD();
});

optBrightnessRange.addEventListener('input', () => {
  gameState.brightness = Number(optBrightnessRange.value);
  updateBrightnessUI();
  saveGameState(gameState);
});

let resetArmed = false;
optResetBtn.addEventListener('click', () => {
  if (!resetArmed) {
    resetArmed = true;
    optResetBtn.textContent = '⚠️ ¿Seguro? Toca otra vez';
    setTimeout(() => {
      resetArmed = false;
      optResetBtn.textContent = '🗑️ Borrar partida';
    }, 3000);
    return;
  }
  localStorage.removeItem('tiendita_esquina_save_v1');
  location.reload();
});

moreMenuBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  moreDrawer.classList.toggle('hidden');
});

document.addEventListener('pointerdown', (e) => {
  if (!moreDrawer.classList.contains('hidden') && !moreDrawer.contains(e.target) && !moreMenuBtn.contains(e.target)) {
    moreDrawer.classList.add('hidden');
  }
  if (!brightnessBar.classList.contains('hidden') && !brightnessBar.contains(e.target) && !brightnessBtn.contains(e.target)) {
    brightnessBar.classList.add('hidden');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!moreDrawer.classList.contains('hidden')) moreDrawer.classList.add('hidden');
  if (!brightnessBar.classList.contains('hidden')) brightnessBar.classList.add('hidden');
  if (!startOptionsPanel.classList.contains('hidden')) {
    startOptionsPanel.classList.add('hidden');
    startMainBtns.classList.remove('hidden');
  }
});

// Automatically force landscape view on mobile/narrow screens when held in portrait
function syncAutoLandscape() {
  const isTouchOrNarrow =
    window.matchMedia('(pointer: coarse)').matches ||
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    window.innerWidth < 820;
  const isMobilePortrait = isTouchOrNarrow && window.innerHeight > window.innerWidth;
  document.body.classList.toggle('force-landscape', isMobilePortrait);
  if (isMobilePortrait) {
    document.documentElement.style.setProperty('--vis-h', `${window.innerHeight}px`);
    document.documentElement.style.setProperty('--vis-w', `${window.innerWidth}px`);
  }
  updateResolution();
}

window.addEventListener('resize', syncAutoLandscape);
window.addEventListener('orientationchange', syncAutoLandscape);
syncAutoLandscape();
updateHUD();

// Unlock Web Audio + background music + queued first speech on user gesture
['touchstart', 'pointerdown', 'touchend', 'click', 'keydown'].forEach((ev) => {
  window.addEventListener(ev, () => unlockAudio(), { passive: true });
});

// 3D Coin burst animation on sale
const activeCoins = [];
const coinGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.015, 6);
const coinMat = new THREE.MeshBasicMaterial({ color: 0xffd859 });

function spawnCoinBurst(origin) {
  for (let i = 0; i < 4; i++) {
    const coin = new THREE.Mesh(coinGeo, coinMat);
    coin.position.copy(origin);
    coin.position.y += 0.12;
    coin.rotation.x = Math.PI / 2;
    exteriorRoot.add(coin);
    activeCoins.push({
      mesh: coin,
      vx: (Math.random() - 0.5) * 0.9,
      vy: 1.4 + Math.random() * 0.7,
      vz: (Math.random() - 0.5) * 0.6,
      life: 0.65,
    });
  }
}

function updateCoins(dt) {
  for (let i = activeCoins.length - 1; i >= 0; i--) {
    const c = activeCoins[i];
    c.life -= dt;
    c.vy -= 4.2 * dt;
    c.mesh.position.x += c.vx * dt;
    c.mesh.position.y += c.vy * dt;
    c.mesh.position.z += c.vz * dt;
    c.mesh.rotation.z += 10 * dt;
    if (c.life <= 0) {
      exteriorRoot.remove(c.mesh);
      activeCoins.splice(i, 1);
    }
  }
}

function triggerFloatingGain(text, color = '#69f09c') {
  floatingGainEl.textContent = text;
  floatingGainEl.style.color = color;
  floatingGainEl.classList.remove('animate', 'hidden');
  void floatingGainEl.offsetWidth;
  floatingGainEl.classList.add('animate');
}

// Visual 3D Catalog Dialog
const preview3d = createPreview3D(previewCanvas);
let activeCatalogTab = 'products';
let selectedCatalogId = 'chicles';

shopDialog.querySelectorAll('.tab-btn').forEach((tab) => {
  tab.addEventListener('click', () => {
    activeCatalogTab = tab.dataset.tab;
    shopDialog.querySelectorAll('.tab-btn').forEach((t) => t.classList.toggle('is-active', t === tab));
    if (activeCatalogTab === 'products') selectedCatalogId = 'chicles';
    else if (activeCatalogTab === 'upgrades') selectedCatalogId = 'sobrino';
    else selectedCatalogId = ORNAMENTS[0].id;
    renderShopDialog();
  });
});

function renderShopDialog() {
  const extraBatch = gameState.upgrades.includes('estantes') ? 4 : 0;
  catalogGrid.innerHTML = '';

  let items = [];
  if (activeCatalogTab === 'products') {
    items = PRODUCTS.map((p) => {
      const unlocked = gameState.unlocked.includes(p.id);
      const stock = gameState.stock[p.id] ?? 0;
      const lvl = Math.max(1, Number(gameState.productLevels?.[p.id]) || 1);
      const effPrice = getProductEffectivePrice(p, gameState);
      const lvlCost = getProductLevelCost(p, lvl);
      const nextLvl = lvl + 1;
      const nextMilestone = nextLvl % 5 === 0 ? ' (¡x2!)' : '';
      const batchCost = p.cost * p.batchSize;
      const batchQty = p.batchSize + extraBatch;
      const multBadge = lvl >= 5 ? ` ★x${Math.pow(2, Math.floor(lvl / 5))}` : '';
      return {
        id: p.id,
        cat: 'product',
        name: unlocked ? `${p.name} (Nv.${lvl}${multBadge})` : p.name,
        owned: unlocked,
        sub: unlocked ? `$${effPrice} • Stock: ${stock}` : `Desbl. $${p.unlockCost}`,
        desc: unlocked
          ? `Vende a $${effPrice} c/u • Nv.${lvl} • Stock: ${stock} • Surtir ${batchQty} pzas cuesta $${batchCost}.`
          : `Se vende a $${p.price} c/u • Desbloquear incluye ${p.initialStock} pzas.`,
        btnLabel: unlocked ? `Surtir ${batchQty} ($${batchCost})` : `Desbloquear ($${p.unlockCost})`,
        canBuy: unlocked ? gameState.pesos >= batchCost : gameState.pesos >= p.unlockCost,
        onBuy: () => {
          if (unlocked) {
            if (gameState.pesos < batchCost) return;
            gameState.pesos -= batchCost;
            gameState.stock[p.id] = (gameState.stock[p.id] || 0) + batchQty;
          } else {
            if (gameState.pesos < p.unlockCost) return;
            gameState.pesos -= p.unlockCost;
            gameState.unlocked.push(p.id);
            gameState.stock[p.id] = p.initialStock;
          }
          saveGameState(gameState);
          updateHUD();
          renderShopDialog();
          playCoinSound();
        },
        lvlBtnLabel: unlocked ? `Subir Nv.${nextLvl}${nextMilestone} ($${lvlCost})` : null,
        canLvl: unlocked && gameState.pesos >= lvlCost,
        onLvl: () => {
          if (!unlocked || gameState.pesos < lvlCost) return;
          gameState.pesos -= lvlCost;
          if (!gameState.productLevels) gameState.productLevels = {};
          gameState.productLevels[p.id] = nextLvl;
          saveGameState(gameState);
          updateHUD();
          renderShopDialog();
          playCoinSound();
          if (nextLvl % 5 === 0) {
            triggerFloatingGain(`¡${p.name} Nv.${nextLvl} x2!`, '#ffd859');
          }
        },
      };
    });
  } else if (activeCatalogTab === 'upgrades') {
    const sobrinoItem = {
      id: 'sobrino',
      cat: 'upgrade',
      name: 'El Sobrino',
      owned: gameState.sobrinoHired,
      sub: gameState.sobrinoHired ? 'Contratado' : `$${SOBRINO_COST}`,
      desc: `Despacha automáticamente cada ${SOBRINO_INTERVAL_SEC}s cuando hay inventario.`,
      btnLabel: gameState.sobrinoHired ? 'Contratado ✓' : `Contratar ($${SOBRINO_COST})`,
      canBuy: !gameState.sobrinoHired && gameState.pesos >= SOBRINO_COST,
      onBuy: () => {
        if (gameState.sobrinoHired || gameState.pesos < SOBRINO_COST) return;
        gameState.pesos -= SOBRINO_COST;
        gameState.sobrinoHired = true;
        saveGameState(gameState);
        updateHUD();
        renderShopDialog();
        playCoinSound();
      },
    };
    const upgItems = UPGRADES.map((u) => {
      const owned = gameState.upgrades.includes(u.id);
      return {
        id: u.id,
        cat: 'upgrade',
        name: u.name,
        owned,
        sub: owned ? 'Instalado ✓' : `$${u.cost}`,
        desc: u.benefit,
        btnLabel: owned ? 'Instalado ✓' : `Comprar ($${u.cost})`,
        canBuy: !owned && gameState.pesos >= u.cost,
        onBuy: () => {
          if (owned || gameState.pesos < u.cost) return;
          gameState.pesos -= u.cost;
          gameState.upgrades.push(u.id);
          if (u.id === 'altar_pro') gameState.reputation = Math.min(100, (gameState.reputation ?? 50) + 5);
          saveGameState(gameState);
          updateHUD();
          renderShopDialog();
          playCoinSound();
        },
      };
    });
    items = [sobrinoItem, ...upgItems];
  } else {
    items = ORNAMENTS.map((o) => {
      const owned = gameState.ornaments.includes(o.id);
      return {
        id: o.id,
        cat: 'ornament',
        name: o.name,
        owned,
        sub: owned ? 'Colocado ✓' : `$${o.cost}`,
        desc: o.benefit,
        btnLabel: owned ? 'Colocado ✓' : `Comprar ($${o.cost})`,
        canBuy: !owned && gameState.pesos >= o.cost,
        onBuy: () => {
          if (owned || gameState.pesos < o.cost) return;
          gameState.pesos -= o.cost;
          gameState.ornaments.push(o.id);
          if (o.id === 'posters') gameState.reputation = Math.min(100, (gameState.reputation ?? 50) + 3);
          if (o.id === 'planta_interior') gameState.reputation = Math.min(100, (gameState.reputation ?? 50) + 2);
          saveGameState(gameState);
          updateHUD();
          renderShopDialog();
          playCoinSound();
        },
      };
    });
  }

  let selected = items.find((it) => it.id === selectedCatalogId) || items[0];
  selectedCatalogId = selected.id;

  preview3d.showItem(selected.id, selected.cat);
  previewTitle.textContent = selected.name;
  previewDesc.textContent = selected.desc;
  previewBuyBtn.textContent = selected.btnLabel;
  previewBuyBtn.disabled = !selected.canBuy;
  previewBuyBtn.onclick = selected.onBuy;

  if (selected.lvlBtnLabel) {
    previewLvlBtn.classList.remove('hidden');
    previewLvlBtn.textContent = selected.lvlBtnLabel;
    previewLvlBtn.disabled = !selected.canLvl;
    previewLvlBtn.onclick = selected.onLvl;
  } else {
    previewLvlBtn.classList.add('hidden');
    previewLvlBtn.onclick = null;
  }

  items.forEach((it) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'catalog-card';
    if (it.id === selected.id) card.classList.add('is-selected');
    if (it.owned && it.cat !== 'product') card.classList.add('is-owned');
    card.innerHTML = `
      <span class="card-icon" aria-hidden="true">${getItemBadgeSvg(it.id)}</span>
      <span class="card-name">${it.name}</span>
      <span class="card-sub">${it.sub}</span>
    `;
    card.addEventListener('click', () => {
      selectedCatalogId = it.id;
      renderShopDialog();
    });
    catalogGrid.appendChild(card);
  });
}

shopPanelBtn.addEventListener('click', () => {
  if (document.pointerLockElement === canvas && document.exitPointerLock) {
    document.exitPointerLock();
  }
  moreDrawer.classList.add('hidden');
  renderShopDialog();
  shopDialog.showModal();
  preview3d.startLoop();
});

closeShopBtn.addEventListener('click', () => {
  preview3d.stopLoop();
  shopDialog.close();
});

shopDialog.addEventListener('close', () => preview3d.stopLoop());

const minigames = mountMinigames({
  dialogEl: minigameDialog,
  titleEl: mgDialogTitle,
  bodyEl: mgBody,
  playSuccess: playCoinSound,
  playFail: playBuzzSound,
  onReward: ({ pesos = 0, rep = 0, stockBonus = 0, label }) => {
    gameState.pesos += pesos;
    gameState.reputation = Math.min(100, (gameState.reputation ?? 50) + rep);
    if (stockBonus > 0) {
      const pid = gameState.unlocked[Math.floor(Math.random() * gameState.unlocked.length)] || 'chicles';
      gameState.stock[pid] = (gameState.stock[pid] || 0) + stockBonus;
    }
    saveGameState(gameState);
    updateHUD();
    if (label) hintTextEl.textContent = label;
  },
  onPenalty: ({ fine = 0, repLoss = 0, label }) => {
    gameState.pesos = Math.max(0, gameState.pesos - fine);
    gameState.reputation = Math.max(0, (gameState.reputation ?? 50) - repLoss);
    saveGameState(gameState);
    updateHUD();
    if (label) hintTextEl.textContent = label;
  },
});

minigamesBtn.addEventListener('click', () => {
  if (document.pointerLockElement === canvas && document.exitPointerLock) {
    document.exitPointerLock();
  }
  minigames.openMenu();
});

closeMgBtn.addEventListener('click', () => {
  minigames.close();
});

heistBodegaBtn.addEventListener('click', () => {
  if (document.pointerLockElement === canvas && document.exitPointerLock) {
    document.exitPointerLock();
  }
  minigames.start('robo');
});

// Organize Mode (arrastrar en 3D, girar, guardar estantes, refri, adornos y productos sin tapar puerta ni ventanilla)
let organizeMode = false;
let selectedArrangeId = null;
let draggingArrangeId = null;
let dragOffsetX = 0;
let dragOffsetZ = 0;

function setOrganizeMode(active) {
  organizeMode = active;
  draggingArrangeId = null;
  if (active && document.pointerLockElement === canvas && document.exitPointerLock) {
    document.exitPointerLock();
  }
  moreDrawer.classList.add('hidden');
  organizeBar.classList.toggle('hidden', !active);
  hintTextEl.classList.toggle('hidden', active);
  organizeBtn.style.borderColor = active ? '#4be374' : '';
  if (!active) {
    selectedArrangeId = null;
    orgSelectedLabel.textContent = 'Toca para mover';
  } else {
    if (getCameraMode() !== 'counter') {
      setCameraMode('counter');
    }
    streetDpad.classList.toggle('hidden', getSeated());
    orgSelectedLabel.textContent = 'Toca un objeto';
  }
}

organizeBtn.addEventListener('click', () => setOrganizeMode(!organizeMode));
orgDoneBtn.addEventListener('click', () => setOrganizeMode(false));

function getLayoutEntry(id) {
  if (!gameState.layout[id]) {
    const def = defaultLayouts[id] || { x: 0, y: 0.97, z: 0.35, ry: 0 };
    gameState.layout[id] = { ...def, stored: false };
  }
  return gameState.layout[id];
}

orgRotateBtn.addEventListener('click', () => {
  if (!selectedArrangeId) return;
  const entry = getLayoutEntry(selectedArrangeId);
  entry.ry = (entry.ry || 0) + Math.PI / 4;
  saveGameState(gameState);
  updateHUD();
});

orgStoreBtn.addEventListener('click', () => {
  if (!selectedArrangeId) return;
  const entry = getLayoutEntry(selectedArrangeId);
  entry.stored = true;
  saveGameState(gameState);
  updateHUD();
  hintTextEl.textContent = `${selectedArrangeId} guardado. Usa "Sacar todos" para volverlo a poner.`;
  selectedArrangeId = null;
  orgSelectedLabel.textContent = 'Guardado • Toca otro objeto';
});

orgRestoreBtn.addEventListener('click', () => {
  Object.values(gameState.layout).forEach((entry) => {
    if (entry) entry.stored = false;
  });
  saveGameState(gameState);
  updateHUD();
  hintTextEl.textContent = 'Todos los objetos guardados volvieron a su lugar.';
});

function toggleShopOpen() {
  gameState.shopOpen = !gameState.shopOpen;
  saveGameState(gameState);
  updateHUD();
  updateHintForMode();
  playShutterSound();
  if (!gameState.shopOpen) {
    hintTextEl.textContent = 'Tienda CERRADA • Puedes surtir, decorar y explorar sin perder clientes.';
    if (activeVecino && vecinoState !== 'LEAVING') {
      speechBubble.classList.add('hidden');
      fiadoActionsEl.classList.add('hidden');
      if (activeVecino.mesh.userData.patience) activeVecino.mesh.userData.patience.group.visible = false;
      vecinoState = 'LEAVING';
      stateTimer = 0.2;
    }
  } else {
    hintTextEl.textContent = 'Tienda ABIERTA • Esperando vecinos en la ventanilla.';
  }
}

shopOpenBtn.addEventListener('click', toggleShopOpen);

shortcutsBtn.addEventListener('click', () => {
  if (document.pointerLockElement === canvas && document.exitPointerLock) {
    document.exitPointerLock();
  }
  moreDrawer.classList.add('hidden');
  shortcutsDialog.showModal();
});

closeShortcutsBtn.addEventListener('click', () => shortcutsDialog.close());

profanityBtn.addEventListener('click', () => {
  gameState.groserias = !gameState.groserias;
  saveGameState(gameState);
  updateHUD();
});

musicBtn.addEventListener('click', () => {
  gameState.musicEnabled = !gameState.musicEnabled;
  saveGameState(gameState);
  updateHUD();
});

voiceBtn.addEventListener('click', () => {
  const order = ['retro', 'system', 'off'];
  const idx = order.indexOf(gameState.voiceMode);
  gameState.voiceMode = order[(idx + 1) % order.length];
  saveGameState(gameState);
  updateHUD();
});

function updateHintForMode() {
  const mode = getCameraMode();
  const locked = document.pointerLockElement === canvas;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  if (mode === 'counter') {
    if (getSeated()) {
      hintTextEl.textContent = 'Sentado en la silla • Toca la silla o [E] para pararte';
    } else if (isTouch) {
      hintTextEl.textContent = 'Cruceta para caminar • Sal por la puerta a la calle • Toca la silla para sentarte';
    } else if (locked) {
      hintTextEl.textContent = 'WASD caminar • Sal por la puerta • [E] Silla • [T] Tienda • [M] Acomodar • [H] Atajos';
    } else {
      hintTextEl.textContent = 'Clic capturar ratón • Sal por la puerta a la calle • [H] Ver atajos de PC';
    }
  } else if (mode === 'street') {
    hintTextEl.textContent = isTouch
      ? 'Cruceta para caminar • Arrastra para mirar • Acércate a las tiendas'
      : locked
        ? 'WASD para caminar • Mueve el ratón para mirar • Esc para liberar'
        : 'Clic para capturar ratón • WASD para caminar • Acércate a las tiendas';
  } else {
    hintTextEl.textContent = isTouch
      ? 'Cruceta para caminar • Arrastra para mirar'
      : 'WASD para caminar • Mueve el ratón para mirar • Esc para liberar';
  }
}

function toggleSit() {
  if (getCameraMode() !== 'counter') return;
  const next = !getSeated();
  setSeated(next);
  if (next && document.pointerLockElement === canvas && document.exitPointerLock) {
    document.exitPointerLock();
  }
  streetDpad.classList.toggle('hidden', next);
  updateHintForMode();
}

enterStoreBtn.addEventListener('click', () => {
  const store = getNearbyStore();
  if (!store) return;
  setCameraMode('interior', store.id);
  streetDpad.classList.remove('hidden');
  hintTextEl.textContent = `Dentro de ${store.name} • Habla con el encargado o compra a su proveedor`;
});

talkClerkBtn.addEventListener('click', () => {
  const store = getActiveStore();
  if (!store) return;
  vecinoNameEl.textContent = store.clerkName;
  vecinoRoleEl.textContent = `(${store.name})`;
  vecinoTextEl.textContent = store.clerkLine;
  speechBubble.classList.remove('hidden');
  fiadoActionsEl.classList.add('hidden');
  const clerkVoiceId = store.id === 'farmacia' ? 'enfermera' : store.id === 'bodega' ? 'panadero' : 'nini';
  speakDialogue(store.clerkLine, clerkVoiceId);
});

buySupplierBtn.addEventListener('click', () => {
  const store = getActiveStore();
  if (!store || gameState.pesos < store.offerCost) return;
  gameState.pesos -= store.offerCost;
  if (!gameState.unlocked.includes(store.offerProductId)) {
    gameState.unlocked.push(store.offerProductId);
  }
  gameState.stock[store.offerProductId] = (gameState.stock[store.offerProductId] || 0) + store.offerQty;
  saveGameState(gameState);
  updateHUD();
  playCoinSound();
  triggerFloatingGain(`+${store.offerQty} pzas`, '#ffd859');
});

exitStoreBtn.addEventListener('click', () => {
  setCameraMode('street');
  speechBubble.classList.add('hidden');
  hintTextEl.textContent = 'WASD / Flechas o cruceta para caminar • Acércate a las tiendas para entrar';
});

// Neighbor & Order State Machine
let activeVecino = null;
let vecinoState = 'SPAWNING'; // SPAWNING | ARRIVING | ORDERING | FIADO_WAIT | SNEAKING | FLEEING_THIEF | LEAVING
let stateTimer = 0.4;
let sobrinoTimer = 0;
let bounceProductId = null;
let bounceTimer = 0;
let recentNeighborIds = [];
let activeCounterTask = null; // { type: 'scale'|'prep'|'keypad', productId, weight, progress, code, entered }

function clearCounterTask() {
  activeCounterTask = null;
  counterTaskUi.classList.add('hidden');
  taskScaleWrap.classList.add('hidden');
  taskPrepWrap.classList.add('hidden');
  taskKeypadWrap.classList.add('hidden');
  setScaleWeight(0);
}

// Encargos a domicilio (Deliveries), Vendedores ambulantes, Secretos & Eventos al azar
const DELIVERY_SPOTS = [
  { label: 'Casa Rosa (Izquierda)', x: -5.4, z: -1.2, reward: 28 },
  { label: 'Casa Turquesa (Derecha)', x: 5.4, z: -1.2, reward: 28 },
  { label: 'Iglesia del Barrio', x: -17.5, z: -3.5, reward: 42 },
  { label: 'Mercado Municipal', x: 17.5, z: -3.5, reward: 42 },
  { label: 'Puesto de Tacos', x: -5.8, z: -1.5, reward: 30 },
];

let activeDelivery = null;
deliveryBtn.addEventListener('click', () => {
  if (activeDelivery) {
    hintTextEl.textContent = `Encargo pendiente: lleva el pedido a ${activeDelivery.label} (+$${activeDelivery.reward}).`;
    return;
  }
  const spot = DELIVERY_SPOTS[Math.floor(Math.random() * DELIVERY_SPOTS.length)];
  activeDelivery = { ...spot };
  deliveryBtnLabel.textContent = 'En camino';
  deliveryBtn.style.borderColor = '#4be374';
  moreDrawer.classList.add('hidden');
  hintTextEl.textContent = `¡Nuevo encargo! Sal a la calle y llévalo a ${spot.label} (+$${spot.reward}).`;
});

deliverHereBtn.addEventListener('click', () => {
  if (!activeDelivery) return;
  gameState.pesos += activeDelivery.reward;
  gameState.reputation = Math.min(100, (gameState.reputation ?? 50) + 3);
  saveGameState(gameState);
  updateHUD();
  playCoinSound();
  triggerFloatingGain(`+$${activeDelivery.reward} (Encargo)`);
  hintTextEl.textContent = `¡Encargo entregado en ${activeDelivery.label}! +$${activeDelivery.reward} y +3% Rep.`;
  activeDelivery = null;
  deliveryBtnLabel.textContent = 'Encargo';
  deliveryBtn.style.borderColor = '';
});

vendorBuyBtn.addEventListener('click', () => {
  if (gameState.pesos < 20) return;
  gameState.pesos -= 20;
  const pid = gameState.unlocked[Math.floor(Math.random() * gameState.unlocked.length)] || 'chicles';
  gameState.stock[pid] = (gameState.stock[pid] || 0) + 5;
  saveGameState(gameState);
  updateHUD();
  playCoinSound();
  triggerFloatingGain('+5 pzas ambulante', '#ffd859');
});

let randomMicroTimer = 35;
function updateRandomBarrioEvents(dt) {
  randomMicroTimer -= dt;
  if (randomMicroTimer > 0) return;
  randomMicroTimer = 38 + Math.random() * 22;

  const roll = Math.random();
  if (roll < 0.35) {
    gameState.pesos += 12;
    saveGameState(gameState);
    updateHUD();
    playCoinSound();
    triggerFloatingGain('+$12 hallazgo', '#ffd859');
    hintTextEl.textContent = '¡Evento al azar! Encontraste $12 tirados junto al mostrador.';
  } else if (roll < 0.7) {
    const pid = gameState.unlocked[Math.floor(Math.random() * gameState.unlocked.length)] || 'chicles';
    gameState.stock[pid] = (gameState.stock[pid] || 0) + 3;
    saveGameState(gameState);
    updateHUD();
    hintTextEl.textContent = '¡Evento al azar! Pasó el repartidor y te regaló +3 pzas de muestra.';
  } else {
    gameState.reputation = Math.min(100, (gameState.reputation ?? 50) + 2);
    saveGameState(gameState);
    updateHUD();
    hintTextEl.textContent = '¡Evento al azar! Un vecino recomendó tu tiendita (+2% Rep).';
  }
}

// Pending fiado debts: { [neighborId]: number }
const pendingPaybacks = {};

// Occasional Events Scheduler: max 1 per game day, some days none, never repeating last event
let eventPhase = 'IDLE'; // 'IDLE' | 'WARNING' | 'ACTIVE'
let eventTimer = 18;
let currentEvent = null;
let lastEventId = null;
let lastEventDay = 0;
let eventActionDone = false;
let pinataHits = 0;
let rogueDogCaught = false;

function pickNextOccasionalEvent() {
  const pool = EVENTS.filter((e) => e.id !== lastEventId);
  return pool[Math.floor(Math.random() * pool.length)] || EVENTS[0];
}

function startEventEffects(ev) {
  eventActionDone = false;
  pinataHits = 0;
  rogueDogCaught = false;
  eventActionBtn.classList.add('hidden');

  if (ev.id === 'posada') {
    eventActionBtn.classList.remove('hidden');
    eventActionBtn.textContent = '¡Pegarle a la piñata! (0/5)';
  } else if (ev.id === 'inspeccion') {
    eventActionBtn.classList.remove('hidden');
    eventActionBtn.textContent = '¡Ordenar tienda ahora!';
  } else if (ev.id === 'lluvia') {
    eventActionBtn.classList.remove('hidden');
    eventActionBtn.textContent = '☕ Atender refugiado (+$8)';
  } else if (ev.id === 'perro_suelto') {
    eventActionBtn.classList.remove('hidden');
    eventActionBtn.textContent = '🐕 ¡Atrapar perro! (+$15)';
    const pid = gameState.unlocked[Math.floor(Math.random() * gameState.unlocked.length)] || 'chicles';
    if ((gameState.stock[pid] || 0) > 0) {
      gameState.stock[pid] -= 1;
      saveGameState(gameState);
      updateHUD();
    }
  }
}

function catchRogueDog() {
  if (rogueDogCaught) return;
  rogueDogCaught = true;
  eventActionDone = true;
  rogueDog.visible = false;
  eventActionBtn.classList.add('hidden');
  const pid = gameState.unlocked[Math.floor(Math.random() * gameState.unlocked.length)] || 'chicles';
  gameState.stock[pid] = (gameState.stock[pid] || 0) + 2;
  gameState.pesos += 15;
  saveGameState(gameState);
  updateHUD();
  playCoinSound();
  triggerFloatingGain('¡Perro atrapado! +$15', '#4be374');
  hintTextEl.textContent = '¡Alcanzaste al perro suelto y recuperaste la mercancía (+$15)!';
}

eventActionBtn.addEventListener('click', () => {
  if (eventPhase !== 'ACTIVE' || !currentEvent || eventActionDone) return;
  if (currentEvent.id === 'posada') {
    pinataHits += 1;
    playCoinSound();
    eventActionBtn.textContent = `¡Pegarle a la piñata! (${pinataHits}/5)`;
    if (pinataHits >= 5) {
      eventActionDone = true;
      eventActionBtn.classList.add('hidden');
      gameState.pesos += 25;
      gameState.reputation = Math.min(100, (gameState.reputation ?? 50) + 3);
      saveGameState(gameState);
      updateHUD();
      triggerFloatingGain('¡Piñata! +$25', '#ffd859');
    }
  } else if (currentEvent.id === 'inspeccion') {
    if (document.pointerLockElement === canvas && document.exitPointerLock) {
      document.exitPointerLock();
    }
    eventActionDone = true;
    eventActionBtn.classList.add('hidden');
    minigames.start('acomodar');
  } else if (currentEvent.id === 'lluvia') {
    eventActionDone = true;
    eventActionBtn.classList.add('hidden');
    gameState.pesos += 8;
    gameState.reputation = Math.min(100, (gameState.reputation ?? 50) + 2);
    saveGameState(gameState);
    updateHUD();
    playCoinSound();
    triggerFloatingGain('+$8 refugiado', '#4be374');
  } else if (currentEvent.id === 'perro_suelto') {
    catchRogueDog();
  }
});

function updateEventSystem(dt, gameDay) {
  eventTimer -= dt;
  if (eventPhase === 'IDLE') {
    if (eventTimer <= 0) {
      if (gameDay <= lastEventDay) {
        eventTimer = 15;
        return;
      }
      lastEventDay = gameDay;
      // ~30% chance of no event on this game day
      if (Math.random() < 0.3) {
        eventTimer = 45;
        return;
      }
      currentEvent = pickNextOccasionalEvent();
      lastEventId = currentEvent.id;
      eventPhase = 'WARNING';
      eventTimer = 10;
      eventActionBtn.classList.add('hidden');
      eventBanner.classList.remove('hidden', 'is-active');
      eventTitleEl.textContent = `AVISO: ${currentEvent.name.toUpperCase()}`;
      eventDescEl.textContent = currentEvent.warningText;
    }
  } else if (eventPhase === 'WARNING') {
    eventTitleEl.textContent = `AVISO (${Math.ceil(eventTimer)}s): ${currentEvent.name}`;
    if (eventTimer <= 0) {
      eventPhase = 'ACTIVE';
      eventTimer = currentEvent.duration;
      eventBanner.classList.add('is-active');
      eventTitleEl.textContent = `EVENTO: ${currentEvent.name} (${Math.ceil(eventTimer)}s)`;
      eventDescEl.textContent = currentEvent.activeText;
      startEventEffects(currentEvent);
    }
  } else if (eventPhase === 'ACTIVE') {
    eventTitleEl.textContent = `EVENTO: ${currentEvent.name} (${Math.ceil(eventTimer)}s)`;
    if (eventTimer <= 0) {
      if (currentEvent.id === 'inspeccion' && !eventActionDone) {
        gameState.pesos = Math.max(0, gameState.pesos - 20);
        gameState.reputation = Math.max(0, (gameState.reputation ?? 50) - 5);
        saveGameState(gameState);
        updateHUD();
        playBuzzSound();
        hintTextEl.textContent = '¡No ordenaste a tiempo! Multa de inspección -$20 y -5% Rep.';
      }
      eventPhase = 'IDLE';
      currentEvent = null;
      eventTimer = 35;
      eventActionBtn.classList.add('hidden');
      eventBanner.classList.add('hidden');
      eventBanner.classList.remove('is-active');
    }
  }
}

function showSpeech(neighbor, text, showFiado = false, showThief = false, voiceKey = null) {
  if (getCameraMode() === 'street') return;
  vecinoNameEl.textContent = neighbor.name;
  vecinoRoleEl.textContent = `(${neighbor.personality})`;
  vecinoTextEl.textContent = text;
  speechBubble.classList.remove('hidden');
  fiadoActionsEl.classList.toggle('hidden', !showFiado);
  thiefActionsEl.classList.toggle('hidden', !showThief);
  speakDialogue(text, neighbor.id, voiceKey, gameState.groserias);
}

function chooseDialogue(neighbor, category, product) {
  const res = pickDialogueWithKey(
    neighbor,
    category,
    { productName: product.name, price: product.price },
    gameState.groserias,
    gameState.lastDialogues[neighbor.id]
  );
  gameState.lastDialogues[neighbor.id] = res.text;
  return res;
}

function getMemory(neighborId) {
  if (!gameState.npcMemory[neighborId]) {
    gameState.npcMemory[neighborId] = { served: 0, refusedFiado: 0, banVisits: 0, trust: 0 };
  }
  return gameState.npcMemory[neighborId];
}

function spawnNextVecino() {
  if (activeVecino) {
    exteriorRoot.remove(activeVecino.mesh);
  }

  // Decrement ban counters for neighbors who stopped coming
  Object.values(gameState.npcMemory).forEach((m) => {
    if (m.banVisits > 0) m.banVisits -= 1;
  });

  const currentPhase = timePhaseDisplay.textContent || 'Día';
  let pool = NEIGHBORS.filter((n) => !recentNeighborIds.includes(n.id) && getMemory(n.id).banVisits <= 0);
  if (pool.length === 0) pool = NEIGHBORS.filter((n) => n.id !== recentNeighborIds[0]);

  // Prefer neighbors whose routine matches the current time of day
  const routineMatches = pool.filter((n) => n.routine?.includes(currentPhase));
  if (routineMatches.length > 0 && Math.random() < 0.75) {
    pool = routineMatches;
  }

  const neighbor = pool[Math.floor(Math.random() * pool.length)] || NEIGHBORS[0];
  recentNeighborIds = [neighbor.id, ...recentNeighborIds].slice(0, 4);

  // Pick a requested product from unlocked products, weighted by active event or neighbor's tastes
  const unlockedProds = PRODUCTS.filter((p) => gameState.unlocked.includes(p.id));
  let requestedProduct = unlockedProds[Math.floor(Math.random() * unlockedProds.length)] || PRODUCTS[0];
  if (eventPhase === 'ACTIVE' && currentEvent && Math.random() < 0.78) {
    const preferred = unlockedProds.filter((p) => currentEvent.preferredProducts.includes(p.id));
    if (preferred.length > 0) {
      requestedProduct = preferred[Math.floor(Math.random() * preferred.length)];
    }
  } else if (neighbor.likes && Math.random() < 0.55) {
    const liked = unlockedProds.filter((p) => neighbor.likes.includes(p.id));
    if (liked.length > 0) {
      requestedProduct = liked[Math.floor(Math.random() * liked.length)];
    }
  }

  const mesh = createVecinoModel(neighbor.variant);
  mesh.position.set(3.4, 0.05, -1.15);
  mesh.rotation.y = -Math.PI / 2;
  exteriorRoot.add(mesh);

  const baseRate = neighbor.id === 'godin' ? 1 / 14 : 1 / 18;
  let patienceMult = gameState.upgrades.includes('luces') ? 0.75 : 1.0;
  if (gameState.upgrades.includes('tele_tienda')) patienceMult *= 0.65;
  if (gameState.ornaments.includes('radio')) patienceMult *= 0.8;
  if (gameState.ornaments.includes('focos_colores')) patienceMult *= 0.9;
  const patienceRate = baseRate * patienceMult;

  // Only chakalitos/shady characters attempt stealth theft (never friendly doñitas!)
  const THIEF_IDS = new Set(['nini', 'bryan', 'fiador']);
  let thiefChance = eventPhase === 'ACTIVE' && currentEvent?.id === 'apagon' ? 0.55 : 0.35;
  if (gameState.upgrades.includes('espejos')) thiefChance *= 0.75;
  if (gameState.upgrades.includes('camaras')) thiefChance *= 0.65;
  if (gameState.upgrades.includes('perro_guardian')) thiefChance *= 0.6;
  const isThief = THIEF_IDS.has(neighbor.id) && (gameState.stock[requestedProduct.id] || 0) > 0 && Math.random() < thiefChance;

  // Decide fiado up front so we can preload the exact voice line while walking
  const fiadoMult = eventPhase === 'ACTIVE' && currentEvent ? currentEvent.fiadoMultiplier : 1.0;
  const stockNow = gameState.stock[requestedProduct.id] || 0;
  const paybackNow = pendingPaybacks[neighbor.id] || 0;
  const willAskFiado = !isThief && stockNow > 0 && paybackNow <= 0 && Math.random() < neighbor.fiadoChance * fiadoMult;

  activeVecino = {
    mesh,
    neighbor,
    product: requestedProduct,
    walkTime: 0,
    isFiado: willAskFiado,
    isThief,
    sneakTimer: 4.5,
    stolenQty: 0,
    paybackAmount: paybackNow,
    patience: 1.0,
    patienceRate,
    mood: 'calm',
    preloadedOrder: null,
    preloadedThanks: null,
  };

  // Pre-fetch the exact opening line while neighbor walks up to the window
  const { level } = getShopGrowthInfo(gameState);
  let preCat = level >= 3 && Math.random() < 0.45 ? 'shopGrown' : 'normal';
  if (stockNow <= 0) preCat = 'missingProduct';
  else if (paybackNow > 0) preCat = 'fiadoPayback';
  else if (willAskFiado) preCat = 'fiadoAsk';

  if (!isThief) {
    const preD = chooseDialogue(neighbor, preCat, requestedProduct);
    activeVecino.preloadedOrder = preD;
    preloadVoice(preD.text, neighbor.id);
    if (!willAskFiado && stockNow > 0) {
      const preThanks = chooseDialogue(neighbor, 'thanks', requestedProduct);
      activeVecino.preloadedThanks = preThanks;
      preloadVoice(preThanks.text, neighbor.id);
      const preImp = chooseDialogue(neighbor, 'impatient', requestedProduct);
      activeVecino.preloadedImpatient = preImp;
      preloadVoice(preImp.text, neighbor.id);
    }
  }

  vecinoState = 'ARRIVING';
  speechBubble.classList.add('hidden');
  fiadoActionsEl.classList.add('hidden');
  thiefActionsEl.classList.add('hidden');
}

function setVecinoMood(v, mood) {
  if (!v || v.mood === mood) return;
  v.mood = mood;
  const { head } = v.mesh.userData.parts;
  const faceMats = v.mesh.userData.faceMats;
  if (head && faceMats && faceMats[mood]) {
    if (head.userData.facePatch) {
      head.userData.facePatch.material = faceMats[mood];
    } else if (Array.isArray(head.material)) {
      head.material[4] = faceMats[mood];
    }
  }
}

function updatePatienceVisual(v) {
  const pat = v.mesh.userData.patience;
  if (!pat) return;
  const show = vecinoState === 'ORDERING' || vecinoState === 'FIADO_WAIT';
  pat.group.visible = show;
  if (!show) return;

  const p = Math.max(0.02, v.patience);
  pat.fill.scale.x = p;
  pat.fill.position.x = -(1 - p) * 0.21;

  if (v.patience >= 0.6) {
    pat.mat.color.setHex(0x4be374);
  } else if (v.patience >= 0.25) {
    pat.mat.color.setHex(0xf5c542);
  } else {
    pat.mat.color.setHex(0xe83b3b);
  }
}

function startNeighborOrder() {
  const { neighbor, product, paybackAmount, isThief } = activeVecino;
  const stock = gameState.stock[product.id] || 0;
  const { level } = getShopGrowthInfo(gameState);

  if (isThief && stock > 0) {
    vecinoState = 'SNEAKING';
    activeVecino.sneakTimer = 4.6;
    const dogBark = gameState.upgrades.includes('perro_guardian') ? ' ¡GUAU! ¡El perro te avisa!' : '';
    showSpeech(neighbor, '*mira a los lados y se agacha disimuladamente*', false, true);
    hintTextEl.textContent = `¡Cuidado! Parece que quiere robar ${product.name}. ¡Grita (G) o atrápalos!${dogBark}`;
    if (gameState.upgrades.includes('perro_guardian')) playBarkSound();
    return;
  }
  playArriveSound();

  if (paybackAmount > 0) {
    // Neighbor returns to pay double their fiado!
    gameState.pesos += paybackAmount;
    delete pendingPaybacks[neighbor.id];
    gameState.fiadoTrusted[neighbor.id] = (gameState.fiadoTrusted[neighbor.id] || 0) + 1;
    playCoinSound();
    triggerFloatingGain(`+$${paybackAmount} (Fiado)`, '#ffd859');
    saveGameState(gameState);
    updateHUD();

    if (stock <= 0) {
      const d = chooseDialogue(neighbor, 'missingProduct', product);
      showSpeech(neighbor, d.text, false, false, d.voiceKey);
      vecinoState = 'LEAVING';
      stateTimer = 1.8;
      return;
    }

    const d = activeVecino.preloadedOrder || chooseDialogue(neighbor, 'fiadoPayback', product);
    showSpeech(neighbor, d.text, false, false, d.voiceKey);
    vecinoState = 'ORDERING';
    sobrinoTimer = SOBRINO_INTERVAL_SEC;
    return;
  }

  if (stock <= 0) {
    const d = activeVecino.preloadedOrder || chooseDialogue(neighbor, 'missingProduct', product);
    showSpeech(neighbor, d.text, false, false, d.voiceKey);
    vecinoState = 'LEAVING';
    stateTimer = 1.9;
    hintTextEl.textContent = `¡Se acabó ${product.name}! Abre "Surtir y mejoras" para resurtir.`;
    return;
  }

  if (activeVecino.isFiado) {
    const d = activeVecino.preloadedOrder || chooseDialogue(neighbor, 'fiadoAsk', product);
    showSpeech(neighbor, d.text, true, false, d.voiceKey);
    vecinoState = 'FIADO_WAIT';
    hintTextEl.textContent = `${neighbor.name} pide fiado (${product.name}). ¿Aceptas o rechazas?`;
    return;
  }

  const mem = getMemory(neighbor.id);
  let category = level >= 3 && Math.random() < 0.45 ? 'shopGrown' : 'normal';
  if (mem.refusedFiado > 0 && neighbor.fiadoReaction !== 'understanding' && Math.random() < 0.5) {
    category = 'rememberRefused';
  } else if (mem.served >= 3 && Math.random() < 0.4) {
    category = 'rememberGood';
  }
  const d = activeVecino.preloadedOrder || chooseDialogue(neighbor, category, product);
  showSpeech(neighbor, d.text, false, false, d.voiceKey);
  vecinoState = 'ORDERING';
  sobrinoTimer = SOBRINO_INTERVAL_SEC;
  hintTextEl.textContent = `Pide ${product.name} ($${product.price}) • Tócalo en el mostrador`;
}

function completeSale(prod, bySobrino = false, taskBonus = 0, taskLabel = '') {
  clearCounterTask();
  const isFast = !bySobrino && activeVecino.patience >= 0.65;
  const isLiked = activeVecino.neighbor.likes?.includes(prod.id);
  const baseEffPrice = getProductEffectivePrice(prod, gameState);
  const tipBase = isFast ? Math.max(2, Math.round(baseEffPrice * 0.25)) : 0;
  const tipUpgrade = (gameState.upgrades.includes('pintura') || gameState.ornaments.includes('ventilador')) && tipBase > 0 ? tipBase + 1 : tipBase;
  const tipMult = eventPhase === 'ACTIVE' && currentEvent ? currentEvent.tipMultiplier : 1.0;
  const tip = Math.round(tipUpgrade * tipMult) + (isLiked ? 1 : 0);
  const isColdDrink = prod.id === 'refrescos' || prod.id === 'hielo' || prod.id === 'micheladas';
  const isGondolaItem = ['papitas', 'pan_dulce', 'jabon', 'veladoras', 'tortillas', 'huevo'].includes(prod.id);
  const isBlackoutNow = eventPhase === 'ACTIVE' && currentEvent?.id === 'apagon';
  const refriBonus = !isBlackoutNow && isColdDrink && gameState.upgrades.includes('refri') ? Math.round(baseEffPrice * 0.3) : 0;
  const gondolaBonus = isGondolaItem && gameState.upgrades.includes('pasillo_gondolas') ? Math.round(baseEffPrice * 0.25) : 0;
  const gatoBonus = gameState.ornaments.includes('gato') ? 2 : 0;
  const earned = baseEffPrice + refriBonus + gondolaBonus + tip + gatoBonus + taskBonus;

  const mem = getMemory(activeVecino.neighbor.id);
  mem.served += 1;

  gameState.stock[prod.id] -= 1;
  gameState.pesos += earned;
  gameState.despachados += 1;
  gameState.reputation = Math.min(100, (gameState.reputation ?? 50) + (isFast ? 2 : 1));
  saveGameState(gameState);
  updateHUD();

  playCoinSound();
  if (productMeshes[prod.id]) {
    spawnCoinBurst(productMeshes[prod.id].position);
  }
  const floatTxt = taskLabel
    ? `${taskLabel} +$${earned}`
    : (tip > 0 ? `+$${baseEffPrice + refriBonus + gondolaBonus} (+$${tip} propina)` : `+$${earned}`);
  triggerFloatingGain(floatTxt);
  bounceProductId = prod.id;
  bounceTimer = 1;

  if (activeVecino.mesh.userData.patience) {
    activeVecino.mesh.userData.patience.group.visible = false;
  }

  const thanksCat = isLiked && Math.random() < 0.25 ? 'favoriteProduct' : 'thanks';
  const thanksD = thanksCat === 'thanks' && activeVecino.preloadedThanks
    ? activeVecino.preloadedThanks
    : chooseDialogue(activeVecino.neighbor, thanksCat, prod);
  showSpeech(activeVecino.neighbor, thanksD.text, false, false, thanksD.voiceKey);
  vecinoState = 'LEAVING';
  stateTimer = 0.85;
  hintTextEl.textContent = tip > 0 ? '¡Atendido rápido! +Propina y +Reputación.' : '¡Despachado! Esperando al siguiente vecino...';
}

function startCounterTask(prod) {
  counterTaskUi.classList.remove('hidden');
  taskScaleWrap.classList.add('hidden');
  taskPrepWrap.classList.add('hidden');
  taskKeypadWrap.classList.add('hidden');

  if (prod.id === 'tortillas' || prod.id === 'huevo') {
    activeCounterTask = { type: 'scale', product: prod, weight: 0 };
    setScaleWeight(0);
    taskScaleWrap.classList.remove('hidden');
    counterTaskLabel.textContent = `Báscula: 0g / 1000g (toca la báscula o el botón)`;
  } else if (prod.id === 'elotes' || prod.id === 'micheladas') {
    activeCounterTask = { type: 'prep', product: prod, progress: 0 };
    prepFill.style.width = '0%';
    taskPrepWrap.classList.remove('hidden');
    counterTaskLabel.textContent = prod.id === 'elotes'
      ? 'Frota/toca el elote para prepararlo (0%)'
      : 'Frota/toca el vaso para escarcharlo (0%)';
  } else if (prod.id === 'recargas') {
    const code = String(Math.floor(1000 + Math.random() * 9000));
    activeCounterTask = { type: 'keypad', product: prod, code, entered: '' };
    taskKeypadWrap.classList.remove('hidden');
    counterTaskLabel.textContent = `Teclea el código: ${code} ( )`;
    taskKeypadWrap.innerHTML = '';
    for (let d = 0; d <= 9; d++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'retro-btn';
      btn.textContent = String(d);
      btn.addEventListener('click', () => {
        if (!activeCounterTask || activeCounterTask.type !== 'keypad') return;
        activeCounterTask.entered += String(d);
        const cur = activeCounterTask.entered;
        counterTaskLabel.textContent = `Teclea el código: ${activeCounterTask.code} (${cur})`;
        if (!activeCounterTask.code.startsWith(cur)) {
          playBuzzSound();
          activeCounterTask.entered = '';
          counterTaskLabel.textContent = `¡Número mal! Código: ${activeCounterTask.code}`;
        } else if (cur === activeCounterTask.code) {
          completeSale(activeCounterTask.product, false, 4, '¡Recarga!');
        }
      });
      taskKeypadWrap.appendChild(btn);
    }
  }
}

function advanceScaleTask() {
  if (!activeCounterTask || activeCounterTask.type !== 'scale') return;
  activeCounterTask.weight += 250;
  setScaleWeight(activeCounterTask.weight);
  playArriveSound();
  if (activeCounterTask.weight >= 1000) {
    completeSale(activeCounterTask.product, false, 3, '¡1 kg exacto!');
  } else {
    counterTaskLabel.textContent = `Báscula: ${activeCounterTask.weight}g / 1000g`;
  }
}

scaleAddBtn.addEventListener('click', advanceScaleTask);

function advancePrepTask(amount = 22) {
  if (!activeCounterTask || activeCounterTask.type !== 'prep') return;
  activeCounterTask.progress = Math.min(100, activeCounterTask.progress + amount);
  prepFill.style.width = `${activeCounterTask.progress}%`;
  const mesh = productMeshes[activeCounterTask.product.id];
  if (mesh) mesh.rotation.y += 0.45;
  if (activeCounterTask.progress >= 100) {
    completeSale(activeCounterTask.product, false, 5, '¡Bien preparado!');
  } else {
    counterTaskLabel.textContent = activeCounterTask.product.id === 'elotes'
      ? `Preparando elote... ${Math.round(activeCounterTask.progress)}%`
      : `Escarchando michelada... ${Math.round(activeCounterTask.progress)}%`;
  }
}

function dispatchProduct(productId, bySobrino = false) {
  if (vecinoState !== 'ORDERING' || !activeVecino) return;
  if (activeVecino.product.id !== productId) {
    activeVecino.patience = Math.max(0, activeVecino.patience - 0.28);
    playBuzzSound();
    const d = chooseDialogue(activeVecino.neighbor, 'wrongProduct', activeVecino.product);
    showSpeech(activeVecino.neighbor, d.text, false, false, d.voiceKey);
    hintTextEl.textContent = `¡Ese no es! Pidió ${activeVecino.product.name} (-paciencia).`;
    return;
  }

  const prod = activeVecino.product;
  if ((gameState.stock[prod.id] || 0) <= 0) {
    const d = chooseDialogue(activeVecino.neighbor, 'missingProduct', prod);
    showSpeech(activeVecino.neighbor, d.text, false, false, d.voiceKey);
    vecinoState = 'LEAVING';
    stateTimer = 1.5;
    return;
  }

  if (!bySobrino && ['tortillas', 'huevo', 'elotes', 'micheladas', 'recargas'].includes(prod.id)) {
    if (!activeCounterTask) {
      startCounterTask(prod);
    } else if (activeCounterTask.type === 'prep') {
      advancePrepTask(26);
    } else if (activeCounterTask.type === 'scale') {
      advanceScaleTask();
    }
    return;
  }

  completeSale(prod, bySobrino, 0, '');
}

function stopThief(method = 'catch') {
  if (!activeVecino || (vecinoState !== 'SNEAKING' && vecinoState !== 'FLEEING_THIEF')) return;
  const { neighbor, product, stolenQty } = activeVecino;
  activeVecino.mesh.scale.y = 1;

  if (stolenQty > 0) {
    gameState.stock[product.id] = (gameState.stock[product.id] || 0) + stolenQty;
    activeVecino.stolenQty = 0;
  }

  const reward = method === 'catch' ? 15 : 6;
  gameState.pesos += reward;
  gameState.reputation = Math.min(100, (gameState.reputation ?? 50) + (method === 'catch' ? 3 : 2));
  saveGameState(gameState);
  updateHUD();
  playCoinSound();
  triggerFloatingGain(method === 'catch' ? `¡Atrapado! +$${reward}` : `¡Espantado! +$${reward}`, '#4be374');

  showSpeech(neighbor, method === 'catch' ? '¡Perdón, ya no lo vuelvo a hacer!' : '¡Ya me voy, no grites!', false, false);
  vecinoState = 'LEAVING';
  stateTimer = 0.8;
  hintTextEl.textContent = method === 'catch'
    ? `¡Atrapaste al ladrón! Recuperaste todo y ganaste +$${reward}.`
    : `¡Gritaste a tiempo! El ladrón salió corriendo (+$${reward}).`;
}

yellThiefBtn.addEventListener('click', () => stopThief('yell'));
catchThiefBtn.addEventListener('click', () => stopThief('catch'));

fiadoYesBtn.addEventListener('click', () => {
  if (vecinoState !== 'FIADO_WAIT' || !activeVecino) return;
  const { neighbor, product } = activeVecino;
  if ((gameState.stock[product.id] || 0) > 0) {
    gameState.stock[product.id] -= 1;
    gameState.despachados += 1;
    const paybackBonus = (gameState.upgrades.includes('altar_pro') ? 0.15 : 0)
      + (gameState.ornaments.includes('altar_interior') ? 0.1 : 0);
    if (Math.random() < Math.min(0.98, neighbor.paybackChance + paybackBonus)) {
      pendingPaybacks[neighbor.id] = product.price * 2;
    } else {
      gameState.fiadoBurned[neighbor.id] = (gameState.fiadoBurned[neighbor.id] || 0) + 1;
    }
    saveGameState(gameState);
    updateHUD();
  }
  const d = chooseDialogue(neighbor, 'fiadoAccepted', product);
  showSpeech(neighbor, d.text, false, false, d.voiceKey);
  vecinoState = 'LEAVING';
  stateTimer = 1.1;
});

fiadoNoBtn.addEventListener('click', () => {
  if (vecinoState !== 'FIADO_WAIT' || !activeVecino) return;
  const { neighbor, product } = activeVecino;
  const mem = getMemory(neighbor.id);
  mem.refusedFiado += 1;

  if (neighbor.fiadoReaction === 'angry') {
    setVecinoMood(activeVecino, 'angry');
    mem.banVisits = 2;
    gameState.reputation = Math.max(0, (gameState.reputation ?? 50) - 4);
    playBuzzSound();
    hintTextEl.textContent = `${neighbor.name} se enojó y dejará de venir un rato (-4% Rep).`;
  } else if (neighbor.fiadoReaction === 'gossip') {
    setVecinoMood(activeVecino, 'impatient');
    gameState.reputation = Math.max(0, (gameState.reputation ?? 50) - 5);
    playBuzzSound();
    hintTextEl.textContent = `${neighbor.name} fue a echar chisme en la cuadra (-5% Rep).`;
  } else {
    hintTextEl.textContent = `${neighbor.name} entendió que no puedes fiar.`;
  }

  saveGameState(gameState);
  updateHUD();
  if (activeVecino.mesh.userData.patience) {
    activeVecino.mesh.userData.patience.group.visible = false;
  }
  const d = chooseDialogue(neighbor, 'fiadoRejected', product);
  showSpeech(neighbor, d.text, false, false, d.voiceKey);
  vecinoState = 'LEAVING';
  stateTimer = 1.2;
});

// Pointer Lock ONLY in Street / Interior mode; Counter mode uses classic drag-to-look & direct click
const raycaster = new THREE.Raycaster();
const pointerNdc = new THREE.Vector2();

let isDragLooking = false;
let lastPtrX = 0;
let lastPtrY = 0;
let totalDragDist = 0;

function raycastAndDispatch(ndcX, ndcY) {
  pointerNdc.set(ndcX, ndcY);
  raycaster.setFromCamera(pointerNdc, camera);

  // Interactive Rogue Dog during perro_suelto
  if (eventPhase === 'ACTIVE' && currentEvent?.id === 'perro_suelto' && !rogueDogCaught && rogueDog.visible) {
    const dHits = raycaster.intersectObject(rogueDog, true);
    if (dHits.length > 0) {
      catchRogueDog();
      return true;
    }
  }

  // Interactive Piñata during Posada
  if (eventPhase === 'ACTIVE' && currentEvent?.id === 'posada' && !eventActionDone && pinataGroup.visible) {
    const pHits = raycaster.intersectObject(pinataGroup, true);
    if (pHits.length > 0) {
      eventActionBtn.click();
      return true;
    }
  }

  // Allow clicking/tapping a sneaking or fleeing thief anywhere (counter or street)
  if (activeVecino && (vecinoState === 'SNEAKING' || vecinoState === 'FLEEING_THIEF')) {
    const thiefHits = raycaster.intersectObject(activeVecino.mesh, true);
    if (thiefHits.length > 0) {
      stopThief('catch');
      return true;
    }
  }

  // Interactive 3D Maquinita unjam
  if (maquinitaJammed && maquinitaGroup.visible) {
    const mHits = raycaster.intersectObject(maquinitaGroup, true);
    if (mHits.length > 0) {
      maquinitaJammed = false;
      gameState.pesos += 18;
      saveGameState(gameState);
      updateHUD();
      playCoinSound();
      spawnCoinBurst(maquinitaGroup.position);
      triggerFloatingGain('¡Maquinita! +$18', '#ffd859');
      hintTextEl.textContent = '¡Destrabaste la maquinita! Cayeron +$18 en monedas.';
      return true;
    }
  }

  // Interactive 3D Altar relight candles
  if (altarCandlesOut && altar.visible) {
    const aHits = raycaster.intersectObject(altar, true);
    if (aHits.length > 0) {
      altarCandlesOut = false;
      setAltarCandlesLit(true);
      gameState.pesos += 6;
      gameState.reputation = Math.min(100, (gameState.reputation ?? 50) + 2);
      saveGameState(gameState);
      updateHUD();
      playCoinSound();
      triggerFloatingGain('¡Veladoras! +$6', '#ffd859');
      hintTextEl.textContent = '¡Prendiste las veladoras del altar! +$6 y +2% Rep.';
      return true;
    }
  }

  // Interactive 3D passing pedestrian fiado collection
  const pendingKeys = Object.keys(pendingPaybacks);
  if (pendingKeys.length > 0) {
    const strollerMeshes = colonia.strollers.map((s) => s.mesh);
    const stHits = raycaster.intersectObjects(strollerMeshes, true);
    if (stHits.length > 0) {
      const debtKey = pendingKeys[0];
      const amount = pendingPaybacks[debtKey];
      delete pendingPaybacks[debtKey];
      gameState.pesos += amount;
      saveGameState(gameState);
      updateHUD();
      playCoinSound();
      triggerFloatingGain(`¡Cobrado! +$${amount}`, '#4be374');
      hintTextEl.textContent = `¡Le gritaste al que te debía y pasó a pagar +$${amount}!`;
      return true;
    }
  }

  if (getCameraMode() !== 'counter') {
    const shutterHits = raycaster.intersectObjects([shutterRoll, closedShutter], false);
    if (shutterHits.length > 0) {
      toggleShopOpen();
      return true;
    }
    const doorOutHits = raycaster.intersectObject(entranceFrame, true);
    if (doorOutHits.length > 0 && getCameraMode() === 'street') {
      setCameraMode('counter');
      speechBubble.classList.add('hidden');
      storePromptEl.classList.add('hidden');
      streetDpad.classList.toggle('hidden', getSeated());
      updateHintForMode();
      return true;
    }
    return false;
  }

  // In Organize Mode, select furniture/product instead of dispatching
  if (organizeMode) {
    const arrangeHits = raycaster.intersectObjects(getArrangeableObjects(), true);
    if (arrangeHits.length > 0) {
      const obj = arrangeHits[0].object;
      const aid = obj.userData.arrangeId || obj.userData.productId;
      if (aid) {
        selectedArrangeId = aid;
        orgSelectedLabel.textContent = `Seleccionado: ${aid.toUpperCase()}`;
        return true;
      }
    }
    return false;
  }

  // Check interactive ABIERTO/CERRADO sign first
  // Tap browsing visitors inside the expanded shop
  if (shopVisitors.length > 0) {
    const vMeshes = shopVisitors.map((v) => v.mesh);
    const vHits = raycaster.intersectObjects(vMeshes, true);
    if (vHits.length > 0) {
      let obj = vHits[0].object;
      while (obj && !vMeshes.includes(obj)) obj = obj.parent;
      const visitor = shopVisitors.find((v) => v.mesh === obj);
      if (visitor && !visitor.greeted) {
        visitor.greeted = true;
        gameState.pesos += 4;
        gameState.reputation = Math.min(100, (gameState.reputation ?? 50) + 1);
        saveGameState(gameState);
        updateHUD();
        playCoinSound();
        spawnCoinBurst(visitor.mesh.position);
        triggerFloatingGain('+$4 ¡Buen trato!');
        hintTextEl.textContent = `${visitor.neighbor.name}: "¡Qué padre quedó tu local ampliado!" (+$4)`;
        return true;
      }
    }
  }

  const chairHits = raycaster.intersectObject(sillaGroup, true);
  if (chairHits.length > 0) {
    toggleSit();
    return true;
  }

  // 1. Products & Scale FIRST (prefer exact visible mesh hit over invisible hitbox)
  if (activeCounterTask?.type === 'scale') {
    const sHits = raycaster.intersectObject(basculaGroup, true);
    if (sHits.length > 0) {
      advanceScaleTask();
      return true;
    }
  }

  const activeMeshes = Object.values(productMeshes).filter((m) => m.visible);
  const hits = raycaster.intersectObjects(activeMeshes, true);
  if (hits.length > 0) {
    const exactProductHit = hits.find((h) => h.object.material?.visible !== false && h.object.userData.productId);
    const chosen = exactProductHit || hits.find((h) => h.object.userData.productId);
    if (chosen) {
      dispatchProduct(chosen.object.userData.productId);
      return true;
    }
  }

  // 2. Interactive 3D door sign/frame (click door to go street <-> shop)
  const doorHits = raycaster.intersectObject(entranceFrame, true);
  if (doorHits.length > 0) {
    setCameraMode('street');
    speechBubble.classList.add('hidden');
    storePromptEl.classList.add('hidden');
    streetDpad.classList.remove('hidden');
    updateHintForMode();
    return true;
  }

  // 3. Interactive furniture inside the shop
  const furnHits = raycaster.intersectObjects([refriGroup, estantesGroup, gondolaGroup, teleGroup].filter((m) => m.visible), true);
  if (furnHits.length > 0 && !organizeMode) {
    const act = furnHits[0].object.userData.interactAction;
    if (act === 'open_shop') {
      shopPanelBtn.click();
      return true;
    }
    if (act === 'tv_channel') {
      playCoinSound();
      triggerFloatingGain('📺 ¡Cambio de canal!');
      hintTextEl.textContent = '📺 Cambiaste de canal en la tele de tu tiendita.';
      return true;
    }
  }

  // 4. Open/Close sign or closed shutter LAST (avoid closing accidentally while a customer is ordering)
  const signHits = raycaster.intersectObject(signMesh, false);
  if (signHits.length > 0 && signHits[0].object.userData.action === 'toggle_open') {
    toggleShopOpen();
    return true;
  }

  if (!gameState.shopOpen) {
    const closedHits = raycaster.intersectObject(closedShutter, false);
    if (closedHits.length > 0) {
      toggleShopOpen();
      return true;
    }
  }
  return false;
}

document.addEventListener('pointerlockchange', () => {
  const locked = document.pointerLockElement === canvas;
  crosshairEl.classList.toggle('hidden', !locked);
  updateHintForMode();
});

// Desktop: capture mouse when walking (inside shop or street) & interact with crosshair
canvas.addEventListener('click', (e) => {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (shopDialog.open || minigameDialog.open || shortcutsDialog.open || organizeMode) return;
  if (getCameraMode() === 'counter' && getSeated()) return;

  if (document.pointerLockElement === canvas) {
    raycastAndDispatch(0, 0);
  } else if (canvas.requestPointerLock) {
    canvas.requestPointerLock();
  }
});

// Desktop: free mouse-look when pointer is locked
document.addEventListener('mousemove', (e) => {
  if (document.pointerLockElement !== canvas) return;
  if (getCameraMode() === 'counter' && getSeated()) return;
  setLookDelta(-e.movementX * 0.0026, -e.movementY * 0.0022);
});

function getCanvasNdc(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  if (document.body.classList.contains('force-landscape')) {
    return {
      nx: ((clientY - rect.top) / rect.height) * 2 - 1,
      ny: ((clientX - rect.left) / rect.width) * 2 - 1,
    };
  }
  return {
    nx: ((clientX - rect.left) / rect.width) * 2 - 1,
    ny: -((clientY - rect.top) / rect.height) * 2 + 1,
  };
}

// Counter mode (mouse & touch) + Street touch + Organize Mode 3D dragging
canvas.addEventListener('pointerdown', (e) => {
  if (document.pointerLockElement === canvas) return;
  if (organizeMode && getCameraMode() === 'counter') {
    const { nx, ny } = getCanvasNdc(e.clientX, e.clientY);
    pointerNdc.set(nx, ny);
    raycaster.setFromCamera(pointerNdc, camera);
    const arrangeHits = raycaster.intersectObjects(getArrangeableObjects(), true);
    if (arrangeHits.length > 0) {
      // Prefer exact visible mesh hit (not invisible wide hitboxes) if multiple overlap
      const exactHit = arrangeHits.find((h) => h.object.visible) || arrangeHits[0];
      const obj = exactHit.object;
      const aid = obj.userData.arrangeId || obj.userData.productId;
      if (aid) {
        selectedArrangeId = aid;
        draggingArrangeId = aid;
        const entry = getLayoutEntry(aid);
        const hit = getPointerPlaneHit(nx, ny, entry.y ?? 0.97);
        dragOffsetX = hit ? entry.x - hit.x : 0;
        dragOffsetZ = hit ? entry.z - hit.z : 0;
        orgSelectedLabel.textContent = aid.toUpperCase();
        canvas.setPointerCapture(e.pointerId);
        return;
      }
    }
  }

  isDragLooking = true;
  lastPtrX = e.clientX;
  lastPtrY = e.clientY;
  totalDragDist = 0;
  canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener('pointermove', (e) => {
  if (activeCounterTask?.type === 'prep' && getCameraMode() === 'counter' && e.buttons > 0) {
    const { nx, ny } = getCanvasNdc(e.clientX, e.clientY);
    pointerNdc.set(nx, ny);
    raycaster.setFromCamera(pointerNdc, camera);
    const pMesh = productMeshes[activeCounterTask.product.id];
    if (pMesh && raycaster.intersectObject(pMesh, true).length > 0) {
      advancePrepTask(4.5);
      return;
    }
  }

  if (draggingArrangeId && organizeMode) {
    const { nx, ny } = getCanvasNdc(e.clientX, e.clientY);
    const entry = getLayoutEntry(draggingArrangeId);
    const hit = getOrganizeSurfaceHit(nx, ny, draggingArrangeId);
    if (hit) {
      const targetX = hit.x + (hit.y === entry.y ? dragOffsetX : 0);
      const targetZ = hit.z + (hit.y === entry.y ? dragOffsetZ : 0);
      const check = isValidShopPlacement(draggingArrangeId, targetX, targetZ);
      if (check.ok) {
        entry.x = Number(targetX.toFixed(2));
        entry.y = Number(hit.y.toFixed(2));
        entry.z = Number(targetZ.toFixed(2));
        updateHUD();
      } else {
        orgSelectedLabel.textContent = '¡No tapes ahí!';
      }
    }
    return;
  }

  if (!isDragLooking || document.pointerLockElement === canvas) return;
  const rawDx = e.clientX - lastPtrX;
  const rawDy = e.clientY - lastPtrY;
  totalDragDist += Math.hypot(rawDx, rawDy);
  lastPtrX = e.clientX;
  lastPtrY = e.clientY;
  if (document.body.classList.contains('force-landscape')) {
    setLookDelta(rawDy * 0.0042, -rawDx * 0.003);
  } else {
    setLookDelta(rawDx * 0.0042, rawDy * 0.003);
  }
});

canvas.addEventListener('pointerup', (e) => {
  if (draggingArrangeId) {
    draggingArrangeId = null;
    if (canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    saveGameState(gameState);
    orgSelectedLabel.textContent = selectedArrangeId.toUpperCase();
    return;
  }

  if (!isDragLooking) return;
  isDragLooking = false;
  if (canvas.hasPointerCapture(e.pointerId)) {
    canvas.releasePointerCapture(e.pointerId);
  }

  if (totalDragDist < 10) {
    const { nx, ny } = getCanvasNdc(e.clientX, e.clientY);
    raycastAndDispatch(nx, ny);
  }
});

updateHintForMode();

// Keyboard & D-pad controls
const keys = new Set();
window.addEventListener('keydown', (e) => {
  if (inStartMenu) return;
  if (e.code === 'KeyT') {
    if (shopDialog.open) closeShopBtn.click();
    else shopPanelBtn.click();
    return;
  }
  if (shopDialog.open || minigameDialog.open || (shortcutsDialog.open && e.code !== 'KeyH' && e.code !== 'F1')) return;
  keys.add(e.code);
  if (e.code === 'KeyG' && (vecinoState === 'SNEAKING' || vecinoState === 'FLEEING_THIEF')) {
    stopThief('yell');
  } else if ((e.code === 'Space' || e.code === 'Enter') && vecinoState === 'ORDERING' && activeVecino) {
    dispatchProduct(activeVecino.product.id);
  } else if (e.code === 'KeyE') {
    if (getCameraMode() === 'counter') toggleSit();
    else if (getCameraMode() === 'street' && getNearbyStore()) enterStoreBtn.click();
    else if (getCameraMode() === 'interior') exitStoreBtn.click();
  } else if (e.code === 'KeyO') {
    toggleShopOpen();
  } else if (e.code === 'KeyM') {
    setOrganizeMode(!organizeMode);
  } else if (e.code === 'KeyR' && organizeMode && selectedArrangeId) {
    orgRotateBtn.click();
  } else if ((e.code === 'Digit1' || e.code === 'Numpad1') && vecinoState === 'FIADO_WAIT') {
    fiadoYesBtn.click();
  } else if ((e.code === 'Digit2' || e.code === 'Numpad2') && vecinoState === 'FIADO_WAIT') {
    fiadoNoBtn.click();
  } else if (e.code === 'KeyH' || e.code === 'F1') {
    e.preventDefault();
    if (shortcutsDialog.open) shortcutsDialog.close();
    else shortcutsBtn.click();
  }
});
window.addEventListener('keyup', (e) => keys.delete(e.code));

const dpadActive = new Set();
streetDpad.querySelectorAll('.dpad-btn').forEach((btn) => {
  const dir = btn.dataset.move;
  btn.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    dpadActive.add(dir);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => {
    btn.addEventListener(ev, () => dpadActive.delete(dir));
  });
});

function updateVecino(dt, elapsed) {
  const { share } = getShopGrowthInfo(gameState);

  if (!activeVecino) {
    if (!gameState.shopOpen || inStartMenu) return;
    stateTimer -= dt;
    if (stateTimer <= 0) spawnNextVecino();
    return;
  }

  const { mesh } = activeVecino;
  const { leftLeg, rightLeg, leftArm, rightArm, head } = mesh.userData.parts;

  if (vecinoState === 'ARRIVING') {
    activeVecino.walkTime += dt * 7;
    const targetX = -0.1;
    const targetZ = -0.72;

    if (mesh.position.x > targetX + 0.05) {
      const speedMult = (gameState.upgrades.includes('rotulo') ? 1.2 : 1.0)
        * (eventPhase === 'ACTIVE' && currentEvent ? currentEvent.spawnMultiplier : 1.0);
      mesh.position.x -= dt * (1.4 + share * 0.5) * speedMult;
      mesh.rotation.y = -Math.PI / 2;
    } else if (mesh.position.z < targetZ - 0.04) {
      mesh.position.z += dt * 1.15;
      mesh.rotation.y = 0;
    } else {
      mesh.position.set(targetX, 0.05, targetZ);
      mesh.rotation.y = 0;
      startNeighborOrder();
    }

    const swing = Math.sin(activeVecino.walkTime) * 0.45;
    leftLeg.rotation.x = swing;
    rightLeg.rotation.x = -swing;
    leftArm.rotation.x = -swing * 0.7;
    rightArm.rotation.x = swing * 0.7;
    mesh.position.y = 0.05 + Math.abs(Math.sin(activeVecino.walkTime)) * 0.025;
  } else if (vecinoState === 'SNEAKING') {
    // Thief clues: crouching & looking side to side
    mesh.scale.y = 0.78;
    head.rotation.y = Math.sin(elapsed * 9.5) * 0.55;
    leftArm.rotation.x = -0.35;
    rightArm.rotation.x = -0.35;

    activeVecino.sneakTimer -= dt;
    if (activeVecino.sneakTimer <= 0) {
      mesh.scale.y = 1;
      const qty = Math.min(2, gameState.stock[activeVecino.product.id] || 0);
      if (qty > 0) {
        gameState.stock[activeVecino.product.id] -= qty;
        activeVecino.stolenQty = qty;
        saveGameState(gameState);
        updateHUD();
      }
      playAlarmSound();
      vecinoState = 'FLEEING_THIEF';
      showSpeech(activeVecino.neighbor, '¡Jaja, ahí nos vemos!', false, true);
      hintTextEl.textContent = `¡Se robó ${qty} ${activeVecino.product.name}! ¡Sal a la calle y persíguelo o grita (G)!`;
    }
  } else if (vecinoState === 'FLEEING_THIEF') {
    const camSpeed = gameState.upgrades.includes('camaras') ? 1.55 : 2.35;
    activeVecino.walkTime += dt * 11;
    mesh.position.x -= dt * camSpeed;
    mesh.rotation.y = -Math.PI / 2;

    const swing = Math.sin(activeVecino.walkTime) * 0.65;
    leftLeg.rotation.x = swing;
    rightLeg.rotation.x = -swing;
    leftArm.rotation.x = -swing * 0.8;
    rightArm.rotation.x = swing * 0.8;

    // Chase catch in street mode
    if (getCameraMode() === 'street') {
      const sPos = getStreetPos();
      if (Math.hypot(sPos.x - mesh.position.x, sPos.z - mesh.position.z) < 2.1) {
        stopThief('catch');
        return;
      }
    }

    if (mesh.position.x < -16) {
      gameState.reputation = Math.max(0, (gameState.reputation ?? 50) - 3);
      saveGameState(gameState);
      updateHUD();
      exteriorRoot.remove(mesh);
      activeVecino = null;
      vecinoState = 'SPAWNING';
      stateTimer = 1.0;
      speechBubble.classList.add('hidden');
      thiefActionsEl.classList.add('hidden');
      hintTextEl.textContent = 'El ladrón escapó con la mercancía (-3% Rep).';
    }
  } else if (vecinoState === 'ORDERING' || vecinoState === 'FIADO_WAIT') {
    leftLeg.rotation.x *= 0.85;
    rightLeg.rotation.x *= 0.85;
    leftArm.rotation.x = activeVecino.mood === 'angry' ? -0.45 : leftArm.rotation.x * 0.85;
    rightArm.rotation.x = activeVecino.mood === 'angry' ? -0.45 + Math.sin(elapsed * 8) * 0.1 : -0.25 + Math.sin(elapsed * 3) * 0.06;
    head.rotation.y = Math.sin(elapsed * 1.8) * 0.08;
    mesh.position.y = 0.05;

    // Patience countdown & mood transitions
    activeVecino.patience = Math.max(0, activeVecino.patience - dt * activeVecino.patienceRate);
    updatePatienceVisual(activeVecino);

    if (activeVecino.patience <= 0) {
      clearCounterTask();
      setVecinoMood(activeVecino, 'angry');
      if (mesh.userData.patience) mesh.userData.patience.group.visible = false;
      gameState.reputation = Math.max(0, (gameState.reputation ?? 50) - 6);
      saveGameState(gameState);
      updateHUD();
      playBuzzSound();
      const leaveD = chooseDialogue(activeVecino.neighbor, 'angryLeave', activeVecino.product);
      showSpeech(activeVecino.neighbor, leaveD.text, false, false, leaveD.voiceKey);
      hintTextEl.textContent = `¡${activeVecino.neighbor.name} se fue enojado! Bajó tu reputación.`;
      vecinoState = 'LEAVING';
      stateTimer = 1.0;
      return;
    }

    if (activeVecino.patience < 0.25 && activeVecino.mood !== 'angry') {
      setVecinoMood(activeVecino, 'angry');
      if (vecinoState === 'ORDERING' && !isVoicePlaying()) {
        const d = chooseDialogue(activeVecino.neighbor, 'angry', activeVecino.product);
        showSpeech(activeVecino.neighbor, d.text, false, false, d.voiceKey);
      }
    } else if (activeVecino.patience < 0.6 && activeVecino.patience >= 0.25 && activeVecino.mood === 'calm') {
      setVecinoMood(activeVecino, 'impatient');
      if (vecinoState === 'ORDERING' && !isVoicePlaying()) {
        const d = activeVecino.preloadedImpatient || chooseDialogue(activeVecino.neighbor, 'impatient', activeVecino.product);
        showSpeech(activeVecino.neighbor, d.text, false, false, d.voiceKey);
      }
    }

    // Sobrino auto-dispatch (disabled during Apagón: sin caja)
    const isBlackout = eventPhase === 'ACTIVE' && currentEvent?.id === 'apagon';
    if (vecinoState === 'ORDERING' && gameState.sobrinoHired && !isBlackout) {
      sobrinoTimer -= dt;
      if (sobrinoTimer <= 0) {
        dispatchProduct(activeVecino.product.id, true);
      }
    }
  } else if (vecinoState === 'LEAVING') {
    stateTimer -= dt;
    if (stateTimer > 0) {
      leftArm.rotation.x *= 0.85;
      rightArm.rotation.x *= 0.85;
      return;
    }
    speechBubble.classList.add('hidden');
    fiadoActionsEl.classList.add('hidden');
    activeVecino.walkTime += dt * 7.5;

    if (mesh.position.z > -1.15) {
      mesh.position.z -= dt * 1.15;
      mesh.rotation.y = Math.PI;
    } else {
      mesh.position.x -= dt * 1.6;
      mesh.rotation.y = -Math.PI / 2;
    }

    const swing = Math.sin(activeVecino.walkTime) * 0.45;
    leftLeg.rotation.x = swing;
    rightLeg.rotation.x = -swing;
    leftArm.rotation.x = -swing * 0.7;
    rightArm.rotation.x = swing * 0.7;

    if (mesh.position.x < -4.0) {
      exteriorRoot.remove(mesh);
      activeVecino = null;
      vecinoState = 'SPAWNING';
      // Faster spawn as shop steals customers from competitors
      stateTimer = Math.max(0.3, 1.3 - share * 0.9);
    }
  }
}

const clock = new THREE.Clock();
let maquinitaTimer = 6.0;
let maquinitaJamTimer = 24.0;
let maquinitaJammed = false;
let altarBlowTimer = 36.0;
let altarCandlesOut = false;

const shopVisitors = [];
let visitorSpawnTimer = 2.5;

function getShopBrowseTargets() {
  const targets = [
    { x: -0.65, z: 3.1, lookAtX: -1.5, lookAtZ: 3.1, label: 'estantes' },
    { x: 0.4, z: 4.1, lookAtX: 0.4, lookAtZ: 4.9, label: 'fondo' },
  ];
  if (gameState.upgrades.includes('refri')) {
    targets.push({ x: 1.05, z: 2.1, lookAtX: 1.5, lookAtZ: 2.1, label: 'refri' });
  }
  if (gameState.upgrades.includes('pasillo_gondolas')) {
    targets.push(
      { x: 0.68, z: 3.65, lookAtX: 0, lookAtZ: 3.65, label: 'góndola' },
      { x: -0.68, z: 3.65, lookAtX: 0, lookAtZ: 3.65, label: 'góndola' }
    );
  }
  if (gameState.upgrades.includes('tele_tienda')) {
    targets.push({ x: 0.85, z: 1.95, lookAtX: 1.42, lookAtZ: 1.45, label: 'tele' });
  }
  return targets;
}

function stepVisitorToward(visitor, tx, tz, speed, dt) {
  const dx = tx - visitor.mesh.position.x;
  const dz = tz - visitor.mesh.position.z;
  const dist = Math.hypot(dx, dz);
  if (dist < 0.08) {
    visitor.mesh.position.x = tx;
    visitor.mesh.position.z = tz;
    return true;
  }
  const step = Math.min(dist, speed * dt);
  visitor.mesh.position.x += (dx / dist) * step;
  visitor.mesh.position.z += (dz / dist) * step;
  visitor.mesh.rotation.y = Math.atan2(dx, dz);
  visitor.walkTime += dt * 6.5;
  const { leftLeg, rightLeg, leftArm, rightArm } = visitor.mesh.userData.parts;
  const swing = Math.sin(visitor.walkTime) * 0.42;
  leftLeg.rotation.x = swing;
  rightLeg.rotation.x = -swing;
  leftArm.rotation.x = -swing * 0.65;
  rightArm.rotation.x = swing * 0.65;
  visitor.mesh.position.y = 0.05 + Math.abs(Math.sin(visitor.walkTime)) * 0.02;
  return false;
}

function updateShopVisitors(dt, elapsed) {
  const canHostVisitors = gameState.upgrades.includes('local_ampliado') && gameState.shopOpen && !inStartMenu;

  if (canHostVisitors && shopVisitors.length < 3) {
    visitorSpawnTimer -= dt;
    if (visitorSpawnTimer <= 0) {
      visitorSpawnTimer = 5.5 + Math.random() * 4.5;
      const neighbor = NEIGHBORS[Math.floor(Math.random() * NEIGHBORS.length)];
      const mesh = createVecinoModel(neighbor.variant);
      mesh.position.set(3.5, 0.05, -1.15);
      mesh.rotation.y = -Math.PI / 2;
      if (mesh.userData.patience) mesh.userData.patience.group.visible = false;
      exteriorRoot.add(mesh);
      const targets = getShopBrowseTargets();
      const target = targets[Math.floor(Math.random() * targets.length)];
      shopVisitors.push({
        mesh,
        neighbor,
        target,
        phase: 'ENTERING_DOOR_OUT',
        browseTimer: 4.5 + Math.random() * 2.5,
        walkTime: Math.random() * 4,
        greeted: false,
      });
    }
  }

  for (let i = shopVisitors.length - 1; i >= 0; i--) {
    const v = shopVisitors[i];
    if (!canHostVisitors && (v.phase === 'ENTERING_DOOR_OUT' || v.phase === 'ENTERING_DOOR_IN' || v.phase === 'WALKING_TO_TARGET' || v.phase === 'BROWSING')) {
      v.phase = 'EXITING_DOOR_IN';
    }

    if (v.phase === 'ENTERING_DOOR_OUT') {
      if (stepVisitorToward(v, 2.02, -0.35, 1.35, dt)) v.phase = 'ENTERING_DOOR_IN';
    } else if (v.phase === 'ENTERING_DOOR_IN') {
      if (stepVisitorToward(v, 2.02, 1.35, 1.2, dt)) v.phase = 'WALKING_TO_TARGET';
    } else if (v.phase === 'WALKING_TO_TARGET') {
      if (stepVisitorToward(v, v.target.x, v.target.z, 1.1, dt)) {
        v.phase = 'BROWSING';
        const dx = v.target.lookAtX - v.mesh.position.x;
        const dz = v.target.lookAtZ - v.mesh.position.z;
        v.mesh.rotation.y = Math.atan2(dx, dz);
      }
    } else if (v.phase === 'BROWSING') {
      const { leftLeg, rightLeg, leftArm, rightArm, head } = v.mesh.userData.parts;
      leftLeg.rotation.x *= 0.85;
      rightLeg.rotation.x *= 0.85;
      leftArm.rotation.x *= 0.85;
      rightArm.rotation.x *= 0.85;
      head.rotation.y = Math.sin(elapsed * 1.6 + i) * 0.22;
      v.mesh.position.y = 0.05;
      v.browseTimer -= dt;
      if (v.browseTimer <= 0) {
        if (Math.random() < 0.5) {
          const available = PRODUCTS.filter((p) => gameState.unlocked.includes(p.id) && (gameState.stock[p.id] || 0) > 0);
          if (available.length > 0) {
            const pick = available[Math.floor(Math.random() * available.length)];
            const pickPrice = getProductEffectivePrice(pick, gameState);
            gameState.stock[pick.id] -= 1;
            gameState.pesos += pickPrice;
            gameState.despachados += 1;
            saveGameState(gameState);
            updateHUD();
            playCoinSound();
            spawnCoinBurst(v.mesh.position);
            triggerFloatingGain(`+$${pickPrice} (Local)`);
          }
        }
        v.phase = 'EXITING_DOOR_IN';
      }
    } else if (v.phase === 'EXITING_DOOR_IN') {
      if (stepVisitorToward(v, 2.02, 1.35, 1.2, dt)) v.phase = 'EXITING_DOOR_OUT';
    } else if (v.phase === 'EXITING_DOOR_OUT') {
      if (stepVisitorToward(v, 2.02, -1.15, 1.3, dt)) v.phase = 'EXITING_STREET';
    } else if (v.phase === 'EXITING_STREET') {
      if (stepVisitorToward(v, -4.2, -1.15, 1.5, dt)) {
        exteriorRoot.remove(v.mesh);
        shopVisitors.splice(i, 1);
      }
    }
  }
}

let passiveCarry = 0;
let passiveSaveTimer = 0;

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  const isBlackout = eventPhase === 'ACTIVE' && currentEvent?.id === 'apagon';
  setTeleScreen(elapsed, isBlackout);

  if (gameState.shopOpen && !isBlackout && !inStartMenu) {
    const pps = getPassiveIncomePerSec(gameState);
    if (pps > 0) {
      passiveCarry += pps * dt;
      if (passiveCarry >= 1) {
        const whole = Math.floor(passiveCarry);
        passiveCarry -= whole;
        gameState.pesos += whole;
        pesosDisplay.textContent = `$${gameState.pesos}`;
      }
      passiveSaveTimer += dt;
      if (passiveSaveTimer >= 4) {
        passiveSaveTimer = 0;
        saveGameState(gameState);
      }
    }
  }

  if (gameState.upgrades.includes('maquinita') && !isBlackout && !inStartMenu) {
    if (!maquinitaJammed) {
      maquinitaJamTimer -= dt;
      if (maquinitaJamTimer <= 0) {
        maquinitaJammed = true;
        maquinitaJamTimer = 26 + Math.random() * 14;
        hintTextEl.textContent = '¡Se atoró la maquinita afuera! Tócala para destrabar monedas (+$18).';
      }
    }
    setMaquinitaJammed(maquinitaJammed, elapsed);
  }

  if (!inStartMenu && !altarCandlesOut) {
    altarBlowTimer -= dt;
    if (altarBlowTimer <= 0) {
      altarCandlesOut = true;
      altarBlowTimer = 40 + Math.random() * 20;
      setAltarCandlesLit(false);
      hintTextEl.textContent = 'Se apagaron las veladoras del altar. ¡Toca el altar para prenderlas!';
    }
  }

  {
    let fwd = 0;
    let str = 0;
    if (keys.has('KeyW') || keys.has('ArrowUp') || dpadActive.has('forward')) fwd += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown') || dpadActive.has('backward')) fwd -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight') || dpadActive.has('right')) str += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft') || dpadActive.has('left')) str -= 1;
    if (fwd !== 0 || str !== 0) {
      const transitioned = movePlayer(fwd, str, dt);
      if (transitioned) {
        speechBubble.classList.add('hidden');
        storePromptEl.classList.add('hidden');
        streetDpad.classList.toggle('hidden', transitioned === 'counter' && getSeated());
        updateHintForMode();
      }
    }
  }

  // Highlight requested product on the counter (only when no custom layout is overriding or keep base y)
  Object.entries(productMeshes).forEach(([pid, mesh]) => {
    if (!mesh.visible) return;
    const baseY = gameState.layout[pid]?.y ?? 0.97;
    if (!organizeMode && vecinoState === 'ORDERING' && activeVecino?.product.id === pid) {
      mesh.position.y = baseY + Math.abs(Math.sin(elapsed * 4.5)) * 0.018;
    } else if (bounceProductId === pid && bounceTimer > 0) {
      bounceTimer = Math.max(0, bounceTimer - dt * 4);
      mesh.position.y = baseY + Math.sin(bounceTimer * Math.PI) * 0.06;
    } else {
      mesh.position.y = baseY;
    }
  });

  const { share } = getShopGrowthInfo(gameState);
  const activeEvId = eventPhase === 'ACTIVE' && currentEvent ? currentEvent.id : null;
  updateCamera(dt, inStartMenu, elapsed);
  const { phaseName, gameDay } = updateAtmosphere(elapsed, share, dt, activeEvId);
  if (!inStartMenu) {
    updateEventSystem(dt, gameDay);
    updateRandomBarrioEvents(dt);
  }
  if (timePhaseDisplay.textContent !== phaseName) {
    timePhaseDisplay.textContent = phaseName;
  }

  // Contextual street & store visit prompts
  const mode = getCameraMode();
  if (mode === 'street') {
    const sPos = getStreetPos();

    // Catch rogue dog during perro_suelto event
    if (activeEvId === 'perro_suelto' && !rogueDogCaught && rogueDog.visible) {
      if (Math.hypot(sPos.x - rogueDog.position.x, sPos.z - rogueDog.position.z) < 2.2) {
        catchRogueDog();
      }
    }

    // Check hidden secrets pickup
    colonia.secretsData.forEach((sec) => {
      if (!gameState.secretsFound.includes(sec.id)) {
        const dist = Math.hypot(sPos.x - sec.x, sPos.z - sec.z);
        if (dist < 1.8) {
          gameState.secretsFound.push(sec.id);
          gameState.pesos += sec.reward;
          gameState.reputation = Math.min(100, (gameState.reputation ?? 50) + 5);
          saveGameState(gameState);
          updateHUD();
          playCoinSound();
          triggerFloatingGain(`¡Secreto! +$${sec.reward}`, '#ffd859');
          hintTextEl.textContent = `¡Encontraste un secreto: ${sec.name}! (+$${sec.reward} y +5% Rep)`;
        }
      }
    });

    const nearStore = getNearbyStore();
    const nearDelivery = activeDelivery && Math.hypot(sPos.x - activeDelivery.x, sPos.z - activeDelivery.z) < 2.6;
    const nearTianguis = activeEvId === 'tianguis' && colonia.tianguisStalls.some((st) => Math.hypot(sPos.x - st.x, sPos.z - st.z) < 2.6);
    const nearVendor = nearTianguis || Math.hypot(sPos.x - colonia.ambulanteGroup.position.x, sPos.z - colonia.ambulanteGroup.position.z) < 2.5;

    if (nearStore || nearDelivery || nearVendor) {
      storePromptEl.classList.remove('hidden');
      deliverHereBtn.classList.toggle('hidden', !nearDelivery);
      if (nearDelivery) deliverHereBtn.textContent = `Entregar en ${activeDelivery.label} (+$${activeDelivery.reward})`;

      vendorBuyBtn.classList.toggle('hidden', !nearVendor);
      vendorBuyBtn.disabled = gameState.pesos < 20;

      enterStoreBtn.classList.toggle('hidden', !nearStore);
      if (nearStore) enterStoreBtn.textContent = `Entrar a ${nearStore.name}`;

      talkClerkBtn.classList.add('hidden');
      buySupplierBtn.classList.add('hidden');
      heistBodegaBtn.classList.add('hidden');
      exitStoreBtn.classList.add('hidden');
    } else {
      storePromptEl.classList.add('hidden');
    }
  } else if (mode === 'interior') {
    const activeStore = getActiveStore();
    if (activeStore) {
      storePromptEl.classList.remove('hidden');
      deliverHereBtn.classList.add('hidden');
      vendorBuyBtn.classList.add('hidden');
      enterStoreBtn.classList.add('hidden');
      talkClerkBtn.classList.remove('hidden');
      buySupplierBtn.classList.remove('hidden');
      buySupplierBtn.textContent = activeStore.offerLabel;
      buySupplierBtn.disabled = gameState.pesos < activeStore.offerCost;
      heistBodegaBtn.classList.toggle('hidden', activeStore.id !== 'bodega');
      exitStoreBtn.classList.remove('hidden');
    }
  } else {
    storePromptEl.classList.add('hidden');
  }

  updateVecino(dt, elapsed);
  updateShopVisitors(dt, elapsed);
  updateCoins(dt);

  renderer.render(scene, camera);
}

animate();
