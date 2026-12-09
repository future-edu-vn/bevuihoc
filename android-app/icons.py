"""Tạo biểu tượng Android từ icon-512.png (thay cho @capacitor/assets)."""
import os, sys
from PIL import Image
src = Image.open(os.path.join(os.path.dirname(__file__), '..', 'icon-512.png')).convert('RGBA')
res = os.path.join(os.path.dirname(__file__), 'android', 'app', 'src', 'main', 'res')
BG = (255, 247, 232, 255)
sizes = {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}
for d, n in sizes.items():
    folder = os.path.join(res, 'mipmap-' + d); os.makedirs(folder, exist_ok=True)
    flat = Image.new('RGBA', src.size, BG); flat.alpha_composite(src)
    flat.resize((n, n), Image.LANCZOS).save(os.path.join(folder, 'ic_launcher.png'))
    flat.resize((n, n), Image.LANCZOS).save(os.path.join(folder, 'ic_launcher_round.png'))
    fg_n = int(n * 108 / 48); canvas = Image.new('RGBA', (fg_n, fg_n), (0, 0, 0, 0))
    inner = int(fg_n * 0.62); canvas.alpha_composite(src.resize((inner, inner), Image.LANCZOS), ((fg_n - inner) // 2, (fg_n - inner) // 2))
    canvas.save(os.path.join(folder, 'ic_launcher_foreground.png'))
any_ = os.path.join(res, 'mipmap-anydpi-v26'); os.makedirs(any_, exist_ok=True)
xml = '<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n  <background android:drawable="@color/ic_launcher_bg"/>\n  <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n</adaptive-icon>\n'
for f in ('ic_launcher.xml', 'ic_launcher_round.xml'): open(os.path.join(any_, f), 'w').write(xml)
vals = os.path.join(res, 'values'); os.makedirs(vals, exist_ok=True)
open(os.path.join(vals, 'ic_launcher_bg.xml'), 'w').write('<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_bg">#FFF7E8</color></resources>\n')
for d in os.listdir(res):
    if d.startswith('mipmap') and os.path.exists(os.path.join(res, d, 'ic_launcher_background.png')): os.remove(os.path.join(res, d, 'ic_launcher_background.png'))
print('icons ok')
