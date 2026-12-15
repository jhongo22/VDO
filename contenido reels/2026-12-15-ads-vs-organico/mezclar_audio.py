"""mezclar_audio.py · Mezcla profesional con voz protagonista, BGM < -22 dB + voiceover carve + ducking agresivo."""
import json, pathlib, re, subprocess, sys, unicodedata

try:
    sys.stdout.reconfigure(encoding='utf-8')
except Exception:
    pass

PROY = pathlib.Path(__file__).resolve().parent
ROOT_VDO = PROY.parent.parent
SKILL = ROOT_VDO / '.agents' / 'skills' / 'videos-explicativos-claude'
VZ = PROY / 'assets' / 'voz'
OBJ_I, OBJ_TP = -14.0, -1.5


def medir(wav):
    r = subprocess.run(
        ['ffmpeg', '-nostats', '-i', str(wav), '-af', 'ebur128=peak=true', '-f', 'null', '-'],
        capture_output=True, text=True, encoding='utf-8', errors='replace'
    ).stderr
    r = r[r.rfind('Summary:'):]
    i = float(re.search(r'I:\s+(-?[\d.]+) LUFS', r).group(1))
    tp = float(re.search(r'Peak:\s+(-?[\d.]+|-inf) dBFS', r).group(1))
    return i, tp


def normalizar(entrada, salida, obj=OBJ_I, techo=OBJ_TP):
    i0, _ = medir(entrada)
    g = obj - i0
    for _ in range(4):
        lim = 10 ** ((techo - 0.3) / 20)
        af = (
            f'volume={g:.3f}dB,aresample=192000,'
            f'alimiter=limit={lim:.5f}:level=0:attack=1:release=60:asc=1,aresample=48000'
        )
        subprocess.run(
            ['ffmpeg', '-v', 'error', '-y', '-i', str(entrada), '-af', af, '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s24le', str(salida)],
            check=True
        )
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
                ok = False
                break
            pk = _norm(palabras[i + j]['w'])
            if not (pk == k or (len(k) >= 4 and pk.startswith(k))):
                ok = False
                break
        if ok:
            c += 1
            if c == n:
                return (palabras[i]['s'], palabras[i + len(ks) - 1]['e'])
    return None


def main():
    est = json.loads((PROY / 'estilo.json').read_text(encoding='utf-8'))
    tl = json.loads((VZ / 'timeline.json').read_text(encoding='utf-8'))
    dur = float(est.get('duracion_s') or round(float(tl['dur']) + 0.65, 3))
    palabras = tl.get('palabras', [])

    # Generate BGM from local library
    mus = est.get('musica', 'tech-2')
    mdb = float(est.get('musica_db', -25.5))
    if mdb > -22.0:
        mdb = -25.5

    mp = VZ / f'musica-{mus}.wav'
    if not mp.exists():
        r = subprocess.run(
            [sys.executable, str(SKILL / 'musica' / 'biblioteca.py'), 'pista', mus, f'{dur:.3f}', str(mp)],
            capture_output=True, text=True
        )
        if r.returncode != 0:
            sys.exit(f'Error generando música {mus}: {r.stderr or r.stdout}')

    # Resolve SFX events
    eventos = []
    for item in est.get('sonidos', []):
        off = float(item.get('offset', 0.0))
        n_oc = int(item.get('n', 1))
        desde = float(item.get('desde', 0.0))
        t = None
        if 'en' in item:
            r = _buscar_palabra(palabras, item['en'], n_oc, desde)
            if not r:
                sys.exit(f'No encuentro «{item["en"]}» (n={n_oc}) en timeline.json')
            t = max(0.0, r[0] + off)
        elif 't' in item:
            t = max(0.0, float(item['t']) + off)
        if t is not None:
            eventos.append({
                't': round(t, 3),
                'archivo': item['archivo'],
                'ganancia_db': float(item.get('ganancia_db', -17.0)),
                'max_dur': float(item.get('max_dur', 0.35))
            })

    ins = ['-i', str(VZ / 'voz.wav'), '-stream_loop', '-1', '-i', str(mp)]
    filt = []

    # 1. Dominant, clear voiceover front and center
    vfx = (
        'highpass=f=75,deesser=i=0.35:m=0.5:f=0.5,'
        'equalizer=f=180:t=q:w=1:g=1.5,equalizer=f=3000:t=q:w=1.2:g=2.0,'
        'acompressor=threshold=-19dB:ratio=3:attack=5:release=100:makeup=2'
    )
    filt.append(f'[0:a]aresample=48000,{vfx},apad=whole_dur={dur:.3f},atrim=0:{dur:.3f}[voz0]')
    filt.append(f'anoisesrc=color=pink:amplitude=0.0012:sample_rate=48000:duration={dur:.3f},lowpass=f=5000[sala]')
    filt.append('[voz0][sala]amix=inputs=2:normalize=0:duration=first[voz]')
    filt.append('[voz]asplit=2[vozm][vozsc]')

    # 2. Subtle BGM (<-22 dB) + Voiceover Carve EQ + aggressive sidechain ducking
    carve = (
        'equalizer=f=350:t=q:w=1.2:g=-4,'
        'equalizer=f=1800:t=q:w=1.2:g=-5,'
        'equalizer=f=3200:t=q:w=1.2:g=-4,'
        'lowpass=f=6000'
    )
    filt.append(
        f'[1:a]aresample=48000,volume={mdb:.1f}dB,{carve},'
        f'atrim=0:{dur:.3f},afade=t=out:st={max(0, dur - 0.9):.3f}:d=0.9[mus0]'
    )
    filt.append('[mus0][vozsc]sidechaincompress=threshold=0.015:ratio=8:attack=12:release=180[mus]')

    # 3. Clean, moderated SFX with smooth tail fade
    sfx_tags = []
    idx_in = 2
    for i, ev in enumerate(eventos):
        sfx_path = SKILL / 'musica' / 'sfx' / ev['archivo']
        if not sfx_path.exists():
            sys.exit(f'SFX no encontrado: {sfx_path}')
        ins += ['-i', str(sfx_path)]
        md = ev['max_dur']
        fade_st = max(0.01, md - 0.06)
        delay_ms = int(ev['t'] * 1000)
        filt.append(
            f'[{idx_in}:a]aresample=48000,atrim=0:{md:.3f},'
            f'afade=t=out:st={fade_st:.3f}:d=0.06,'
            f'volume={ev["ganancia_db"]:.1f}dB,adelay={delay_ms}:all=1[s{i}]'
        )
        sfx_tags.append(f'[s{i}]')
        idx_in += 1

    total_inputs = 2 + len(sfx_tags)
    filt.append(f'[vozm][mus]{"".join(sfx_tags)}amix=inputs={total_inputs}:normalize=0:duration=first,atrim=0:{dur:.3f}[out]')

    cruda = VZ / 'mezcla-cruda.wav'
    salida = VZ / 'mezcla.wav'
    subprocess.run(
        ['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(filt), '-map', '[out]', '-ar', '48000', '-ac', '2', '-c:a', 'pcm_f32le', str(cruda)],
        check=True
    )
    li, tp = normalizar(cruda, salida)
    print(f'✓ mezcla.wav lista · {dur:.2f} s · BGM {mus} ({mdb} dB + carve + ducking) · {len(sfx_tags)} SFX · {li:.1f} LUFS · {tp:.1f} dBTP')


if __name__ == '__main__':
    main()
