const path = require('path');

module.exports = {
  PORT: Number(process.env.PORT || 3000),
  HOST: process.env.HOST || '0.0.0.0',
  // 生产部署请通过环境变量 ADMIN_PASSWORD 覆盖默认密码
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || 'shenyu2026',
  TOKEN_SECRET: process.env.TOKEN_SECRET || 'shenyu-tech-cms-secret-key-change-in-prod',
  TOKEN_TTL_MS: 7 * 24 * 60 * 60 * 1000,
  MAX_UPLOAD_BYTES: 10 * 1024 * 1024, // 单文件最大 10MB
  STORAGE_FILE: path.join(__dirname, 'storage', 'db.json'),
  UPLOAD_DIR: path.join(__dirname, 'uploads'),
  ADMIN_DIR: path.join(__dirname, 'public', 'admin'),
  MINIPROGRAM_ASSETS_DIR: path.resolve(__dirname, '..', 'assets'),
  MINIPROGRAM_DATA_DIR: path.resolve(__dirname, '..', 'data')
};
