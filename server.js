// Сервер «Осколков глубин»: раздаёт игру и пересылает сообщения между игроками кооператива.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { WebSocketServer } = require('ws');

// Файлы игры берутся из папки public, а если её нет — прямо из корня репозитория.
const PUB = fs.existsSync(path.join(__dirname, 'public', 'index.html')) ? path.join(__dirname, 'public') : __dirname;
const HIDDEN = new Set(['server.js', 'package.json', 'package-lock.json', 'README.md', 'download', '.gitignore']);
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json', '.json': 'application/json', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };

const server = http.createServer((req, res) => {
  let p = decodeURIComponent((req.url || '/').split('?')[0]);
  if (p === '/') p = '/index.html';
  if (p === '/health') { res.writeHead(200); return res.end('ok'); }
  const file = path.join(PUB, path.normalize(p));
  if (HIDDEN.has(path.basename(file)) || file.includes(path.sep + 'node_modules') || file.includes(path.sep + '.git')) { res.writeHead(404); return res.end('Not found'); }
  if (!file.startsWith(PUB)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
});

const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 512 * 1024 });
const rooms = new Map(); // код → { p: [хозяин, гость] }
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode = () => { let c; do { c = Array.from({ length: 4 }, () => ABC[Math.floor(Math.random() * ABC.length)]).join(''); } while (rooms.has(c)); return c; };
const send = (ws, m) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(m)); };

function leave(ws) {
  const code = ws.room; if (!code) return;
  const r = rooms.get(code); ws.room = null;
  if (!r) return;
  r.p = r.p.filter(o => o !== ws);
  for (const o of r.p) send(o, { t: 'left' });
  if (ws.idx === 0 || !r.p.length) { for (const o of r.p) o.room = null; rooms.delete(code); }
}

wss.on('connection', ws => {
  ws.alive = true;
  ws.on('pong', () => { ws.alive = true; });
  ws.on('message', buf => {
    let m; try { m = JSON.parse(buf); } catch { return; }
    if (m.t === 'create') {
      leave(ws); const code = newCode(); rooms.set(code, { p: [ws] }); ws.room = code; ws.idx = 0;
      send(ws, { t: 'room', code, idx: 0 });
    } else if (m.t === 'join') {
      leave(ws); const code = String(m.code || '').toUpperCase(); const r = rooms.get(code);
      if (!r) return send(ws, { t: 'err', msg: 'Комната не найдена. Проверьте код.' });
      if (r.p.length >= 2) return send(ws, { t: 'err', msg: 'В комнате уже два игрока.' });
      r.p.push(ws); ws.room = code; ws.idx = 1;
      send(ws, { t: 'room', code, idx: 1 }); send(r.p[0], { t: 'peer' });
    } else if (m.t === 'm') {
      const r = rooms.get(ws.room); if (!r) return;
      const out = JSON.stringify({ t: 'm', d: m.d });
      for (const o of r.p) if (o !== ws && o.readyState === 1) o.send(out);
    } else if (m.t === 'leave') leave(ws);
  });
  ws.on('close', () => leave(ws));
});

setInterval(() => { for (const ws of wss.clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; try { ws.ping(); } catch {} } }, 20000);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log('Shards of the Deep: http://localhost:' + PORT));
