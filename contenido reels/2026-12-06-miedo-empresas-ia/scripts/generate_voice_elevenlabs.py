#!/usr/bin/env python3
"""Synthesize voiceover lines with ElevenLabs Liam + alignment timestamps,
trim/normalize to -16 LUFS WAVs, and emit voice_timing.json, captions.json,
captions.srt, and voice_clips.html.
"""
from __future__ import annotations

import base64
import hashlib
import json
import os
import re
import subprocess
import urllib.error
import urllib.request
from pathlib import Path

PROJECT_DIR = Path(__file__).resolve().parent.parent
ROOT_DIR = PROJECT_DIR.parent.parent
ENV_FILE = ROOT_DIR / ".env"
SCRIPT_FILE = PROJECT_DIR / "script.json"
VOICE_DIR = PROJECT_DIR / "assets" / "voice"
RAW_DIR = VOICE_DIR / "_raw"
CACHE_DIR = VOICE_DIR / "_cache"


def load_elevenlabs_key() -> str:
    key = os.environ.get("ELEVENLABS_API_KEY", "").strip()
    if key:
        return key
    if ENV_FILE.exists():
        for raw_line in ENV_FILE.read_text(encoding="utf-8").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            if k.strip() == "ELEVENLABS_API_KEY":
                return v.strip().strip('"').strip("'")
    raise RuntimeError("ELEVENLABS_API_KEY not found in environment or .env")


def call_elevenlabs_with_timestamps(
    api_key: str,
    voice_id: str,
    model_id: str,
    speed: float,
    text: str,
    cache_path: Path,
) -> dict:
    payload = {
        "text": text,
        "model_id": model_id,
        "voice_settings": {
            "stability": 0.50,
            "similarity_boost": 0.78,
            "style": 0.25,
            "use_speaker_boost": True,
            "speed": speed,
        },
    }
    cache_key = hashlib.sha256(
        json.dumps({"voice_id": voice_id, **payload}, sort_keys=True, ensure_ascii=False).encode("utf-8")
    ).hexdigest()[:16]
    meta_cache = cache_path.with_suffix(".json")
    if meta_cache.exists():
        cached = json.loads(meta_cache.read_text(encoding="utf-8"))
        if cached.get("cache_key") == cache_key and cache_path.exists():
            return cached["response"]

    url = (
        f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}/with-timestamps"
        "?output_format=mp3_44100_128"
    )
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "xi-api-key": api_key,
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"ElevenLabs HTTP {exc.code}: {body[:400]}") from exc

    audio_b64 = data.get("audio_base64")
    if not audio_b64:
        raise RuntimeError("ElevenLabs response missing audio_base64")
    cache_path.parent.mkdir(parents=True, exist_ok=True)
    cache_path.write_bytes(base64.b64decode(audio_b64))

    slim = {
        "alignment": data.get("alignment"),
        "normalized_alignment": data.get("normalized_alignment"),
    }
    meta_cache.write_text(
        json.dumps({"cache_key": cache_key, "response": slim}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    return slim


def ffprobe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def detect_speech_bounds(mp3_path: Path, raw_dur: float) -> tuple[float, float]:
    proc = subprocess.run(
        [
            "ffmpeg",
            "-hide_banner",
            "-i",
            str(mp3_path),
            "-af",
            "silencedetect=noise=-45dB:d=0.03",
            "-f",
            "null",
            "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    log = proc.stderr
    lead_trim = 0.0
    end_cut = raw_dur

    starts = [float(m.group(1)) for m in re.finditer(r"silence_start:\s*([0-9.]+)", log)]
    ends = [float(m.group(1)) for m in re.finditer(r"silence_end:\s*([0-9.]+)", log)]

    # If silence starts right at ~0.0, trim up to (silence_end - 0.015)
    if starts and starts[0] <= 0.03 and ends:
        lead_trim = max(0.0, ends[0] - 0.015)

    # Check if there is trailing silence after the last silence_start
    if starts:
        last_start = starts[-1]
        # If last silence_start has no matching silence_end after it, or silence_end is at the end
        if len(starts) > len(ends) or (ends and abs(ends[-1] - raw_dur) < 0.08):
            if last_start > lead_trim + 0.2:
                end_cut = min(raw_dur, last_start + 0.04)

    return round(lead_trim, 4), round(end_cut, 4)


def trim_and_normalize(mp3_path: Path, wav_path: Path) -> tuple[float, float]:
    raw_dur = ffprobe_duration(mp3_path)
    lead_trim, end_cut = detect_speech_bounds(mp3_path, raw_dur)
    trim_dur = max(0.2, end_cut - lead_trim)

    wav_path.parent.mkdir(parents=True, exist_ok=True)
    af = (
        f"atrim=start={lead_trim:.4f}:duration={trim_dur:.4f},"
        "asetpts=PTS-STARTPTS,"
        "loudnorm=I=-16:TP=-1.5:LRA=11"
    )
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            "-i",
            str(mp3_path),
            "-af",
            af,
            "-ar",
            "48000",
            "-ac",
            "2",
            "-c:a",
            "pcm_s16le",
            str(wav_path),
        ],
        check=True,
    )
    final_dur = ffprobe_duration(wav_path)
    return lead_trim, final_dur


def extract_words_from_alignment(
    text: str,
    alignment: dict | None,
    lead_trim: float,
    final_dur: float,
) -> list[dict]:
    if alignment and alignment.get("characters"):
        chars = alignment["characters"]
        starts = alignment["character_start_times_seconds"]
        ends = alignment["character_end_times_seconds"]
        words = []
        buf = []
        w_start = None
        w_end = None
        for ch, s, e in zip(chars, starts, ends):
            if ch.isspace():
                if buf:
                    words.append(
                        {
                            "text": "".join(buf),
                            "start": round(max(0.0, w_start - lead_trim), 3),
                            "end": round(min(final_dur, max(0.0, w_end - lead_trim)), 3),
                        }
                    )
                    buf = []
                    w_start = None
                    w_end = None
            else:
                if w_start is None:
                    w_start = s
                w_end = e
                buf.append(ch)
        if buf:
            words.append(
                {
                    "text": "".join(buf),
                    "start": round(max(0.0, w_start - lead_trim), 3),
                    "end": round(min(final_dur, max(0.0, w_end - lead_trim)), 3),
                }
            )
        if words:
            for w in words:
                if w["end"] <= w["start"]:
                    w["end"] = round(min(final_dur, w["start"] + 0.08), 3)
            return words

    # Fallback: character-proportional timing
    tokens = text.split()
    total_chars = max(1, sum(len(t) for t in tokens))
    cursor = 0.02
    usable = max(0.2, final_dur - 0.04)
    words = []
    for tok in tokens:
        dur = usable * (len(tok) / total_chars)
        words.append(
            {
                "text": tok,
                "start": round(cursor, 3),
                "end": round(min(final_dur, cursor + dur), 3),
            }
        )
        cursor += dur
    return words


def build_caption_groups(all_words: list[dict], max_words: int = 3) -> list[dict]:
    groups = []
    cur = []
    for idx, w in enumerate(all_words):
        cur.append(w)
        nxt = all_words[idx + 1] if idx + 1 < len(all_words) else None
        ends_sentence = bool(re.search(r"[.?!:…]$", w["text"]))
        long_gap = nxt is not None and (nxt["start"] - w["end"]) >= 0.18
        same_line = nxt is not None and nxt["line_id"] == w["line_id"]
        if len(cur) >= max_words or ends_sentence or long_gap or not same_line or nxt is None:
            g_start = round(cur[0]["start"], 3)
            g_end = round(cur[-1]["end"] + 0.10, 3)
            if nxt is not None and nxt["line_id"] == w["line_id"] and (nxt["start"] - cur[-1]["end"]) < 0.14:
                g_end = round(nxt["start"] - 0.02, 3)
            if g_end <= cur[-1]["end"]:
                g_end = round(cur[-1]["end"] + 0.06, 3)
            groups.append(
                {
                    "id": f"c{len(groups) + 1:02d}",
                    "line_id": cur[0]["line_id"],
                    "beat": cur[0]["beat"],
                    "start": g_start,
                    "end": g_end,
                    "text": " ".join(x["text"] for x in cur),
                    "words": [
                        {"text": x["text"], "start": x["start"], "end": x["end"]}
                        for x in cur
                    ],
                }
            )
            cur = []
    return groups


def build_ducking_automation(lines_out: list[dict], total_dur: float) -> list[dict]:
    pts: list[dict] = [{"time": 0.0, "value": 1.0}]
    for i, ln in enumerate(lines_out):
        s = ln["speech_start"]
        e = ln["speech_end"]
        prev_end = lines_out[i - 1]["speech_end"] if i > 0 else 0.0
        gap_before = s - prev_end
        if i == 0 or gap_before > 0.30:
            if i > 0:
                pts.append({"time": round(prev_end + 0.12, 3), "value": 1.0})
            pts.append({"time": round(max(0.0, s - 0.12), 3), "value": 1.0})
            pts.append({"time": round(s, 3), "value": 0.35})
        # Stay ducked through line end
        pts.append({"time": round(e, 3), "value": 0.35})
    last_end = lines_out[-1]["speech_end"]
    pts.append({"time": round(min(total_dur, last_end + 0.35), 3), "value": 1.0})
    pts.append({"time": round(total_dur, 3), "value": 1.0})
    return pts


def fmt_srt_time(sec: float) -> str:
    ms = int(round(sec * 1000))
    h, rem = divmod(ms, 3600000)
    m, rem = divmod(rem, 60000)
    s, ms = divmod(rem, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def main() -> None:
    api_key = load_elevenlabs_key()
    cfg = json.loads(SCRIPT_FILE.read_text(encoding="utf-8"))
    voice_id = cfg["voice_id"]
    model_id = cfg.get("model_id", "eleven_multilingual_v2")
    speed = float(cfg.get("speed", 1.0))
    cursor = float(cfg.get("start", 0.20))
    default_gap = float(cfg.get("gap", 0.16))
    end_hold = float(cfg.get("end_hold", 2.5))
    cap_words = int(cfg.get("caption_words", 3))

    lines_out = []
    all_words = []

    for idx, ln in enumerate(cfg["lines"]):
        lid = ln["id"]
        text = ln["text"]
        raw_mp3 = RAW_DIR / f"{lid}.mp3"
        wav_path = VOICE_DIR / f"{lid}.wav"

        resp = call_elevenlabs_with_timestamps(
            api_key=api_key,
            voice_id=voice_id,
            model_id=model_id,
            speed=speed,
            text=text,
            cache_path=raw_mp3,
        )
        lead_trim, wav_dur = trim_and_normalize(raw_mp3, wav_path)
        local_words = extract_words_from_alignment(
            text=text,
            alignment=resp.get("alignment") or resp.get("normalized_alignment"),
            lead_trim=lead_trim,
            final_dur=wav_dur,
        )

        if "at" in ln:
            speech_start = float(ln["at"])
        else:
            gap_before = float(ln.get("gap_before", 0.0 if idx == 0 else default_gap))
            speech_start = cursor + gap_before

        speech_start = round(speech_start, 3)
        speech_end = round(speech_start + wav_dur, 3)

        global_words = []
        for w in local_words:
            gw = {
                "text": w["text"],
                "start": round(speech_start + w["start"], 3),
                "end": round(speech_start + w["end"], 3),
                "local_start": w["start"],
                "local_end": w["end"],
                "line_id": lid,
                "beat": ln["beat"],
            }
            global_words.append(gw)
            all_words.append(gw)

        lines_out.append(
            {
                "id": lid,
                "beat": ln["beat"],
                "text": text,
                "audio": f"assets/voice/{lid}.wav",
                "duration": round(wav_dur, 3),
                "speech_start": speech_start,
                "speech_end": speech_end,
                "words": global_words,
            }
        )
        cursor = speech_end + float(ln.get("pause_after", 0.0))

    suggested_duration = round(lines_out[-1]["speech_end"] + end_hold, 2)
    captions = build_caption_groups(all_words, max_words=cap_words)
    ducking = build_ducking_automation(lines_out, suggested_duration)

    timing_payload = {
        "voice": f"ElevenLabs {cfg.get('voice_name', 'Liam')} ({voice_id})",
        "model_id": model_id,
        "speed": speed,
        "suggested_duration": suggested_duration,
        "lines": lines_out,
        "words": all_words,
        "ducking": ducking,
    }
    (PROJECT_DIR / "voice_timing.json").write_text(
        json.dumps(timing_payload, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    (PROJECT_DIR / "captions.json").write_text(
        json.dumps(captions, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    srt_lines = []
    for i, c in enumerate(captions, 1):
        srt_lines.append(f"{i}\n{fmt_srt_time(c['start'])} --> {fmt_srt_time(c['end'])}\n{c['text']}\n")
    (PROJECT_DIR / "captions.srt").write_text("\n".join(srt_lines), encoding="utf-8")

    clips_html = []
    for ln in lines_out:
        clips_html.append(
            f'<audio id="vo-{ln["id"]}" class="clip" src="{ln["audio"]}" '
            f'data-start="{ln["speech_start"]}" data-duration="{ln["duration"]}" '
            f'data-volume="1" data-track-index="10"></audio>'
        )
    duck_json = json.dumps({"volume": ducking})
    clips_html.append(
        f'<audio id="bgm-theater" class="clip" src="assets/bgm/bgm-theater.mp3" '
        f'data-start="0" data-duration="{suggested_duration}" data-volume="0.36" '
        f'data-fade-out="1.2" data-automation=\'{duck_json}\' data-track-index="11"></audio>'
    )
    (PROJECT_DIR / "voice_clips.html").write_text("\n".join(clips_html) + "\n", encoding="utf-8")

    print(f"Synthesized {len(lines_out)} lines with ElevenLabs Liam. Total suggested_duration={suggested_duration}s")
    for ln in lines_out:
        print(f"  {ln['id']} [{ln['beat']}] {ln['speech_start']:.3f}s -> {ln['speech_end']:.3f}s ({ln['duration']:.3f}s): {ln['text']}")


if __name__ == "__main__":
    main()
