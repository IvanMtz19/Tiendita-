import { PRODUCTS, UPGRADES, ORNAMENTS } from './data/prices.js';

export const SAVE_KEY = 'tiendita_esquina_save_v1';

export function getDefaultState() {
  const stock = {};
  PRODUCTS.forEach((p) => {
    stock[p.id] = p.unlockCost === 0 ? p.initialStock : 0;
  });

  return {
    pesos: 0,
    despachados: 0,
    unlocked: ['chicles'],
    stock,
    sobrinoHired: false,
    shopOpen: true,
    groserias: true,
    musicEnabled: true,
    voiceMode: 'system',
    brightness: 1.25,
    reputation: 50,
    upgrades: [],
    ornaments: [],
    productLevels: {},
    secretsFound: [],
    layout: {}, // itemId -> { x, y, z, ry, stored }
    npcMemory: {}, // neighborId -> { served, refusedFiado, banVisits, trust }
    fiadoTrusted: {}, // neighborId -> number of times trusted/paid
    fiadoBurned: {},  // neighborId -> number of times didn't pay
    lastDialogues: {}, // neighborId -> last dialogue string used
  };
}

export function getMaxedState(current = {}) {
  const stock = {};
  const productLevels = {};
  PRODUCTS.forEach((p) => {
    stock[p.id] = 30;
    productLevels[p.id] = 10;
  });

  return {
    ...getDefaultState(),
    pesos: 99999,
    despachados: 250,
    unlocked: PRODUCTS.map((p) => p.id),
    stock,
    productLevels,
    sobrinoHired: true,
    shopOpen: true,
    groserias: typeof current.groserias === 'boolean' ? current.groserias : true,
    musicEnabled: typeof current.musicEnabled === 'boolean' ? current.musicEnabled : true,
    voiceMode: current.voiceMode || 'system',
    brightness: typeof current.brightness === 'number' ? current.brightness : 1.25,
    reputation: 98,
    upgrades: UPGRADES.map((u) => u.id),
    ornaments: ORNAMENTS.map((o) => o.id),
    secretsFound: [],
    layout: {},
  };
}

export function loadGameState() {
  const defaults = getDefaultState();
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);

    const unlocked = Array.isArray(parsed.unlocked) && parsed.unlocked.length > 0
      ? Array.from(new Set(['chicles', ...parsed.unlocked]))
      : defaults.unlocked;

    const stock = { ...defaults.stock };
    if (parsed.stock && typeof parsed.stock === 'object') {
      PRODUCTS.forEach((p) => {
        if (typeof parsed.stock[p.id] === 'number' && parsed.stock[p.id] >= 0) {
          stock[p.id] = parsed.stock[p.id];
        }
      });
    }

    return {
      pesos: Number(parsed.pesos) || 0,
      despachados: Number(parsed.despachados) || 0,
      unlocked,
      stock,
      sobrinoHired: Boolean(parsed.sobrinoHired),
      shopOpen: typeof parsed.shopOpen === 'boolean' ? parsed.shopOpen : true,
      groserias: typeof parsed.groserias === 'boolean' ? parsed.groserias : true,
      musicEnabled: typeof parsed.musicEnabled === 'boolean' ? parsed.musicEnabled : true,
      voiceMode: ['system', 'retro', 'off'].includes(parsed.voiceMode) ? parsed.voiceMode : 'system',
      brightness: typeof parsed.brightness === 'number' ? Math.min(1.8, Math.max(0.7, parsed.brightness)) : 1.25,
      reputation: typeof parsed.reputation === 'number' ? Math.min(100, Math.max(0, parsed.reputation)) : 50,
      upgrades: Array.isArray(parsed.upgrades) ? Array.from(new Set(parsed.upgrades)) : [],
      ornaments: Array.isArray(parsed.ornaments) ? Array.from(new Set(parsed.ornaments)) : [],
      productLevels: parsed.productLevels && typeof parsed.productLevels === 'object' ? parsed.productLevels : {},
      secretsFound: Array.isArray(parsed.secretsFound) ? Array.from(new Set(parsed.secretsFound)) : [],
      layout: parsed.layout && typeof parsed.layout === 'object' ? parsed.layout : {},
      npcMemory: parsed.npcMemory && typeof parsed.npcMemory === 'object' ? parsed.npcMemory : {},
      fiadoTrusted: parsed.fiadoTrusted && typeof parsed.fiadoTrusted === 'object' ? parsed.fiadoTrusted : {},
      fiadoBurned: parsed.fiadoBurned && typeof parsed.fiadoBurned === 'object' ? parsed.fiadoBurned : {},
      lastDialogues: parsed.lastDialogues && typeof parsed.lastDialogues === 'object' ? parsed.lastDialogues : {},
    };
  } catch {
    return defaults;
  }
}

export function saveGameState(state) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function getProductEffectivePrice(prod, state) {
  const lvl = Math.max(1, Number(state.productLevels?.[prod.id]) || 1);
  const milestoneMult = Math.pow(2, Math.floor(lvl / 5));
  const linearBonus = 1 + (lvl - 1) * 0.25;
  return Math.round(prod.price * linearBonus * milestoneMult);
}

export function getProductLevelCost(prod, currentLvl = 1) {
  const base = Math.max(15, Math.round(prod.price * 3.5));
  return Math.round(base * Math.pow(1.45, Math.max(0, currentLvl - 1)));
}

export function getPassiveIncomePerSec(state) {
  let pps = 0;
  if (state.sobrinoHired) {
    pps += 0.5 + (state.unlocked?.length || 1) * 0.15;
  }
  if (state.upgrades?.includes('maquinita')) pps += 0.8;
  if (state.upgrades?.includes('local_ampliado')) pps += 0.6;
  if (state.upgrades?.includes('tele_tienda')) pps += 0.9;
  if (state.upgrades?.includes('pasillo_gondolas')) pps += 1.2;

  (state.unlocked || []).forEach((pid) => {
    const lvl = Math.max(1, Number(state.productLevels?.[pid]) || 1);
    if (lvl > 1) pps += (lvl - 1) * 0.15;
  });

  return Math.round(pps * 10) / 10;
}

export function getShopGrowthInfo(state) {
  const unlockedRatio = state.unlocked.length / PRODUCTS.length;
  const salesScore = Math.min(1, state.despachados / 80);
  const repBonus = ((state.reputation ?? 50) - 50) / 500; // -0.10 to +0.10
  const paintBonus = state.upgrades?.includes('pintura') ? 0.05 : 0;
  const expandBonus = state.upgrades?.includes('local_ampliado') ? 0.08 : 0;
  const teleBonus = state.upgrades?.includes('tele_tienda') ? 0.10 : 0;
  const calBonus = state.ornaments?.includes('calendario') ? 0.02 : 0;
  const share = Math.min(
    0.95,
    Math.max(0.08, 0.16 + unlockedRatio * 0.52 + salesScore * 0.24 + repBonus + paintBonus + expandBonus + teleBonus + calBonus)
  );
  const level = Math.max(1, Math.floor(1 + state.unlocked.length * 0.6 + state.despachados / 15));
  return { share, level };
}
