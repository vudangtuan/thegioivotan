"""Generate Hải Đăng voiceovers (48 kHz), bespoke pentatonic BGM, and historical SFX
for ep-001-phep-vua-thua-le-lang, then sync to video/public/audio/ and write audioMeta.json.
"""

from __future__ import annotations

import json
import math
import shutil
import time
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy import signal
from vieneu import Vieneu

EPISODE_ID = "ep-001-phep-vua-thua-le-lang"
PROJECT_ROOT = Path(__file__).resolve().parents[3]
CONFIG_PATH = PROJECT_ROOT / "config" / "channel.json"
EP_AUDIO_DIR = PROJECT_ROOT / "episodes" / EPISODE_ID / "audio"
PUBLIC_AUDIO_DIR = PROJECT_ROOT / "video" / "public" / "audio" / EPISODE_ID
META_PATH = PROJECT_ROOT / "video" / "src" / "episodes" / EPISODE_ID / "audioMeta.json"

SCENES = [
    {
        "id": "scene1",
        "title": "Cánh cổng làng nơi dấu ấn triều đình khựng lại",
        "lead_in_s": 0.8,
        "tail_pad_s": 1.0,
        "pause_s": 0.30,
        "lines": [
            {
                "tts": "Vì sao suốt hàng trăm năm, nhiều khi ngay cả quan triều đình bước chân tới đầu làng cũng phải kiêng nể những bộ luật riêng do chính dân làng viết ra?",
                "sub": "Vì sao suốt hàng trăm năm, ngay cả quan triều đình bước tới đầu làng cũng phải kiêng nể những bộ luật riêng của dân làng?",
            },
            {
                "tts": "Người Việt từ lâu vẫn truyền tai nhau sáu chữ: Phép vua thua lệ làng.",
                "sub": "Người Việt từ lâu vẫn truyền tai nhau sáu chữ: \"Phép vua thua lệ làng\".",
            },
            {
                "tts": "Nghe qua thì thật khó tin. Vua nắm quyền sinh sát cả thiên hạ, có quân đội, có hình luật, có quan lại từ kinh đô tới tận địa phương.",
                "sub": "Vua nắm quyền sinh sát cả thiên hạ, có quân đội, hình luật và quan lại tới tận địa phương.",
            },
            {
                "tts": "Vậy tại sao mệnh lệnh của triều đình đôi khi lại phải chững lại ngay sau một lũy tre xanh?",
                "sub": "Vậy tại sao mệnh lệnh triều đình đôi khi lại phải chững lại ngay sau một lũy tre xanh?",
            },
            {
                "tts": "Câu trả lời không nằm ở lời đồn dân gian, mà ẩn trong một cuộc giằng co quyền lực âm thầm kéo dài suốt hàng thế kỷ.",
                "sub": "Câu trả lời ẩn trong một cuộc giằng co quyền lực âm thầm kéo dài suốt hàng thế kỷ.",
            },
        ],
    },
    {
        "id": "scene2",
        "title": "Nguồn gốc Cơ chế quản lý kép",
        "lead_in_s": 0.5,
        "tail_pad_s": 0.9,
        "pause_s": 0.28,
        "lines": [
            {
                "tts": "Để hiểu vì sao lệ làng lại có sức nặng đến thế, ta phải quay ngược lại tận gốc rễ hình thành của làng Việt.",
                "sub": "Để hiểu sức nặng của lệ làng, ta phải quay về gốc rễ hình thành của làng Việt.",
            },
            {
                "tts": "Theo các nghiên cứu sử học như của Giáo sư Nguyễn Quang Ngọc, ngôi làng Việt, tức công xã nông thôn, đã hình thành từ khoảng bốn nghìn năm trước, ngay từ thời văn hóa Phùng Nguyên.",
                "sub": "Theo GS. Nguyễn Quang Ngọc, làng Việt đã hình thành từ khoảng 4.000 năm trước, thời văn hóa Phùng Nguyên.",
            },
            {
                "tts": "Hàng nghìn năm trước khi bộ máy hành chính tập quyền ra đời, người dân đã tự tổ chức cuộc sống quanh đồng ruộng, nguồn nước và phong tục chung của xóm làng.",
                "sub": "Từ rất sớm, cư dân đã tự tổ chức đời sống quanh đồng ruộng, nguồn nước và phong tục xóm làng.",
            },
            {
                "tts": "Ngay cả suốt thời kỳ Bắc thuộc, chính quyền đô hộ nắm được cấp huyện, đặt ra các đơn vị hương và xã từ đầu thế kỷ thứ bảy, nhưng vẫn không thể giải thể nổi kết cấu bền chặt bên trong làng Việt.",
                "sub": "Suốt thời Bắc thuộc, chính quyền đô hộ nắm cấp huyện, đặt hương và xã từ đầu thế kỷ VII nhưng không phá nổi kết cấu làng Việt.",
            },
            {
                "tts": "Bước ngoặt chỉ thực sự đến vào đầu thế kỷ thứ mười, thời tự chủ của họ Khúc. Lần đầu tiên, nhà nước độc lập chính thức lấy ngôi làng truyền thống làm đơn vị hành chính cơ sở, gọi là xã.",
                "sub": "Đầu thế kỷ X, thời tự chủ họ Khúc, nhà nước lần đầu lấy làng làm đơn vị hành chính cơ sở, gọi là \"xã\".",
            },
            {
                "tts": "Và từ khoảnh khắc đó, bên trong cùng một ngôi làng bỗng tồn tại song song hai dòng quyền lực: một bên là quản lý hành chính từ trên đưa xuống, một bên là truyền thống tự quản đã ăn sâu hàng nghìn năm từ dưới lên.",
                "sub": "Từ đó, trong cùng một ngôi làng tồn tại song song hai dòng quyền lực: hành chính từ trên xuống và tự quản từ dưới lên.",
            },
            {
                "tts": "Các nhà nghiên cứu gọi đây là cơ chế quản lý kép, vừa nương tựa vào nhau để giữ ổn định nông thôn, lại vừa âm thầm kéo co nhau suốt cả thời phong kiến.",
                "sub": "Các nhà nghiên cứu gọi đây là \"cơ chế quản lý kép\" — vừa nương tựa, vừa âm thầm kéo co suốt thời phong kiến.",
            },
        ],
    },
    {
        "id": "scene3",
        "title": "Bên trong Nhà nước thu nhỏ: Hương ước cổ",
        "lead_in_s": 0.5,
        "tail_pad_s": 0.9,
        "pause_s": 0.28,
        "lines": [
            {
                "tts": "Nhiều người nghĩ lệ làng chỉ là vài câu quy ước truyền miệng cho vui. Thực tế hoàn toàn khác.",
                "sub": "Nhiều người nghĩ lệ làng chỉ là quy ước truyền miệng. Thực tế hoàn toàn khác.",
            },
            {
                "tts": "Từ thế kỷ mười lăm cho đến năm một nghìn chín trăm bốn mươi lăm, trong suốt khoảng năm trăm năm, hàng nghìn làng xã Việt Nam vận hành bằng những bộ luật thành văn riêng, gọi là Hương ước.",
                "sub": "Từ thế kỷ XV đến năm 1945, suốt khoảng 500 năm, hàng nghìn làng xã vận hành bằng bộ luật thành văn gọi là Hương ước.",
            },
            {
                "tts": "Con số lưu trữ đến ngày nay vẫn khiến nhiều người kinh ngạc. Riêng tại Viện Nghiên cứu Hán Nôm hiện còn lưu giữ sáu trăm bốn mươi sáu quyển hương ước cổ, với gần bảy mươi bảy phần trăm tập trung ở vùng đồng bằng.",
                "sub": "Viện Nghiên cứu Hán Nôm hiện lưu 646 quyển hương ước cổ (76,94% tập trung ở vùng đồng bằng).",
            },
            {
                "tts": "Còn riêng kho hương ước cải lương đầu thế kỷ hai mươi tại Viện Thông tin Khoa học xã hội lên tới bốn nghìn tám trăm linh bảy bản.",
                "sub": "Riêng kho hương ước cải lương đầu thế kỷ XX tại Viện Thông tin KHXH lên tới 4.807 bản.",
            },
            {
                "tts": "Bên trong những bản hương ước ấy viết gì? Hãy nhìn vào một ví dụ có thật: Hương ước làng Giáp Nhất ở Hà Nam, lập lại năm một nghìn tám trăm chín mươi tám trên nền bản cũ.",
                "sub": "Ví dụ thực tế: Hương ước làng Giáp Nhất (Hà Nam), lập lại năm 1898 trên nền bản cũ.",
            },
            {
                "tts": "Văn bản dài một trăm trang giấy bản, ghi chi tiết hai trăm sáu mươi điều, chia thành năm mươi ba mảng đời sống.",
                "sub": "Văn bản dài 100 trang, quy định chi tiết 260 điều thuộc 53 mảng đời sống khác nhau.",
            },
            {
                "tts": "Từ chia năm giáp, đắp đê, phân ruộng công, cưới hỏi nộp cheo, ngôi thứ ngồi đình, cho đến đúng hai mươi lăm điều chuyên xử phạt nội bộ. Hay hương ước cổ làng Quỳnh Đôi ở Nghệ An cũng có tới một trăm mười lăm điều khoản.",
                "sub": "Từ chia giáp, đắp đê, ruộng công, cưới hỏi đến 25 điều xử phạt nội bộ. Hương ước Quỳnh Đôi (Nghệ An) cũng có tới 115 điều.",
            },
            {
                "tts": "Mọi việc nhỏ nhất của đời sống đều có quy tắc rõ ràng. Ở nhiều hương ước đầu thế kỷ hai mươi như làng Hữu Bằng, tuần phiên bắt được trộm được thưởng một đồng, bắt cướp được thưởng mười đồng, nhưng để mất trộm hoa màu ngoài đồng thì chính tuần phiên phải đền.",
                "sub": "Hương ước Hữu Bằng (đầu TK XX): tuần phiên bắt trộm thưởng 1 đồng, bắt cướp thưởng 10 đồng; để mất trộm phải bồi thường.",
            },
            {
                "tts": "Thậm chí, khi dân làng xích mích, nhiều hương ước như làng Mộ Trạch yêu cầu phải đưa ra làng hòa giải trước. Nếu ai tự ý vượt cấp kiện thẳng lên quan, mà quan lại xử giống kết quả của làng, người đó còn bị làng phạt tiền sung công.",
                "sub": "Hương ước Mộ Trạch buộc hòa giải tại làng trước — vượt cấp kiện lên quan mà xử giống làng còn bị phạt tiền sung công.",
            },
            {
                "tts": "Với người dân xưa, sự răn đe của xóm làng và nỗi sợ bị truất ngôi thứ giữa đình đôi khi còn ám ảnh hơn cả trát đòi của quan huyện.",
                "sub": "Với dân xưa, nỗi sợ bị truất ngôi thứ giữa đình đôi khi còn ám ảnh hơn cả trát đòi của quan huyện.",
            },
        ],
    },
    {
        "id": "scene4",
        "title": "Bước ngoặt Lê Thánh Tông (1464–1490)",
        "lead_in_s": 0.5,
        "tail_pad_s": 0.9,
        "pause_s": 0.28,
        "lines": [
            {
                "tts": "Đứng trước những nhà nước thu nhỏ đầy sức mạnh như vậy, triều đình phong kiến phản ứng ra sao?",
                "sub": "Đứng trước những \"nhà nước thu nhỏ\" đầy sức mạnh ấy, triều đình phong kiến phản ứng ra sao?",
            },
            {
                "tts": "Suốt thời Trần và đầu thời Lê sơ, nhà nước nhiều lần tìm cách đưa người trực tiếp xuống tận xã. Năm một nghìn hai trăm bốn mươi hai, vua Trần Thái Tông đặt chức xã quan. Năm một nghìn bốn trăm hai mươi tám, vua Lê Thái Tổ chia xã theo số đinh và cử từ một đến ba viên xã quan xuống cai quản.",
                "sub": "Năm 1242, Trần Thái Tông đặt xã quan. Năm 1428, Lê Thái Tổ chia xã theo số đinh, cử 1–3 xã quan xuống cai quản.",
            },
            {
                "tts": "Nhưng bước ngoặt tinh tế nhất trong lịch sử lại thuộc về vua Lê Thánh Tông.",
                "sub": "Nhưng bước ngoặt tinh tế nhất trong lịch sử lại thuộc về vua Lê Thánh Tông.",
            },
            {
                "tts": "Nhà vua hiểu một nghịch lý rất sâu sắc: nếu dùng mệnh lệnh cứng nhắc xóa sổ tập tục địa phương, làng xã sẽ ngấm ngầm chống đối; nhưng nếu buông tay thả nổi, triều đình sẽ mất quyền kiểm soát nông thôn.",
                "sub": "Nếu dùng mệnh lệnh xóa sổ tập tục, làng sẽ ngầm chống đối; nhưng nếu thả nổi, triều đình sẽ mất kiểm soát nông thôn.",
            },
            {
                "tts": "Vì vậy, năm một nghìn bốn trăm sáu mươi tư, Điều hai trăm sáu mươi trong Hồng Đức thiện chính thư đã chọn một nước cờ vừa mềm dẻo vừa chặt chẽ: triều đình chính thức cho phép làng xã có tục riêng được lập khoán ước, tức hương ước thành văn.",
                "sub": "Năm 1464, Điều 260 Hồng Đức thiện chính thư lần đầu cho phép làng có tục riêng lập khoán ước (hương ước thành văn).",
            },
            {
                "tts": "Nhưng kèm hai khóa an toàn bắt buộc: hương ước phải do các nho giả đứng tuổi, đức hạnh soạn thảo, và phải trình lên quan nha môn kiểm duyệt để phê chuẩn hoặc bác bỏ. Bất cứ điều gì trái phép nước đều bị bác và bị trị tội.",
                "sub": "Kèm 2 điều kiện khóa chặt: do nho giả đức hạnh soạn thảo và phải trình nha môn quan trên phê chuẩn hoặc bác bỏ.",
            },
            {
                "tts": "Hai năm sau, năm một nghìn bốn trăm sáu mươi sáu, Lê Thánh Tông tiếp tục đổi chức xã quan do nhà nước cử thành chức xã trưởng do dân tự bầu theo quy mô số hộ, từ một đến năm xã trưởng tùy xã lớn nhỏ.",
                "sub": "Năm 1466, nhà vua đổi xã quan thành xã trưởng do dân bầu theo số hộ (từ 1 đến 5 xã trưởng tùy quy mô).",
            },
            {
                "tts": "Đến năm một nghìn bốn trăm chín mươi, ông đặt lệ tách các đại xã trên sáu trăm hộ để tránh tình trạng làng quá lớn khó quản lý.",
                "sub": "Năm 1490, triều đình đặt lệ tách đại xã trên 600 hộ để tránh làng quá lớn khó quản lý.",
            },
            {
                "tts": "Bằng cách đó, thay vì đối đầu trực diện, vua Lê Thánh Tông đã khéo léo đưa phép vua thấm vào ngay bên trong lệ làng.",
                "sub": "Thay vì đối đầu trực diện, Lê Thánh Tông đã khéo léo đưa phép vua thấm vào ngay bên trong lệ làng.",
            },
        ],
    },
    {
        "id": "scene5",
        "title": "Khủng hoảng thế kỷ XVIII và nghịch lý Minh Mạng 1828",
        "lead_in_s": 0.5,
        "tail_pad_s": 0.9,
        "pause_s": 0.28,
        "lines": [
            {
                "tts": "Nhưng thế cân bằng thời Hồng Đức không giữ được mãi.",
                "sub": "Nhưng thế cân bằng thời Hồng Đức không giữ được mãi.",
            },
            {
                "tts": "Sang thế kỷ mười tám, khi nông thôn Đàng Ngoài biến động dữ dội, triều đình Lê Trịnh ngày càng khó kiểm soát nổi cơ sở. Đến năm một nghìn bảy trăm ba mươi hai và một nghìn bảy trăm ba mươi lăm, chính quyền buộc phải bãi bỏ phép khảo khóa xã trưởng, phó mặc cho các làng tự chọn người đứng đầu.",
                "sub": "Năm 1732 và 1735, chính quyền Lê – Trịnh bỏ phép khảo khóa xã trưởng, phó mặc cho làng tự chọn người đứng đầu.",
            },
            {
                "tts": "Nhìn bề ngoài, đó như sự mở rộng quyền tự trị. Nhưng trên thực tế, nó mở toang cánh cửa cho tầng lớp cường hào lũng đoạn nông thôn, khiến nông dân cùng quẫn phiêu tán, một trong những mồi lửa dẫn đến cơn bão khởi nghĩa cuối thế kỷ mười tám.",
                "sub": "Thực tế điều này mở đường cho cường hào lũng đoạn nông thôn, châm ngòi cho khủng hoảng cuối thế kỷ XVIII.",
            },
            {
                "tts": "Đến thời nhà Nguyễn, vua Minh Mạng quyết tâm lập lại trật tự. Năm một nghìn tám trăm hai mươi tám, nhà vua bỏ chức xã trưởng, đổi thành chức Lý trưởng.",
                "sub": "Đến triều Nguyễn, năm 1828, vua Minh Mạng bỏ chức xã trưởng, đổi thành chức Lý trưởng.",
            },
            {
                "tts": "Mỗi xã chỉ còn đúng một Lý trưởng; xã đông từ năm mươi đến một trăm bốn mươi chín đinh mới đặt thêm một phó lý, trên một trăm năm mươi đinh thêm hai phó lý. Lý trưởng do dân bầu từ người có tài sản và tháo vát, quan huyện xét duyệt, tỉnh cấp văn bằng và mộc triện.",
                "sub": "Mỗi xã chỉ 1 Lý trưởng (thêm 1–2 phó lý tùy số đinh), quan huyện xét duyệt, tỉnh cấp văn bằng và mộc triện.",
            },
            {
                "tts": "Thế nhưng, chính cải cách này lại tạo ra một nghịch lý lịch sử đầy bất ngờ.",
                "sub": "Thế nhưng, chính cải cách này lại tạo ra một nghịch lý lịch sử đầy bất ngờ.",
            },
            {
                "tts": "Dù Lý trưởng gánh trọn trách nhiệm thu thuế, bắt lính và giữ sổ sách trước quan huyện, chức danh này lại không nằm trong hàng quan chức triều đình.",
                "sub": "Dù gánh trọn trách nhiệm thuế và binh dịch, Lý trưởng lại không nằm trong hàng quan chức triều đình.",
            },
            {
                "tts": "Thiếu quyền uy chính thống của quan lại, Lý trưởng nhanh chóng rơi vào thế kẹp giữa hai đầu áp lực: phía trên là nha môn quan huyện ép chỉ tiêu, phía sau là Hội đồng kỳ mục gồm tiên chỉ, thứ chỉ và các hào lý lão luyện nắm quyền quyết sách thực tế trong làng.",
                "sub": "Lý trưởng bị kẹp giữa hai đầu: trên là Quan huyện ép chỉ tiêu, sau là Hội đồng kỳ mục nắm quyền quyết sách thực tế.",
            },
        ],
    },
    {
        "id": "scene6",
        "title": "Cuộc đấu trí Sổ Đinh và Địa Bạ",
        "lead_in_s": 0.5,
        "tail_pad_s": 0.9,
        "pause_s": 0.28,
        "lines": [
            {
                "tts": "Nếu phải chọn một chiến trường nơi phép vua và lệ làng đối đầu gay gắt nhất, thì đó chính là hai cuốn sổ quyết định sống còn của cả quốc gia: sổ đinh và địa bạ.",
                "sub": "Chiến trường gay gắt nhất giữa phép vua và lệ làng chính là hai cuốn sổ sống còn: Sổ đinh và Địa bạ.",
            },
            {
                "tts": "Triều đình tính thuế ruộng theo địa bạ, thu thuế thân và tuyển lính dựa vào sổ đinh. Vì thuế và chỉ tiêu binh dịch thường giao về từng xã, làng xã có một động lực rất thực tế: tìm cách khai giảm số đinh, giấu bớt ruộng khai hoang để nhẹ gánh đóng góp cho cả cộng đồng.",
                "sub": "Vì thuế và binh dịch giao theo xã, làng có động lực khai giảm số đinh, giấu bớt ruộng để nhẹ gánh cho cộng đồng.",
            },
            {
                "tts": "Triều đình tất nhiên nhìn thấu điều đó, và tung ra hai vũ khí rắn tay nhất: hình luật nghiêm khắc cùng các cuộc tổng kiểm kê đất đai.",
                "sub": "Triều đình đáp trả bằng hai vũ khí mạnh nhất: hình luật nghiêm khắc và tổng kiểm kê địa bạ.",
            },
            {
                "tts": "Trong Quốc triều hình luật thời Lê với bảy trăm hai mươi hai điều, Điều ba trăm bốn mươi bảy quy định cứ bốn năm phải làm lại điền bạ một lần. Hàng loạt điều khoản như từ Điều ba trăm bốn mươi hai đến ba trăm bốn mươi sáu, Điều ba trăm năm mươi và ba trăm năm mươi ba xử phạt rất nặng tội chiếm dụng, biến ruộng công thành tư hay ẩn lậu ruộng đất để trốn thuế.",
                "sub": "Quốc triều hình luật (722 điều): Điều 347 quy định 4 năm lập lại điền bạ; các Điều 342–346, 350, 353 phạt nặng tội ẩn lậu ruộng đất.",
            },
            {
                "tts": "Sang triều Nguyễn, bộ Hoàng Việt luật lệ gồm ba trăm chín mươi tám điều cũng đặt hẳn Điều bảy mươi tư về tội Ẩn lậu đinh khẩu để trị việc khai giấu nhân khẩu.",
                "sub": "Hoàng Việt luật lệ thời Nguyễn (398 điều) đặt hẳn Điều 74 \"Ẩn lậu đinh khẩu\" để trị tội giấu nhân khẩu.",
            },
            {
                "tts": "Không dừng ở luật trên giấy, nhà Nguyễn còn tiến hành đợt lập Địa bạ quy mô chưa từng có trong lịch sử: miền Bắc hoàn thành chủ yếu năm một nghìn tám trăm linh năm dưới thời Gia Long, miền Trung từ năm một nghìn tám trăm mười một đến một nghìn tám trăm mười tám, và Nam Kỳ lục tỉnh năm một nghìn tám trăm ba mươi sáu dưới thời Minh Mạng.",
                "sub": "Triều Nguyễn tổng lập Địa bạ 3 miền: Bắc (1805), Trung (1811–1818), Nam Kỳ lục tỉnh (1836).",
            },
            {
                "tts": "Mỗi xã phải lập đủ ba bản địa bạ đóng dấu Bộ Hộ: bản Giáp lưu ở kinh đô, bản Ất lưu ở trấn tỉnh, bản Bính giao xã giữ để chống sửa đổi. Ngày nay, riêng Trung tâm Lưu trữ Quốc gia Một vẫn còn bảo quản mười nghìn một trăm linh sáu tập địa bạ của gần mười bảy nghìn đơn vị hành chính xưa.",
                "sub": "Mỗi địa bạ lập 3 bản Giáp – Ất – Bính. Trung tâm Lưu trữ Quốc gia I hiện còn lưu 10.106 tập của gần 17.000 đơn vị.",
            },
            {
                "tts": "Cuộc đấu trí giữa sự chặt chẽ của Bộ Hộ và nghệ thuật xoay xở của làng xã đã kéo dài suốt nhiều đời vua như thế.",
                "sub": "Cuộc đấu trí giữa sổ sách Bộ Hộ và sự xoay xở của làng xã đã kéo dài suốt nhiều đời vua.",
            },
        ],
    },
    {
        "id": "scene7",
        "title": "Mặt trái Lệ làng và Ranh giới tối thượng của Phép vua",
        "lead_in_s": 0.5,
        "tail_pad_s": 0.9,
        "pause_s": 0.28,
        "lines": [
            {
                "tts": "Nhưng nếu chỉ nhìn lệ làng như một bức tường che chở cho dân quê thì bức tranh vẫn còn thiếu một nửa sự thật.",
                "sub": "Nếu chỉ nhìn lệ làng như bức tường che chở dân quê, bức tranh vẫn còn thiếu một nửa sự thật.",
            },
            {
                "tts": "Đằng sau lũy tre xanh bình yên, lệ làng cũng mang một mặt trái rất khắc nghiệt. Nhà dân tộc học Nguyễn Từ Chi từng gọi dân chủ làng xã truyền thống là dân chủ theo đẳng cấp.",
                "sub": "Nhà dân tộc học Nguyễn Từ Chi gọi dân chủ làng xã xưa là \"dân chủ theo đẳng cấp\".",
            },
            {
                "tts": "Trong làng, những dòng họ lớn đông đinh thường lấn át họ nhỏ. Phụ nữ gần như đứng ngoài việc bàn định tại đình theo tục bất dự đình trung, không có tên trong sổ đinh.",
                "sub": "Họ lớn lấn át họ nhỏ; phụ nữ \"bất dự đình trung\", không được ghi tên trong sổ đinh của làng.",
            },
            {
                "tts": "Và nghiệt ngã nhất là thân phận dân ngụ cư, những người từ nơi khác đến sinh sống. Theo nhiều hương ước cũ, họ gần như bị xếp vào hàng cư dân hạng hai.",
                "sub": "Nghiệt ngã nhất là thân phận \"dân ngụ cư\" — bị xếp như cư dân hạng hai trong cộng đồng.",
            },
            {
                "tts": "Đơn cử như Hương ước làng Đông Ngạc đầu thế kỷ hai mươi từng ghi rõ: người phụ tịch phải đóng các khoản khao vọng gấp đôi người chính tịch, và phải trải qua tới tám đời liên tiếp đóng lệ mới được công nhận làm người chính cư của làng.",
                "sub": "Hương ước Đông Ngạc (đầu TK XX): dân ngụ cư đóng khao vọng gấp đôi và phải qua 8 đời mới được nhập chính tịch.",
            },
            {
                "tts": "Vậy rốt cuộc, có thật là phép vua luôn thua lệ làng hay không? Câu trả lời nằm ở một lằn ranh đỏ cực kỳ rõ ràng mà ít người để ý.",
                "sub": "Vậy phép vua có thực sự luôn thua lệ làng? Câu trả lời nằm ở một lằn ranh đỏ cực kỳ rõ ràng.",
            },
            {
                "tts": "Làng xã có quyền tự quản rất rộng trong chuyện dân sự, hòa giải, cưới hỏi, tuần phòng hay chia ruộng công. Nhưng hễ đụng tới trọng án hình sự, như giết người, cướp của, hay nhóm tội Thập ác xâm phạm an ninh triều đình, thì làng tuyệt đối không có quyền tự xử hay dàn xếp nội bộ.",
                "sub": "Làng tự quản mạnh việc dân sự, nhưng với trọng án hình sự (án mạng, cướp, tội Thập ác), làng tuyệt đối không được tự xử.",
            },
            {
                "tts": "Ngay chính trong các hương ước, chẳng hạn Điều bảy mươi chín Hương ước làng Mộ Trạch, đều ghi dứt khoát: hễ xảy ra án hình sự, hương hội phải đến ngay hiện trường, giữ nguyên tình trạng, lập biên bản và trình lên quan trên xử lý lập tức.",
                "sub": "Điều 79 Hương ước Mộ Trạch ghi rõ: gặp án hình sự, hương hội phải lập biên bản và trình quan trên xử lý ngay.",
            },
            {
                "tts": "Phép vua chưa từng nhường bước ở những trụ cột sinh tử của nhà nước.",
                "sub": "Phép vua chưa từng nhường bước ở những trụ cột sinh tử của nhà nước.",
            },
        ],
    },
    {
        "id": "scene8",
        "title": "Kết cục và Góc nhìn đọng lại",
        "lead_in_s": 0.6,
        "tail_pad_s": 2.2,
        "pause_s": 0.32,
        "lines": [
            {
                "tts": "Nhìn lại suốt hơn năm thế kỷ lịch sử, câu nói Phép vua thua lệ làng thực chất vừa đúng, lại vừa không hoàn toàn đúng.",
                "sub": "Nhìn lại hơn 5 thế kỷ lịch sử, \"Phép vua thua lệ làng\" thực chất vừa đúng, lại vừa không hoàn toàn đúng.",
            },
            {
                "tts": "Phép vua không thua vì triều đình yếu ớt hay bất lực. Trong điều kiện giao thông còn cách trở và bộ máy quan lại phong kiến chỉ dừng ở cấp huyện, việc để làng xã tự quản qua hương ước chính là giải pháp quản trị ít tốn kém nhất để giữ ổn định hàng vạn thôn xóm.",
                "sub": "Khi bộ máy quan lại dừng ở cấp huyện, để làng tự quản qua hương ước là giải pháp quản trị hiệu quả và ít tốn kém nhất.",
            },
            {
                "tts": "Chính cấu trúc làng xã bền bỉ ấy đã nhiều lần trở thành pháo đài giữ gìn bản sắc Việt qua những biến động khắc nghiệt nhất của lịch sử. Nhưng đồng thời, nó cũng để lại nếp nghĩ trọng tình làng nghĩa xóm hơn kỷ cương pháp luật chung, điều mà xã hội hiện đại vẫn đang từng bước dung hòa và vượt qua.",
                "sub": "Làng xã vừa là pháo đài giữ gìn bản sắc Việt, vừa để lại nếp nghĩ trọng tình hơn trọng lý mà xã hội hiện đại cần dung hòa.",
            },
            {
                "tts": "Còn bạn, bạn thấy dấu vết nào của lệ làng xưa vẫn đang hiện diện quanh cuộc sống hôm nay? Hãy chia sẻ góc nhìn của bạn ở phần bình luận nhé.",
                "sub": "Bạn thấy dấu vết nào của \"lệ làng xưa\" vẫn còn hiện diện quanh mình hôm nay? Hãy chia sẻ ở phần bình luận nhé!",
            },
        ],
    },
]


def trim_silence(wav: np.ndarray, sr: int, threshold: float = 0.004, pad_ms: int = 35) -> np.ndarray:
    """Trim excessive digital silence at start/end while preserving a gentle natural edge."""
    if wav.ndim > 1:
        mono = np.mean(wav, axis=1)
    else:
        mono = wav
    idx = np.where(np.abs(mono) > threshold)[0]
    if len(idx) == 0:
        return wav
    pad = int(sr * pad_ms / 1000.0)
    start = max(0, int(idx[0]) - pad)
    end = min(len(wav), int(idx[-1]) + pad)
    return wav[start:end]


def normalize_peak(wav: np.ndarray, target_db: float = -1.5) -> np.ndarray:
    peak = float(np.max(np.abs(wav)))
    if peak < 1e-6:
        return wav
    target = 10.0 ** (target_db / 20.0)
    return (wav * (target / peak)).astype(np.float32)


def generate_sfx_and_bgm(sr: int, total_video_s: float) -> dict[str, str]:
    """Synthesize clean, non-intrusive traditional Vietnamese pentatonic BGM + historical SFX."""
    rng = np.random.default_rng(2026)

    # 1) sfx_drum.wav — Deep village temple drum (trống đình)
    dur = 1.6
    t = np.linspace(0, dur, int(sr * dur), endpoint=False)
    freq = 92.0 * np.exp(-t * 4.5) + 52.0
    phase = 2 * np.pi * np.cumsum(freq) / sr
    body = np.sin(phase) * np.exp(-t * 3.1)
    overtone = 0.35 * np.sin(phase * 1.58) * np.exp(-t * 7.5)
    attack_noise = rng.normal(0, 0.25, len(t)) * np.exp(-t * 65.0)
    b, a = signal.butter(2, 420 / (sr / 2), btype="low")
    drum = signal.lfilter(b, a, body + overtone + attack_noise)
    drum = normalize_peak(drum, -3.0)
    sf.write(str(EP_AUDIO_DIR / "sfx_drum.wav"), drum, sr)

    # 2) sfx_stamp.wav — Imperial wooden seal stamp impact (đóng triện gỗ)
    dur = 0.48
    t = np.linspace(0, dur, int(sr * dur), endpoint=False)
    thump = np.sin(2 * np.pi * (145 * np.exp(-t * 18) + 68) * t) * np.exp(-t * 15)
    click = rng.normal(0, 0.45, len(t)) * np.exp(-t * 95)
    b, a = signal.butter(2, [180 / (sr / 2), 2600 / (sr / 2)], btype="band")
    wood_hit = signal.lfilter(b, a, click) + 0.85 * thump
    stamp = normalize_peak(wood_hit, -2.5)
    sf.write(str(EP_AUDIO_DIR / "sfx_stamp.wav"), stamp, sr)

    # 3) sfx_paper.wav — Soft parchment / scroll turn (lật giấy dó)
    dur = 0.65
    t = np.linspace(0, dur, int(sr * dur), endpoint=False)
    noise = rng.normal(0, 1.0, len(t))
    env = np.sin(np.pi * (t / dur)) ** 1.6 * np.exp(-t * 1.4)
    b, a = signal.butter(3, [900 / (sr / 2), 4800 / (sr / 2)], btype="band")
    paper = signal.lfilter(b, a, noise) * env
    paper = normalize_peak(paper, -8.0)
    sf.write(str(EP_AUDIO_DIR / "sfx_paper.wav"), paper, sr)

    # 4) sfx_bell.wav — Subtle bronze temple chime (chuông đồng)
    dur = 2.4
    t = np.linspace(0, dur, int(sr * dur), endpoint=False)
    partials = [(587.33, 1.0, 1.6), (1174.66, 0.38, 2.5), (1760.0, 0.18, 3.8), (2489.0, 0.08, 5.2)]
    bell = np.zeros_like(t)
    for f0, amp, dec in partials:
        bell += amp * np.sin(2 * np.pi * f0 * t) * np.exp(-t * dec)
    bell *= 1.0 - np.exp(-t * 160.0)
    bell = normalize_peak(bell, -7.0)
    sf.write(str(EP_AUDIO_DIR / "sfx_bell.wav"), bell, sr)

    # 5) sfx_woodblock.wav — Village wooden clapper (mõ làng)
    dur = 0.35
    t = np.linspace(0, dur, int(sr * dur), endpoint=False)
    clack = (
        0.9 * np.sin(2 * np.pi * 640 * t) * np.exp(-t * 28)
        + 0.55 * np.sin(2 * np.pi * 980 * t) * np.exp(-t * 36)
        + 0.25 * rng.normal(0, 1, len(t)) * np.exp(-t * 110)
    )
    woodblock = normalize_peak(clack, -4.5)
    sf.write(str(EP_AUDIO_DIR / "sfx_woodblock.wav"), woodblock, sr)

    # 6) bgm.wav — Calm Vietnamese D-minor pentatonic (D, F, G, A, C) atmospheric score
    bgm_dur = math.ceil(total_video_s) + 6
    n_samples = int(sr * bgm_dur)
    t_all = np.linspace(0, bgm_dur, n_samples, endpoint=False)

    # Warm gentle drone (D2 + A2 + soft breathing LFO)
    lfo = 0.72 + 0.28 * np.sin(2 * np.pi * 0.065 * t_all)
    drone = (
        0.18 * np.sin(2 * np.pi * 73.42 * t_all)
        + 0.11 * np.sin(2 * np.pi * 110.0 * t_all)
        + 0.06 * np.sin(2 * np.pi * 146.83 * t_all)
    ) * lfo

    # Plucked pentatonic đàn tranh motif (slow, contemplative, 8-bar loop)
    # Frequencies: D4=293.66, F4=349.23, G4=392.00, A4=440.00, C5=523.25, D5=587.33
    motif = [
        (0.0, 293.66, 0.75),
        (1.5, 349.23, 0.55),
        (2.5, 440.00, 0.70),
        (4.0, 392.00, 0.60),
        (5.5, 349.23, 0.55),
        (6.5, 293.66, 0.65),
        (8.0, 523.25, 0.62),
        (9.5, 440.00, 0.70),
        (11.0, 392.00, 0.58),
        (12.5, 349.23, 0.52),
        (14.0, 293.66, 0.72),
    ]
    loop_len = 16.0
    plucks = np.zeros(n_samples, dtype=np.float64)
    note_dur = 2.6
    note_samples = int(sr * note_dur)
    tn = np.linspace(0, note_dur, note_samples, endpoint=False)

    for loop_start in np.arange(0.0, bgm_dur, loop_len):
        for offset, freq_hz, vel in motif:
            start_s = loop_start + offset
            idx0 = int(start_s * sr)
            if idx0 >= n_samples:
                break
            idx1 = min(n_samples, idx0 + note_samples)
            seg_t = tn[: idx1 - idx0]
            # Warm plucked string harmonic envelope (gentle, not harsh)
            note = (
                1.0 * np.sin(2 * np.pi * freq_hz * seg_t) * np.exp(-seg_t * 2.1)
                + 0.35 * np.sin(2 * np.pi * freq_hz * 2.0 * seg_t) * np.exp(-seg_t * 3.8)
                + 0.12 * np.sin(2 * np.pi * freq_hz * 3.0 * seg_t) * np.exp(-seg_t * 6.0)
            ) * (1.0 - np.exp(-seg_t * 90.0))
            plucks[idx0:idx1] += vel * 0.24 * note

    # Subtle distant bamboo-flute-like airy swell every 16 seconds
    flute = np.zeros(n_samples, dtype=np.float64)
    flute_notes = [(3.0, 587.33, 3.2), (10.5, 440.00, 3.5)]
    for loop_start in np.arange(0.0, bgm_dur, loop_len):
        for offset, freq_hz, fdur in flute_notes:
            idx0 = int((loop_start + offset) * sr)
            flen = int(fdur * sr)
            if idx0 >= n_samples:
                break
            idx1 = min(n_samples, idx0 + flen)
            ft = np.linspace(0, (idx1 - idx0) / sr, idx1 - idx0, endpoint=False)
            env = np.sin(np.pi * ft / fdur) ** 1.8
            vib = 1.0 + 0.0045 * np.sin(2 * np.pi * 4.8 * ft)
            f_phase = 2 * np.pi * np.cumsum(freq_hz * vib) / sr
            flute[idx0:idx1] += 0.075 * env * (
                np.sin(f_phase) + 0.15 * np.sin(2 * f_phase)
            )

    bgm_mix = drone + plucks + flute
    # Smooth warm low-pass at 2.4 kHz so it never masks Hải Đăng's voice clarity
    b_lp, a_lp = signal.butter(3, 2400 / (sr / 2), btype="low")
    bgm_mix = signal.lfilter(b_lp, a_lp, bgm_mix)

    # Gentle fade in (2s) and fade out (3s)
    fade_in = int(2.0 * sr)
    fade_out = int(3.0 * sr)
    bgm_mix[:fade_in] *= np.linspace(0, 1, fade_in)
    bgm_mix[-fade_out:] *= np.linspace(1, 0, fade_out)
    bgm_mix = normalize_peak(bgm_mix, -14.0)
    sf.write(str(EP_AUDIO_DIR / "bgm.wav"), bgm_mix, sr)

    return {
        "bgm": f"audio/{EPISODE_ID}/bgm.wav",
        "drum": f"audio/{EPISODE_ID}/sfx_drum.wav",
        "stamp": f"audio/{EPISODE_ID}/sfx_stamp.wav",
        "paper": f"audio/{EPISODE_ID}/sfx_paper.wav",
        "bell": f"audio/{EPISODE_ID}/sfx_bell.wav",
        "woodblock": f"audio/{EPISODE_ID}/sfx_woodblock.wav",
    }


def recover_line_segments(
    wav: np.ndarray, sr: int, pause_s: float, n_lines: int
) -> list[tuple[float, float]] | None:
    """Recover exact (start_s, end_s) of each line from inserted exact-zero pause gaps."""
    if n_lines <= 1:
        return [(0.0, len(wav) / sr)]
    min_zero_len = int(sr * pause_s) - 20
    is_zero = np.abs(wav) < 1e-6
    padded = np.concatenate(([False], is_zero, [False]))
    diff = np.diff(padded.astype(np.int8))
    starts = np.where(diff == 1)[0]
    ends = np.where(diff == -1)[0]
    gaps = [
        (int(s), int(e))
        for s, e in zip(starts, ends)
        if (e - s) >= min_zero_len and s > 0 and e < len(wav)
    ]
    if len(gaps) != n_lines - 1:
        # Try picking the (n_lines - 1) gaps whose length is closest to pause_s * sr
        target = int(sr * pause_s)
        if len(gaps) > n_lines - 1:
            gaps = sorted(gaps, key=lambda g: abs((g[1] - g[0]) - target))[: n_lines - 1]
            gaps.sort(key=lambda g: g[0])
        else:
            return None
    segments: list[tuple[float, float]] = []
    cur = 0
    for gs, ge in gaps:
        segments.append((cur / sr, gs / sr))
        cur = ge
    segments.append((cur / sr, len(wav) / sr))
    return segments


def main() -> None:
    cfg = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))["tts"]
    voice = cfg["voice"]
    sr = int(cfg.get("sample_rate", 48000))
    silence_p = float(cfg.get("silence_p", 0.15))
    max_chars = int(cfg.get("max_chars", 256))

    EP_AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    META_PATH.parent.mkdir(parents=True, exist_ok=True)

    tts = None
    scenes_meta = []
    total_video_s = 0.0

    for scene in SCENES:
        out_ep = EP_AUDIO_DIR / f"{scene['id']}.wav"
        subtitles: list[dict] = []

        if out_ep.exists() and out_ep.stat().st_size > 10000:
            wav_data, file_sr = sf.read(str(out_ep), dtype="float32")
            audio_dur = round(len(wav_data) / file_sr, 3)
            recovered = recover_line_segments(
                wav_data, file_sr, scene["pause_s"], len(scene["lines"])
            )
            if recovered is not None:
                for line, (s0, s1) in zip(scene["lines"], recovered):
                    subtitles.append(
                        {
                            "text": line["sub"],
                            "startSec": round(scene["lead_in_s"] + s0, 3),
                            "endSec": round(scene["lead_in_s"] + s1, 3),
                        }
                    )
                mode_tag = "cached+exact-sync"
            else:
                # Fallback: proportional by spoken character count
                weights = [max(1, len(l["tts"])) for l in scene["lines"]]
                total_w = sum(weights)
                n_gaps = max(0, len(scene["lines"]) - 1)
                speech_dur = max(0.5, audio_dur - n_gaps * scene["pause_s"])
                cur_s = scene["lead_in_s"]
                for i, (line, w) in enumerate(zip(scene["lines"], weights)):
                    d = speech_dur * (w / total_w)
                    subtitles.append(
                        {
                            "text": line["sub"],
                            "startSec": round(cur_s, 3),
                            "endSec": round(cur_s + d, 3),
                        }
                    )
                    cur_s += d + (scene["pause_s"] if i < n_gaps else 0.0)
                mode_tag = "cached+prop-sync"

            total_dur = round(scene["lead_in_s"] + audio_dur + scene["tail_pad_s"], 3)
            total_video_s += total_dur
            print(
                f"  [{scene['id']}] ({mode_tag}) lines={len(scene['lines'])} "
                f"audio={audio_dur:.2f}s total={total_dur:.2f}s -> {out_ep.name}",
                flush=True,
            )
        else:
            if tts is None:
                t0 = time.time()
                tts = Vieneu(mode=cfg.get("mode", "v3turbo"))
                print(
                    f"Loaded VieNeu-TTS v3 Turbo in {time.time() - t0:.2f}s (voice={voice}, sr={sr})",
                    flush=True,
                )

            t_scene = time.time()
            pause_samples = int(sr * scene["pause_s"])
            pause_arr = np.zeros(pause_samples, dtype=np.float32)

            parts: list[np.ndarray] = []
            cursor_s = scene["lead_in_s"]

            for i, line in enumerate(scene["lines"]):
                raw_audio = tts.infer(
                    text=line["tts"].strip(),
                    voice=voice,
                    silence_p=silence_p,
                    max_chars=max_chars,
                )
                seg = np.asarray(raw_audio, dtype=np.float32)
                seg = trim_silence(seg, sr, threshold=0.004, pad_ms=35)
                seg_dur = len(seg) / sr

                subtitles.append(
                    {
                        "text": line["sub"],
                        "startSec": round(cursor_s, 3),
                        "endSec": round(cursor_s + seg_dur, 3),
                    }
                )
                parts.append(seg)
                cursor_s += seg_dur

                if i < len(scene["lines"]) - 1:
                    parts.append(pause_arr)
                    cursor_s += scene["pause_s"]

            combined = np.concatenate(parts)
            combined = normalize_peak(combined, -1.5)
            sf.write(str(out_ep), combined, sr)

            audio_dur = round(len(combined) / sr, 3)
            total_dur = round(scene["lead_in_s"] + audio_dur + scene["tail_pad_s"], 3)
            total_video_s += total_dur

            print(
                f"  [{scene['id']}] (generated) lines={len(scene['lines'])} "
                f"audio={audio_dur:.2f}s total={total_dur:.2f}s "
                f"(gen={time.time() - t_scene:.2f}s) -> {out_ep.name}",
                flush=True,
            )

        scenes_meta.append(
            {
                "id": scene["id"],
                "title": scene["title"],
                "audioFile": f"audio/{EPISODE_ID}/{scene['id']}.wav",
                "audioDurationSec": audio_dur,
                "leadInSec": scene["lead_in_s"],
                "tailPadSec": scene["tail_pad_s"],
                "totalDurationSec": total_dur,
                "subtitles": subtitles,
            }
        )

    print("Generating bespoke Vietnamese pentatonic BGM & historical SFX...", flush=True)
    sfx_map = generate_sfx_and_bgm(sr, total_video_s)

    # Sync all audio files from episodes/<ep>/audio/ -> video/public/audio/<ep>/
    for wav_file in sorted(EP_AUDIO_DIR.glob("*.wav")):
        shutil.copy2(wav_file, PUBLIC_AUDIO_DIR / wav_file.name)

    meta = {
        "episodeId": EPISODE_ID,
        "voice": voice,
        "sampleRate": sr,
        "fps": 30,
        "totalDurationSec": round(total_video_s, 3),
        "audioAssets": sfx_map,
        "scenes": scenes_meta,
    }
    META_PATH.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Synced {len(list(PUBLIC_AUDIO_DIR.glob('*.wav')))} WAV files to {PUBLIC_AUDIO_DIR}", flush=True)
    print(f"Wrote metadata to {META_PATH} (total video duration ~{total_video_s:.2f}s / {total_video_s/60:.2f} min)", flush=True)


if __name__ == "__main__":
    main()
