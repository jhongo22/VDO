#!/usr/bin/env python3
"""Roll fresh creative directions for a cartoon video and keep a history of what was used.

Commands
  roll    Print N candidate directions that avoid what recent videos used.
  record  Append the direction a finished video actually used to the history file.
  recent  Show the last K entries of the history file.
  menu    List every option of every dimension with its one-line gloss.

Examples
  python3 direction.py roll --history ../cartoon-history.jsonl --intent teach
  python3 direction.py roll --fix art=paper-cutout --fix cast=duo --json
  python3 direction.py record --history ../cartoon-history.jsonl --json '{"slug": "...", ...}'

The ids printed here are the ids used in references/*.md. Randomness here is for planning only;
compositions themselves must stay deterministic.
"""
from __future__ import annotations

import argparse
import datetime as _dt
import json
import os
import random
import sys

# id -> (gloss, intents it fits)
STRUCTURES = {
    "problem-solution": ("pain in frame 0 -> why the old way fails -> the fix arrives -> payoff + CTA", {"sell", "teach"}),
    "before-after": ("the same moment twice: chaos, then calm; the change is the hero", {"sell", "teach"}),
    "countdown": ("N items, each its own mini-world, escalating to the best or worst one", {"teach", "entertain", "sell"}),
    "mystery-reveal": ("a strange situation or question -> clues -> a reveal that reframes it", {"teach", "entertain", "sell"}),
    "fable": ("animal or object characters, a choice, a consequence, a one-line moral", {"inspire", "teach", "entertain"}),
    "mini-journey": ("want -> obstacle -> help or insight -> transformed", {"inspire", "sell", "teach"}),
    "sketch": ("setup -> escalation -> twist -> button gag", {"entertain", "sell"}),
    "myth-vs-fact": ("the myth acted out big -> record scratch -> what is actually true", {"teach", "sell"}),
    "object-pov": ("told in first person by an object, organ, animal or thing", {"teach", "entertain", "inspire"}),
    "inside-the-machine": ("the camera travels through a mechanism; each stop is one step of how it works", {"teach"}),
    "rule-of-three": ("the same scenario three times; the third breaks the pattern", {"entertain", "sell", "teach"}),
    "reverse-open": ("open on the spectacular end, then rewind: how did we get here?", {"entertain", "sell", "inspire"}),
}

ART = {
    "bold-outline": "thick ink outlines, flat bright fills, one cel shadow",
    "flat-geometric": "no outlines, geometric shapes, soft gradient shading",
    "paper-cutout": "layered paper with texture and cast shadows, stop-motion stepping",
    "chalkboard": "slate ground, chalk strokes drawn on, dusty texture",
    "notebook-doodle": "lined paper, ballpoint lines that boil, highlighter accents",
    "rubber-hose": "1930s bouncy noodle limbs, sepia or black and white plus one color, film grain",
    "mid-century": "1950s limited palette, angular shapes, fills offset from the lines",
    "isometric-diorama": "a tiny isometric world the camera glides over",
    "neon-night": "a night world, neon-tube outlines, glow only on signs and lights",
    "storybook-watercolor": "soft wash shapes, bleeding edges, serif type",
    "pixel-art": "chunky pixels, stepped motion, crisp edges",
    "clay-soft": "soft rounded volumes with gradients and highlights, squishy motion",
    "shadow-puppet": "silhouettes against a glowing backdrop, one accent color",
    "comic-halftone": "panels, halftone dots, speed lines, onomatopoeia",
    "blueprint": "blue technical paper, white line drawings, dimension arrows",
}

CAMERA = {
    "stage": "locked theater framing; the characters do the moving; cut between stages",
    "one-take": "one continuous camera move through a single big world, no cuts",
    "endless-zoom": "dive into a detail that turns out to be the next world, again and again",
    "side-scroll": "horizontal tracking with 3-4 parallax layers",
    "vertical-travel": "the camera falls or climbs through stacked layers (made for 9:16)",
    "comic-panels": "the camera hops from panel to panel on one page",
    "doc-handheld": "seeded gentle shake and push-ins, like a nature documentary",
    "top-down": "bird's-eye view of a table, map, floor or board game",
}

TRANSITIONS = {
    "object-becomes-world": "a prop grows past the frame and its fill becomes the next scene",
    "match-cut": "one shape holds while the world around it changes",
    "whip-pan": "a fast smear into the next scene, which lands blurred and sharpens",
    "iris": "a circle opens or closes on the point of action",
    "color-flood": "the hero stays while the whole ground changes color",
    "paper-tear": "the frame tears, folds or peels to reveal the next scene",
    "dive-through": "the camera dives through a mouth, eye, door, screen or keyhole",
    "prop-wipe": "a character or prop crosses the frame and wipes in the next scene",
}

PALETTE = {
    "sunny-warm": "warm daylight: butter, tangerine, terracotta, sky",
    "dusk-cool": "blue hour: indigo, lilac, teal, one warm window light",
    "candy-pastel": "soft pastels with one saturated pop",
    "earthy-muted": "clay, moss, ochre, bone; calm and tactile",
    "duotone-pop": "two strong colors plus ink, nothing else",
    "jewel-tones": "emerald, sapphire, ruby, gold on deep grounds",
    "mono-plus-accent": "one hue in many values plus a single accent",
    "retro-faded": "sun-faded print colors, slight misregistration",
    "night-vivid": "near-black ground with saturated lights",
}

NARRATOR = {
    "warm-storyteller": "unhurried, smiling, like a bedtime story",
    "deadpan": "flat and dry; the visuals do the joking",
    "hype": "fast, punchy, energetic",
    "whisper-secret": "conspiratorial, as if sharing a secret",
    "documentary": "serious nature-documentary voice over silly visuals",
    "curious-kid": "wonder and questions, discovering it with the viewer",
    "first-person": "one of the characters tells it",
    "duet": "two voices trade lines (narrator + character, or two characters)",
}

CAST = {
    "objects-only": "no characters: objects and props are the actors",
    "solo": "one character and their props",
    "duo": "two characters with a clear contrast",
    "trio": "three characters, each with one job in the story",
    "ensemble": "a group or crowd that acts as one character",
}

DIMENSIONS = {
    "structure": STRUCTURES,
    "art": ART,
    "camera": CAMERA,
    "transition": TRANSITIONS,
    "palette": PALETTE,
    "narrator": NARRATOR,
    "cast": CAST,
}

# How many of the most recent videos each dimension should avoid repeating.
AVOID_LAST = {"structure": 3, "art": 4, "camera": 3, "transition": 3, "palette": 3, "narrator": 2, "cast": 1}
INTENTS = {"sell", "teach", "entertain", "inspire"}


def gloss(dim: str, value: str) -> str:
    entry = DIMENSIONS[dim].get(value)
    if entry is None:
        return "(custom)"
    return entry[0] if isinstance(entry, tuple) else entry


def load_history(path: str) -> list[dict]:
    if not path or not os.path.exists(path):
        return []
    rows = []
    with open(path, encoding="utf-8") as fh:
        for n, line in enumerate(fh, 1):
            line = line.strip()
            if not line:
                continue
            try:
                rows.append(json.loads(line))
            except json.JSONDecodeError:
                print(f"warning: skipping unreadable history line {n}", file=sys.stderr)
    return rows


def parse_fix(items: list[str]) -> dict:
    fixed = {}
    for item in items or []:
        if "=" not in item:
            sys.exit(f"--fix expects key=value, got {item!r}")
        key, value = (s.strip() for s in item.split("=", 1))
        if key not in DIMENSIONS:
            sys.exit(f"unknown dimension {key!r}; use one of: {', '.join(DIMENSIONS)}")
        if value not in DIMENSIONS[key]:
            print(f"note: {key}={value!r} is not in the menu; keeping it as a custom value", file=sys.stderr)
        fixed[key] = value
    return fixed


def pool_for(dim: str, history: list[dict], intent: str | None) -> list[str]:
    options = list(DIMENSIONS[dim])
    if dim == "structure" and intent:
        fitting = [k for k in options if intent in STRUCTURES[k][1]]
        options = fitting or options
    recent = [row.get(dim) for row in reversed(history)][: AVOID_LAST[dim]]
    fresh = [o for o in options if o not in recent]
    if fresh:
        return fresh
    # Everything was used recently: fall back to the least recently used options.
    last_seen = {}
    for idx, row in enumerate(history):
        if row.get(dim) in options:
            last_seen[row[dim]] = idx
    oldest = min(last_seen.get(o, -1) for o in options)
    return [o for o in options if last_seen.get(o, -1) == oldest]


def roll(args) -> None:
    rng = random.Random(args.seed) if args.seed is not None else random.SystemRandom()
    history = load_history(args.history)
    fixed = parse_fix(args.fix)
    if args.intent and args.intent not in INTENTS:
        sys.exit(f"--intent must be one of: {', '.join(sorted(INTENTS))}")

    candidates = [dict() for _ in range(args.n)]
    for dim in DIMENSIONS:
        if dim in fixed:
            for cand in candidates:
                cand[dim] = fixed[dim]
            continue
        pool = pool_for(dim, history, args.intent)
        # Make the candidates differ from each other where the pool allows it.
        picks = rng.sample(pool, len(pool))
        while len(picks) < args.n:
            picks += rng.sample(pool, len(pool))
        for cand, value in zip(candidates, picks):
            cand[dim] = value

    if args.json:
        out = [{dim: {"id": c[dim], "gloss": gloss(dim, c[dim])} for dim in DIMENSIONS} for c in candidates]
        print(json.dumps({"history_entries": len(history), "candidates": out}, ensure_ascii=False, indent=2))
        return

    print(f"History: {len(history)} earlier video(s) considered" + (f" ({args.history})" if args.history else ""))
    if fixed:
        print("Fixed by the person: " + ", ".join(f"{k}={v}" for k, v in fixed.items()))
    for i, cand in enumerate(candidates, 1):
        print(f"\nCandidate {chr(64 + i)}")
        for dim in DIMENSIONS:
            print(f"  {dim:<10} {cand[dim]:<22} {gloss(dim, cand[dim])}")
    if history:
        worlds = [row.get("world") for row in history[-8:] if row.get("world")]
        if worlds:
            print("\nRecent worlds to stay away from:")
            for w in worlds:
                print(f"  - {w}")
        chars = [row.get("characters") for row in history[-8:] if row.get("characters")]
        if chars:
            print("Recent characters to stay away from:")
            for c in chars:
                print(f"  - {c}")
    print("\nTurn each candidate into a concept (world, cast, first two seconds, beats, signature move),")
    print("drop the most predictable, and record the one you build with `direction.py record`.")


def record(args) -> None:
    if not args.history:
        sys.exit("record needs --history")
    raw = args.json
    if args.file:
        with open(args.file, encoding="utf-8") as fh:
            raw = fh.read()
    if not raw:
        sys.exit("record needs --json '{...}' or --file path.json")
    try:
        entry = json.loads(raw)
    except json.JSONDecodeError as exc:
        sys.exit(f"invalid JSON: {exc}")
    if not isinstance(entry, dict):
        sys.exit("the entry must be a JSON object")
    missing = [d for d in DIMENSIONS if not entry.get(d)]
    if missing:
        print("warning: missing " + ", ".join(missing) + "; later rolls can't avoid what isn't recorded", file=sys.stderr)
    for key in ("world", "characters", "signature"):
        if not entry.get(key):
            print(f"warning: no {key!r} recorded; it helps the next video stay away from it", file=sys.stderr)
    entry.setdefault("date", _dt.date.today().isoformat())
    folder = os.path.dirname(os.path.abspath(args.history))
    os.makedirs(folder, exist_ok=True)
    with open(args.history, "a", encoding="utf-8") as fh:
        fh.write(json.dumps(entry, ensure_ascii=False) + "\n")
    print(f"recorded {entry.get('slug', '(no slug)')} -> {args.history}")


def recent(args) -> None:
    history = load_history(args.history)
    if not history:
        print("no history yet")
        return
    for row in history[-args.k:]:
        dims = ", ".join(f"{d}={row.get(d, '?')}" for d in DIMENSIONS)
        print(f"{row.get('date', '?')}  {row.get('slug', '?')}: {dims}")
        if row.get("world"):
            print(f"    world: {row['world']}")


def menu(_args) -> None:
    for dim, options in DIMENSIONS.items():
        print(f"\n{dim}")
        for key in options:
            print(f"  {key:<22} {gloss(dim, key)}")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_roll = sub.add_parser("roll", help="print candidate directions")
    p_roll.add_argument("--history", default="cartoon-history.jsonl")
    p_roll.add_argument("--intent", help="sell | teach | entertain | inspire (filters structures)")
    p_roll.add_argument("--fix", action="append", help="dimension=value the person already chose (repeatable)")
    p_roll.add_argument("-n", type=int, default=3, help="number of candidates (default 3)")
    p_roll.add_argument("--seed", type=int, help="seed, only to reproduce a roll")
    p_roll.add_argument("--json", action="store_true")
    p_roll.set_defaults(func=roll)

    p_rec = sub.add_parser("record", help="append the direction a finished video used")
    p_rec.add_argument("--history", default="cartoon-history.jsonl")
    p_rec.add_argument("--json", help="the entry as a JSON object")
    p_rec.add_argument("--file", help="read the entry from a JSON file instead")
    p_rec.set_defaults(func=record)

    p_recent = sub.add_parser("recent", help="show the last entries")
    p_recent.add_argument("--history", default="cartoon-history.jsonl")
    p_recent.add_argument("-k", type=int, default=8)
    p_recent.set_defaults(func=recent)

    p_menu = sub.add_parser("menu", help="list every option")
    p_menu.set_defaults(func=menu)

    args = parser.parse_args()
    if getattr(args, "n", 1) < 1:
        sys.exit("-n must be at least 1")
    args.func(args)


if __name__ == "__main__":
    main()