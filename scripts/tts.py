"""TTS CLI wrapper for Thời Gian Vô Tận using VieNeu-TTS."""

from __future__ import annotations

import argparse
import json
import time
from pathlib import Path

from vieneu import Vieneu

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_CONFIG_PATH = PROJECT_ROOT / "config" / "channel.json"


def load_tts_config(config_path: Path = DEFAULT_CONFIG_PATH) -> dict:
    with config_path.open("r", encoding="utf-8") as f:
        return json.load(f)["tts"]


def synthesize(
    text: str,
    output_path: Path,
    voice: str | None = None,
    silence_p: float | None = None,
    max_chars: int | None = None,
    config_path: Path = DEFAULT_CONFIG_PATH,
) -> dict:
    cfg = load_tts_config(config_path)
    selected_voice = voice or cfg["voice"]
    selected_silence = cfg["silence_p"] if silence_p is None else silence_p
    selected_max_chars = cfg["max_chars"] if max_chars is None else max_chars

    t0 = time.time()
    tts = Vieneu(mode=cfg.get("mode", "v3turbo"))
    load_s = time.time() - t0

    t1 = time.time()
    audio = tts.infer(
        text=text.strip(),
        voice=selected_voice,
        silence_p=selected_silence,
        max_chars=selected_max_chars,
    )
    gen_s = time.time() - t1

    output_path.parent.mkdir(parents=True, exist_ok=True)
    tts.save(audio, str(output_path))

    sample_rate = cfg.get("sample_rate", 48000)
    duration_s = len(audio) / sample_rate
    return {
        "output": str(output_path),
        "voice": selected_voice,
        "duration_s": round(duration_s, 2),
        "load_s": round(load_s, 2),
        "gen_s": round(gen_s, 2),
        "rtf": round(gen_s / duration_s, 2) if duration_s > 0 else 0.0,
    }


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Generate Vietnamese voiceover using channel default voice (Hải Đăng)."
    )
    src = parser.add_mutually_exclusive_group(required=True)
    src.add_argument("-t", "--text", help="Inline text to synthesize.")
    src.add_argument("-f", "--file", type=Path, help="Path to a UTF-8 text script file.")
    parser.add_argument(
        "-o",
        "--out",
        type=Path,
        default=PROJECT_ROOT / "outputs" / "voiceover.wav",
        help="Output WAV path (default: outputs/voiceover.wav).",
    )
    parser.add_argument("--voice", help="Override preset voice name.")
    parser.add_argument("--silence", type=float, help="Pause duration between chunks (seconds).")
    parser.add_argument("--max-chars", type=int, help="Max characters per chunk.")
    args = parser.parse_args()

    text = args.text if args.text is not None else args.file.read_text(encoding="utf-8")
    stats = synthesize(
        text=text,
        output_path=args.out,
        voice=args.voice,
        silence_p=args.silence,
        max_chars=args.max_chars,
    )
    print(json.dumps(stats, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
