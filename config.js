/**
 * 深屿科技微信小程序前后端接口配置
 * - 本地微信开发者工具联调：保持 http://127.0.0.1:3000（并在开发者工具勾选“不校验合法域名”）
 * - 正式线上发布：修改为已备案的 HTTPS 域名，如 https://api.flolab.cn
 */

module.exports = {
  API_ORIGIN: 'http://127.0.0.1:3000',
  ENABLE_REMOTE_API: true,
  REQUEST_TIMEOUT: 6000
};
