/* Chép bản web ở thư mục gốc repo vào android-app/www và chèn tts-shim.js trước khối script chính. */
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), www = path.join(__dirname, 'www');
fs.rmSync(www, { recursive: true, force: true }); fs.mkdirSync(www, { recursive: true });
for (const f of ['index.html', 'manifest.json', 'icon-192.png', 'icon-512.png']) fs.copyFileSync(path.join(root, f), path.join(www, f));
if (fs.existsSync(path.join(root, 'hinh'))) fs.cpSync(path.join(root, 'hinh'), path.join(www, 'hinh'), { recursive: true });
fs.copyFileSync(path.join(__dirname, 'tts-shim.js'), path.join(www, 'tts-shim.js'));
let html = fs.readFileSync(path.join(www, 'index.html'), 'utf8');
const i = html.indexOf('<script>');
if (i < 0) throw new Error('Không tìm thấy khối <script> chính');
html = html.slice(0, i) + '<script src="tts-shim.js"></script>\n' + html.slice(i);
html = html.replace('<link rel="manifest" href="manifest.json">', '');
fs.writeFileSync(path.join(www, 'index.html'), html);
console.log('www ready');
