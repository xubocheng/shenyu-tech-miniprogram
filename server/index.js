const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { URL } = require('url');
const config = require('./config');
const store = require('./store');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml'
};

function signToken() {
  const payload = Buffer.from(
    JSON.stringify({ role: 'admin', exp: Date.now() + config.TOKEN_TTL_MS })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', config.TOKEN_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(authHeader) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expected = crypto
    .createHmac('sha256', config.TOKEN_SECRET)
    .update(payload)
    .digest('base64url');
  if (sig !== expected) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return data.role === 'admin' && data.exp > Date.now();
  } catch {
    return false;
  }
}

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

function sendJson(res, status, data) {
  setCors(res);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function readJsonBody(req, maxBytes = 15 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

function serveStatic(res, baseDir, relPath) {
  const safeRel = path.normalize(relPath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(baseDir, safeRel);
  if (!fullPath.startsWith(baseDir) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
    return false;
  }
  const ext = path.extname(fullPath).toLowerCase();
  setCors(res);
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(fullPath).pipe(res);
  return true;
}

function handleBase64Upload(body) {
  const { filename = 'image.png', dataUrl = '' } = body || {};
  const match = String(dataUrl).match(/^data:(image\/(png|jpeg|jpg|webp|gif));base64,(.+)$/i);
  if (!match) {
    throw new Error('仅支持 PNG / JPG / WebP / GIF 格式图片');
  }
  const subtype = match[2].toLowerCase() === 'jpeg' ? 'jpg' : match[2].toLowerCase();
  const buf = Buffer.from(match[3], 'base64');
  if (buf.length > config.MAX_UPLOAD_BYTES) {
    throw new Error('图片大小不能超过 10MB');
  }
  fs.mkdirSync(config.UPLOAD_DIR, { recursive: true });
  const safeBase = path
    .basename(filename, path.extname(filename))
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 28) || 'asset';
  const outName = `${Date.now()}-${safeBase}.${subtype}`;
  const outPath = path.join(config.UPLOAD_DIR, outName);
  fs.writeFileSync(outPath, buf);
  return {
    filename: outName,
    url: `/uploads/${outName}`,
    size: buf.length
  };
}

const server = http.createServer(async (req, res) => {
  setCors(res);
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host || '127.0.0.1'}`);
  const pathname = decodeURIComponent(parsedUrl.pathname);

  try {
    // 1. 静态资源：已上传素材 /uploads/*、小程序内置素材 /assets/*、管理后台 /admin
    if (req.method === 'GET' && pathname.startsWith('/uploads/')) {
      if (!serveStatic(res, config.UPLOAD_DIR, pathname.slice('/uploads/'.length))) {
        sendJson(res, 404, { ok: false, message: 'File not found' });
      }
      return;
    }

    if (req.method === 'GET' && pathname.startsWith('/assets/')) {
      if (!serveStatic(res, config.MINIPROGRAM_ASSETS_DIR, pathname.slice('/assets/'.length))) {
        sendJson(res, 404, { ok: false, message: 'Asset not found' });
      }
      return;
    }

    if (req.method === 'GET' && (pathname === '/' || pathname === '/admin' || pathname === '/admin/')) {
      if (!serveStatic(res, config.ADMIN_DIR, 'index.html')) {
        sendJson(res, 404, { ok: false, message: 'Admin UI not built' });
      }
      return;
    }

    if (req.method === 'GET' && pathname.startsWith('/admin/')) {
      if (!serveStatic(res, config.ADMIN_DIR, pathname.slice('/admin/'.length))) {
        sendJson(res, 404, { ok: false, message: 'Admin asset not found' });
      }
      return;
    }

    // 2. 小程序公开读取 API (/api/v1/*)
    if (req.method === 'GET' && pathname === '/api/v1/health') {
      const db = store.loadDb();
      sendJson(res, 200, { ok: true, service: 'shenyu-tech-backend', updatedAt: db.updatedAt });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/v1/bootstrap') {
      const db = store.loadDb();
      sendJson(res, 200, { ok: true, data: db });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/v1/brand') {
      const db = store.loadDb();
      sendJson(res, 200, {
        ok: true,
        data: {
          brand: db.brand,
          heroStats: db.heroStats,
          trustHighlights: db.trustHighlights,
          teamIntro: db.teamIntro,
          clients: db.clients,
          contact: db.contact
        }
      });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/v1/domains') {
      const db = store.loadDb();
      sendJson(res, 200, { ok: true, data: db.domains });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/v1/services') {
      const db = store.loadDb();
      const domain = parsedUrl.searchParams.get('domain');
      const list = domain ? db.services.filter((s) => s.domain === domain) : db.services;
      sendJson(res, 200, { ok: true, data: list });
      return;
    }

    if (req.method === 'GET' && pathname.startsWith('/api/v1/services/')) {
      const id = pathname.split('/').pop();
      const db = store.loadDb();
      const found = db.services.find((s) => s.id === id);
      if (!found) {
        sendJson(res, 404, { ok: false, message: 'Service not found' });
        return;
      }
      sendJson(res, 200, { ok: true, data: found });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/v1/products') {
      const db = store.loadDb();
      sendJson(res, 200, { ok: true, data: db.products });
      return;
    }

    if (req.method === 'GET' && pathname.startsWith('/api/v1/products/')) {
      const id = pathname.split('/').pop();
      const db = store.loadDb();
      const found = db.products.find((p) => p.id === id);
      if (!found) {
        sendJson(res, 404, { ok: false, message: 'Product not found' });
        return;
      }
      sendJson(res, 200, { ok: true, data: found });
      return;
    }

    // 2.5 小程序公开提交合作意向（在线留资）
    if (req.method === 'POST' && pathname === '/api/v1/inquiries') {
      const body = await readJsonBody(req, 64 * 1024);
      const name = String(body.name || '').trim().slice(0, 60);
      const contact = String(body.contact || '').trim().slice(0, 80);
      const topic = String(body.topic || '综合合作咨询').trim().slice(0, 80);
      const message = String(body.message || '').trim().slice(0, 1000);
      if (!name || !contact) {
        sendJson(res, 400, { ok: false, message: '请填写您的称呼与联系方式（微信或手机号）' });
        return;
      }
      const db = store.loadDb();
      if (!Array.isArray(db.inquiries)) db.inquiries = [];
      const item = {
        id: 'INQ-' + Date.now(),
        name,
        contact,
        topic,
        message,
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      db.inquiries.unshift(item);
      store.saveDb(db);
      sendJson(res, 201, { ok: true, data: item });
      return;
    }

    // 3. 管理后台登录
    if (req.method === 'POST' && pathname === '/api/v1/admin/login') {
      const body = await readJsonBody(req);
      if (!body || body.password !== config.ADMIN_PASSWORD) {
        sendJson(res, 401, { ok: false, message: '管理密码错误' });
        return;
      }
      sendJson(res, 200, { ok: true, token: signToken() });
      return;
    }

    // 4. 以下 /api/v1/admin/* 接口需要鉴权
    if (pathname.startsWith('/api/v1/admin/')) {
      if (!verifyToken(req.headers.authorization)) {
        sendJson(res, 401, { ok: false, message: '未授权或登录已过期，请重新登录' });
        return;
      }

      // 上传图片素材
      if (req.method === 'POST' && pathname === '/api/v1/admin/upload') {
        const body = await readJsonBody(req);
        const result = handleBase64Upload(body);
        sendJson(res, 200, { ok: true, data: result });
        return;
      }

      // 列出已上传素材库
      if (req.method === 'GET' && pathname === '/api/v1/admin/uploads') {
        fs.mkdirSync(config.UPLOAD_DIR, { recursive: true });
        const files = fs
          .readdirSync(config.UPLOAD_DIR)
          .filter((f) => !f.startsWith('.'))
          .map((f) => {
            const st = fs.statSync(path.join(config.UPLOAD_DIR, f));
            return { filename: f, url: `/uploads/${f}`, size: st.size, mtime: st.mtimeMs };
          })
          .sort((a, b) => b.mtime - a.mtime);
        sendJson(res, 200, { ok: true, data: files });
        return;
      }

      // 更新品牌、团队、客户与联系方式
      if (req.method === 'PUT' && pathname === '/api/v1/admin/brand') {
        const body = await readJsonBody(req);
        const db = store.loadDb();
        if (body.brand) db.brand = { ...db.brand, ...body.brand };
        if (Array.isArray(body.heroStats)) db.heroStats = body.heroStats;
        if (Array.isArray(body.coreMoats)) db.coreMoats = body.coreMoats;
        if (body.aboutVision) db.aboutVision = { ...db.aboutVision, ...body.aboutVision };
        if (Array.isArray(body.supportedBusiness)) db.supportedBusiness = body.supportedBusiness;
        if (body.partnershipInfo) db.partnershipInfo = { ...db.partnershipInfo, ...body.partnershipInfo };
        if (Array.isArray(body.trustHighlights)) db.trustHighlights = body.trustHighlights;
        if (body.teamIntro) db.teamIntro = { ...db.teamIntro, ...body.teamIntro };
        if (Array.isArray(body.clients)) db.clients = body.clients;
        if (body.contact) db.contact = { ...db.contact, ...body.contact };
        store.saveDb(db);
        sendJson(res, 200, { ok: true, data: db });
        return;
      }

      // 客户合作意向线索管理
      if (req.method === 'GET' && pathname === '/api/v1/admin/inquiries') {
        const db = store.loadDb();
        sendJson(res, 200, { ok: true, data: db.inquiries || [] });
        return;
      }

      if (req.method === 'PUT' && pathname.startsWith('/api/v1/admin/inquiries/')) {
        const id = pathname.split('/').pop();
        const body = await readJsonBody(req);
        const db = store.loadDb();
        const list = db.inquiries || [];
        const idx = list.findIndex((x) => x.id === id);
        if (idx === -1) {
          sendJson(res, 404, { ok: false, message: '线索不存在' });
          return;
        }
        list[idx] = { ...list[idx], status: body.status || list[idx].status };
        db.inquiries = list;
        store.saveDb(db);
        sendJson(res, 200, { ok: true, data: list[idx] });
        return;
      }

      if (req.method === 'DELETE' && pathname.startsWith('/api/v1/admin/inquiries/')) {
        const id = pathname.split('/').pop();
        const db = store.loadDb();
        db.inquiries = (db.inquiries || []).filter((x) => x.id !== id);
        store.saveDb(db);
        sendJson(res, 200, { ok: true });
        return;
      }

      // 更新技术板块信息
      if (req.method === 'PUT' && pathname.startsWith('/api/v1/admin/domains/')) {
        const key = pathname.split('/').pop();
        const body = await readJsonBody(req);
        const db = store.loadDb();
        const idx = db.domains.findIndex((d) => d.key === key);
        if (idx === -1) {
          sendJson(res, 404, { ok: false, message: '板块不存在' });
          return;
        }
        db.domains[idx] = { ...db.domains[idx], ...body, key };
        store.saveDb(db);
        sendJson(res, 200, { ok: true, data: db.domains[idx] });
        return;
      }

      // 新增服务
      if (req.method === 'POST' && pathname === '/api/v1/admin/services') {
        const body = await readJsonBody(req);
        const db = store.loadDb();
        const nextNum =
          db.services.reduce((max, s) => Math.max(max, parseInt(s.id, 10) || 0), 0) + 1;
        const id = body.id || String(nextNum).padStart(2, '0');
        const created = {
          id,
          domain: body.domain || 'research',
          name: body.name || '新服务模块',
          en: body.en || 'CUSTOM SERVICE',
          short: body.short || '',
          homeNote: body.homeNote || '',
          intro: body.intro || '',
          deliverables: Array.isArray(body.deliverables) ? body.deliverables : [],
          cases: Array.isArray(body.cases) ? body.cases : [],
          flow: Array.isArray(body.flow) ? body.flow : [],
          pricing: body.pricing || { mode: '', reference: '', milestones: [], guarantee: '' }
        };
        db.services.push(created);
        store.saveDb(db);
        sendJson(res, 201, { ok: true, data: created });
        return;
      }

      // 更新服务
      if (req.method === 'PUT' && pathname.startsWith('/api/v1/admin/services/')) {
        const id = pathname.split('/').pop();
        const body = await readJsonBody(req);
        const db = store.loadDb();
        const idx = db.services.findIndex((s) => s.id === id);
        if (idx === -1) {
          sendJson(res, 404, { ok: false, message: '服务不存在' });
          return;
        }
        db.services[idx] = { ...db.services[idx], ...body, id };
        store.saveDb(db);
        sendJson(res, 200, { ok: true, data: db.services[idx] });
        return;
      }

      // 删除服务
      if (req.method === 'DELETE' && pathname.startsWith('/api/v1/admin/services/')) {
        const id = pathname.split('/').pop();
        const db = store.loadDb();
        const before = db.services.length;
        db.services = db.services.filter((s) => s.id !== id);
        if (db.services.length === before) {
          sendJson(res, 404, { ok: false, message: '服务不存在' });
          return;
        }
        store.saveDb(db);
        sendJson(res, 200, { ok: true });
        return;
      }

      // 新增产品
      if (req.method === 'POST' && pathname === '/api/v1/admin/products') {
        const body = await readJsonBody(req);
        const db = store.loadDb();
        const id = body.id || `prod-${Date.now()}`;
        const index = String(db.products.length + 1).padStart(2, '0');
        const created = {
          id,
          index,
          name: body.name || '新产品',
          enName: body.enName || 'NEW PRODUCT',
          categoryLabel: body.categoryLabel || '自研产品',
          linkType: body.linkType || 'web',
          linkBadge: body.linkBadge || (body.linkType === 'miniprogram' ? '微信小程序' : 'Web 平台'),
          miniProgramAppId: body.miniProgramAppId || '',
          miniProgramPath: body.miniProgramPath || '',
          websiteUrl: body.websiteUrl || '',
          tagline: body.tagline || '',
          summary: body.summary || '',
          coverImage: body.coverImage || '/assets/visuals/prod-floloo.jpg',
          darkTheme: Boolean(body.darkTheme),
          statusText: body.statusText || '已上线',
          metrics: Array.isArray(body.metrics) ? body.metrics : [],
          features: Array.isArray(body.features) ? body.features : [],
          scenarios: Array.isArray(body.scenarios) ? body.scenarios : [],
          ctaLabel: body.ctaLabel || '立即体验',
          secondaryCtaLabel: body.secondaryCtaLabel || '了解更多'
        };
        db.products.push(created);
        store.saveDb(db);
        sendJson(res, 201, { ok: true, data: created });
        return;
      }

      // 更新产品
      if (req.method === 'PUT' && pathname.startsWith('/api/v1/admin/products/')) {
        const id = pathname.split('/').pop();
        const body = await readJsonBody(req);
        const db = store.loadDb();
        const idx = db.products.findIndex((p) => p.id === id);
        if (idx === -1) {
          sendJson(res, 404, { ok: false, message: '产品不存在' });
          return;
        }
        db.products[idx] = { ...db.products[idx], ...body, id };
        store.saveDb(db);
        sendJson(res, 200, { ok: true, data: db.products[idx] });
        return;
      }

      // 删除产品
      if (req.method === 'DELETE' && pathname.startsWith('/api/v1/admin/products/')) {
        const id = pathname.split('/').pop();
        const db = store.loadDb();
        const before = db.products.length;
        db.products = db.products.filter((p) => p.id !== id);
        if (db.products.length === before) {
          sendJson(res, 404, { ok: false, message: '产品不存在' });
          return;
        }
        store.saveDb(db);
        sendJson(res, 200, { ok: true });
        return;
      }

      // 重置为初始种子数据
      if (req.method === 'POST' && pathname === '/api/v1/admin/reset') {
        const db = store.resetDb();
        sendJson(res, 200, { ok: true, data: db });
        return;
      }
    }

    sendJson(res, 404, { ok: false, message: 'API route not found' });
  } catch (err) {
    console.error('[Server Error]', err);
    sendJson(res, 400, { ok: false, message: err.message || '请求处理失败' });
  }
});

server.listen(config.PORT, config.HOST, () => {
  store.loadDb();
  console.log(`\n  深屿科技小程序后端服务已启动`);
  console.log(`  - API 接口:   http://127.0.0.1:${config.PORT}/api/v1/bootstrap`);
  console.log(`  - 内容管理后台: http://127.0.0.1:${config.PORT}/admin\n`);
});
