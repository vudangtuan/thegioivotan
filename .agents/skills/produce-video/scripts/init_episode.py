"""Scaffold a new isolated episode directory for Thời Gian Vô Tận."""

from __future__ import annotations

import argparse
import json
from datetime import datetime, timezone
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[4]


def build_sources_template(episode_id: str, title: str) -> str:
    return f"""# Hồ Sơ Nguồn Kiểm Chứng — {title} (`{episode_id}`)

> Quy định: Mọi dữ kiện, cơ chế khoa học, mốc thời gian, nhân vật, địa danh và số liệu dùng trong `script.md` bắt buộc phải được đối chiếu từ ít nhất **2 nguồn uy tín độc lập**.

## 1. Danh sách nguồn uy tín đã kiểm chứng

1. **[Tên nguồn 1 — VD: Nature / NASA / Britannica / BBC]** — <URL>
2. **[Tên nguồn 2 — VD: Smithsonian / National Geographic / Tài liệu học thuật]** — <URL>

## 2. Bảng đối chiếu dữ kiện & số liệu

| Dữ kiện / Chi tiết | Nội dung đã xác minh | Nguồn đối chiếu | Ghi chú (ước tính / tranh cãi nếu có) |
| :--- | :--- | :--- | :--- |
| | | | |

## 3. Lưu ý kiểm duyệt (Zero Hallucination)

- [ ] Không có lời thoại, thí nghiệm hay tình tiết tự bịa.
- [ ] Mọi con số ước tính đều được ghi rõ là "ước tính" hoặc "khoảng".
- [ ] Toàn bộ dữ kiện, ngày tháng và tên riêng trong `script.md` khớp 100% với bảng trên.
"""


def build_script_template(episode_id: str, title: str, ep_type: str) -> str:
    aspect = "9:16 (1080x1920 — YouTube Shorts)" if ep_type == "short" else "16:9 (1920x1080 — Video dài)"
    return f"""# Kịch Bản — {title} (`{episode_id}`)

- **Định dạng:** {aspect}
- **Giọng đọc:** Hải Đăng (VieNeu-TTS v3 Turbo, 48 kHz)
- **Góc nhìn phân tích riêng của tập:** *(Điền nguyên nhân sâu xa / cơ chế / hệ quả thực tế)*
- **Bảng màu nhấn & phong cách 2D riêng:** *(Không Chibi — mô tả tông màu & vật thể 2D độc bản cho tập này)*

---

## Cảnh 1 — Hook (0–3 giây đầu)
- **Lời thoại (Hải Đăng):**
- **Hình ảnh 2D & Chuyển động:**
- **SFX / Âm nền:**

## Cảnh 2 — Bối cảnh / Đặt vấn đề
- **Lời thoại (Hải Đăng):**
- **Hình ảnh 2D & Chuyển động:**
- **SFX / Âm nền:**

## Cảnh 3 — Phân tích / Cơ chế / Cao trào
- **Lời thoại (Hải Đăng):**
- **Hình ảnh 2D & Chuyển động:**
- **SFX / Âm nền:**

## Cảnh 4 — Kết cục & Góc nhìn đọng lại
- **Lời thoại (Hải Đăng):**
- **Hình ảnh 2D & Chuyển động:**
- **SFX / Âm nền:**
"""


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Initialize a new isolated episode directory following AGENTS.md."
    )
    parser.add_argument(
        "--type",
        choices=["short", "ep"],
        required=True,
        help="Episode type: 'short' (9:16 Shorts) or 'ep' (16:9 Long-form).",
    )
    parser.add_argument(
        "--id",
        required=True,
        help="Numeric ID (e.g. 001, 002).",
    )
    parser.add_argument(
        "--slug",
        required=True,
        help="URL-safe lowercase slug (e.g. bi-an-giac-ngu).",
    )
    parser.add_argument(
        "--title",
        required=True,
        help="Working Vietnamese title for the episode.",
    )
    args = parser.parse_args()

    num_id = args.id.zfill(3) if args.id.isdigit() else args.id
    episode_dir_name = f"{args.type}-{num_id}-{args.slug.strip().lower()}"

    ep_root = PROJECT_ROOT / "episodes" / episode_dir_name
    remotion_dir = PROJECT_ROOT / "video" / "src" / "episodes" / episode_dir_name

    if ep_root.exists():
        raise SystemExit(f"Episode directory already exists: {ep_root}")

    for sub in ("audio", "assets", "output", "output/preview"):
        (ep_root / sub).mkdir(parents=True, exist_ok=True)
    remotion_dir.mkdir(parents=True, exist_ok=True)

    (ep_root / "sources.md").write_text(
        build_sources_template(episode_dir_name, args.title), encoding="utf-8"
    )
    (ep_root / "script.md").write_text(
        build_script_template(episode_dir_name, args.title, args.type), encoding="utf-8"
    )

    is_short = args.type == "short"
    metadata = {
        "episode_id": episode_dir_name,
        "type": args.type,
        "title": args.title,
        "description": "",
        "tags": ["Thời Gian Vô Tận", "Kiến thức thú vị", "Hoạt hình 2D"],
        "aspect_ratio": "9:16" if is_short else "16:9",
        "width": 1080 if is_short else 1920,
        "height": 1920 if is_short else 1080,
        "fps": 60 if is_short else 30,
        "voice": "Hải Đăng",
        "accent_palette": {
            "primary": "",
            "secondary": "",
            "background": "",
        },
        "created_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
    }
    (ep_root / "metadata.json").write_text(
        json.dumps(metadata, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    print(f"Created episode folder: {ep_root}")
    print(f"Created Remotion scene folder: {remotion_dir}")


if __name__ == "__main__":
    main()
