"""Suma un timbre «ding dong» sintetizado a la voz recortada. voz_recortada.wav -> voz.wav"""
import wave, numpy as np
w = wave.open('voz_recortada.wav'); sr, ch = w.getframerate(), w.getnchannels()
x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, ch).astype(float) / 32768
def nota(f, d=1.1):
    t = np.arange(int(sr * d)) / sr
    y = sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t * k) for m, a, k in [(1, 1, 4.2), (2, .45, 6), (3, .22, 8), (4.2, .12, 13)])
    return y * np.minimum(1, t / .003)
def pon(t, y, g):
    i = int(t * sr); y = y[:max(0, len(x) - i)] * g; x[i:i + len(y)] += y[:, None]
for t, g in [(37.64, .13), (39.43, .12)]: pon(t, nota(1318.5), g); pon(t + .24, nota(1046.5, 1.4), g)
for t, f in [(51.5, 1046.5), (52.1, 1174.7), (52.72, 1318.5)]: pon(t, nota(f, .7), .07)
pico = np.abs(x).max(); x *= min(1, .97 / pico)
o = wave.open('voz.wav', 'w'); o.setnchannels(ch); o.setsampwidth(2); o.setframerate(sr); o.writeframes((x * 32767).astype(np.int16).tobytes()); o.close(); print('pico', round(pico, 3))
