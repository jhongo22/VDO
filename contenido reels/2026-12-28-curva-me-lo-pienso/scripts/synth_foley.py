"""Synthesizes deterministic pen-plotter foley WAVs (48 kHz mono) into assets/sfx/."""
import pathlib, wave
import numpy as np

SR = 48000
OUT = pathlib.Path(__file__).resolve().parent.parent / "assets" / "sfx"
OUT.mkdir(parents=True, exist_ok=True)


def save_wav(name: str, data: np.ndarray, peak: float = 0.72):
    m = float(np.max(np.abs(data))) or 1.0
    x = np.clip(data / m * peak, -1.0, 1.0)
    pcm = (x * 32767.0).astype(np.int16)
    with wave.open(str(OUT / name), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())
    print(f"✓ {name} ({len(data)/SR:.2f}s)")


def band_noise(rng, n: int, lo_hz: float, hi_hz: float) -> np.ndarray:
    x = rng.standard_normal(n)
    spec = np.fft.rfft(x)
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    mask = ((freqs >= lo_hz) & (freqs <= hi_hz)).astype(np.float64)
    # Soft cosine rolloff
    bw = max(80.0, (hi_hz - lo_hz) * 0.18)
    mask *= np.clip((freqs - (lo_hz - bw)) / bw, 0.0, 1.0)
    mask *= np.clip(((hi_hz + bw) - freqs) / bw, 0.0, 1.0)
    # Cotton-paper grain emphasis around 2.4-4.2 kHz
    bump = 1.0 + 0.85 * np.exp(-0.5 * ((freqs - 3100.0) / 850.0) ** 2)
    return np.fft.irfft(spec * mask * bump, n=n)


def env_fade(n: int, attack_s: float = 0.02, release_s: float = 0.05) -> np.ndarray:
    e = np.ones(n, dtype=np.float64)
    a = min(n // 2, int(attack_s * SR))
    r = min(n // 2, int(release_s * SR))
    if a > 0:
        e[:a] = np.linspace(0.0, 1.0, a) ** 1.4
    if r > 0:
        e[-r:] = np.linspace(1.0, 0.0, r) ** 1.6
    return e


rng = np.random.default_rng(20261228)

# 1. Short crisp nib stroke (axis / bracket / tick)
n1 = int(0.65 * SR)
t1 = np.arange(n1) / SR
tex1 = band_noise(rng, n1, 1400, 5600)
mod1 = 0.55 + 0.45 * np.sin(2 * np.pi * 11.5 * t1 + 0.3 * np.sin(2 * np.pi * 3.1 * t1))
save_wav("nib_short.wav", tex1 * mod1 * env_fade(n1, 0.015, 0.08), peak=0.45)

# 2. Long continuous curve stroke
n2 = int(2.40 * SR)
t2 = np.arange(n2) / SR
tex2 = band_noise(rng, n2, 1300, 5400)
mod2 = 0.52 + 0.32 * np.sin(2 * np.pi * 4.8 * t2) + 0.16 * np.sin(2 * np.pi * 17.0 * t2)
save_wav("nib_long.wav", tex2 * mod2 * env_fade(n2, 0.03, 0.14), peak=0.42)

# 3. Mechanical pen-swap solenoid click + brass latch
n3 = int(0.18 * SR)
t3 = np.arange(n3) / SR
click_hi = band_noise(rng, n3, 1800, 6800) * np.exp(-t3 / 0.008)
thump = np.sin(2 * np.pi * (240.0 * np.exp(-t3 / 0.03) + 110.0) * t3) * np.exp(-t3 / 0.022)
latch = band_noise(rng, n3, 2600, 7400) * np.exp(-np.abs(t3 - 0.068) / 0.006) * 0.55
save_wav("pen_swap.wav", click_hi * 0.65 + thump * 0.8 + latch, peak=0.68)

# 4. Rapid diagonal cross-hatching climax
n4 = int(2.90 * SR)
t4 = np.arange(n4) / SR
tex4 = band_noise(rng, n4, 1500, 6200)
stroke_hz = 7.4
strokes = np.abs(np.sin(np.pi * stroke_hz * t4)) ** 0.72
# slight speed-up sweep in second half
phase = np.cumsum(2 * np.pi * (6.2 + 3.2 * (t4 / t4[-1])) / SR)
strokes = np.abs(np.sin(phase * 0.5)) ** 0.68
save_wav("hatch_rapid.wav", tex4 * strokes * env_fade(n4, 0.04, 0.18), peak=0.46)

# 5. Soft rubber/brass title-block seal stamp
n5 = int(0.28 * SR)
t5 = np.arange(n5) / SR
body = np.sin(2 * np.pi * (165.0 * np.exp(-t5 / 0.045) + 68.0) * t5) * np.exp(-t5 / 0.055)
paper = band_noise(rng, n5, 700, 3200) * np.exp(-t5 / 0.028) * 0.42
save_wav("seal_stamp.wav", body * 0.9 + paper, peak=0.72)

# 6. Subtle stepper-motor carriage move
n6 = int(0.55 * SR)
t6 = np.arange(n6) / SR
f_sweep = 260.0 + 140.0 * np.sin(np.pi * t6 / t6[-1])
hum = (0.65 * np.sin(2 * np.pi * f_sweep * t6) + 0.35 * np.sin(2 * np.pi * 2.0 * f_sweep * t6))
air = band_noise(rng, n6, 800, 2800) * 0.25
save_wav("carriage_zip.wav", (hum * 0.35 + air) * env_fade(n6, 0.06, 0.12), peak=0.36)
