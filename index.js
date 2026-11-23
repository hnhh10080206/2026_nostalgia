const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

// 啟動時一次讀入 HTML。用 path.join(__dirname, ...) 的字面路徑，
// Vercel 打包時才會把 public/index.html 一起帶進 function。
const html = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');

app.disable('x-powered-by');

app.get('/', (req, res) => {
  res.type('html').send(html);
});

app.get('/healthz', (req, res) => {
  res.json({ ok: true });
});

// 其餘路徑導回首頁（單頁應用）
app.use((req, res) => {
  res.status(404).type('html').send(html);
});

// 本機執行：node index.js；在 Vercel 上則由 export 的 app 接手
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`http://localhost:${port}`));
}

module.exports = app;
