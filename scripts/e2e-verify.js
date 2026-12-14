/**
 * 全栈端到端自动化校验脚本：
 * 1. 校验小程序全部 JSON、7 个页面文件完整性与图片资源引用
 * 2. 校验后端 REST API、在线留资、管理员鉴权与线索状态流转闭环
 */

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const API = 'http://127.0.0.1:3000';

function assert(cond, msg) {
  if (!cond) throw new Error('ASSERT FAILED: ' + msg);
}

async function run() {
  // 1. Mini Program static integrity
  const appJson = JSON.parse(fs.readFileSync(path.join(root, 'app.json'), 'utf8'));
  assert(appJson.pages.length === 7, 'Expected 7 pages in app.json');
  for (const p of appJson.pages) {
    for (const ext of ['.js', '.json', '.wxml', '.wxss']) {
      assert(fs.existsSync(path.join(root, p + ext)), `Missing ${p + ext}`);
    }
  }
  for (const tab of appJson.tabBar.list) {
    assert(fs.existsSync(path.join(root, tab.iconPath)), `Missing ${tab.iconPath}`);
    assert(fs.existsSync(path.join(root, tab.selectedIconPath)), `Missing ${tab.selectedIconPath}`);
  }
  console.log('[OK] Mini Program 7 pages & assets verified');

  // 2. Backend live E2E
  const health = await (await fetch(`${API}/api/v1/health`)).json();
  assert(health.ok === true, 'Health check failed');

  const boot = await (await fetch(`${API}/api/v1/bootstrap`)).json();
  assert(boot.ok && boot.data.domains.length === 3, 'Bootstrap domains check failed');
  assert(boot.data.services.length === 19, 'Bootstrap services check failed');
  assert(boot.data.products.length === 5, 'Bootstrap products check failed');
  assert(boot.data.coreMoats.length === 6, 'Bootstrap coreMoats check failed');
  assert(boot.data.aboutVision && boot.data.aboutVision.whyWeStart, 'Bootstrap aboutVision check failed');

  // 3. Public inquiry submission -> Admin login -> Status update -> Cleanup
  const created = await (
    await fetch(`${API}/api/v1/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: '自动化测试用户',
        contact: 'wx_test_e2e',
        topic: '开发与原生AI系统',
        message: '端到端联调校验测试线索'
      })
    })
  ).json();
  assert(created.ok && created.data.id, 'Inquiry create failed');
  const inqId = created.data.id;

  const login = await (
    await fetch(`${API}/api/v1/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: process.env.ADMIN_PASSWORD || 'shenyu2026' })
    })
  ).json();
  assert(login.ok && login.token, 'Admin login failed');
  const auth = { Authorization: `Bearer ${login.token}`, 'Content-Type': 'application/json' };

  const list = await (await fetch(`${API}/api/v1/admin/inquiries`, { headers: auth })).json();
  assert(list.ok && list.data.some((x) => x.id === inqId), 'Inquiry list missing created item');

  const updated = await (
    await fetch(`${API}/api/v1/admin/inquiries/${inqId}`, {
      method: 'PUT',
      headers: auth,
      body: JSON.stringify({ status: 'following' })
    })
  ).json();
  assert(updated.ok && updated.data.status === 'following', 'Inquiry status update failed');

  const del = await (
    await fetch(`${API}/api/v1/admin/inquiries/${inqId}`, { method: 'DELETE', headers: auth })
  ).json();
  assert(del.ok === true, 'Inquiry delete cleanup failed');

  const adminRes = await fetch(`${API}/admin`);
  assert(adminRes.status === 200, 'Admin HTML failed to serve');

  console.log('[OK] Backend API, Inquiries E2E lifecycle, and Web CMS verified');
  console.log('ALL FULL-STACK CHECKS PASSED!');
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
