const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const social=fs.readFileSync(path.join(__dirname,'server-routes-social.js'),'utf8');
const app=fs.readFileSync(path.join(__dirname,'server-api.js'),'utf8');
const frontendPath=path.join(__dirname,'..','app','site-app.jsx');
const frontend=fs.existsSync(frontendPath)?fs.readFileSync(frontendPath,'utf8'):null;

test('feed e resultados de posts retornam a URL da foto do autor',()=>{
  assert.match(social,/u\.avatar_media_id,m\.id AS media_id/);
  assert.match(social,/avatar_url:mediaUrl\(x\.avatar_media_id\)/);
});

test('perfil público retorna avatar e banner pelo endpoint de mídia',()=>{
  assert.match(social,/router\.get\('\/social\/users\/:id'/);
  assert.match(social,/avatar_url:mediaUrl\(u\.avatar_media_id\)/);
  assert.match(social,/banner_url:mediaUrl\(u\.banner_media_id\)/);
});

test('servidor permite que o navegador carregue imagens entre origens',()=>{
  assert.match(app,/crossOriginResourcePolicy:\{policy:'cross-origin'\}/);
  assert.match(social,/router\.get\('\/media\/:id'/);
});

test('frontend corrige URL antiga da API e normaliza caminhos de mídia',{skip:!frontend},()=>{
  assert.match(frontend,/https:\/\/server-1-ef73\.onrender\.com/);
  assert.match(frontend,/const selectedApiUrl = \/big-update\/i.test\(configuredApiUrl\) \? DEFAULT_API_URL/);
  assert.match(frontend,/resolveMediaUrl/);
  assert.doesNotMatch(frontend,/mirafriends-big-update\.onrender\.com/);
});

test('falha ao carregar publicações não impede carregar o cabeçalho do perfil',{skip:!frontend},()=>{
  assert.match(frontend,/Promise\.allSettled\(\[api\(`\/api\/social\/users\/\$\{userId\}`\)/);
});
