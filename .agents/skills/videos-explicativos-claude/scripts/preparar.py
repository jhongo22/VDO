"""preparar.py · comprueba (y con permiso instala) lo que necesita videos-explicativos-claude (con HyperFrames)

  python preparar.py            → lista de lo que hay y lo que falta, en claro
  python preparar.py --instalar → instala lo que falta (winget en Windows, Homebrew en Mac, pip y navegador de HyperFrames)
No usa Playwright: el render, las hojas de revisión y la vista previa en vivo corren con HyperFrames CLI (`npx hyperframes`).
"""
import importlib.util, os, pathlib, re, shutil, subprocess, sys

try: sys.stdout.reconfigure(encoding='utf-8')
except Exception: pass
WIN, MAC = sys.platform == 'win32', sys.platform == 'darwin'
CHROME = [r'C:/Program Files/Google/Chrome/Application/chrome.exe', r'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
          os.path.join(os.environ.get('LOCALAPPDATA', ''), 'Google/Chrome/Application/chrome.exe'), '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']


def hay(m): return importlib.util.find_spec(m) is not None


def version_node():
    if not shutil.which('node'): return None
    try:
        out = subprocess.run(['node', '-v'], capture_output=True, text=True, timeout=5).stdout.strip()
        m = re.match(r'v?(\d+)', out)
        return int(m.group(1)) if m else None
    except Exception:
        return None


node_v = version_node()
node_ok = node_v is not None and node_v >= 22
npx_ok = bool(shutil.which('npx'))
ff_ok = bool(shutil.which('ffmpeg') and shutil.which('ffprobe'))
chrome_ok = any(os.path.exists(c) for c in CHROME)

items = [
    ('Node.js 22+', f'necesario para HyperFrames CLI (actual: v{node_v})' if node_v else 'necesario para HyperFrames CLI', node_ok and npx_ok, 'OpenJS.NodeJS.LTS', 'node'),
    ('ffmpeg + ffprobe', 'codifica el MP4 y mezcla el audio a −14 LUFS', ff_ok, 'Gyan.FFmpeg', 'ffmpeg'),
    ('Google Chrome', 'dibuja cada fotograma en HyperFrames', chrome_ok, 'Google.Chrome', None),
]
opc = [
    ('numpy + scipy', 'generan la música propia libre de derechos (musica/biblioteca.py; opcional si usas tu música o /media-use)', hay('numpy') and hay('scipy')),
    ('Whisper', 'saca los tiempos de una voz que no los trae (tu voz grabada, ElevenLabs sin alignment)', hay('whisper') or hay('faster_whisper')),
]

print('Equipo para vídeos explicativos (motor HyperFrames):\n')
for n, para, ok, *_ in items: print(f"  {'✓' if ok else '✗'} {n} — {para}")
for n, para, ok in opc: print(f"  {'✓' if ok else '·'} {n} (opcional) — {para}")
print('  · HyperFrames CLI — se ejecuta con `npx hyperframes` (comprueba todo con `npx hyperframes doctor --json`)')

falta = [i for i in items if not i[2]]
if not falta:
    print('\nTodo listo. Para comprobar también el navegador de HyperFrames: npx hyperframes doctor --json')
    sys.exit(0)
if '--instalar' not in sys.argv:
    print('\nFalta: ' + ', '.join(i[0] for i in falta) + '. Pide permiso y ejecuta: python preparar.py --instalar')
    sys.exit(1)

for n, _, ok, winget, brew in falta:
    print(f'→ instalando {n}…')
    if n == 'numpy + scipy':
        subprocess.run([sys.executable, '-m', 'pip', 'install', 'numpy', 'scipy'])
    elif n == 'Google Chrome' and npx_ok:
        subprocess.run(['npx', '--yes', 'hyperframes', 'browser', 'ensure'], shell=WIN)
    elif WIN and winget:
        subprocess.run(['winget', 'install', '-e', '--id', winget, '--accept-source-agreements', '--accept-package-agreements'])
    elif MAC and brew:
        subprocess.run(['brew', 'install', brew])
    elif MAC and n == 'Google Chrome':
        subprocess.run(['brew', 'install', '--cask', 'google-chrome'])
print('\nHecho. Si acabas de instalar Node o ffmpeg, abre una sesión nueva para que se vean.')
