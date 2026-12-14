"""mezcla.py · voz + música + efectos → assets/voz/mezcla.wav a −14 LUFS (videos-explicativos-claude + HyperFrames)

  python mezcla.py <proyecto>
  python mezcla.py <proyecto> --renormalizar

Sin navegador ni Playwright: lee `assets/voz/voz.wav` (o `voz/voz.wav`), `timeline.json` y `estilo.json`:
  {
    "musica": "ambient-2" | "sin" | "ruta/a/tu-musica.mp3",
    "musica_db": -21,
    "sfx_db": -9,
    "voz_fx": "natural" | "grabada" | "limpia",
    "sonidos": [
      { "t": 0, "tipo": "whoosh", "ganancia": 0.6 },
      { "en": "sifón", "offset": -0.1, "tipo": "pop", "ganancia": 0.5 },
      { "fin": "olor sube", "offset": 0.1, "tipo": "notificacion", "ganancia": 0.5 }
    ]
  }
También acepta `eventos.json` si existe. La música es de la biblioteca propia (`musica/biblioteca.py`, uso libre)
y baja sola cuando habla la voz. Al terminar, actualiza `<audio id="audio-principal">` y `data-duration` en `index.html`
para que `npx hyperframes preview` y `npx hyperframes render` usen la mezcla final directamente.
"""
import hashlib, json, math, pathlib, re, subprocess, sys, unicodedata

try: sys.stdout.reconfigure(encoding='utf-8')
except Exception: pass
SKILL = pathlib.Path(__file__).resolve().parent.parent
proy = pathlib.Path(sys.argv[1]).resolve()
vz = (proy / 'assets' / 'voz') if ((proy / 'assets' / 'voz').exists() or (proy / 'hyperframes.json').exists() or (proy / 'index.html').exists()) else (proy / 'voz')

# ── Máster a −14 LUFS exactos ───────────────────────────────────────────────────────────────────────────────
# Medir (ebur128) → ganancia lineal → limitador con sobremuestreo ×4 (pico real) → volver a medir y corregir lo
# que se haya comido el limitador. Queda en −14 ±0,1 LUFS y pico real ≤ −1,5 dBTP (margen para el AAC del MP4).
OBJ_I, OBJ_TP = -14.0, -1.5


def medir(wav):
    r = subprocess.run(['ffmpeg', '-nostats', '-i', str(wav), '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True, encoding='utf-8', errors='replace').stderr
    r = r[r.rfind('Summary:'):]
    i = float(re.search(r'I:\s+(-?[\d.]+) LUFS', r).group(1))
    tp = float(re.search(r'Peak:\s+(-?[\d.]+|-inf) dBFS', r).group(1))
    return i, tp


def normalizar(entrada, salida, obj=OBJ_I, techo=OBJ_TP):
    """Deja «entrada» en «obj» LUFS con pico real ≤ «techo» dBTP. Devuelve (LUFS, dBTP) medidos al final."""
    i0, _ = medir(entrada)
    g = obj - i0
    for _ in range(4):
        lim = 10 ** ((techo - 0.3) / 20)
        af = (f'volume={g:.3f}dB,aresample=192000,alimiter=limit={lim:.5f}:level=0:attack=1:release=60:asc=1,'
              f'aresample=48000')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(entrada), '-af', af, '-ar', '48000', '-ac', '2',
                        '-c:a', 'pcm_s24le', str(salida)], check=True)
        i, tp = medir(salida)
        if abs(i - obj) <= 0.1 and tp <= techo:
            break
        g += obj - i
    return i, tp


def _norm(s):
    s = unicodedata.normalize('NFD', str(s).lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9ñ]', '', s)


def _buscar_palabra(palabras, frase, n=1, desde=0.0):
    ks = [_norm(x) for x in str(frase).split() if _norm(x)]
    if not ks:
        return None
    c = 0
    for i in range(len(palabras)):
        if palabras[i]['s'] < desde - 1e-3:
            continue
        ok = True
        for j, k in enumerate(ks):
            if i + j >= len(palabras):
                ok = False; break
            pk = _norm(palabras[i + j]['w'])
            if not (pk == k or (len(k) >= 4 and pk.startswith(k))):
                ok = False; break
        if ok:
            c += 1
            if c == n:
                return (palabras[i]['s'], palabras[i + len(ks) - 1]['e'])
    return None


def resolver_sonidos(est, tl, vz_dir):
    """Resuelve los efectos anclados a palabras en `estilo.json` (y suma `eventos.json` si existe)."""
    eventos = []
    avisos = []
    palabras = tl.get('palabras', []) if tl else []

    for item in est.get('sonidos', []):
        tipo = item.get('tipo', 'whoosh')
        gan = float(item.get('ganancia', 1.0))
        off = float(item.get('offset', 0.0))
        n_oc = int(item.get('n', 1))
        desde = float(item.get('desde', 0.0))
        t = None
        if 'en' in item:
            r = _buscar_palabra(palabras, item['en'], n_oc, desde)
            if not r:
                avisos.append(f'No encuentro «{item["en"]}» en la voz (estilo.json → sonidos)')
                continue
            t = max(0.0, r[0] + off)
        elif 'fin' in item:
            r = _buscar_palabra(palabras, item['fin'], n_oc, desde)
            if not r:
                avisos.append(f'No encuentro «{item["fin"]}» en la voz (estilo.json → sonidos)')
                continue
            t = max(0.0, r[1] + off)
        elif 't' in item:
            t = max(0.0, float(item['t']) + off)
        if t is not None:
            eventos.append({'t': round(t, 3), 'tipo': tipo, 'ganancia': gan})

    ev_path = vz_dir / 'eventos.json'
    if ev_path.exists():
        try:
            ev_old = json.loads(ev_path.read_text(encoding='utf-8'))
            for e in ev_old.get('eventos', []):
                if e.get('t') is not None:
                    eventos.append({'t': round(max(0.0, float(e['t'])), 3), 'tipo': e.get('tipo', 'whoosh'), 'ganancia': float(e.get('ganancia', 1.0))})
        except Exception:
            pass

    if avisos:
        for a in avisos:
            print('✗ ' + a, file=sys.stderr)
        sys.exit(3)
    return sorted(eventos, key=lambda e: e['t'])


def sincronizar_index(proy, dur, audio_rel):
    idx = proy / 'index.html'
    if not idx.exists():
        return
    html = idx.read_text(encoding='utf-8')
    d_str = f'{dur:.3f}'.rstrip('0').rstrip('.')
    for eid in ('root', 'escena', 'audio-principal'):
        html = re.sub(rf'(<[^>]*\bid="{eid}"[^>]*\bdata-duration=")[^"]*(")', rf'\g<1>{d_str}\2', html)
    html = re.sub(r'X\.timelineVacia\([^)]*\)', f'X.timelineVacia({d_str})', html)
    html = re.sub(r'(<audio[^>]*\bid="audio-principal"[^>]*\bsrc=")[^"]*(")', rf'\g<1>{audio_rel}\2', html)
    idx.write_text(html, encoding='utf-8')


if len(sys.argv) > 2 and sys.argv[2] == '--renormalizar':
    # Rehace solo el máster de una mezcla ya hecha (mezcla.wav), sin volver a mezclar. Guarda la anterior.
    m = vz / 'mezcla.wav'; viejo = vz / 'mezcla-15lufs.wav'
    if not viejo.exists(): m.replace(viejo)
    i, tp = normalizar(viejo, m)
    print(f'✓ {m.relative_to(proy).as_posix()} renormalizada · {i:.1f} LUFS · {tp:.1f} dBTP'); sys.exit(0)

est = {}
try: est = json.loads((proy / 'estilo.json').read_text(encoding='utf-8'))
except Exception: pass

tl = {}
tl_path = vz / 'timeline.json'
if tl_path.exists():
    tl = json.loads(tl_path.read_text(encoding='utf-8'))

ev_path = vz / 'eventos.json'
if tl.get('dur'):
    dur = round(float(tl['dur']) + 0.8, 3)
elif ev_path.exists():
    dur = float(json.loads(ev_path.read_text(encoding='utf-8'))['dur'])
else:
    raw_dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(vz / 'voz.wav')],
                                   capture_output=True, text=True, check=True).stdout.strip())
    dur = round(raw_dur + 0.8, 3)

eventos = resolver_sonidos(est, tl, vz)
mus = est.get('musica', 'ambient-2'); mdb = est.get('musica_db', -21); sdb = est.get('sfx_db', -9)

ins, filt = ['-i', str(vz / 'voz.wav')], []
# voz: «natural» (voz de IA → que suene a persona en una sala) · «grabada» (voz grabada: graves +5 dB a 140 Hz) · «limpia»
VFX = {
  'natural': 'highpass=f=70,deesser=i=0.35:m=0.5:f=0.5,equalizer=f=180:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1.2:g=1.5,'
             'acompressor=threshold=-20dB:ratio=3:attack=6:release=110:makeup=2,aecho=0.9:0.92:18|31:0.12|0.07',
  'grabada': 'highpass=f=40,equalizer=f=140:t=q:w=1:g=5,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120',
  'limpia': 'highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120',
}
vfx = VFX.get(est.get('voz_fx', 'natural'), VFX['natural'])
filt.append(f'[0:a]aresample=48000,{vfx},apad=whole_dur={dur:.3f},atrim=0:{dur:.3f}[voz0]')
# tono de sala muy bajo (−60 dBFS) para que no haya silencios digitales entre frases
filt.append(f'anoisesrc=color=pink:amplitude=0.0015:sample_rate=48000:duration={dur:.3f},lowpass=f=6000[sala]')
filt.append('[voz0][sala]amix=inputs=2:normalize=0:duration=first[voz]')
n = 1
if mus != 'sin':
    mp = pathlib.Path(mus)
    if not mp.is_absolute():
        mp_proy = proy / mp
        if mp_proy.exists(): mp = mp_proy
    if not mp.exists():
        mp = vz / f'musica-{mus}.wav'
        r = subprocess.run([sys.executable, str(SKILL / 'musica' / 'biblioteca.py'), 'pista', mus, f'{dur:.3f}', str(mp)], capture_output=True, text=True)
        if r.returncode != 0:
            err = (r.stderr or r.stdout or '').strip().splitlines()[-1:] or ['error desconocido']
            sys.exit(
                f'✗ No se pudo generar la música «{mus}» ({err[0]}).\n'
                f'  Opciones: instala numpy y scipy (`pip install numpy scipy`), pon `"musica": "sin"` en estilo.json, '
                f'o indica la ruta a un archivo .mp3/.wav propio (o de `/media-use`).'
            )
    ins += ['-stream_loop', '-1', '-i', str(mp)]
    filt.append(f'[{n}:a]aresample=48000,volume={mdb}dB,atrim=0:{dur:.3f},afade=t=out:st={max(0, dur - 1.2):.3f}:d=1.2[mus0]')
    filt.append('[voz]asplit=2[vozm][vozsc]')
    filt.append('[mus0][vozsc]sidechaincompress=threshold=0.03:ratio=5:attack=40:release=450[mus]')
    n += 1
sfx = []
for i, e in enumerate(eventos):
    d = SKILL / 'musica' / 'sfx' / e['tipo']
    fs = sorted(p for p in d.glob('*.wav')) if d.exists() else []
    if not fs: continue
    f = fs[int(hashlib.md5(f"{e['t']}{i}".encode()).hexdigest(), 16) % len(fs)]
    ins += ['-i', str(f)]
    g = sdb + 20 * math.log10(max(0.05, e.get('ganancia', 1)))
    filt.append(f'[{n}:a]aresample=48000,volume={g:.1f}dB,adelay={int(e["t"] * 1000)}:all=1[s{i}]'); sfx.append(f'[s{i}]'); n += 1
mezc = ('[vozm][mus]' if mus != 'sin' else '[voz]') + ''.join(sfx)
k = 1 + (mus != 'sin') + len(sfx)
filt.append(f'{mezc}amix=inputs={k}:normalize=0:duration=first,atrim=0:{dur:.3f}[out]')
cruda = vz / 'mezcla-cruda.wav'; salida = vz / 'mezcla.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(filt), '-map', '[out]', '-ar', '48000', '-ac', '2', '-c:a', 'pcm_f32le', str(cruda)], check=True)
li, tp = normalizar(cruda, salida)
rel_out = salida.relative_to(proy).as_posix()
sincronizar_index(proy, dur, rel_out)
print(f'✓ {rel_out} · {dur:.1f} s · música {mus} · {len(sfx)} efectos · {li:.1f} LUFS · {tp:.1f} dBTP')
