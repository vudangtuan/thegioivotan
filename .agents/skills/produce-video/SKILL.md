---
name: produce-video
description: >-
  Quy trình tương tác từng bước để sản xuất 1 tập video hoàn chỉnh (YouTube
  Shorts 9:16 hoặc video dài 16:9) cho kênh Thời Gian Vô Tận: hỏi chọn định
  dạng (Short hay video dài), đề xuất danh sách chủ đề, khởi tạo thư mục tập
  riêng, kiểm chứng nguồn uy tín, viết kịch bản chống tắt kiếm tiền, xuất giọng
  Hải Đăng + SFX, dựng hoạt hình 2D mượt bằng Remotion, kiểm tra khung hình và
  render MP4. BẮT BUỘC dừng lại sau mỗi bước và chỉ chuyển bước khi người dùng
  xác nhận "next". Kích hoạt khi người dùng yêu cầu làm video mới, sản xuất tập
  mới, hoặc chạy quy trình làm video cho kênh.
---

# Quy Trình Sản Xuất Video Tương Tác — Thời Gian Vô Tận

Luôn tuân thủ tuyệt đối các quy tắc trong [AGENTS.md](../../../AGENTS.md).

> **QUY TẮC DỪNG BẮT BUỘC (STEP GATE):**
> - **Tuyệt đối không tự ý chạy gộp nhiều bước cùng lúc.**
> - Sau khi hoàn thành **mỗi bước**, phải trình bày tóm tắt kết quả rõ ràng cho người dùng xem, hỏi xem cần chỉnh sửa gì không, và **DỪNG LẠI chờ phản hồi**.
> - **CHỈ KHI người dùng nhắn `next`** (hoặc yêu cầu sang bước tiếp theo) mới được thực hiện bước kế tiếp. Nếu người dùng góp ý chỉnh sửa, phải sửa ngay tại bước hiện tại và tiếp tục chờ lệnh `next`.

---

## Bước 1: Chọn định dạng (Short hay Video dài) & Đề xuất chủ đề

1. Nếu người dùng chưa nêu rõ định dạng, hỏi trước: **làm YouTube Shorts (dọc 9:16, ~45–60 giây) hay Video dài (ngang 16:9, ~5–15 phút)?**
   - Nếu người dùng đã nói sẵn định dạng (nhưng chưa chọn chủ đề), chuyển ngay sang gợi ý chủ đề.
2. Đề xuất danh sách **5 chủ đề có thật, hấp dẫn và đa dạng lĩnh vực** (khoa học, tự nhiên, vũ trụ, tâm lý học, kinh tế, văn hóa, công nghệ, địa lý, lịch sử, bí ẩn có thật — **không gò bó chỉ làm lịch sử**, và tránh trùng các tập đã có trong `episodes/`). Mỗi chủ đề nêu ngắn gọn:
   - Tên chủ đề & Hook 3 giây đầu
   - Góc nhìn phân tích / yếu tố bất ngờ
   - Điểm nhấn hoạt hình 2D mượt (sơ đồ cơ chế, bản đồ, biểu đồ, mô phỏng 2D...)
3. Cho phép người dùng chọn 1 chủ đề trong danh sách hoặc tự đưa chủ đề riêng.
4. **DỪNG LẠI** — chờ người dùng chọn định dạng/chủ đề và xác nhận `next` để sang Bước 2.

---

## Bước 2: Khởi tạo thư mục tập & Kiểm chứng nguồn uy tín (`sources.md`)

1. Kiểm tra thư mục `episodes/` để lấy số thứ tự kế tiếp (`001`, `002`, ...) và chạy script khởi tạo thư mục độc lập:
   ```bash
   uv run python .agents/skills/produce-video/scripts/init_episode.py \
     --type <short|ep> \
     --id <NNN> \
     --slug <ten-tap-khong-dau> \
     --title "<Tiêu đề dự kiến>"
   ```
2. Tra cứu thông tin từ **ít nhất 2 nguồn uy tín độc lập** đúng chuyên ngành của chủ đề (VD: Nature, Science, NASA, National Geographic, Smithsonian, Britannica, BBC, Reuters, WHO, tài liệu nghiên cứu/bảo tàng, báo chí chính thống...).
3. Đối chiếu toàn bộ **dữ kiện, cơ chế khoa học, ngày tháng, nhân vật, địa danh, số liệu** (tuyệt đối không bịa đặt; số liệu ước tính hoặc giả thuyết còn tranh cãi phải ghi chú rõ).
4. Ghi đầy đủ bảng dữ kiện đã xác minh kèm URL nguồn vào `episodes/<episode>/sources.md`.
5. Trình bày tóm tắt các dữ kiện chính + đường link nguồn đã kiểm chứng cho người dùng duyệt.
6. **DỪNG LẠI** — chờ người dùng nhắn `next` để sang Bước 3.

---

## Bước 3: Viết kịch bản độc bản & Thiết kế đồ họa 2D (`script.md` & `metadata.json`)

1. Chọn **bảng màu nhấn (accent palette)** và **ý tưởng đồ họa 2D riêng** cho tập này (không Chibi, không lặp lại template cũ).
2. Viết kịch bản hoàn chỉnh vào `episodes/<episode>/script.md`:
   - Hook 3 giây đầu hấp dẫn, không dùng câu mở/kết rập khuôn.
   - Có ít nhất **1 góc nhìn phân tích / nguyên nhân – cơ chế / hệ quả thực tế** (an toàn BKT YouTube).
   - Văn phong tự nhiên cho giọng đọc **Hải Đăng** (câu ngắn kịch tính đan xen câu giải thích mạch lạc).
   - Phân cảnh rõ ràng: lời thoại, mô tả chuyển động 2D chi tiết, ghi chú SFX/âm nền.
3. Điền thông tin sơ bộ (tiêu đề SEO, mô tả, tags, accent palette) vào `episodes/<episode>/metadata.json`.
4. Trình bày kịch bản từng cảnh + định hướng hình ảnh 2D cho người dùng đọc duyệt và chỉnh sửa câu chữ nếu muốn.
5. **DỪNG LẠI** — chờ người dùng nhắn `next` để sang Bước 4.

---

## Bước 4: Xuất giọng đọc Hải Đăng & Âm thanh đồng bộ (`audio/`)

1. Tạo giọng đọc từng cảnh bằng **VieNeu-TTS v3 Turbo** — giọng **Hải Đăng** (48 kHz, đọc cấu hình từ `config/channel.json`) vào `episodes/<episode>/audio/`.
2. Tạo/chuẩn bị âm nền & hiệu ứng SFX riêng phù hợp bối cảnh tập (âm nền nhỏ gọn, không lấn giọng đọc).
3. Đồng bộ file audio sang `video/public/audio/<episode>/` và xuất `video/src/episodes/<episode>/audioMeta.json` chứa thời lượng chính xác từng cảnh.
4. Báo cáo bảng thời lượng từng cảnh + tổng thời lượng dự kiến + đường dẫn file `.wav` để người dùng nghe thử nếu muốn.
5. **DỪNG LẠI** — chờ người dùng nhắn `next` để sang Bước 5.

---

## Bước 5: Dựng hoạt hình 2D mượt bằng Remotion & Kiểm duyệt khung hình (`preview`)

1. Dựng bộ cảnh hoạt hình 2D mượt độc bản trong `video/src/episodes/<episode>/`:
   - Shorts `9:16`: `1080×1920`, `60fps` (chừa vùng an toàn Shorts: dưới ≥ 280px, phải ≥ 120px, trên ≥ 120px).
   - Video dài `16:9`: `1920×1080`, `30fps` hoặc `60fps`.
   - Chuyển động mượt có chủ đích (`spring()`, `interpolate()`, `@remotion/paths`, `@remotion/transitions`), không đứng yên quá 3 giây, không dùng Chibi.
2. Đăng ký `<Composition>` trong `video/src/Root.tsx`.
3. Chạy `npx tsc --noEmit` và chụp ảnh preview (`npx remotion still`) các cảnh chính vào `episodes/<episode>/output/preview/`.
4. Tự kiểm tra trực quan và gửi các ảnh preview kèm rà soát checklist 5 mục (`AGENTS.md`) cho người dùng xem trước khi render chính thức.
5. **DỪNG LẠI** — chờ người dùng nhắn `next` để sang Bước 6.

---

## Bước 6: Render MP4 thành phẩm & Hoàn thiện bàn giao (`output/`)

1. Render video MP4 thành phẩm vào đúng thư mục tập:
   ```bash
   cd video && npx remotion render <CompositionId> ../episodes/<episode>/output/<episode>.mp4 --concurrency=4
   ```
2. Kiểm tra file xuất bằng `ffprobe` (H.264, độ phân giải, FPS, AAC 48 kHz, thời lượng).
3. Hoàn thiện `episodes/<episode>/metadata.json` (tiêu đề, mô tả YouTube có trích dẫn nguồn, hashtags/tags).
4. Bàn giao file MP4 thành phẩm, ảnh preview và metadata đăng YouTube cho người dùng.
