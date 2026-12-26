/* Chép bản web ở thư mục gốc repo vào android-app/www, chèn tts-shim.js và thông tin phiên bản
   trước khối script chính, rồi thu gọn (minify) khối script.
   Biến môi trường: BUILD (số bản, mặc định 0), CHANNEL ("apk" = tệp tải về, tự báo bản mới;
   "play" = bản CH Play, không tự báo vì CH Play tự cập nhật). */
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), www = path.join(__dirname, 'www');
const BUILD = parseInt(process.env.BUILD || '0', 10) || 0;
const CHANNEL = process.env.CHANNEL === 'play' ? 'play' : 'apk';
fs.rmSync(www, { recursive: true, force: true }); fs.mkdirSync(www, { recursive: true });
for (const f of ['index.html', 'manifest.json', 'icon-192.png', 'icon-512.png']) fs.copyFileSync(path.join(root, f), path.join(www, f));
if (fs.existsSync(path.join(root, 'hinh'))) fs.cpSync(path.join(root, 'hinh'), path.join(www, 'hinh'), { recursive: true });
if (fs.existsSync(path.join(root, 'fonts'))) fs.cpSync(path.join(root, 'fonts'), path.join(www, 'fonts'), { recursive: true });
fs.copyFileSync(path.join(__dirname, 'tts-shim.js'), path.join(www, 'tts-shim.js'));
const notes = fs.readFileSync(path.join(__dirname, 'thay-doi.txt'), 'utf8').split('\n')
  .map(l => l.trim()).filter(l => l.startsWith('-')).map(l => l.replace(/^-\s*/, '').replace(/[<>`]/g, '')).slice(0, 8);
fs.writeFileSync(path.join(www, 'apk-info.js'), 'window.APK_INFO=' + JSON.stringify({ build: BUILD, channel: CHANNEL, notes }) + ';\n');

async function main() {
  let html = fs.readFileSync(path.join(www, 'index.html'), 'utf8');
  const i = html.indexOf('<script>\n'), j = html.indexOf('</script>', i);
  if (i < 0 || j < 0) throw new Error('Không tìm thấy khối <script> chính');
  let code = html.slice(i + 9, j);
  try {
    const { minify } = require('terser');
    /* Không đổi tên biến cấp ngoài cùng: các nút trong HTML gọi hàm theo tên */
    const r = await minify(code, { ecma: 2020, toplevel: false, compress: { passes: 2, drop_debugger: true }, mangle: true, format: { comments: false } });
    if (r.code) { console.log('minify:', code.length, '->', r.code.length); code = r.code; }
  } catch (e) { console.log('Bỏ qua minify:', e.message); }
  html = html.slice(0, i) + '<script src="apk-info.js"></script>\n<script src="tts-shim.js"></script>\n<script>\n' + code + '\n' + html.slice(j);
  html = html.replace('<link rel="manifest" href="manifest.json">', '');
  fs.writeFileSync(path.join(www, 'index.html'), html);
  console.log('www ready', { BUILD, CHANNEL, notes: notes.length });
}
main().catch(e => { console.error(e); process.exit(1); });
