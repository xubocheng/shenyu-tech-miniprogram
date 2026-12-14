import os
from playwright.sync_api import sync_playwright

os.makedirs('docs/screenshots', exist_ok=True)

with sync_playwright() as p:
    try:
        browser = p.chromium.launch(channel='msedge')
    except Exception:
        browser = p.chromium.launch(channel='chrome')
    ctx = browser.new_context(viewport={'width': 1280, 'height': 920}, device_scale_factor=2)
    page = ctx.new_page()
    page.goto('http://127.0.0.1:4173/', wait_until='networkidle')
    page.wait_for_timeout(400)

    phone = page.locator('.phone')
    phone.screenshot(path='docs/screenshots/01-home.png')

    page.evaluate("document.getElementById('viewport').scrollTop = 520")
    page.wait_for_timeout(250)
    phone.screenshot(path='docs/screenshots/02-home-domains.png')

    page.evaluate("go('domain/research')")
    page.wait_for_timeout(300)
    phone.screenshot(path='docs/screenshots/03-domain-research.png')

    page.evaluate("go('service/06')")
    page.wait_for_timeout(300)
    phone.screenshot(path='docs/screenshots/04-service-detail.png')

    page.evaluate("go('products')")
    page.wait_for_timeout(300)
    phone.screenshot(path='docs/screenshots/05-products.png')

    page.evaluate("go('product/paper-media-suite')")
    page.wait_for_timeout(300)
    phone.screenshot(path='docs/screenshots/06-product-detail.png')

    page.evaluate("go('about')")
    page.wait_for_timeout(300)
    phone.screenshot(path='docs/screenshots/07-about.png')

    admin = ctx.new_page()
    admin.set_viewport_size({'width': 1360, 'height': 860})
    admin.goto('http://127.0.0.1:3000/admin', wait_until='networkidle')
    admin.click('button:has-text("进入管理后台")')
    admin.wait_for_selector('#app-view:not([hidden])')
    admin.wait_for_timeout(400)
    admin.click('button[data-tab="services"]')
    admin.wait_for_timeout(300)
    admin.screenshot(path='docs/screenshots/08-admin-cms.png')

    browser.close()
    print('All 8 screenshots captured successfully!')
