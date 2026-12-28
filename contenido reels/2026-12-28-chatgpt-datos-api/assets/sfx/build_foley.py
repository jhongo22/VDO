"""Deterministic bespoke foley synthesizer for /hardcore-info pipe cutaway.
Generates:
  - hiss_echo.wav      (hollow pipe leak hiss + metallic short duct echo)
  - blade_slice.wav    (razor section-plane slide across metal drafting plate)
  - encrypt_clamp.wav  (hydraulic roller compression + cipher snap)
  - vault_lock.wav     (precision padlock pin drop + heavy hermetic latch)
  - seal_ricochet.wav  (muted armored bounce off welded flange)
  - draft_tick.wav     (subtle crisp compass/pen dimension tick)
Then mixes bespoke foley on top of assets/voz/mezcla.wav -> re-normalizes to -14.0 LUFS / <= -1.5 dBTP.
"""
import json, pathlib, re, subprocess, sys
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48000
ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
OUT = ROOT / "assets" / "sfx"
OUT.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(1581)


def save_wav(name, data):
    data = np.clip(data, -0.95, 0.95)
    p = OUT / name
    wavfile.write(str(p), SR, (data * 32767.0).astype(np.int16))
    return p


def bp(x, lo, hi, order=3):
    sos = signal.butter(order, [lo, hi], btype="bandpass", fs=SR, output="sos")
    return signal.sosfilt(sos, x)


def lp(x, fc, order=3):
    sos = signal.butter(order, fc, btype="lowpass", fs=SR, output="sos")
    return signal.sosfilt(sos, x)


def hp(x, fc, order=2):
    sos = signal.butter(order, fc, btype="highpass", fs=SR, output="sos")
    return signal.sosfilt(sos, x)


def build_hiss_echo(dur=2.4):
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = rng.standard_normal(n)
    hiss = bp(noise, 1800, 6800) * (np.exp(-t * 1.1) * 0.7 + 0.3 * np.exp(-((t - 0.55) / 0.35) ** 2))
    # hollow cylindrical duct resonance (~260 Hz + 520 Hz faint echo)
    hum = (np.sin(2 * np.pi * 248 * t) * 0.08 + np.sin(2 * np.pi * 496 * t) * 0.04) * np.exp(-t * 1.8)
    raw = hiss * 0.32 + hum
    # subtle hollow pipe slap echo (95 ms, 185 ms)
    y = raw.copy()
    for d_s, g in [(0.095, 0.38), (0.185, 0.22), (0.29, 0.11)]:
        sh = int(d_s * SR)
        if sh < n:
            y[sh:] += raw[:-sh] * g
    env = np.minimum(t / 0.06, 1.0) * np.minimum((dur - t) / 0.25, 1.0)
    return save_wav("hiss_echo.wav", y * env)


def build_blade_slice(dur=0.62):
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = rng.standard_normal(n)
    scrape = bp(noise, 1200, 5200) * np.sin(np.pi * (t / dur)) ** 0.85
    # descending clean metallic ring
    f_sweep = 1900 * np.exp(-t * 2.8) + 420
    phase = 2 * np.pi * np.cumsum(f_sweep) / SR
    ring = np.sin(phase) * np.exp(-t * 7.5) * 0.22
    # low mechanical cut thump
    thump = np.sin(2 * np.pi * 92 * t) * np.exp(-t * 16.0) * 0.55
    return save_wav("blade_slice.wav", scrape * 0.38 + ring + thump)


def build_encrypt_clamp(dur=0.46):
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    # short hydraulic hiss then crisp steel snap
    pre = bp(rng.standard_normal(n), 900, 3200) * np.exp(-((t - 0.06) / 0.045) ** 2) * 0.24
    tc = np.maximum(0, t - 0.14)
    snap = (t >= 0.14) * (
        hp(rng.standard_normal(n), 2200) * np.exp(-tc * 65.0) * 0.55
        + np.sin(2 * np.pi * 155 * tc) * np.exp(-tc * 24.0) * 0.62
        + np.sin(2 * np.pi * 780 * tc) * np.exp(-tc * 40.0) * 0.18
    )
    return save_wav("encrypt_clamp.wav", pre + snap)


def build_vault_lock(dur=0.72):
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    # 3 crisp brass/steel pins clicking in rapid sequence
    y = np.zeros(n)
    for dt, f0 in [(0.02, 2400), (0.09, 2750), (0.16, 3100)]:
        tt = np.maximum(0, t - dt)
        m = t >= dt
        y += m * (np.sin(2 * np.pi * f0 * tt) * np.exp(-tt * 75) * 0.22 + hp(rng.standard_normal(n), 3000) * np.exp(-tt * 95) * 0.18)
    # heavy hermetic door thud at 0.28 s
    tl = np.maximum(0, t - 0.28)
    m2 = t >= 0.28
    y += m2 * (
        np.sin(2 * np.pi * (88 * np.exp(-tl * 8) + 46) * tl) * np.exp(-tl * 11) * 0.78
        + lp(rng.standard_normal(n), 600) * np.exp(-tl * 26) * 0.45
        + np.sin(2 * np.pi * 620 * tl) * np.exp(-tl * 28) * 0.12
    )
    return save_wav("vault_lock.wav", y)


def build_seal_ricochet(dur=0.38):
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    # solid muted metallic ping + bounce
    y = (
        np.sin(2 * np.pi * 125 * t) * np.exp(-t * 22) * 0.6
        + np.sin(2 * np.pi * 415 * t) * np.exp(-t * 32) * 0.25
        + np.sin(2 * np.pi * 890 * t) * np.exp(-t * 48) * 0.12
    )
    t2 = np.maximum(0, t - 0.14)
    y += (t >= 0.14) * np.sin(2 * np.pi * 165 * t2) * np.exp(-t2 * 30) * 0.22
    return save_wav("seal_ricochet.wav", y)


def build_draft_tick(dur=0.14):
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    y = (
        hp(rng.standard_normal(n), 2800) * np.exp(-t * 140) * 0.42
        + np.sin(2 * np.pi * 1850 * t) * np.exp(-t * 110) * 0.2
    )
    return save_wav("draft_tick.wav", y)


def measure_lufs(wav):
    r = subprocess.run(
        ["ffmpeg", "-nostats", "-i", str(wav), "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True, text=True, encoding="utf-8", errors="replace",
    ).stderr
    r = r[r.rfind("Summary:"):]
    i = float(re.search(r"I:\s+(-?[\d.]+) LUFS", r).group(1))
    tp = float(re.search(r"Peak:\s+(-?[\d.]+|-inf) dBFS", r).group(1))
    return i, tp


def normalize_lufs(inp, out, obj=-14.0, techo=-1.5):
    i0, _ = measure_lufs(inp)
    g = obj - i0
    for _ in range(4):
        lim = 10 ** ((techo - 0.3) / 20)
        af = f"volume={g:.3f}dB,aresample=192000,alimiter=limit={lim:.5f}:level=0:attack=1:release=60:asc=1,aresample=48000"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(inp), "-af", af, "-ar", "48000", "-ac", "2", "-c:a", "pcm_s24le", str(out)], check=True)
        i, tp = measure_lufs(out)
        if abs(i - obj) <= 0.1 and tp <= techo:
            break
        g += obj - i
    return i, tp


def main():
    build_hiss_echo()
    build_blade_slice()
    build_encrypt_clamp()
    build_vault_lock()
    build_seal_ricochet()
    build_draft_tick()

    mezcla = ROOT / "assets" / "voz" / "mezcla.wav"
    if not mezcla.exists():
        sys.exit("Run mezcla.py first so assets/voz/mezcla.wav exists.")

    # Exact cue placements locked to timeline.json word timestamps
    cues = [
        ("hiss_echo.wav", 0.35, -13.0),     # hollow leak hiss in open public pipe (Frame 0 -> hook)
        ("hiss_echo.wav", 5.20, -11.5),     # stronger leak hiss on "tubería pública"
        ("hiss_echo.wav", 7.12, -12.5),     # hiss tail into "entrenar modelos"
        ("blade_slice.wav", 8.85, -9.5),    # signature move section cut on "Pero"
        ("blade_slice.wav", 10.68, -10.5),  # secondary drop lock on "otra vía"
        ("encrypt_clamp.wav", 15.62, -9.0), # encryption gate clamp on "cifrados"
        ("vault_lock.wav", 17.02, -8.5),    # precision padlock pin drop + hermetic latch on "bajo llave"
        ("seal_ricochet.wav", 19.28, -9.5), # packet hits welded valve & bounces inward on "nunca"
        ("seal_ricochet.wav", 21.02, -12.5),# second internal bounce on "entrena"
        ("draft_tick.wav", 24.58, -10.5),   # dimension line 1 on "Ley 1581"
        ("draft_tick.wav", 26.64, -10.5),   # dimension line 2 on "RGPD"
        ("vault_lock.wav", 28.08, -12.0),   # final comparison lock click on "Guárdalo"
    ]

    ins = ["-i", str(mezcla)]
    filt = []
    tags = ["[0:a]"]
    for idx, (fname, t_s, vol_db) in enumerate(cues, start=1):
        ins += ["-i", str(OUT / fname)]
        ms = int(round(t_s * 1000))
        filt.append(f"[{idx}:a]aresample=48000,aformat=channel_layouts=stereo,volume={vol_db}dB,adelay={ms}:all=1[f{idx}]")
        tags.append(f"[f{idx}]")

    filt.append(f"{''.join(tags)}amix=inputs={len(tags)}:normalize=0:duration=first[mix]")
    tmp = ROOT / "assets" / "voz" / "mezcla-foley-raw.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", ";".join(filt), "-map", "[mix]", "-ar", "48000", "-ac", "2", "-c:a", "pcm_f32le", str(tmp)], check=True)
    li, tp = normalize_lufs(tmp, mezcla)
    print(f"✓ Bespoke foley mixed into assets/voz/mezcla.wav · {li:.1f} LUFS · {tp:.1f} dBTP")


if __name__ == "__main__":
    main()
