"""Deterministic pen-plotter foley synthesizer (numpy + wave, zero random state drift)."""
import json, math, pathlib, wave
import numpy as np

SR = 48000
ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
TL_PATH = ROOT / 'assets' / 'voz' / 'timeline.json'
OUT_PATH = ROOT / 'assets' / 'sfx' / 'foley_plotter.wav'

tl = json.loads(TL_PATH.read_text(encoding='utf-8'))
DUR = round(float(tl['dur']) + 0.8, 3)
N = int(DUR * SR)
buf = np.zeros(N, dtype=np.float64)

rng = np.random.default_rng(4242)


def find_word(query, occ=1):
    qs = query.lower().split()
    c = 0
    ws = tl['palabras']
    for i in range(len(ws)):
        ok = True
        for j, q in enumerate(qs):
            if i + j >= len(ws):
                ok = False
                break
            w = ws[i + j]['w'].lower().strip('.,;:!?¡¿"')
            if w != q and not (len(q) >= 4 and w.startswith(q)):
                ok = False
                break
        if ok:
            c += 1
            if c == occ:
                return ws[i]['s']
    return None


def bandpass(sig, low_hz, high_hz):
    fft = np.fft.rfft(sig)
    freqs = np.fft.rfftfreq(len(sig), 1.0 / SR)
    mask = ((freqs >= low_hz) & (freqs <= high_hz)).astype(np.float64)
    # smooth edges
    from scipy.ndimage import gaussian_filter1d
    try:
        mask = gaussian_filter1d(mask, 2.0)
    except Exception:
        pass
    return np.fft.irfft(fft * mask, n=len(sig))


def add(t_sec, sig, gain=1.0):
    i0 = max(0, int(t_sec * SR))
    if i0 >= N:
        return
    m = min(len(sig), N - i0)
    buf[i0:i0 + m] += sig[:m] * gain


def pen_stroke(dur_s=0.45, amp=0.11, f_lo=1700, f_hi=6200):
    m = max(128, int(dur_s * SR))
    noise = rng.standard_normal(m)
    nib = bandpass(noise, f_lo, f_hi)
    # Paper tooth modulation
    t = np.linspace(0, dur_s, m)
    tooth = 0.72 + 0.28 * np.sin(2 * math.pi * 23 * t + rng.uniform(0, 6))
    env = np.sin(np.linspace(0, math.pi, m)) ** 0.35
    return nib * tooth * env * amp


def hatch_burst(count=5, gap=0.065, amp=0.095):
    total = int((count * gap + 0.08) * SR)
    out = np.zeros(total, dtype=np.float64)
    for k in range(count):
        s = pen_stroke(dur_s=0.055, amp=amp * (0.88 + 0.12 * (k % 2)), f_lo=2100, f_hi=6800)
        i0 = int(k * gap * SR)
        m = min(len(s), total - i0)
        out[i0:i0 + m] += s[:m]
    return out


def pen_swap_click(amp=0.16):
    m = int(0.06 * SR)
    t = np.linspace(0, 0.06, m)
    body = np.sin(2 * math.pi * 1250 * t) * np.exp(-t * 140)
    tick = np.sin(2 * math.pi * 3400 * t) * np.exp(-t * 320) * 0.65
    n = bandpass(rng.standard_normal(m), 2500, 7500) * np.exp(-t * 240) * 0.35
    return (body + tick + n) * amp


def stepper_glide(dur_s=1.2, freq_start=110, freq_end=155, amp=0.045):
    m = int(dur_s * SR)
    t = np.linspace(0, dur_s, m)
    freqs = np.linspace(freq_start, freq_end, m)
    phase = 2 * math.pi * np.cumsum(freqs) / SR
    hum = (np.sin(phase) * 0.6 + np.sin(2 * phase) * 0.25)
    # Soft carriage whisper
    whisper = bandpass(rng.standard_normal(m), 500, 1800) * 0.55
    env = np.sin(np.linspace(0, math.pi, m)) ** 0.5
    return (hum + whisper) * env * amp


def stamp_thud(amp=0.18):
    m = int(0.14 * SR)
    t = np.linspace(0, 0.14, m)
    low = np.sin(2 * math.pi * (145 - 65 * (t / 0.14)) * t) * np.exp(-t * 36)
    slap = bandpass(rng.standard_normal(m), 900, 3200) * np.exp(-t * 95) * 0.45
    return (low + slap) * amp


def pullout_whoosh(dur_s=1.1, amp=0.08):
    m = int(dur_s * SR)
    n = rng.standard_normal(m)
    air = bandpass(n, 240, 1400)
    env = np.sin(np.linspace(0, math.pi, m)) ** 1.15
    return air * env * amp


# Build deterministic cues synced to real speech timestamps
add(0.02, pen_stroke(0.65, amp=0.11))
t_rompe = find_word('rompe') or 2.0
add(t_rompe - 0.03, stamp_thud(0.19))
add(t_rompe + 0.18, hatch_burst(4, 0.055, 0.08))

t_cinta = find_word('cinta') or 7.6
add(t_cinta - 0.15, pen_swap_click(0.15))
add(t_cinta, pen_stroke(1.4, amp=0.095))

t_marco = find_word('marco azul') or 11.4
add(t_marco - 0.12, pen_swap_click(0.17))
add(t_marco, pen_stroke(0.85, amp=0.11, f_lo=1900, f_hi=6500))

t_empuja = find_word('empuja') or 16.6
add(t_empuja, stepper_glide(1.85, 118, 162, amp=0.048))

t_tacha = find_word('tacha') or 21.1
add(t_tacha - 0.1, pen_swap_click(0.13))
add(t_tacha, hatch_burst(7, 0.07, 0.105))
add(t_tacha + 0.55, hatch_burst(6, 0.075, 0.095))

t_trampa = find_word('trampa') or 24.9
add(t_trampa - 0.05, stepper_glide(0.85, 160, 105, amp=0.055))

t_precios = find_word('precios') or 26.8
add(t_precios, hatch_burst(4, 0.06, 0.08))
add(find_word('horarios') or 27.5, hatch_burst(4, 0.06, 0.08))
add(find_word('límites') or 28.3, hatch_burst(4, 0.06, 0.08))

t_ent = find_word('enterrados') or 32.1
add(t_ent, stamp_thud(0.15))
add(t_ent + 0.14, hatch_burst(6, 0.065, 0.10))

t_prompt = find_word('prompt') or 34.8
add(t_prompt - 0.08, pen_stroke(1.1, amp=0.09))
add((find_word('basta') or 36.6) - 0.04, stamp_thud(0.16))

t_salida = find_word('salida') or 37.9
add(t_salida - 0.15, pullout_whoosh(1.35, amp=0.085))
add((find_word('riel') or 38.7) - 0.08, pen_swap_click(0.18))
add(find_word('riel') or 38.7, pen_stroke(1.6, amp=0.11, f_lo=1600, f_hi=5800))

t_base = find_word('base real') or 43.1
add(t_base - 0.05, pen_stroke(0.7, amp=0.10))

t_reiny = find_word('reinyecta') or 44.9
add(t_reiny - 0.06, stepper_glide(0.9, 130, 185, amp=0.045))
add(t_reiny + 0.25, pen_stroke(0.8, amp=0.105, f_lo=1900, f_hi=6400))

t_auto = find_word('Autonomek') or 50.7
add(t_auto - 0.1, pen_swap_click(0.14))
add(t_auto, pen_stroke(0.6, amp=0.09))

t_guard = find_word('Guárdalo') or 51.8
add(t_guard - 0.05, pen_stroke(0.5, amp=0.10))
add(t_guard + 0.55, pen_swap_click(0.15))

# Peak limit safely
peak = np.max(np.abs(buf))
if peak > 0.75:
    buf = buf * (0.75 / peak)

pcm = np.int16(np.clip(buf, -1.0, 1.0) * 32767)
OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(OUT_PATH), 'wb') as wf:
    wf.setnchannels(1)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(pcm.tobytes())

print(f'✓ foley_plotter.wav · {DUR:.2f} s · peak {peak:.3f}')
