// Pentagon サイトの管理用サーバー（このMacの中だけで動きます）
// 起動: node server.js  →  http://localhost:8811/admin/
const http = require('http');
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 8811;
const DATA = path.join(ROOT, 'data', 'content.json');
const OUT = path.join(ROOT, 'assets', 'data.js');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.ico': 'image/x-icon' };

const writeSite = (content) => {
  fs.writeFileSync(DATA, JSON.stringify(content, null, 1));
  fs.writeFileSync(OUT, '/* 管理画面が自動で書き出すファイルです。直接は編集しません（元データは data/content.json）。 */\nwindow.SITE = ' + JSON.stringify(content) + ';\n');
};
const send = (res, code, body, type) => {
  res.writeHead(code, { 'Content-Type': type || 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
};
const readBody = (req, limit) => new Promise((ok, ng) => {
  const chunks = []; let n = 0;
  req.on('data', c => { n += c.length; if (n > limit) { ng(new Error('大きすぎます')); req.destroy(); } else chunks.push(c); });
  req.on('end', () => ok(Buffer.concat(chunks).toString('utf8')));
  req.on('error', ng);
});
const git = (args) => new Promise(ok => execFile('git', args, { cwd: ROOT }, (err, so, se) => ok({ code: err ? (err.code || 1) : 0, out: (so + se).trim() })));
const str = (v, max) => String(v == null ? '' : v).slice(0, max);
const clean = (c) => ({
  works: (Array.isArray(c.works) ? c.works : []).map((w, i) => ({
    id: str(w.id || 'w' + Date.now() + i, 40), c: ['mv', 'cm', 'sns'].includes(w.c) ? w.c : 'mv',
    cl: str(w.cl, 200), t: str(w.t, 300), yt: str(w.yt, 20).replace(/[^\w-]/g, ''), v: str(w.v, 600), p: str(w.p, 600), pv: str(w.pv, 600),
    vt: !!w.vt, f: !!w.f, pub: w.pub !== false,
  })),
  news: (Array.isArray(c.news) ? c.news : []).map((n, i) => ({
    id: str(n.id || 'n' + Date.now() + i, 40).replace(/[^\w-]/g, ''), date: /^\d{4}-\d{2}-\d{2}$/.test(n.date) ? n.date : new Date().toISOString().slice(0, 10),
    cat: str(n.cat, 40), title: str(n.title, 300), excerpt: str(n.excerpt, 1000), body: str(n.body, 20000), pub: n.pub !== false,
  })),
  company: (Array.isArray(c.company) ? c.company : []).map(r => ({ k: str(r.k, 100), v: str(r.v, 1000) })),
});

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const p = decodeURIComponent(url.pathname);
  try {
    if (p.startsWith('/api/')) {
      // このMacのブラウザで開いた管理画面からの操作だけを受け付ける
      const host = (req.headers.host || '').split(':')[0];
      if (!['localhost', '127.0.0.1'].includes(host)) return send(res, 403, { error: 'forbidden' });
      if (req.method === 'POST') {
        let origin = '';
        try { origin = new URL(req.headers.origin || '').hostname; } catch (e) {}
        if (!['localhost', '127.0.0.1'].includes(origin)) return send(res, 403, { error: 'forbidden' });
      }
      if (p === '/api/content' && req.method === 'GET') return send(res, 200, fs.readFileSync(DATA, 'utf8'));
      if (p === '/api/content' && req.method === 'POST') {
        const c = clean(JSON.parse(await readBody(req, 3e6)));
        writeSite(c);
        return send(res, 200, { ok: true, content: c });
      }
      if (p === '/api/upload' && req.method === 'POST') {
        const b = JSON.parse(await readBody(req, 12e6));
        const ext = (path.extname(String(b.name || '')).toLowerCase().match(/^\.(jpg|jpeg|png|webp)$/) || [])[0];
        if (!ext) return send(res, 400, { error: '画像は jpg / png / webp のみ使えます' });
        const name = Date.now().toString(36) + ext;
        fs.mkdirSync(path.join(ROOT, 'assets', 'works'), { recursive: true });
        fs.writeFileSync(path.join(ROOT, 'assets', 'works', name), Buffer.from(String(b.data || '').replace(/^data:[^,]*,/, ''), 'base64'));
        return send(res, 200, { ok: true, path: 'assets/works/' + name });
      }
      if (p === '/api/status' && req.method === 'GET') {
        const s = await git(['status', '--porcelain']);
        return send(res, 200, { changes: s.out ? s.out.split('\n').length : 0 });
      }
      if (p === '/api/publish' && req.method === 'POST') {
        await git(['add', '-A']);
        const st = await git(['status', '--porcelain']);
        if (st.out) {
          const c = await git(['commit', '-m', '管理画面から更新']);
          if (c.code) return send(res, 500, { error: '保存の記録に失敗しました', detail: c.out });
        }
        const push = await git(['push']);
        if (push.code) return send(res, 500, { error: '公開に失敗しました', detail: push.out });
        return send(res, 200, { ok: true, nothing: !st.out });
      }
      return send(res, 404, { error: 'not found' });
    }
    let file = path.normalize(path.join(ROOT, p));
    if (!file.startsWith(ROOT) || p.split('/').some(s => s.startsWith('.'))) return send(res, 403, 'forbidden', 'text/plain');
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      if (!p.endsWith('/')) { res.writeHead(302, { Location: p + '/' }); return res.end(); }
      file = path.join(file, 'index.html');
    }
    if (!fs.existsSync(file)) return send(res, 404, 'Not Found', 'text/plain; charset=utf-8');
    send(res, 200, fs.readFileSync(file), TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream');
  } catch (e) {
    send(res, 500, { error: String(e.message || e) });
  }
}).listen(PORT, '127.0.0.1', () => console.log(`サイト:     http://localhost:${PORT}/\n管理画面:   http://localhost:${PORT}/admin/`));

if (require.main === module && process.argv.includes('--build')) { writeSite(clean(JSON.parse(fs.readFileSync(DATA, 'utf8')))); process.exit(0); }
