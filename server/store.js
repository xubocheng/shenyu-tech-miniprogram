const fs = require('fs');
const path = require('path');
const config = require('./config');

function ensureDirs() {
  fs.mkdirSync(path.dirname(config.STORAGE_FILE), { recursive: true });
  fs.mkdirSync(config.UPLOAD_DIR, { recursive: true });
}

function buildSeedData() {
  const brandMod = require(path.join(config.MINIPROGRAM_DATA_DIR, 'brand.js'));
  const servicesMod = require(path.join(config.MINIPROGRAM_DATA_DIR, 'services.js'));
  const productsMod = require(path.join(config.MINIPROGRAM_DATA_DIR, 'products.js'));

  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    brand: brandMod.BRAND,
    heroStats: brandMod.HERO_STATS,
    coreMoats: brandMod.CORE_MOATS,
    aboutVision: brandMod.ABOUT_VISION,
    supportedBusiness: brandMod.SUPPORTED_BUSINESS,
    partnershipInfo: brandMod.PARTNERSHIP_INFO,
    trustHighlights: brandMod.TRUST_HIGHLIGHTS,
    teamIntro: brandMod.TEAM_INTRO,
    clients: brandMod.CLIENTS,
    contact: brandMod.CONTACT,
    domains: servicesMod.DOMAINS,
    services: servicesMod.SERVICES,
    products: productsMod.PRODUCTS,
    inquiries: []
  };
}

let cache = null;

function loadDb() {
  ensureDirs();
  if (cache) return cache;
  if (!fs.existsSync(config.STORAGE_FILE)) {
    cache = buildSeedData();
    saveDb(cache);
    return cache;
  }
  const raw = fs.readFileSync(config.STORAGE_FILE, 'utf8');
  cache = JSON.parse(raw);
  return cache;
}

function saveDb(nextDb) {
  ensureDirs();
  nextDb.updatedAt = new Date().toISOString();
  const tmpFile = config.STORAGE_FILE + '.tmp';
  fs.writeFileSync(tmpFile, JSON.stringify(nextDb, null, 2), 'utf8');
  fs.renameSync(tmpFile, config.STORAGE_FILE);
  cache = nextDb;
  return cache;
}

function resetDb() {
  cache = buildSeedData();
  return saveDb(cache);
}

module.exports = {
  loadDb,
  saveDb,
  resetDb
};
