"""Generate synchronized per-scene voiceovers for the Remotion 2D demo using Hải Đăng voice."""

from __future__ import annotations

import json
import time
from pathlib import Path

from vieneu import Vieneu

PROJECT_ROOT = Path(__file__).resolve().parent.parent
CONFIG_PATH = PROJECT_ROOT / "config" / "channel.json"
VIDEO_PUBLIC_AUDIO = PROJECT_ROOT / "video" / "public" / "audio"
VIDEO_META_PATH = PROJECT_ROOT / "video" / "src" / "demoAudioMeta.json"

SCENES = [
    {
        "id": "scene1",
        "title": "Thời Gian Vô Tận",
        "text": "Chào mừng bạn đến với Thời Gian Vô Tận.",
        "lead_in_s": 0.8,
        "tail_pad_s": 0.9,
    },
    {
        "id": "scene2",
        "title": "Con Đường Tơ Lụa",
        "text": (
            "Hơn hai nghìn năm trước, những đoàn thương nhân đã vượt qua sa mạc mênh mông, "
            "mở ra Con Đường Tơ Lụa huyền thoại nối liền hai nền văn minh Đông và Tây."
        ),
        "lead_in_s": 0.4,
        "tail_pad_s": 0.7,
    },
    {
        "id": "scene3",
        "title": "Lật Mở Ký Ức Nhân Loại",
        "text": (
            "Mỗi dấu chân lịch sử đều ẩn chứa những câu chuyện kỳ lạ có thật. "
            "Hãy cùng chúng tôi khám phá dòng chảy bất tận của thời gian."
        ),
        "lead_in_s": 0.4,
        "tail_pad_s": 1.0,
    },
]


def main() -> None:
    cfg = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))["tts"]
    voice = cfg["voice"]
    sr = cfg.get("sample_rate", 48000)

    VIDEO_PUBLIC_AUDIO.mkdir(parents=True, exist_ok=True)
    VIDEO_META_PATH.parent.mkdir(parents=True, exist_ok=True)

    t0 = time.time()
    tts = Vieneu(mode=cfg.get("mode", "v3turbo"))
    print(f"Loaded VieNeu-TTS in {time.time() - t0:.2f}s (voice={voice})")

    meta = {"voice": voice, "sampleRate": sr, "scenes": []}

    for scene in SCENES:
        t1 = time.time()
        audio = tts.infer(
            text=scene["text"],
            voice=voice,
            silence_p=cfg.get("silence_p", 0.15),
            max_chars=cfg.get("max_chars", 256),
        )
        rel_audio = f"audio/{scene['id']}.wav"
        out_file = PROJECT_ROOT / "video" / "public" / rel_audio
        tts.save(audio, str(out_file))

        audio_dur = round(len(audio) / sr, 3)
        total_dur = round(scene["lead_in_s"] + audio_dur + scene["tail_pad_s"], 3)
        print(
            f"  [{scene['id']}] audio={audio_dur:.2f}s total={total_dur:.2f}s "
            f"(gen={time.time() - t1:.2f}s) -> {rel_audio}"
        )
        meta["scenes"].append(
            {
                "id": scene["id"],
                "title": scene["title"],
                "text": scene["text"],
                "audioFile": rel_audio,
                "audioDurationSec": audio_dur,
                "leadInSec": scene["lead_in_s"],
                "tailPadSec": scene["tail_pad_s"],
                "totalDurationSec": total_dur,
            }
        )

    VIDEO_META_PATH.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote scene metadata to {VIDEO_META_PATH}")


if __name__ == "__main__":
    main()
