"""build_foley.py · Bespoke studio mechanical foley soundtrack for 2026-12-28-dato-mal-copiado (30.0 s)

Combines synthesized physical foley (conveyor hum, roller ticks, key slam, split-flap flip,
servo claw, tag tear, metal collision, jam beacon, pneumatic press hiss+boom, shutter wipe,
glass pneumatic tube, harmonic lock ticks) with verified VDO SFX library files.
Normalized to exact -14.0 LUFS, true peak <= -1.5 dBTP (matching mezcla.py).
"""
import math, pathlib, re, subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 48000
DUR = 30.0
N = int(SR * DUR)

PROY = pathlib.Path(__file__).resolve().parent.parent
REPO = PROY.parent.parent
SFX_DIR = REPO / ".agents" / "skills" / "videos-explicativos-claude" / "musica" / "sfx"
OUT_DIR = PROY / "assets" / "voz"
OUT_DIR.mkdir(parents=True, exist_ok=True)

rng = np.random.default_rng(408)  # deterministic seed (#408)

buf = np.zeros((N, 2), dtype=np.float64)


def bp(sig, lo, hi, order=3):
    sos = butter(order, [lo / (SR / 2), min(0.98, hi / (SR / 2))], btype="band", output="sos")
    return sosfilt(sos, sig)


def lp(sig, cutoff, order=3):
    sos = butter(order, min(0.98, cutoff / (SR / 2)), btype="low", output="sos")
    return sosfilt(sos, sig)


def hp(sig, cutoff, order=3):
    sos = butter(order, max(0.001, cutoff / (SR / 2)), btype="high", output="sos")
    return sosfilt(sos, sig)


def add(t_sec, mono_or_stereo, gain=1.0, pan=0.0):
    i0 = int(round(t_sec * SR))
    if i0 >= N:
        return
    arr = np.asarray(mono_or_stereo, dtype=np.float64)
    if arr.ndim == 1:
        # equal-power pan (-1 left .. +1 right)
        angle = (pan + 1.0) * math.pi / 4.0
        L = arr * math.cos(angle) * gain
        R = arr * math.sin(angle) * gain
    else:
        L = arr[:, 0] * gain
        R = arr[:, 1] * gain
    if i0 < 0:
        skip = -i0
        if skip >= len(L):
            return
        L, R = L[skip:], R[skip:]
        i0 = 0
    m = min(len(L), N - i0)
    buf[i0 : i0 + m, 0] += L[:m]
    buf[i0 : i0 + m, 1] += R[:m]


def load_sfx(rel_path):
    p = SFX_DIR / rel_path
    sr, data = wavfile.read(str(p))
    if data.dtype == np.int16:
        x = data.astype(np.float64) / 32768.0
    elif data.dtype == np.int32:
        x = data.astype(np.float64) / 2147483648.0
    elif data.dtype == np.uint8:
        x = (data.astype(np.float64) - 128.0) / 128.0
    else:
        x = data.astype(np.float64)
    if sr != SR:
        # simple linear resample
        new_len = int(round(len(x) * SR / sr))
        t_old = np.linspace(0, 1, len(x))
        t_new = np.linspace(0, 1, new_len)
        if x.ndim == 1:
            x = np.interp(t_new, t_old, x)
        else:
            x = np.stack([np.interp(t_new, t_old, x[:, c]) for c in range(x.shape[1])], axis=1)
    # peak normalize gently to 0.8
    pk = np.max(np.abs(x)) + 1e-9
    return x * (0.8 / pk)


# ── Synthesized physical foley primitives ──────────────────────────────────────

def conveyor_bed(dur_sec, freq=58.0):
    n = int(dur_sec * SR)
    t = np.arange(n) / SR
    hum = 0.25 * np.sin(2 * math.pi * freq * t) + 0.14 * np.sin(2 * math.pi * freq * 2.0 * t + 0.4)
    rumble = lp(rng.standard_normal(n), 190, 2) * 0.55
    whir = bp(rng.standard_normal(n), 600, 1200, 2) * 0.08 * (0.7 + 0.3 * np.sin(2 * math.pi * 6.5 * t))
    sig = hum + rumble + whir
    # smooth fade edges
    fi = min(int(0.08 * SR), n // 4)
    fo = min(int(0.18 * SR), n // 4)
    sig[:fi] *= np.linspace(0, 1, fi)
    sig[-fo:] *= np.linspace(1, 0, fo)
    return sig


def roller_tick(pitch=1.0, crisp=1.0):
    n = int(0.055 * SR)
    t = np.arange(n) / SR
    env = np.exp(-t * 95)
    body = np.sin(2 * math.pi * (240 * pitch) * t * np.exp(-t * 14)) * env
    clk = bp(rng.standard_normal(n), 1400 * pitch, 3400 * pitch, 2) * np.exp(-t * 180) * crisp * 0.7
    return (body * 0.65 + clk) * 0.7


def metal_thud(weight=1.0, freq=120.0):
    n = int(0.32 * SR)
    t = np.arange(n) / SR
    sub = np.sin(2 * math.pi * freq * t * np.exp(-t * 9.0)) * np.exp(-t * 14.0)
    ping = np.sin(2 * math.pi * (freq * 3.8) * t) * np.exp(-t * 32.0) * 0.22
    ping2 = np.sin(2 * math.pi * (freq * 6.2) * t) * np.exp(-t * 48.0) * 0.14
    imp = bp(rng.standard_normal(n), 280, 2400, 2) * np.exp(-t * 60.0) * 0.65
    return (sub * 0.9 + ping + ping2 + imp) * weight


def key_slam():
    n = int(0.18 * SR)
    t = np.arange(n) / SR
    click = bp(rng.standard_normal(n), 1800, 5200, 2) * np.exp(-t * 140) * 0.9
    bottom = np.sin(2 * math.pi * 155 * t * np.exp(-t * 18)) * np.exp(-t * 28) * 0.95
    spring = np.sin(2 * math.pi * 920 * t) * np.exp(-t * 55) * 0.18
    return click + bottom + spring


def split_flap(steps=4):
    dur = steps * 0.045 + 0.08
    n = int(dur * SR)
    out = np.zeros(n)
    for k in range(steps):
        i0 = int(k * 0.042 * SR)
        m = int(0.032 * SR)
        t = np.arange(m) / SR
        flap = bp(rng.standard_normal(m), 900 + k * 140, 4200, 2) * np.exp(-t * 130)
        tick = np.sin(2 * math.pi * (520 + k * 60) * t) * np.exp(-t * 110) * 0.45
        seg = flap * 0.75 + tick
        if i0 + m < n:
            out[i0 : i0 + m] += seg
    return out


def paper_tear():
    n = int(0.32 * SR)
    t = np.arange(n) / SR
    noise = bp(rng.standard_normal(n), 1600, 7200, 2)
    # choppy rip envelope
    mod = 0.55 + 0.45 * np.sin(2 * math.pi * 32 * t + 0.8 * rng.standard_normal())
    env = np.sin(math.pi * np.clip(t / 0.32, 0, 1)) ** 0.7 * np.exp(-t * 2.4)
    return noise * mod * env * 0.8


def stamp_slam(heavy=1.0):
    n = int(0.45 * SR)
    t = np.arange(n) / SR
    # low pneumatic punch + rubber slap
    punch = np.sin(2 * math.pi * 92 * t * np.exp(-t * 11)) * np.exp(-t * 10.5) * 1.15
    slap = bp(rng.standard_normal(n), 320, 2800, 2) * np.exp(-t * 48) * 0.9
    tail = hp(rng.standard_normal(n), 2800, 2) * np.exp(-t * 14) * 0.28
    return (punch + slap + tail) * heavy


def pneumatic_hiss(dur_sec=0.35, up=True):
    n = int(dur_sec * SR)
    t = np.arange(n) / SR
    raw = hp(rng.standard_normal(n), 2200, 2)
    raw = lp(raw, 8800, 2)
    env = (t / dur_sec) ** 0.8 * np.exp(-(1 - t / dur_sec) * 0.4) if up else np.exp(-t * 5.2) * np.minimum(1.0, t / 0.015)
    return raw * env * 0.65


def servo_whine(dur_sec=0.45, f0=360, f1=620):
    n = int(dur_sec * SR)
    t = np.arange(n) / SR
    freqs = np.linspace(f0, f1, n)
    phase = 2 * math.pi * np.cumsum(freqs) / SR
    sig = 0.55 * np.sin(phase) + 0.18 * np.sin(2 * phase)
    env = np.sin(math.pi * t / dur_sec) ** 0.5
    return sig * env * 0.28


def beacon_beep(dur_sec=0.14, freq=880):
    n = int(dur_sec * SR)
    t = np.arange(n) / SR
    tone = 0.7 * np.sin(2 * math.pi * freq * t) + 0.22 * np.sin(2 * math.pi * freq * 1.5 * t)
    env = np.minimum(1.0, t / 0.01) * np.minimum(1.0, (dur_sec - t) / 0.03)
    return tone * env * 0.35


def pneumatic_tube_whoosh(dur_sec=0.55):
    n = int(dur_sec * SR)
    t = np.arange(n) / SR
    # sweeping bandpass air rush in glass tube
    noise = rng.standard_normal(n)
    out = np.zeros(n)
    chunks = 24
    cs = n // chunks
    for c in range(chunks):
        frac = c / max(1, chunks - 1)
        lo = 260 + 1300 * math.sin(math.pi * frac)
        hi = lo + 950
        seg = noise[max(0, c * cs - 256) : min(n, (c + 1) * cs + 256)]
        filt = bp(seg, lo, hi, 2)
        start_off = min(256, c * cs)
        out[c * cs : (c + 1) * cs] = filt[start_off : start_off + cs]
    env = np.sin(math.pi * np.clip(t / dur_sec, 0, 1)) ** 0.85
    return out * env * 0.85


def glass_lock_note(freq=523.25, dur_sec=0.38):
    n = int(dur_sec * SR)
    t = np.arange(n) / SR
    fundamental = np.sin(2 * math.pi * freq * t) * np.exp(-t * 9.0)
    overtone = np.sin(2 * math.pi * freq * 2.0 * t) * np.exp(-t * 16.0) * 0.28
    sparkle = np.sin(2 * math.pi * freq * 3.0 * t) * np.exp(-t * 24.0) * 0.12
    click = bp(rng.standard_normal(n), 2400, 6200, 2) * np.exp(-t * 210) * 0.3
    return (fundamental + overtone + sparkle + click) * 0.6


def room_tone():
    # subtle warm studio air so silences feel cinematic, never dead digital zero
    noise = lp(rng.standard_normal(N), 550, 2)
    return noise * 0.008


def build_mix():
    # Subtle room floor
    add(0.0, room_tone(), gain=1.0)

    # ── ACT 1: MANUAL JUMPS (0.0 – 17.9 s) ───────────────────────────────────
    # Conveyor mechanical bed running during Act 1 (fades cleanly at shutter wipe)
    add(0.0, conveyor_bed(17.9, freq=56.0), gain=0.14)

    # Frame 0 launch of PEDIDO #408 from WHATSAPP
    add(0.08, load_sfx("pop/pop-2.wav"), gain=0.45, pan=-0.35)
    add(0.18, metal_thud(0.45, freq=165), gain=0.42, pan=-0.35)
    add(0.28, load_sfx("swoosh/swoosh-texto-1.wav"), gain=0.32, pan=0.0)

    # Roller ticks while #408 glides across WHATSAPP belt
    for i, t in enumerate([0.65, 1.05, 1.45, 1.85, 2.25, 2.65, 3.05]):
        add(t, roller_tick(0.95 + 0.03 * (i % 2), crisp=0.75), gain=0.22, pan=-0.3 + i * 0.09)

    # Hook banner whisk away
    add(3.15, load_sfx("swoosh/swish-arriba.wav"), gain=0.30, pan=0.0)

    # Teeter at edge of broken WHATSAPP belt
    add(3.55, roller_tick(1.35, crisp=1.0), gain=0.38, pan=0.25)
    add(3.82, metal_thud(0.32, freq=220), gain=0.28, pan=0.25)
    add(4.05, load_sfx("click/tick-2.wav"), gain=0.25, pan=0.25)

    # SALTO 1: #408 drops across gap onto EXCEL + key `2` slams -> 12 turns to 21!
    add(4.32, load_sfx("whoosh/whoosh-corto-2.wav"), gain=0.52, pan=0.15)
    add(4.92, key_slam(), gain=0.95, pan=-0.10)
    add(4.94, metal_thud(0.88, freq=112), gain=0.78, pan=-0.10)
    add(5.00, load_sfx("click/click-mecanico.wav"), gain=0.55, pan=-0.08)
    add(5.04, split_flap(steps=5), gain=0.72, pan=-0.05)
    add(5.26, load_sfx("feedback/error-zumbido.wav"), gain=0.46, pan=0.0)
    add(5.32, load_sfx("click/tick-3.wav"), gain=0.34, pan=0.35)  # ERRORES: 1 snap

    # Camera punch settle + glide along EXCEL belt
    for i, t in enumerate([6.10, 6.55, 7.00, 7.45, 7.90]):
        add(t, roller_tick(0.85 + 0.04 * (i % 2), crisp=0.7), gain=0.24, pan=0.2 - i * 0.09)

    # SALTO 2: clumsy servo claw grabs #408 across Gap 2 -> CRM (address tag rips off!)
    add(8.35, servo_whine(0.55, f0=320, f1=540), gain=0.68, pan=-0.25)
    add(8.55, load_sfx("click/toggle.wav"), gain=0.48, pan=-0.25)
    add(8.92, load_sfx("whoosh/whoosh-paso.wav"), gain=0.44, pan=0.0)
    add(9.32, metal_thud(0.75, freq=132), gain=0.72, pan=0.18)
    add(9.40, paper_tear(), gain=0.78, pan=0.25)
    add(9.68, stamp_slam(heavy=0.72), gain=0.72, pan=0.18)
    add(9.72, load_sfx("feedback/error-1.wav"), gain=0.40, pan=0.18)
    add(9.86, load_sfx("click/tick-3.wav"), gain=0.34, pan=0.35)  # ERRORES: 2 snap

    # Camera pan down to FACTURA bay
    add(10.85, load_sfx("whoosh/whoosh-grave.wav"), gain=0.58, pan=0.0)
    add(11.35, roller_tick(0.75, crisp=0.8), gain=0.26, pan=0.1)

    # SALTO 3: Triple pileup collision at FACTURA!
    add(12.05, load_sfx("whoosh/whoosh-corto-3.wav"), gain=0.48, pan=-0.1)
    add(12.55, metal_thud(1.05, freq=88), gain=0.92, pan=-0.05)  # #408 slams #407
    add(12.60, load_sfx("click/click-mecanico.wav"), gain=0.60, pan=0.0)
    add(13.18, metal_thud(0.85, freq=104), gain=0.78, pan=-0.20)  # #409 slams into pile
    add(13.24, load_sfx("feedback/error-zumbido.wav"), gain=0.36, pan=0.0)

    # Jam warning beacon (pulsing coral alarm)
    for bt in [13.55, 14.15, 14.85, 15.45, 16.25, 16.95]:
        add(bt, beacon_beep(0.14, freq=780), gain=0.34, pan=0.22)

    # Giant REPROCESO Pneumatic Press: 2 heavy slams!
    add(13.95, pneumatic_hiss(0.42, up=True), gain=0.48, pan=0.0)
    add(14.52, stamp_slam(heavy=1.25), gain=0.95, pan=0.0)
    add(14.55, metal_thud(1.15, freq=74), gain=0.82, pan=0.0)
    add(14.68, pneumatic_hiss(0.28, up=False), gain=0.38, pan=0.0)

    add(15.25, pneumatic_hiss(0.38, up=True), gain=0.46, pan=0.0)
    add(15.82, stamp_slam(heavy=1.35), gain=1.0, pan=0.0)
    add(15.85, metal_thud(1.2, freq=68), gain=0.85, pan=0.0)
    add(16.00, pneumatic_hiss(0.55, up=False), gain=0.42, pan=0.0)
    add(16.10, load_sfx("click/tick-3.wav"), gain=0.40, pan=0.35)  # ERRORES: 3 · TIEMPO ×2

    # ── SHUTTER WIPE & DRAMATIC SILENCE (17.9 – 18.85 s) ─────────────────────
    add(17.85, load_sfx("whoosh/whoosh-largo-1.wav"), gain=0.62, pan=0.0)
    add(17.92, metal_thud(0.5, freq=190), gain=0.35, pan=-0.3)
    # 18.30 – 18.88: intentional near-silence breathing room before direct duct!

    # ── ACT 2: DIRECT JADE DUCT (18.9 – 30.0 s) ──────────────────────────────
    # Blueprint duct draws seamlessly & 3 glass rings lock in harmonic triad C5-E5-G5
    add(18.90, load_sfx("whoosh/whoosh-medio-2.wav"), gain=0.48, pan=0.0)
    add(19.22, glass_lock_note(523.25, 0.36), gain=0.52, pan=-0.25)  # C5 WHATSAPP
    add(19.48, glass_lock_note(659.25, 0.36), gain=0.55, pan=0.0)    # E5 REGISTRO
    add(19.74, glass_lock_note(783.99, 0.44), gain=0.58, pan=0.25)   # G5 FACTURA

    # Express capsule #408 whooshing smoothly through the continuous glass duct!
    add(20.15, pneumatic_tube_whoosh(0.65), gain=0.72, pan=-0.2)
    add(20.62, glass_lock_note(587.33, 0.30), gain=0.48, pan=-0.22)  # D5 pass WHATSAPP
    add(21.20, pneumatic_tube_whoosh(0.55), gain=0.52, pan=0.0)
    add(21.82, glass_lock_note(739.99, 0.30), gain=0.50, pan=0.08)   # F#5 pass REGISTRO
    add(22.40, pneumatic_tube_whoosh(0.58), gain=0.52, pan=0.18)
    add(23.02, glass_lock_note(987.77, 0.50), gain=0.55, pan=0.22)   # B5 pass FACTURA
    add(23.08, load_sfx("feedback/correcto-2.wav"), gain=0.48, pan=0.0)

    # Trailing capsules #409 & #410 gliding cleanly in cadence
    for tc, pan in [(21.55, -0.18), (22.65, 0.05), (23.75, 0.2), (24.30, 0.0)]:
        add(tc, roller_tick(1.55, crisp=0.65), gain=0.20, pan=pan)

    # ── PANORAMIC PULL-OUT & SPLIT VERDICT (24.5 – 30.0 s) ───────────────────
    add(24.52, load_sfx("whoosh/whoosh-medio-3.wav"), gain=0.48, pan=0.0)
    add(25.10, load_sfx("feedback/check-suave.wav"), gain=0.46, pan=0.18)
    add(25.55, load_sfx("swoosh/swoosh-texto-2.wav"), gain=0.35, pan=0.0)
    add(26.25, load_sfx("notificacion/ding-doble.wav"), gain=0.44, pan=0.0)

    # Soft live pulse ticks through closing hold
    for tc in [27.05, 27.95, 28.85]:
        add(tc, glass_lock_note(523.25 if tc < 28 else 659.25, 0.24), gain=0.16, pan=0.0)

    # Gentle master tail fade last 0.7 s
    fade_n = int(0.7 * SR)
    buf[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)[:, None]

    # Save raw float32 wav
    raw_wav = OUT_DIR / "mezcla-cruda.wav"
    pk = np.max(np.abs(buf)) + 1e-9
    norm_raw = (buf / max(1.0, pk * 1.05)).astype(np.float32)
    wavfile.write(str(raw_wav), SR, norm_raw)

    # Normalize to exact -14.0 LUFS / <= -1.5 dBTP using ffmpeg (same logic as mezcla.py)
    out_wav = OUT_DIR / "mezcla.wav"
    obj_i, obj_tp = -14.0, -1.5

    def measure(w):
        r = subprocess.run(
            ["ffmpeg", "-nostats", "-i", str(w), "-af", "ebur128=peak=true", "-f", "null", "-"],
            capture_output=True, text=True, encoding="utf-8", errors="replace"
        ).stderr
        r = r[r.rfind("Summary:"):]
        i = float(re.search(r"I:\s+(-?[\d.]+) LUFS", r).group(1))
        tp = float(re.search(r"Peak:\s+(-?[\d.]+|-inf) dBFS", r).group(1))
        return i, tp

    i0, _ = measure(raw_wav)
    g = obj_i - i0
    for _ in range(5):
        lim = 10 ** ((obj_tp - 0.3) / 20)
        af = (
            f"volume={g:.3f}dB,aresample=192000,"
            f"alimiter=limit={lim:.5f}:level=0:attack=1:release=60:asc=1,"
            f"aresample=48000"
        )
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-i", str(raw_wav), "-af", af,
             "-ar", "48000", "-ac", "2", "-c:a", "pcm_s24le", str(out_wav)],
            check=True,
        )
        li, tp = measure(out_wav)
        if abs(li - obj_i) <= 0.15 and tp <= obj_tp:
            break
        g += obj_i - li

    print(f"OK assets/voz/mezcla.wav · {DUR:.1f} s · {li:.1f} LUFS · {tp:.1f} dBTP (raw {i0:.1f} LUFS)")


if __name__ == "__main__":
    build_mix()
