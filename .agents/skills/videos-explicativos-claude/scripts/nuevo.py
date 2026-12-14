"""nuevo.py · crea un proyecto vertical de HyperFrames listo para videos-explicativos-claude

  python nuevo.py <carpeta-del-proyecto> [--titulo "Título del vídeo"]

Inicializa HyperFrames en 1080×1920 (`npx hyperframes init --skip-skills --resolution portrait --skill=hyperframes`),
copia `motor/` dentro de `assets/motor/` (para que el proyecto sea autónomo) y coloca las plantillas:
  index.html               composición raíz HyperFrames (1080×1920, 60 fps) + pista de audio
  compositions/escena.html sub-composición con el mundo SVG y el motor explica.js
  estilo.json              música, nivel de mezcla y efectos de sonido anclados a palabras
"""
import argparse, html, pathlib, shutil, subprocess, sys

try: sys.stdout.reconfigure(encoding='utf-8')
except Exception: pass
WIN = sys.platform == 'win32'
SKILL = pathlib.Path(__file__).resolve().parent.parent


def main():
    ap = argparse.ArgumentParser(description='Crea un proyecto HyperFrames para vídeos explicativos.')
    ap.add_argument('proyecto', help='Carpeta destino del proyecto')
    ap.add_argument('--titulo', default=None, help='Título del vídeo para <title> en index.html')
    a = ap.parse_args()

    proy = pathlib.Path(a.proyecto).resolve()
    titulo = a.titulo or proy.name

    if not (proy / 'hyperframes.json').exists():
        proy.parent.mkdir(parents=True, exist_ok=True)
        cmd = ['npx', '--yes', 'hyperframes', 'init', str(proy), '--skip-skills', '--resolution', 'portrait', '--skill=hyperframes', '--non-interactive']
        r = subprocess.run(cmd, shell=WIN)
        if r.returncode != 0:
            sys.exit(f'✗ Falló `npx hyperframes init` (código {r.returncode}). Comprueba Node.js 22+ y conexión.')

    # Copia el motor (CSS, JS, materiales y fuentes) dentro de assets/motor/
    dest_motor = proy / 'assets' / 'motor'
    shutil.copytree(SKILL / 'motor', dest_motor, dirs_exist_ok=True)

    # Copia branding/03-mineral-jade a assets/marca/ si existe en el workspace
    marca_src = None
    for base in [proy, *proy.parents, *SKILL.parents]:
        cand = base / 'branding' / '03-mineral-jade'
        if cand.is_dir():
            marca_src = cand
            break
    if marca_src:
        shutil.copytree(marca_src, proy / 'assets' / 'marca', dirs_exist_ok=True)

    # Plantillas HyperFrames: index.html + compositions/escena.html + estilo.json
    (proy / 'compositions').mkdir(parents=True, exist_ok=True)
    (proy / 'assets' / 'voz').mkdir(parents=True, exist_ok=True)
    (proy / 'resultados').mkdir(parents=True, exist_ok=True)

    idx_html = (SKILL / 'plantillas' / 'index.html').read_text(encoding='utf-8').replace('<title>TEMA</title>', f'<title>{html.escape(titulo)}</title>')
    (proy / 'index.html').write_text(idx_html, encoding='utf-8')

    escena_dst = proy / 'compositions' / 'escena.html'
    if not escena_dst.exists():
        shutil.copy2(SKILL / 'plantillas' / 'escena.html', escena_dst)

    estilo_dst = proy / 'estilo.json'
    if not estilo_dst.exists():
        shutil.copy2(SKILL / 'plantillas' / 'estilo.json', estilo_dst)

    print(f'✓ Proyecto HyperFrames listo en {proy}')
    print('  · index.html (raíz 1080×1920, 60 fps)')
    print('  · compositions/escena.html (escena SVG + explica.js)')
    print('  · assets/motor/ (CSS 03-mineral-jade, JS, materiales y fuentes locales)')
    if marca_src:
        print('  · assets/marca/ (branding/03-mineral-jade copiado)')
    print('  · estilo.json (música y efectos anclados a palabras)')


if __name__ == '__main__':
    main()
