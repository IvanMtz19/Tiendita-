import { PRODUCTS } from './data/prices.js';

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
    secretsFound: [],
    layout: {}, // itemId -> { x, y, z, ry, stored }
    npcMemory: {}, // neighborId -> { served, refusedFiado, banVisits, trust }
    fiadoTrusted: {}, // neighborId -> number of times trusted/paid
    fiadoBurned: {},  // neighborId -> number of times didn't pay
    lastDialogues: {}, // neighborId -> last dialogue string used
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
