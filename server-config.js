const path = require('node:path');

function loadConfig() {
  const databaseUrl = process.env.DATABASE_URL;
  const jwtSecret = process.env.JWT_SECRET;
  if (!databaseUrl || !/^postgres(ql)?:\/\//i.test(databaseUrl)) {
    throw new Error('DATABASE_URL ausente ou inválida. Configure a URL PostgreSQL do Neon no Render.');
  }
  if (!jwtSecret || jwtSecret.length < 32) {
    throw new Error('JWT_SECRET ausente ou fraca. Configure um segredo aleatório com pelo menos 32 caracteres.');
  }
  const port = Number(process.env.PORT || 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT inválida.');
  const rawCorsOrigins = [process.env.CORS_ORIGINS || '', process.env.FRONTEND_URL || ''].join(',');
  const corsOrigins = [...new Set(rawCorsOrigins.split(',').map(x => x.trim()).filter(Boolean).map(value => {
    try { return new URL(value).origin; } catch { return ''; }
  }).filter(Boolean))];
  return {
    nodeEnv: process.env.NODE_ENV || 'production',
    port,
    databaseUrl,
    jwtSecret,
    corsOrigins,
    frontendUrl: process.env.FRONTEND_URL || '',
    adminBootstrapToken: process.env.ADMIN_BOOTSTRAP_TOKEN || '',
    aiMode: 'local-conversation-with-wiki-search',
    mediaMaxBytes: Number.isFinite(Number(process.env.MEDIA_MAX_BYTES)) && Number(process.env.MEDIA_MAX_BYTES) > 0
      ? Math.min(50 * 1024 * 1024, Math.max(1024 * 1024, Number(process.env.MEDIA_MAX_BYTES)))
      : 10 * 1024 * 1024,
    uploadDirectory: path.resolve(process.env.UPLOAD_DIR || 'uploads')
  };
}
module.exports = { loadConfig };
