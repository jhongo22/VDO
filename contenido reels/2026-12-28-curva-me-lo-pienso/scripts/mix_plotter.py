"""Mix voice + minimal-1 ambient bed + custom pen-plotter foley -> assets/voz/mezcla.wav (-14.0 LUFS / -1.5 dBTP)."""
import json, math, pathlib, re, subprocess, sys

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

PROY = pathlib.Path(__file__).resolve().parent.parent
VZ = PROY / "assets" / "voz"
SFX = PROY / "assets" / "sfx"
BIB = PROY.parent.parent / ".agents" / "skills" / "videos-explicativos-claude" / "musica" / "biblioteca.py"

tl = json.loads((VZ / "timeline.json").read_text(encoding="utf-8"))
DUR = round(float(tl["dur"]) + 0.8, 3)  # 51.652 s
OBJ_I, OBJ_TP = -14.0, -1.5

# (time_s, filename, gain_linear)
FOLEY = [
    # Beat 1: Frame 0 red curve plummet + 10 min tick
    (0.02, "nib_long.wav", 0.78),
    (1.09, "nib_short.wav", 0.65),
    (3.45, "nib_short.wav", 0.55),
    # Beat 2: pen swap to graphite (lead pagado) -> swap to red (otro)
    (4.32, "pen_swap.wav", 0.90),
    (4.56, "nib_short.wav", 0.65),
    (6.28, "pen_swap.wav", 0.85),
    (6.50, "nib_long.wav", 0.62),
    # Beat 3: pen swap to graphite (axes + ticks)
    (8.72, "pen_swap.wav", 0.90),
    (9.00, "carriage_zip.wav", 0.68),
    (10.05, "nib_long.wav", 0.68),
    (12.02, "nib_long.wav", 0.66),
    # Beat 4: pen swap to red (5 min cliff + 10 min)
    (13.92, "pen_swap.wav", 0.95),
    (14.12, "nib_long.wav", 0.82),
    (16.75, "nib_short.wav", 0.78),
    (17.92, "seal_stamp.wav", 0.42),
    # Beat 5: 30 min tail + graphite caliper -21x
    (19.55, "nib_long.wav", 0.66),
    (21.15, "pen_swap.wav", 0.88),
    (21.35, "nib_short.wav", 0.72),
    # Beat 6: HBR pattern interrupt -> 42 H dashed red arrow
    (23.85, "carriage_zip.wav", 0.78),
    (25.45, "pen_swap.wav", 0.95),
    (25.85, "nib_long.wav", 0.74),
    (29.95, "seal_stamp.wav", 0.55),
    # Beat 7: pen swap to green jade (flat curve 0-1 min)
    (31.28, "pen_swap.wav", 0.98),
    (31.65, "nib_long.wav", 0.72),
    (34.35, "nib_short.wav", 0.68),
    (36.35, "nib_short.wav", 0.58),
    # Beat 8: CLIMAX pen swap to red -> rapid diagonal cross-hatching + pull-out!
    (37.65, "pen_swap.wav", 1.00),
    (37.90, "hatch_rapid.wav", 0.92),
    (40.10, "seal_stamp.wav", 0.58),
    # Beat 9: green title-block + autonomek.com seal
    (42.98, "pen_swap.wav", 0.94),
    (43.35, "nib_long.wav", 0.64),
    (47.90, "nib_short.wav", 0.68),
    (50.05, "seal_stamp.wav", 0.78),
]


def medir(wav: pathlib.Path):
    r = subprocess.run(
        ["ffmpeg", "-nostats", "-i", str(wav), "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True, text=True, encoding="utf-8", errors="replace",
    ).stderr
    r = r[r.rfind("Summary:"):]
    i = float(re.search(r"I:\s+(-?[\d.]+) LUFS", r).group(1))
    tp = float(re.search(r"Peak:\s+(-?[\d.]+|-inf) dBFS", r).group(1))
    return i, tp


def normalizar(entrada: pathlib.Path, salida: pathlib.Path):
    i0, _ = medir(entrada)
    g = OBJ_I - i0
    for _ in range(4):
        lim = 10 ** ((OBJ_TP - 0.3) / 20)
        af = (
            f"volume={g:.3f}dB,aresample=192000,"
            f"alimiter=limit={lim:.5f}:level=0:attack=1:release=60:asc=1,aresample=48000"
        )
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-i", str(entrada), "-af", af,
             "-ar", "48000", "-ac", "2", "-c:a", "pcm_s24le", str(salida)],
            check=True,
        )
        i, tp = medir(salida)
        if abs(i - OBJ_I) <= 0.1 and tp <= OBJ_TP:
            break
        g += OBJ_I - i
    return i, tp


# 1. Generate minimal-1 bed if missing
mus_wav = VZ / "musica-minimal-1.wav"
if not mus_wav.exists():
    r = subprocess.run(
        [sys.executable, str(BIB), "pista", "minimal-1", f"{DUR:.3f}", str(mus_wav)],
        capture_output=True, text=True,
    )
    if r.returncode != 0:
        print("WARN music generation failed, proceeding without music:", r.stderr)
        mus_wav = None

# 2. Build ffmpeg filter graph
ins = ["-i", str(VZ / "voz.wav")]
filt = []
vfx = (
    "highpass=f=70,deesser=i=0.32:m=0.5:f=0.5,"
    "equalizer=f=185:t=q:w=1:g=1.4,equalizer=f=3200:t=q:w=1.2:g=1.4,"
    "acompressor=threshold=-20dB:ratio=3:attack=6:release=110:makeup=2,"
    "aecho=0.9:0.92:18|31:0.09|0.05"
)
filt.append(f"[0:a]aresample=48000,{vfx},apad=whole_dur={DUR:.3f},atrim=0:{DUR:.3f}[voz0]")
filt.append(f"anoisesrc=color=pink:amplitude=0.0012:sample_rate=48000:duration={DUR:.3f},lowpass=f=5600[sala]")
filt.append("[voz0][sala]amix=inputs=2:normalize=0:duration=first[voz]")

idx = 1
has_mus = mus_wav is not None and mus_wav.exists()
if has_mus:
    ins += ["-stream_loop", "-1", "-i", str(mus_wav)]
    filt.append(f"[{idx}:a]aresample=48000,volume=-25dB,atrim=0:{DUR:.3f},afade=t=out:st={max(0, DUR-1.5):.3f}:d=1.5[mus0]")
    filt.append("[voz]asplit=2[vozm][vozsc]")
    filt.append("[mus0][vozsc]sidechaincompress=threshold=0.03:ratio=5:attack=40:release=420[mus]")
    idx += 1

sfx_labels = []
sdb = -11.5  # subtle, tactile behind voice!
for i, (t, fn, gan) in enumerate(FOLEY):
    p = SFX / fn
    if not p.exists():
        continue
    ins += ["-i", str(p)]
    g = sdb + 20.0 * math.log10(max(0.05, gan))
    filt.append(f"[{idx}:a]aresample=48000,volume={g:.1f}dB,adelay={int(t * 1000)}:all=1[s{i}]")
    sfx_labels.append(f"[s{i}]")
    idx += 1

mix_in = ("[vozm][mus]" if has_mus else "[voz]") + "".join(sfx_labels)
n_in = 1 + int(has_mus) + len(sfx_labels)
filt.append(f"{mix_in}amix=inputs={n_in}:normalize=0:duration=first,atrim=0:{DUR:.3f}[out]")

cruda = VZ / "mezcla-cruda.wav"
salida = VZ / "mezcla.wav"
subprocess.run(
    ["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", ";".join(filt),
     "-map", "[out]", "-ar", "48000", "-ac", "2", "-c:a", "pcm_f32le", str(cruda)],
    check=True,
)
li, tp = normalizar(cruda, salida)
print(f"✓ assets/voz/mezcla.wav · {DUR:.3f} s · music={'minimal-1' if has_mus else 'none'} · {len(sfx_labels)} foley · {li:.1f} LUFS · {tp:.1f} dBTP")
