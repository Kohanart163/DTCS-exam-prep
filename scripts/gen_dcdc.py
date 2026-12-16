#!/usr/bin/env python3
"""Generate all 100 Chapter 1 (DC-DC) questions into src/data/dcdcQuestions.ts.

Strictly covers:
- 50 theory questions ([001]-[050]) from de_cuong_on_tap.pdf
- 50 exercise problems (001-050) from de_cuong_on_tap.pdf with Python-verified math
"""

from __future__ import annotations

import json
import os
import random
from pathlib import Path
from typing import Any

# Output path relative to repo root
REPO_ROOT = Path(__file__).resolve().parent.parent
OUT_TS = REPO_ROOT / "src" / "data" / "dcdcQuestions.ts"

VALID_FIGURES = {
    "sch-buck",
    "sch-boost",
    "sch-buckboost",
    "sch-ccm-dcm",
    "svg-buck-001",
    "svg-buckboost-021",
}


def shuffle_question(qid: str, raw_options: list[str], correct_idx: int = 0) -> tuple[list[str], int]:
    """Deterministically shuffle 4 distinct options using a seeded RNG per question ID."""
    assert len(raw_options) == 4, f"{qid}: expected 4 options, got {len(raw_options)}"
    assert len(set(raw_options)) == 4, f"{qid}: duplicate options detected: {raw_options}"
    correct_val = raw_options[correct_idx]
    rng = random.Random(f"ee2021-{qid}")
    shuffled = list(raw_options)
    rng.shuffle(shuffled)
    new_idx = shuffled.index(correct_val)
    return shuffled, new_idx


def make_theory_items() -> list[dict[str, Any]]:
    """Return all 50 active-recall MCQs mapped 1-to-1 to [001]-[050]."""
    # Each tuple: (num, subtopic, frequency, roadmapDay, figureId, prompt, options (correct first), explanation, tip)
    specs: list[tuple[int, str, str, int, str | None, str, list[str], str, str]] = [
        (
            1,
            "Khái niệm và phân loại",
            "Rất hay ra",
            1,
            None,
            r"Theo phân loại bộ biến đổi DC–DC trong chương trình EE2021, tiêu chí phân loại theo **số góc phần tư** trên mặt phẳng $V_o$–$I_o$ cho biết điều gì?",
            [
                r"Khả năng đảo cực tính điện áp ra $V_o$ và/hoặc đảo chiều dòng điện ra $I_o$ (tức làm việc 1 chiều công suất hay hồi tiếp hai chiều)",
                r"Số lượng cuộn cảm và tụ điện trong mạch lọc đầu ra của bộ biến đổi",
                r"Số khóa bán dẫn công suất có điều khiển mắc nối tiếp trên cùng một nhánh",
                r"Tỷ số giữa tần số chuyển mạch $f_s$ và tần số cộng hưởng của mạch lọc $LC$",
            ],
            r"Bộ biến đổi DC–DC được phân loại theo 3 tiêu chí chính: (1) **Chiều truyền năng lượng** (1 chiều hay 2 chiều), (2) **Cực tính điện áp ra** (cùng cực tính như Buck/Boost hay đảo cực như Buck–Boost), và (3) **Số góc phần tư** trên mặt phẳng $V_o$–$I_o$ (1Q, 2Q, 4Q) biểu thị khả năng đổi dấu $V_o$ và $I_o$.",
            r"Nhớ 3 trục phân loại DC–DC: Chiều năng lượng – Cực tính áp – Số góc phần tư ($V_o$–$I_o$).",
        ),
        (
            2,
            "Ứng dụng",
            "Đã ra",
            1,
            None,
            r"Trong hệ thống pin mặt trời (PV) dùng bộ biến đổi DC–DC làm tầng MPPT nạp ắc quy, vì sao phải điều chỉnh liên tục tỷ số đóng $D$?",
            [
                r"Để bám điểm công suất cực đại (MPPT) khi bức xạ/nhiệt độ thay đổi và thích ứng với điện áp nạp ắc quy tăng dần",
                r"Để biến đổi dòng một chiều của tấm PV thành dòng xoay chiều sin $50\text{ Hz}$ hòa lưới trực tiếp",
                r"Để triệt tiêu hoàn toàn sụt áp thuận $V_F$ của mọi diode trong mạch bằng cách giữ $D = 0.5$",
                r"Để giữ tần số chuyển mạch $f_s$ luôn bằng đúng tần số công nghiệp của tải",
            ],
            r"Các ứng dụng điển hình của DC–DC gồm: (1) Nguồn máy tính SMPS hạ áp xuống $12\text{ V}/5\text{ V}/3.3\text{ V}$ với gợn rất nhỏ khi tải CPU biến thiên nhanh; (2) Hệ thống PV/sạc pin điều chỉnh $D$ liên tục để bám MPPT theo bức xạ và theo áp pin thay đổi; (3) Xe điện/động cơ DC chỉnh áp phần ứng và hãm tái sinh.",
            r"PV thay đổi theo nắng/nhiệt độ + áp ắc quy tăng khi đầy $\implies$ phải chỉnh $D$ liên tục.",
        ),
        (
            3,
            "Buck",
            "Rất hay ra",
            1,
            "sch-buck",
            r"Trong bộ giảm áp **Buck** lý tưởng (CCM), trạng thái của khóa $S$, diode tự do $D_f$ và điện áp trên cuộn cảm $v_L$ ở hai khoảng đóng cắt lần lượt là gì?",
            [
                r"Khi $S$ đóng: $D_f$ ngắt, $v_L = V_s - V_o > 0$; khi $S$ ngắt: $D_f$ dẫn, $v_L = -V_o < 0$",
                r"Khi $S$ đóng: $D_f$ dẫn, $v_L = V_s > 0$; khi $S$ ngắt: $D_f$ ngắt, $v_L = V_s - V_o < 0$",
                r"Khi $S$ đóng: $D_f$ ngắt, $v_L = V_s > 0$; khi $S$ ngắt: $D_f$ dẫn, $v_L = V_s - V_o < 0$",
                r"Khi $S$ đóng: $D_f$ ngắt, $v_L = -V_o < 0$; khi $S$ ngắt: $D_f$ dẫn, $v_L = V_s - V_o > 0$",
            ],
            r"Ở bộ Buck: trong $[0, DT_s]$, $S$ đóng làm $D_f$ phân cực ngược và ngắt, nguồn nối vào đầu $L$ nên $v_L = V_s - V_o > 0$ ($i_L$ tăng). Trong $[DT_s, T_s]$, $S$ ngắt làm $i_L$ mở thông $D_f$ nối đầu trái $L$ xuống mass nên $v_L = -V_o < 0$ ($i_L$ giảm).",
            r"Buck: $S$ ON $\to v_L = V_s - V_o$; $S$ OFF $\to D_f$ dẫn nên $v_L = -V_o$.",
        ),
        (
            4,
            "Boost",
            "Rất hay ra",
            1,
            "sch-boost",
            r"Cơ chế nào giúp bộ tăng áp **Boost** tạo ra điện áp đầu ra $V_o > V_s$ khi khóa $S$ chuyển từ đóng sang ngắt?",
            [
                r"Khi $S$ đóng, $L$ tích năng lượng từ nguồn ($v_L = V_s$); khi $S$ ngắt, sức điện động tự cảm của $L$ đảo cực nối tiếp cộng thêm với $V_s$ mở thông diode $D$ nạp ra tải ở áp cao hơn",
                r"Khi $S$ đóng, tụ $C$ nạp trực tiếp từ nguồn lên $2V_s$; khi $S$ ngắt, tụ $C$ xả song song với nguồn qua cuộn cảm $L$",
                r"Khi $S$ đóng, diode $D$ dẫn tăng gấp đôi dòng nguồn; khi $S$ ngắt, $S$ và $D$ cùng dẫn để cộng điện áp hai nhánh",
                r"Nhờ biến áp xung nâng áp tỷ số $1:(1-D)$ mắc nối tiếp với diode $D$ ở đầu ra",
            ],
            r"Trong Boost: khi $S$ đóng ($0 \to DT_s$), $D$ bị phân cực ngược do $V_o > V_s$, nguồn nạp từ trường cho $L$ ($v_L = V_s > 0$) còn $C$ nuôi tải. Khi $S$ ngắt ($DT_s \to T_s$), dòng $i_L$ không thể giảm đột ngột nên $v_L$ đảo chiều dương về phía $D$, khiến nguồn $V_s$ và cuộn cảm nối tiếp nhau đẩy năng lượng qua $D$ lên mức $V_o > V_s$ ($v_L = V_s - V_o < 0$).",
            r"Boost = tích năng lượng vào $L$ lúc $S$ ON, rồi nối tiếp $V_s + |v_L|$ đẩy qua $D$ lúc $S$ OFF.",
        ),
        (
            5,
            "Buck–Boost",
            "Rất hay ra",
            1,
            "sch-buckboost",
            r"Trong bộ **Buck–Boost đảo cực**, vì sao công thức lý tưởng CCM ghi $V_o = -V_s \frac{D}{1-D}$ có dấu âm và điều đó có ý nghĩa gì?",
            [
                r"Khi $S$ ngắt, dòng $i_L$ qua diode đi ngược từ cực nối tải về cuộn cảm, làm cực đầu ra mang thế âm so với điểm tham chiếu (đảo cực tính so với nguồn $V_s$)",
                r"Dấu âm cho biết công suất truyền ngược từ tải về nguồn trong suốt chu kỳ làm việc",
                r"Dấu âm xuất hiện vì mạch luôn làm việc ở chế độ dòng gián đoạn DCM khi $D < 0.5$",
                r"Dấu âm cho biết hiệu suất bộ biến đổi âm khi chọn tỷ số đóng $D > 0.5$",
            ],
            r"Theo quy ước cực dương $V_o$ đặt ở nút nối với anode diode (và cực âm ở mass): khi $S$ ngắt, cuộn cảm $L$ phóng năng lượng hút dòng từ mass qua tải/tụ rồi đi qua diode trở về $L$. Do dòng ra đi từ mass lên nút đầu ra, cực đầu ra mang điện thế âm hơn mass, dẫn đến $V_o = -V_s\frac{D}{1-D} < 0$.",
            r"Buck–Boost đảo cực: $i_L$ xả kéo dòng qua diode về $L$ $\implies$ đầu ra âm so với mass.",
        ),
        (
            6,
            "Chế độ CCM",
            "Rất hay ra",
            1,
            "sch-ccm-dcm",
            r"Phát biểu nào mô tả **đúng** chế độ dẫn liên tục (**CCM**) của bộ biến đổi DC–DC?",
            [
                r"Dòng điện qua cuộn cảm luôn dương ($i_L(t) > 0$) suốt cả chu kỳ (hoặc chạm $0$ đúng tại biên), không có đoạn $i_L = 0$, và $M(D)$ chỉ phụ thuộc $D$ (lý tưởng)",
                r"Dòng điện qua khóa $S$ luôn dương suốt cả chu kỳ $T_s$ không bao giờ bằng $0$",
                r"Điện áp trên cuộn cảm $v_L(t)$ luôn dương trong toàn bộ chu kỳ chuyển mạch",
                r"Dòng điện qua tụ điện đầu ra $i_C(t)$ luôn dương và không đổi dấu trong chu kỳ",
            ],
            r"Ở chế độ CCM, dòng cuộn cảm $i_L(t)$ duy trì lớn hơn $0$ trong toàn bộ chu kỳ $T_s$; dạng sóng $i_L(t)$ là tam giác có hai đoạn dốc lên và xuống nối tiếp nhau không có đoạn nằm ngang tại $0$. Đặc tính quan trọng của CCM lý tưởng là $M(D) = V_o/V_s$ không phụ thuộc vào tải $R$.",
            r"CCM = dòng cuộn cảm $i_L(t) > 0$ liên tục suốt $T_s$; $M(D)$ độc lập với tải $R$.",
        ),
        (
            7,
            "Chế độ DCM",
            "Rất hay ra",
            1,
            "sch-ccm-dcm",
            r"Điểm khác biệt đặc trưng nhất của chế độ dẫn gián đoạn (**DCM**) so với CCM là gì?",
            [
                r"Dòng $i_L(t)$ giảm về $0$ trước khi hết chu kỳ và giữ bằng $0$ trong một khoảng thời gian chết (cả khóa $S$ và diode đều ngắt); khi đó $M$ phụ thuộc cả $D, L, f_s$ và tải $R$",
                r"Dòng $i_L(t)$ đổi chiều âm và chảy ngược về nguồn trong nửa sau của khoảng OFF",
                r"Điện áp đầu ra $V_o$ giảm xuống bằng $0$ ngay khi tải nhẹ ($R$ tăng lớn)",
                r"Hệ số truyền đạt $M(D)$ vẫn giữ nguyên như CCM nhưng độ gợn áp $\Delta V_o$ giảm về $0$",
            ],
            r"Trong DCM, vì tải nhẹ ($R$ lớn) hoặc $L, f_s$ nhỏ, cuộn cảm phóng hết năng lượng trước khi kết thúc chu kỳ nên $i_L$ chạm $0$ và giữ nguyên $i_L = 0$ trong khoảng $(1 - D - D_2)T_s$ (cả $S$ và $D$ cùng ngắt). Hệ quả là $M(D, K)$ phụ thuộc vào tải $R$, $L$, $f_s$ và $V_o$ có xu hướng tăng vọt khi tải nhẹ.",
            r"DCM có đoạn phẳng $i_L = 0$ cuối chu kỳ; $V_o$ phụ thuộc vào tải $R$ (tăng cao khi tải nhẹ).",
        ),
        (
            8,
            "Cân bằng volt–second",
            "Rất hay ra",
            1,
            None,
            r"Nguyên lý **cân bằng volt–second** trên cuộn cảm phát biểu rằng ở trạng thái xác lập tuần hoàn:",
            [
                r"Giá trị trung bình điện áp trên cuộn cảm trong một chu kỳ bằng $0$ ($\langle v_L \rangle = \frac{1}{T_s}\int_0^{T_s} v_L(t)\,dt = 0$), vì $i_L(T_s) = i_L(0)$",
                r"Giá trị hiệu dụng (RMS) điện áp trên cuộn cảm bằng $0$ trong mỗi chu kỳ",
                r"Tổng điện lượng nạp vào cuộn cảm bằng tổng điện lượng nạp vào tụ đầu ra",
                r"Điện áp cực đại lúc khóa đóng luôn bằng đúng điện áp cực tiểu lúc khóa ngắt",
            ],
            r"Từ phương trình $v_L = L\frac{di_L}{dt}$, tích phân qua 1 chu kỳ cho $i_L(T_s) - i_L(0) = \frac{1}{L}\int_0^{T_s} v_L(t)\,dt$. Ở xác lập tuần hoàn $i_L(T_s) = i_L(0)$ nên $\int_0^{T_s} v_L(t)\,dt = 0 \iff \langle v_L \rangle = 0$. Nguyên lý này dùng để suy ra hệ số truyền đạt $M(D) = V_o/V_s$.",
            r"Volt–second: $\langle v_L \rangle = 0 \implies$ tìm quan hệ điện áp $V_o / V_s$.",
        ),
        (
            9,
            "Cân bằng điện lượng",
            "Rất hay ra",
            1,
            None,
            r"Nguyên lý **cân bằng điện lượng (ampere–second)** trên tụ điện đầu ra ở trạng thái xác lập được dùng trực tiếp để làm gì?",
            [
                r"Đặt dòng trung bình qua tụ bằng $0$ ($\langle i_C \rangle = 0$) để suy ra mối liên hệ giữa dòng cuộn cảm $I_L$ và dòng tải $I_o = V_o/R$",
                r"Tính trực tiếp độ gợn dòng đỉnh–đỉnh $\Delta i_L$ qua cuộn cảm mà không cần biết $L$ và $f_s$",
                r"Tìm tần số cộng hưởng tự nhiên của khóa bán dẫn và diode tự do",
                r"Xác định góc lệch pha $\varphi_1$ giữa điện áp và dòng điện xoay chiều đầu ra",
            ],
            r"Từ $i_C = C\frac{dv_C}{dt}$, ở xác lập tuần hoàn $v_C(T_s) = v_C(0)$ nên $\int_0^{T_s} i_C(t)\,dt = 0 \iff \langle i_C \rangle = 0$. Tổng điện lượng nạp cho tụ bằng tổng điện lượng tụ phóng ra trong 1 chu kỳ, giúp giải ra $I_L$ theo $I_o$ (hoặc giải $V_o$ theo $I_L$ và $R$).",
            r"Ampere–second: $\langle i_C \rangle = 0 \implies$ tìm quan hệ dòng $I_L$ và $I_o$.",
        ),
        (
            10,
            "Tỷ số đóng",
            "Hay ra",
            1,
            "sch-buck",
            r"Trong bộ **Buck** lý tưởng hoạt động ở chế độ CCM, khi tăng tỷ số đóng $D$ trong khoảng $(0, 1)$, điện áp trung bình đầu ra $V_o$ thay đổi như thế nào?",
            [
                r"Tăng tuyến tính theo $D$ ($V_o = D V_s$) và luôn nhỏ hơn điện áp nguồn vào $V_s$",
                r"Tăng phi tuyến theo $\frac{1}{1-D}$ và luôn lớn hơn điện áp nguồn vào $V_s$",
                r"Giảm tuyến tính theo $(1 - D) V_s$ khi tăng thời gian đóng khóa",
                r"Đảo dấu âm và tăng độ lớn theo $\frac{D}{1-D} V_s$",
            ],
            r"Với bộ Buck CCM lý tưởng, cân bằng volt–second cho $D(V_s - V_o) + (1-D)(-V_o) = 0 \implies V_o = D V_s$. Vì $0 < D < 1$, $V_o$ tăng bậc nhất (tuyến tính) theo $D$ và luôn thỏa $0 < V_o < V_s$.",
            r"Buck lý tưởng CCM: $M(D) = D$ — đồ thị $V_o(D)$ là đường thẳng đi qua gốc.",
        ),
        (
            11,
            "Tỷ số đóng Boost",
            "Rất hay ra",
            1,
            "sch-boost",
            r"Xét bộ **Boost** lý tưởng CCM có $M(D) = \frac{1}{1-D}$. Nhận xét nào đúng về quan hệ giữa $D$ và độ tăng áp?",
            [
                r"Khi $D$ tiến gần $1$, độ tăng áp lý tưởng tăng phi tuyến rất nhanh (tiệm cận $\infty$), nhưng mạch thực tế bị giới hạn và sụt áp mạnh do điện trở ký sinh $r_L$ của cuộn cảm",
                r"Độ tăng áp tăng tuyến tính theo $D$ với hệ số góc bằng $1$ trong toàn miền $0 < D < 1$",
                r"Khi $D = 0.5$, điện áp ra bằng đúng một nửa điện áp nguồn vào ($V_o = 0.5 V_s$)",
                r"Độ tăng áp đạt cực đại tại $D = 0.5$ rồi giảm dần về $V_s$ khi $D \to 1$",
            ],
            r"Ở Boost lý tưởng CCM, $V_o/V_s = \frac{1}{1-D} \ge 1$. Đường cong này phi tuyến dốc đứng khi $D \to 1$. Trong mạch thực tế, điện trở dây quấn $r_L$ tạo sụt áp tăng theo $I_L = I_o/(1-D)$, khiến đường đặc tính thực đạt đỉnh rồi rơi về $0$ khi $D \to 1$.",
            r"Boost lý tưởng: $M(D) = \frac{1}{1-D}$ phi tuyến; thực tế $r_L$ kéo sụt $V_o$ khi $D \to 1$.",
        ),
        (
            12,
            "Tần số chuyển mạch",
            "Rất hay ra",
            1,
            None,
            r"Khi **tăng tần số chuyển mạch $f_s$** (giữ nguyên $V_s, D, L, R$), điều gì xảy ra với độ gợn dòng $\Delta i_L$, kích thước phần tử $L$ cần thiết và tổn hao chuyển mạch?",
            [
                r"$\Delta i_L$ giảm tỷ lệ nghịch với $f_s$, kích thước/giá trị $L$ (và $C$) có thể thu nhỏ, nhưng tổn hao chuyển mạch và nhiễu EMI tăng lên",
                r"$\Delta i_L$ tăng tỷ lệ thuận với $f_s$, bắt buộc tăng $L$ lớn hơn, còn tổn hao chuyển mạch giảm",
                r"$\Delta i_L$ không đổi, chỉ có tổn hao dẫn của diode tăng tỷ lệ thuận với $f_s$",
                r"Cả $\Delta i_L$, kích thước $L$ và tổn hao chuyển mạch đều giảm tỷ lệ nghịch với $f_s$",
            ],
            r"Vì $\Delta i_L \propto \frac{1}{L f_s}$, tăng $f_s$ làm $\Delta i_L$ giảm, cho phép chọn $L$ và $C$ nhỏ gọn hơn (giảm kích thước bộ lọc). Tuy nhiên, mỗi chu kỳ đóng cắt xảy ra một lần tổn hao quá độ bật/tắt nên $P_{\text{sw}} \propto f_s$ tăng tuyến tính và phát xạ EMI cao tần tăng.",
            r"Tăng $f_s$ $\implies$ L/C nhỏ gọn, gợn giảm, nhưng $P_{\text{sw}}$ và EMI tăng.",
        ),
        (
            13,
            "Cuộn cảm",
            "Hay ra",
            1,
            None,
            r"Vai trò cốt lõi của **cuộn cảm $L$** trong bộ biến đổi DC–DC là gì?",
            [
                r"Tích lũy năng lượng từ trường khi khóa đóng, giải phóng sang tụ/tải khi khóa ngắt và chống biến thiên dòng đột ngột để làm phẳng dòng điện",
                r"Ngắn mạch thành phần DC để chỉ cho thành phần xoay chiều tần số $f_s$ đi thẳng ra tải",
                r"Cố định điện áp trên tụ đầu ra bằng cách hấp thụ toàn bộ sai số điện áp tức thời",
                r"Cách ly điện hoàn toàn giữa nguồn vào $V_s$ và tải $R$ trong cả Buck lẫn Boost",
            ],
            r"Theo định luật cảm ứng $v_L = L\frac{di_L}{dt}$, dòng qua cuộn cảm không thể nhảy bậc tức thời nếu điện áp hữu hạn. Nhờ đó $L$ đóng vai trò phần tử trung gian tích/xả năng lượng từ trường giữa nguồn và tải đồng thời làm phẳng dòng điện.",
            r"$L$ tích–xả năng lượng từ trường và chống thay đổi dòng đột ngột (làm phẳng dòng).",
        ),
        (
            14,
            "Tụ điện",
            "Hay ra",
            1,
            None,
            r"Vì sao **dòng điện qua tụ đầu ra $i_C(t)$** trong bộ biến đổi DC–DC luôn thay đổi dấu hoặc độ dốc theo từng khoảng chuyển mạch?",
            [
                r"Vì theo KCL tại nút đầu ra, $i_C(t) = i_{\text{in}}(t) - I_o$: phần tử cấp dòng vào nút ra ($i_{\text{in}}$) thay đổi trạng thái dẫn/ngắt giữa hai khoảng nên tụ luân phiên nạp và phóng để giữ $v_o$ gần phẳng",
                r"Vì điện dung $C$ của tụ tự thay đổi giá trị theo trạng thái đóng và ngắt của khóa $S$",
                r"Vì tải thuần trở $R$ chỉ tiêu thụ dòng điện trong khoảng khóa $S$ đóng và hở mạch khi $S$ ngắt",
                r"Vì tụ đầu ra luôn mắc nối tiếp trực tiếp với nguồn vào $V_s$ ở mọi topology",
            ],
            r"Tại nút đầu ra ($C \parallel R$), dòng tải xấp xỉ hằng $I_o = V_o/R$. Ở Buck, dòng đi vào nút ra là $i_L(t)$ có độ dốc dương rồi âm nên $i_C = i_L - I_o$ đổi dấu theo hình tam giác. Ở Boost/Buck–Boost, lúc $S$ đóng thì diode ngắt nên $i_C = -I_o$ (tụ phóng), lúc $S$ ngắt thì diode dẫn nên $i_C = i_L - I_o > 0$ (tụ nạp bù).",
            r"KCL tại nút ra: $i_C(t) = i_{\text{in}}(t) - I_o$ $\implies$ tụ nạp/xả theo chu kỳ để giữ phẳng $V_o$.",
        ),
        (
            15,
            "Diode tự do",
            "Rất hay ra",
            1,
            "sch-buck",
            r"Nếu **không có diode tự do $D_f$** trong bộ Buck, điều gì sẽ xảy ra khi khóa chính $S$ ngắt đột ngột?",
            [
                r"Dòng $i_L$ qua cuộn cảm bị ép giảm về $0$ tức thời, sinh ra xung quá áp cực lớn $v_L = L\frac{di_L}{dt}$ đánh thủng/phá hủy khóa $S$",
                r"Điện áp đầu ra $V_o$ sẽ tăng ổn định lên gấp đôi $V_s$ tương tự bộ Boost",
                r"Tụ điện $C$ sẽ tự động dẫn ngược về nguồn $V_s$ thay thế hoàn toàn vai trò của $D_f$",
                r"Mạch chuyển ngay sang chế độ CCM lý tưởng với hiệu suất $100\%$",
            ],
            r"Khi khóa $S$ ngắt, cuộn cảm $L$ vẫn đang mang dòng $i_L > 0$. Diode tự do $D_f$ tạo vòng khép kín qua $L$–$C\parallel R$–$D_f$ để dòng $i_L$ tiếp tục chạy ra tải giảm dần êm ái. Thiếu $D_f$, $\frac{di_L}{dt} \to -\infty$ tạo gai quá áp phá hủy linh kiện đóng cắt.",
            r"Diode tự do $D_f$ tạo đường xả dòng cho $L$ khi $S$ ngắt, tránh quá áp $L\,di/dt$.",
        ),
        (
            16,
            "Khóa công suất",
            "Đã ra",
            1,
            None,
            r"Khi mô hình hóa **khóa bán dẫn công suất lý tưởng** trong phân tích sơ cấp DC–DC, bộ tiêu chí lý tưởng nào sau đây là đúng?",
            [
                r"Khi dẫn: sụt áp $v_{\text{sw}} = 0$, $R_{\text{on}} = 0$; khi ngắt: dòng rò $i_{\text{sw}} = 0$, chịu áp khóa tùy ý; chuyển mạch tức thời ($t_{\text{on}} = t_{\text{off}} = 0$)",
                r"Khi dẫn: dòng bằng $0$, điện áp bằng $V_s$; khi ngắt: điện áp trên khóa bằng $0$",
                r"Khi dẫn có sụt áp cố định $0.7\text{ V}$; khi ngắt có dòng rò tỷ lệ với tần số $f_s$",
                r"Chỉ dẫn được theo một chiều điện áp nhưng chuyển mạch với độ trễ cố định bằng dead-time",
            ],
            r"Khóa lý tưởng không gây tổn hao dẫn ($v_{\text{sw}} = 0$ khi ON, $i_{\text{sw}} = 0$ khi OFF) và không gây tổn hao chuyển mạch (chuyển trạng thái tức thời $t_{\text{on}} = t_{\text{off}} = 0$). Nhờ giả thiết này ta thiết lập được các công thức $M(D)$ lý tưởng.",
            r"Khóa lý tưởng: ON không sụt áp, OFF không rò dòng, chuyển mạch tức thời (0 tổn hao).",
        ),
        (
            17,
            "Dạng sóng Buck",
            "Rất hay ra",
            1,
            "sch-buck",
            r"Trong một chu kỳ của bộ **Buck CCM**, dạng sóng $v_L(t)$ và độ dốc của dòng cuộn cảm $\frac{di_L}{dt}$ ở khoảng ON $[0, DT_s]$ và khoảng OFF $[DT_s, T_s]$ lần lượt là:",
            [
                r"Khoảng ON: $v_L = V_s - V_o$, độ dốc $+\frac{V_s - V_o}{L}$; Khoảng OFF: $v_L = -V_o$, độ dốc $-\frac{V_o}{L}$",
                r"Khoảng ON: $v_L = V_s$, độ dốc $+\frac{V_s}{L}$; Khoảng OFF: $v_L = V_s - V_o$, độ dốc $\frac{V_s - V_o}{L}$",
                r"Khoảng ON: $v_L = V_s$, độ dốc $+\frac{V_s}{L}$; Khoảng OFF: $v_L = -V_o$, độ dốc $-\frac{V_o}{L}$",
                r"Khoảng ON: $v_L = V_s - V_o$, độ dốc $+\frac{V_s - V_o}{L}$; Khoảng OFF: $v_L = V_s - V_o$, độ dốc $-\frac{V_s}{L}$",
            ],
            r"Ở Buck CCM: từ $v_L = L\frac{di_L}{dt}$, khi $S$ đóng ($0 \le t < DT_s$) có $v_L = V_s - V_o > 0$ nên $i_L$ tăng tuyến tính với độ dốc $\frac{V_s - V_o}{L}$. Khi $S$ ngắt ($DT_s \le t < T_s$), $D_f$ dẫn nên $v_L = -V_o < 0$ và $i_L$ giảm tuyến tính với độ dốc $-\frac{V_o}{L}$.",
            r"Buck: $v_L$ là xung chữ nhật giữa $(V_s - V_o)$ và $(-V_o)$; chia $L$ ra ngay độ dốc $i_L$.",
        ),
        (
            18,
            "Dạng sóng Boost",
            "Hay ra",
            1,
            "sch-boost",
            r"Trong bộ **Boost CCM**, dạng sóng dòng qua diode $i_D(t)$ và điện áp đặt lên khóa $v_S(t)$ ở hai trạng thái đóng cắt là gì?",
            [
                r"Khi $S$ đóng: $i_D = 0$, $v_S = 0$; khi $S$ ngắt: $i_D = i_L$, $v_S = V_o$",
                r"Khi $S$ đóng: $i_D = i_L$, $v_S = V_o$; khi $S$ ngắt: $i_D = 0$, $v_S = 0$",
                r"Khi $S$ đóng: $i_D = 0$, $v_S = V_s$; khi $S$ ngắt: $i_D = i_L$, $v_S = V_s$",
                r"Khi $S$ đóng: $i_D = I_o$, $v_S = 0$; khi $S$ ngắt: $i_D = i_L$, $v_S = V_s + V_o$",
            ],
            r"Trong Boost: ở $[0, DT_s]$, $S$ đóng nối nút $(L, D)$ xuống mass nên $v_S = 0$, diode bị phân cực ngược bởi $V_o > 0$ nên $i_D = 0$. Ở $[DT_s, T_s]$, $S$ ngắt, diode $D$ dẫn dòng cuộn cảm sang đầu ra ($i_D = i_L$) và kẹp điện áp cực khóa lên đúng $v_S = V_o$.",
            r"Boost: $S$ ON $\to i_D=0, v_S=0$; $S$ OFF $\to i_D=i_L, v_S=V_o$.",
        ),
        (
            19,
            "Dạng sóng Buck–Boost",
            "Hay ra",
            1,
            "sch-buckboost",
            r"Trong bộ **Buck–Boost đảo cực CCM**, dòng cuộn cảm $i_L(t)$ và dòng tụ $i_C(t)$ thay đổi như thế nào trong khoảng khóa $S$ đóng và khóa $S$ ngắt?",
            [
                r"Khi $S$ đóng: $i_L$ tăng tuyến tính ($v_L = V_s$), $i_C = -I_o$ (tụ phóng); khi $S$ ngắt: $i_L$ giảm tuyến tính ($v_L = V_o = -|V_o|$), $i_C = i_L - I_o$ (tụ nạp bù)",
                r"Khi $S$ đóng: $i_L$ giảm tuyến tính, $i_C = i_L - I_o$; khi $S$ ngắt: $i_L$ tăng tuyến tính, $i_C = -I_o$",
                r"Cả khi $S$ đóng lẫn khi $S$ ngắt, $i_C = i_L - I_o$ giống hệt bộ Buck",
                r"Khi $S$ đóng: $i_L$ tăng với độ dốc $(V_s - |V_o|)/L$; khi $S$ ngắt: $i_C = 0$ vì tụ tách khỏi tải",
            ],
            r"Ở Buck–Boost: khi $S$ đóng ($0 \to DT_s$), diode $D$ ngắt tách $C\parallel R$ khỏi $L$, nên $v_L = V_s > 0$ ($i_L$ tăng) và một mình tụ $C$ nuôi tải ($i_C = -I_o$). Khi $S$ ngắt ($DT_s \to T_s$), $D$ dẫn nối $L$ vào $C\parallel R$ nên $v_L = -|V_o| < 0$ ($i_L$ giảm) và $i_C = i_L - I_o$.",
            r"Buck–Boost: lúc $S$ ON, tụ $C$ cô đơn nuôi tải ($i_C = -I_o$) nên gợn áp $\Delta V_o = \frac{|V_o|D}{RCf_s}$.",
        ),
        (
            20,
            "Dòng tải",
            "Hay ra",
            1,
            "sch-buck",
            r"Vì sao ở bộ **Buck** xác lập, dòng cuộn cảm trung bình $I_L$ luôn bằng đúng dòng tải trung bình $I_o$, trong khi ở Boost và Buck–Boost thì $I_L > I_o$?",
            [
                r"Vì ở Buck, cuộn cảm $L$ mắc nối tiếp trực tiếp vào nút đầu ra $(C \parallel R)$ và $\langle i_C \rangle = 0$ nên $I_L = \langle i_C \rangle + I_o = I_o$",
                r"Vì ở Buck, khóa $S$ luôn dẫn suốt $100\%$ chu kỳ nên toàn bộ dòng tải đi từ nguồn không qua diode",
                r"Vì ở Buck, điện áp trên cuộn cảm bằng $0$ trong cả hai khoảng chuyển mạch",
                r"Vì ở Boost và Buck–Boost, tụ điện đầu ra tiêu thụ công suất tác dụng bằng $(1-D)P_o$",
            ],
            r"Ở bộ Buck, nhánh ra gồm $(C \parallel R)$ nhận toàn bộ dòng từ cuộn cảm $L$ ở cả hai khoảng ON và OFF. Theo KCL lấy trung bình trong 1 chu kỳ: $I_L = \langle i_C \rangle + I_o$. Do cân bằng điện lượng $\langle i_C \rangle = 0 \implies I_L = I_o$. Ở Boost/Buck–Boost, chỉ có dòng diode $I_D = (1-D)I_L$ đi vào nút ra nên $I_L = \frac{I_o}{1-D} > I_o$.",
            r"Buck: $L$ ở đầu ra $\implies I_L = I_o$. Boost/Buck–Boost: diode ở đầu ra $\implies I_D = I_o \implies I_L = \frac{I_o}{1-D}$.",
        ),
        (
            21,
            "Dòng nguồn",
            "Rất hay ra",
            1,
            None,
            r"So sánh dạng sóng **dòng điện lấy từ nguồn $i_s(t)$** giữa bộ **Boost** và bộ **Buck** (cùng chế độ CCM):",
            [
                r"Boost có dòng nguồn liên tục ($i_s = i_L$) nên ít gợn và ít nhiễu EMI đầu vào; Buck có dòng nguồn gián đoạn dạng xung ($i_s = i_L$ khi $S$ ON, $0$ khi $S$ OFF)",
                r"Buck có dòng nguồn liên tục ($i_s = i_L$); Boost có dòng nguồn gián đoạn bằng $0$ khi khóa $S$ ngắt",
                r"Cả Buck và Boost đều có dòng nguồn gián đoạn bằng $0$ trong khoảng $(1-D)T_s$",
                r"Cả Buck và Boost đều có dòng nguồn phẳng tuyệt đối bằng $I_o$ ở mọi thời điểm",
            ],
            r"Ở Boost, cuộn cảm $L$ nằm ngay nối tiếp với nguồn vào $V_s$ nên dòng nguồn chính là dòng cuộn cảm $i_s(t) = i_L(t) > 0$ liên tục. Ngược lại, ở Buck khóa $S$ đặt nối tiếp ngay sau nguồn $V_s$, nên khi $S$ ngắt thì $i_s(t) = 0$ — dòng nguồn bị chặt xung gián đoạn, đòi hỏi tụ lọc đầu vào tốt.",
            r"Vị trí cuộn cảm quyết định: Boost có $L$ ở ngõ vào $\implies i_s$ liên tục; Buck có $S$ ở ngõ vào $\implies i_s$ xung.",
        ),
        (
            22,
            "Gợn dòng",
            "Hay ra",
            1,
            None,
            r"Biên độ gợn dòng cuộn cảm đỉnh–đỉnh $\Delta i_L$ của một bộ DC–DC CCM phụ thuộc trực tiếp vào nhóm yếu tố nào?",
            [
                r"Điện áp đặt lên cuộn cảm khi đóng khóa ($V_s - V_o$ ở Buck; $V_s$ ở Boost/Buck–Boost), độ rộng xung $DT_s = D/f_s$ và điện cảm $L$ (tỷ lệ nghịch với $L f_s$)",
                r"Điện dung tụ đầu ra $C$, điện trở nối tiếp ESR và dòng tải $I_o$",
                r"Chỉ phụ thuộc vào điện trở tải $R$ và sụt áp thuận diode $V_F$",
                r"Tỷ lệ thuận với tích $L \cdot f_s$ và tỷ lệ nghịch với điện áp nguồn $V_s$",
            ],
            r"Từ $v_L = L\frac{di_L}{dt}$ trong khoảng ON $[0, DT_s]$, ta có $\Delta i_L = \frac{v_{L,\text{ON}}\cdot D}{L f_s}$. Cụ thể: Buck có $\Delta i_L = \frac{(V_s - V_o)D}{L f_s}$, Boost và Buck–Boost có $\Delta i_L = \frac{V_s D}{L f_s}$. Trong CCM lý tưởng, $\Delta i_L$ không phụ thuộc trực tiếp vào $R$ hay $C$.",
            r"$\Delta i_L = \frac{v_{L,\text{ON}} \cdot D}{L f_s}$ — tăng $L$ hoặc $f_s$ sẽ giảm $\Delta i_L$.",
        ),
        (
            23,
            "Gợn áp",
            "Rất hay ra",
            3,
            None,
            r"Trong thực tế, độ gợn điện áp đầu ra $\Delta V_o$ của bộ DC–DC gồm hai thành phần nào và **ESR của tụ** ảnh hưởng ra sao?",
            [
                r"Gồm thành phần điện dung $\Delta V_{o,C} = \frac{\Delta Q}{C}$ và thành phần điện trở nối tiếp $\Delta V_{o,\text{ESR}} = \Delta i_C \cdot R_{\text{ESR}}$; ở tần số cao, thành phần ESR thường chiếm ưu thế (đặc biệt ở Boost/Buck–Boost)",
                r"Chỉ có thành phần $\frac{\Delta Q}{C}$; ESR chỉ làm nóng tụ chứ không gây ra gợn áp tại đầu ra",
                r"Gồm thành phần do điện trở dây $r_L$ của cuộn cảm và tổn hao chuyển mạch $P_{\text{sw}}$; ESR càng lớn thì $\Delta V_o$ càng nhỏ",
                r"Trong Buck, thành phần ESR luôn bằng $0$ vì dòng tụ bằng $0$ ở mọi thời điểm",
            ],
            r"Tụ thực có điện trở nối tiếp tương đương $R_{\text{ESR}}$ nên $\Delta V_o \approx \Delta V_{o,C} + \Delta V_{o,\text{ESR}}$. Thành phần do ESR tỉ lệ với độ biến thiên dòng qua tụ $\Delta i_C \cdot R_{\text{ESR}}$. Ở tần số cao $\Delta V_{o,C}$ nhỏ đi, nên $\Delta V_{o,\text{ESR}}$ thường trội hơn (nhất là Boost/Buck–Boost nơi dòng tụ nhảy bước lớn).",
            r"$\Delta V_o$ thực = Gợn điện dung ($\Delta Q/C$) + Gợn ESR ($\Delta i_C \cdot R_{\text{ESR}}$).",
        ),
        (
            24,
            "Biên CCM/DCM",
            "Rất hay ra",
            1,
            "sch-ccm-dcm",
            r"Điều kiện toán học xác định **biên phân cách giữa CCM và DCM** (và tìm dòng tải tới hạn $I_{o,\text{cr}}$ / điện cảm tới hạn $L_{\text{cr}}$) là gì?",
            [
                r"Giá trị đáy dòng cuộn cảm chạm đúng $0$: $I_{L,\min} = I_L - \frac{\Delta i_L}{2} = 0 \iff I_L = \frac{\Delta i_L}{2}$",
                r"Giá trị đỉnh dòng cuộn cảm bằng đúng dòng tải: $I_{L,\max} = I_o$",
                r"Độ gợn dòng cuộn cảm bằng hai lần điện áp đầu ra: $\Delta i_L = 2 V_o$",
                r"Độ gợn điện áp tụ đầu ra đạt đúng $10\%$ điện áp định mức: $\Delta V_o = 0.1 V_o$",
            ],
            r"Dạng sóng dòng cuộn cảm dao động đối xứng $\pm \frac{\Delta i_L}{2}$ quanh giá trị trung bình $I_L$. Mạch còn ở CCM khi $I_{L,\min} = I_L - \frac{\Delta i_L}{2} \ge 0$. Tại biên CCM/DCM, $I_L = \frac{\Delta i_L}{2}$, từ đó giải ra $I_{o,\text{cr}}$, $L_{\text{cr}}$ hoặc $R_{\text{cr}}$.",
            r"Biên CCM/DCM: $I_{L,\min} = 0 \iff I_L = \frac{\Delta i_L}{2}$.",
        ),
        (
            25,
            "Điều khiển PWM",
            "Hay ra",
            1,
            None,
            r"Trong điều chế độ rộng xung (**PWM**) tần số cố định, tín hiệu xung kích khóa $S$ được tạo ra bằng cách nào?",
            [
                r"So sánh điện áp điều khiển $v_{\text{ctrl}}$ (biến đổi chậm) với sóng mang răng cưa/tam giác tần số $f_s$ để tạo xung vuông có tỷ số đóng $D = v_{\text{ctrl}} / \hat{V}_{\text{saw}}$",
                r"Thay đổi biên độ nguồn một chiều $V_s$ theo hình sin trong khi giữ cố định $t_{\text{on}} = 0.5 T_s$",
                r"Giữ cố định $t_{\text{on}}$ và thay đổi ngẫu nhiên tần số $f_s$ theo nhiệt độ của MOSFET",
                r"So sánh dòng tải $I_o$ với điện áp đặt lên tụ để đóng ngắt diode tự do",
            ],
            r"Bộ so sánh PWM đưa $v_{\text{ctrl}}$ vào một ngõ và sóng răng cưa biên độ $\hat{V}_{\text{saw}}$, tần số $f_s$ vào ngõ kia. Khi $v_{\text{ctrl}} > v_{\text{saw}}$, khóa $S$ dẫn. Nhờ đó $D = \frac{t_{\text{on}}}{T_s} = \frac{v_{\text{ctrl}}}{\hat{V}_{\text{saw}}}$ tỷ lệ tuyến tính với $v_{\text{ctrl}}$, giúp điều chỉnh $V_o$.",
            r"PWM: $v_{\text{ctrl}}$ so với sóng răng cưa $f_s$ $\implies D = v_{\text{ctrl}}/\hat{V}_{\text{saw}}$.",
        ),
        (
            26,
            "Điều khiển vòng hở",
            "Đã ra",
            3,
            None,
            r"Hạn chế lớn nhất của điều khiển DC–DC **vòng hở** (cố định $D$ không có hồi tiếp $V_o$) là gì?",
            [
                r"Không thể tự bù sai số khi $V_s$ dao động, khi tải $R$ thay đổi (nhất là lúc rơi vào DCM) hoặc khi có sụt áp trên linh kiện thực",
                r"Luôn bị tự kích dao động mất ổn định pha do bộ lọc bậc 2 $L$–$C$",
                r"Cần thêm cảm biến dòng, cảm biến áp và bộ bù PID phức tạp làm tăng giá thành",
                r"Không thể thay đổi giá trị tỷ số đóng $D$ bằng mạch PWM",
            ],
            r"Điều khiển vòng hở có ưu điểm đơn giản, rẻ tiền và không có nguy cơ mất ổn định vòng hồi tiếp. Tuy nhiên vì không đo $V_o$, khi $V_s$ sụt/tăng, khi tổn hao thay đổi theo nhiệt độ, hoặc khi tải nhẹ làm mạch vào DCM, điện áp ra $V_o$ sẽ trôi khỏi giá trị mong muốn.",
            r"Vòng hở: đơn giản, không mất ổn định hồi tiếp, nhưng $V_o$ trôi khi $V_s$ hoặc $R$ đổi.",
        ),
        (
            27,
            "Điều khiển vòng kín",
            "Hay ra",
            3,
            None,
            r"Trong sơ đồ điều khiển DC–DC **vòng kín**, chuỗi tác động đúng khi điện áp đầu ra $V_o$ bị sụt nhẹ dưới mức đặt $V_{\text{ref}}$ là gì?",
            [
                r"Cảm biến đưa $V_o$ về so sánh với $V_{\text{ref}}$, sai số $e = V_{\text{ref}} - V_o > 0$ qua bộ điều khiển làm tăng $v_{\text{ctrl}}$, tăng $D$ để kéo $V_o$ trở lại $V_{\text{ref}}$",
                r"Bộ điều khiển tự động ngắt hoàn toàn xung PWM để tụ $C$ nạp lại từ tải",
                r"Bộ điều khiển giảm $D$ về $0$ nhằm giảm tổn hao dẫn và tăng điện áp đầu ra",
                r"Mạch hồi tiếp nối tắt cuộn cảm $L$ để đưa thẳng nguồn $V_s$ ra tải",
            ],
            r"Điều khiển vòng kín lấy mẫu $V_o$ (qua cầu phân áp) so sánh với điện áp chuẩn $V_{\text{ref}}$. Sai lệch được bộ bù (PI/PID/Type II–III) khuếch đại tạo $v_{\text{ctrl}}$ điều chỉnh tỷ số đóng $D$ của bộ PWM, giúp giữ $V_o$ ổn định trước nhiễu nguồn vào và nhiễu tải.",
            r"Vòng kín: đo $V_o \to$ trừ $V_{\text{ref}} \to$ bộ bù PI/PID $\to$ chỉnh $D$ giữ $V_o$ ổn định.",
        ),
        (
            28,
            "Đáp ứng quá độ",
            "Đã ra",
            3,
            None,
            r"Thời gian xác lập của điện áp đầu ra $V_o$ khi tải thay đổi đột ngột phụ thuộc chủ yếu vào các yếu tố nào?",
            [
                r"Giá trị phần tử tích năng ($L, C$ càng nhỏ thì quá độ càng nhanh), băng thông bộ điều khiển và biên độ bước nhảy dòng tải $\Delta I_o$",
                r"Chỉ phụ thuộc vào màu sắc vỏ bọc tụ điện và điện áp ngược cực đại của diode",
                r"Chỉ phụ thuộc vào giá trị điện áp nguồn $V_s$, không phụ thuộc vào $L, C$ hay bộ bù",
                r"Thời gian xác lập luôn bằng đúng một chu kỳ chuyển mạch $T_s = 1/f_s$ trong mọi mạch",
            ],
            r"Khi tải thay đổi bước $\Delta I_o$, hằng số thời gian của bộ lọc $L$–$C$ quyết định tốc độ thay đổi tự nhiên của $i_L$ và mức tích trữ năng lượng của $C$, còn băng thông vòng điều khiển quyết định tốc độ phản hồi của $D$ để dập tắt sai số và độ vọt lố.",
            r"Quá độ nhanh $\iff L, C$ vừa đủ nhỏ + băng thông vòng điều khiển cao (nhưng đủ biên pha).",
        ),
        (
            29,
            "Góc phần tư",
            "Hay ra",
            1,
            None,
            r"Trên mặt phẳng $V_o$–$I_o$ của bộ biến đổi DC–DC, hoạt động ở **góc phần tư II ($V_o > 0, I_o < 0$)** và **góc phần tư IV ($V_o < 0, I_o > 0$)** tương ứng với chế độ nào?",
            [
                r"Công suất đầu ra âm ($P_o = V_o I_o < 0$): năng lượng truyền ngược từ tải về nguồn (chế độ hãm tái sinh)",
                r"Công suất đầu ra dương ($P_o = V_o I_o > 0$): nguồn cấp năng lượng thuận cho tải",
                r"Trạng thái mạch hở hoàn toàn khiến công suất và hiệu suất đều bằng $0$",
                r"Chế độ ngắn mạch khóa bán dẫn trên cùng một nhánh cầu",
            ],
            r"Công suất tức thời phía tải là $P_o = V_o I_o$. Ở Q1 ($V_o>0, I_o>0$) và Q3 ($V_o<0, I_o<0$), $P_o > 0$ (nguồn cấp cho tải – chế độ động cơ). Ở Q2 ($V_o>0, I_o<0$) và Q4 ($V_o<0, I_o>0$), $P_o < 0$ (tải trả năng lượng về nguồn – chế độ hãm tái sinh).",
            r"$P_o = V_o I_o$: Q1, Q3 cùng dấu ($P_o>0$, cấp tải); Q2, Q4 trái dấu ($P_o<0$, tái sinh).",
        ),
        (
            30,
            "Buck hai chiều",
            "Hay ra",
            1,
            None,
            r"Bộ biến đổi **Buck/Boost hai chiều (Half-bridge DC–DC)** thực hiện truyền năng lượng hai chiều giữa DC-bus áp cao và pin áp thấp bằng cách nào?",
            [
                r"Thay diode đơn hướng bằng khóa bán dẫn có điều khiển (MOSFET/IGBT kèm diode song song ngược): băm xung khóa trên để chạy Buck (sạc pin), băm xung khóa dưới để chạy Boost (xả pin về bus)",
                r"Dùng thêm một cuộn cảm phụ đảo cực tính điện áp DC-bus mỗi nửa chu kỳ",
                r"Đảo ngược cực đấu dây của ắc quy bằng công tắc cơ khí mỗi khi chuyển từ sạc sang xả",
                r"Giữ cả hai khóa cùng đóng đồng thời để dòng điện tự chọn chiều đi về phía áp thấp",
            ],
            r"Trong bộ DC–DC hai chiều nửa cầu (2 góc phần tư $V_o > 0$, $I_o \gtrless 0$), hai khóa $S_1$ (trên) và $S_2$ (dưới) điều khiển bổ sung nhau. Khi cấp xung cho $S_1$ (và diode song song ngược/kênh dẫn của $S_2$ dẫn tự do lúc $S_1$ ngắt), mạch hoạt động như **Buck** hạ áp từ bus sang pin. Khi cấp xung cho $S_2$, mạch hoạt động như **Boost** đẩy năng lượng từ pin áp thấp ngược lên DC-bus.",
            r"Nửa cầu DC–DC: xung khóa trên $\to$ Buck (sạc); xung khóa dưới $\to$ Boost (xả về bus).",
        ),
        (
            31,
            "Tổn hao dẫn",
            "Rất hay ra",
            3,
            None,
            r"Các thành phần chính gây ra **tổn hao dẫn (conduction loss)** trong bộ biến đổi DC–DC thực tế là gì?",
            [
                r"Điện trở dẫn $R_{DS(\text{on})}$ của MOSFET, điện áp thuận $V_F$ và điện trở động $r_D$ của diode, cùng điện trở dây quấn $r_L$ của cuộn cảm",
                r"Chỉ do năng lượng nạp/xả điện dung ký sinh $C_{\text{oss}}$ khi khóa tắt mở ở tần số cao",
                r"Chỉ do dòng rò của tụ điện gốm đầu ra khi mạch ở chế độ không tải",
                r"Chỉ do thời gian quá độ bật $t_{\text{on}}$ và tắt $t_{\text{off}}$ của khóa bán dẫn",
            ],
            r"Tổn hao dẫn sinh ra khi dòng điện chạy qua các phần tử đang dẫn: $P_{\text{cond},S} = I_{S,\text{rms}}^2 R_{DS(\text{on})}$, $P_{\text{cond},D} = V_F I_D + I_{D,\text{rms}}^2 r_D$, và $P_{\text{cond},L} = I_{L,\text{rms}}^2 r_L$. Các tổn hao này chuyển thành nhiệt và làm giảm hiệu suất $\eta$, đặc biệt ở dòng tải lớn.",
            r"Tổn hao dẫn = tổn hao trên đường đi của dòng ($R_{DS(\text{on})}$, $V_F$ diode, $r_L$ cuộn cảm).",
        ),
        (
            32,
            "Tổn hao chuyển mạch",
            "Rất hay ra",
            3,
            None,
            r"Vì sao **tổn hao chuyển mạch ($P_{\text{sw}}$)** của khóa bán dẫn tỷ lệ thuận với tần số chuyển mạch $f_s$?",
            [
                r"Vì trong mỗi lần bật ($t_{\text{on}}$) và tắt ($t_{\text{off}}$), điện áp $v_S$ và dòng $i_S$ đồng thời khác $0$ tạo ra một phần năng lượng tiêu tán cố định $E_{\text{sw}}$ (cộng $C_{\text{oss}}$), lặp lại $f_s$ lần mỗi giây",
                r"Vì điện trở $R_{DS(\text{on})}$ của MOSFET tăng tỷ lệ thuận với tần số chuyển mạch $f_s$",
                r"Vì khi tăng $f_s$, điện áp nguồn vào $V_s$ tự động tăng lên gấp đôi",
                r"Vì diode tự do chỉ xuất hiện sụt áp thuận $V_F$ khi $f_s > 20\text{ kHz}$",
            ],
            r"Trong quá độ chuyển trạng thái ($t_{\text{on}}$ và $t_{\text{off}}$), đường dòng và đường áp trên khóa giao nhau nên $P_{\text{sw}} \approx \frac{1}{2} V_{S,\max} I_L (t_{\text{on}} + t_{\text{off}}) f_s + \frac{1}{2} C_{\text{oss}} V_{S,\max}^2 f_s$ (chưa kể phục hồi ngược diode). Mỗi chu kỳ mất một lượng năng lượng nhất định, nên công suất tổn hao nhân với $f_s$.",
            r"$P_{\text{sw}} \propto V_{S,\max} I_L (t_{\text{on}} + t_{\text{off}}) f_s$: giao thoa $(v_S, i_S)$ lặp lại $f_s$ lần/giây.",
        ),
        (
            33,
            "Hiệu suất",
            "Hay ra",
            3,
            None,
            r"Công thức định nghĩa đúng **hiệu suất $\eta$** của bộ biến đổi DC–DC theo công suất vào $P_i$, công suất ra $P_o$ và tổng tổn hao $P_{\text{loss}}$ là:",
            [
                r"$\eta = \frac{P_o}{P_i} = \frac{P_o}{P_o + P_{\text{loss}}} = \frac{V_o I_o}{V_s I_s}$",
                r"$\eta = \frac{P_i}{P_o} = \frac{P_o + P_{\text{loss}}}{P_o}$",
                r"$\eta = \frac{P_{\text{loss}}}{P_i} = 1 - \frac{P_o}{P_i}$",
                r"$\eta = \frac{V_o}{V_s} \times 100\%$ (bằng đúng hệ số truyền đạt $M(D)$)",
            ],
            r"Công suất đầu vào $P_i = V_s I_s$ cấp cho mạch được chia thành công suất hữu ích ra tải $P_o = V_o I_o$ và tổng tổn hao nhiệt/chuyển mạch $P_{\text{loss}} = P_i - P_o$. Do đó $\eta = \frac{P_o}{P_i} = \frac{P_o}{P_o + P_{\text{loss}}} < 1$.",
            r"$\eta = \frac{P_o}{P_i} = \frac{P_o}{P_o + P_{\text{loss}}}$, tuyệt đối không nhầm với tỷ số áp $V_o/V_s$!",
        ),
        (
            34,
            "Giới hạn linh kiện",
            "Hay ra",
            3,
            None,
            r"Khi chọn **định mức điện áp và dòng điện** cho khóa bán dẫn (MOSFET/diode) trong thiết kế bộ DC–DC thực tế, nguyên tắc nào đúng?",
            [
                r"Phải chọn vượt giá trị lý tưởng cực đại ($V_{S,\max}, I_{L,\max}$) với hệ số dự phòng $1.5$–$2$ lần để chịu được gai quá áp ký sinh, dòng đỉnh khởi động và giới hạn nhiệt $T_j$",
                r"Chỉ cần chọn điện áp chịu đựng đúng bằng điện áp trung bình đầu ra $V_o$ ở mọi topology",
                r"Chỉ cần chọn dòng định mức bằng $I_o$ cho cả Boost và Buck–Boost vì dòng tụ trung bình bằng $0$",
                r"Chọn khóa có điện áp định mức càng cao càng tốt (ví dụ $1200\text{ V}$ cho mạch $12\text{ V}$) vì $R_{DS(\text{on})}$ luôn giảm khi $V_{BR}$ tăng",
            ],
            r"Giá trị lý tưởng chỉ là tối thiểu: Buck chịu $V_{S,\max} = V_s$, Boost chịu $V_o$, Buck–Boost chịu $V_s + |V_o|$; dòng đỉnh là $I_{L,\max} = I_L + \Delta i_L/2$. Trong thực tế có gai áp do $L_{\text{stray}}di/dt$ và quá dòng lúc khởi động/ngắn mạch nên cần hệ số an toàn $1.5$–$2\times$ cùng kiểm tra tản nhiệt $T_j$.",
            r"Định mức linh kiện = $(1.5\text{--}2) \times$ giá trị đỉnh lý tưởng ($V_{S,\max}, I_{L,\max}$) + kiểm tra nhiệt.",
        ),
        (
            35,
            "Lựa chọn L",
            "Hay ra",
            3,
            None,
            r"Sự đánh đổi khi chọn giá trị **cuộn cảm $L$ quá lớn** so với chọn $L$ nhỏ trong bộ DC–DC là gì?",
            [
                r"$L$ lớn giúp giảm $\Delta i_L$ và giữ CCM dễ hơn, nhưng cuộn cảm to nặng, điện trở dây $r_L$ tăng (tăng tổn hao đồng) và làm chậm đáp ứng quá độ dòng",
                r"$L$ lớn làm $\Delta i_L$ tăng mạnh, dễ rơi vào DCM nhưng đáp ứng quá độ lại nhanh hơn",
                r"$L$ lớn làm giảm trực tiếp điện áp đầu ra lý tưởng $V_o$ xuống một nửa",
                r"$L$ nhỏ luôn có $\Delta i_L$ nhỏ hơn và ít nhiễu từ trường hơn $L$ lớn",
            ],
            r"Vì $\Delta i_L \propto 1/L$, chọn $L$ lớn giảm được gợn dòng và giảm dòng đỉnh qua khóa, hạ $L_{\text{cr}}$. Tuy nhiên số vòng dây nhiều lên làm lõi từ to/đắt, tăng $r_L$ và làm $di_L/dt = v_L/L$ nhỏ nên mạch phản ứng chậm khi tải đổi bước.",
            r"$L$ lớn $\to$ ít gợn dòng, dễ CCM, nhưng to nặng, $r_L$ cao và quá độ chậm.",
        ),
        (
            36,
            "Lựa chọn C",
            "Đã ra",
            3,
            None,
            r"Hệ quả không mong muốn nào xảy ra nếu chọn **tụ điện đầu ra $C$ quá lớn**?",
            [
                r"Kích thước và giá thành tăng, dòng nạp khởi động (inrush current) rất lớn và tần số cắt bộ lọc $LC$ giảm làm chậm/thu hẹp băng thông vòng điều khiển",
                r"Độ gợn điện áp đầu ra $\Delta V_o$ tăng vọt tỷ lệ thuận với $C$",
                r"Dòng cuộn cảm trung bình $I_L$ tăng gấp đôi do tụ tiêu thụ công suất tác dụng",
                r"Bộ biến đổi bị mất khả năng làm việc ở chế độ CCM",
            ],
            r"Chọn $C$ lớn giúp giảm $\Delta V_{o,C}$ và giữ điện áp tốt khi tải thay đổi đột ngột (ít sụt áp quá độ). Đánh đổi là tụ cồng kềnh, dòng nạp ban đầu lớn dễ kích hoạt bảo vệ quá dòng và cực lọc $1/(2\pi\sqrt{LC})$ hạ thấp làm vòng điều khiển đáp ứng chậm hơn.",
            r"$C$ lớn $\to$ $\Delta V_o$ nhỏ, giữ áp tốt, nhưng cồng kềnh, inrush lớn và giảm băng thông điều khiển.",
        ),
        (
            37,
            "Tải R",
            "Đã ra",
            1,
            None,
            r"Khi **điện trở tải thuần trở $R$ giảm** (tải nặng hơn) trong lúc giữ nguyên $V_s, D, L, f_s$, điểm làm việc DC của bộ biến đổi thay đổi thế nào?",
            [
                r"Dòng tải $I_o = |V_o|/R$ và dòng cuộn cảm $I_L$ tăng lên, giúp mạch đi sâu hơn vào vùng CCM (nếu đang ở CCM thì $V_o$ lý tưởng không đổi)",
                r"Dòng tải $I_o$ giảm về $0$ khiến mạch chuyển từ CCM sang DCM",
                r"Độ gợn dòng $\Delta i_L$ của Buck và Boost tăng tỷ lệ nghịch với $R$",
                r"Hệ số truyền đạt $M(D)$ ở CCM tăng tỷ lệ nghịch với $R$",
            ],
            r"Ở chế độ CCM lý tưởng, $V_o$ chỉ phụ thuộc $V_s$ và $D$, còn $\Delta i_L$ phụ thuộc $V_s, D, L, f_s$ (không đổi theo $R$). Khi $R$ giảm (tải nặng), $I_o$ và $I_L$ tăng lên nên khoảng cách $I_{L,\min} = I_L - \Delta i_L/2$ càng dương $\to$ càng dễ duy trì CCM.",
            r"$R$ giảm (tải nặng) $\implies I_o, I_L$ tăng $\implies$ càng chắc chắn CCM; $R$ tăng (tải nhẹ) $\implies$ dễ rơi vào DCM.",
        ),
        (
            38,
            "Tải động",
            "Đã ra",
            3,
            None,
            r"Khi dòng tải tăng đột ngột một bước $+\Delta I_o$ (tải động), phản ứng tức thời của mạch DC–DC trước khi vòng kín kịp hồi phục là gì?",
            [
                r"Do dòng $i_L$ không thể tăng tức thời, tụ $C$ phải phóng bù phần dòng thiếu hụt khiến $V_o$ bị sụt tạm thời (undershoot, cộng thêm sụt $\Delta I_o R_{\text{ESR}}$), sau đó bộ điều khiển tăng $D$ để nâng $i_L$",
                r"Dòng cuộn cảm $i_L$ nhảy bậc tức thời lên mức mới ngay tại $t = 0^+$ nên $V_o$ không hề bị sụt",
                r"Điện áp đầu ra $V_o$ vọt tăng lên cao hơn $V_s$ vì năng lượng tụ phóng ra",
                r"Diode tự do ngắt vĩnh viễn cho đến khi tải giảm trở lại mức ban đầu",
            ],
            r"Tại thời điểm tải tăng nhanh, $i_L$ bị cuộn cảm kìm hãm nên chưa tăng kịp; tụ $C$ gánh toàn bộ bước nhảy $\Delta I_o$, gây sụt áp tức thời do ESR ($\Delta I_o R_{\text{ESR}}$) và phóng điện dung làm $V_o$ tụt xuống (undershoot). Vòng điều khiển phát hiện sai số sẽ tăng $D$ để tăng $i_L$ và khôi phục $V_o$.",
            r"Tải tăng nhanh $\to$ $L$ chậm tăng dòng $\to$ $C$ gánh bước nhảy $\to$ $V_o$ sụt tạm thời (undershoot).",
        ),
        (
            39,
            "Mô hình trung bình",
            "Đã ra",
            1,
            None,
            r"Mục đích chính của việc xây dựng **mô hình trung bình theo chu kỳ** (state-space averaging) cho bộ biến đổi DC–DC là gì?",
            [
                r"Loại bỏ biến thiên đóng cắt cao tần để thu được phương trình liên tục tìm điểm làm việc DC xác lập và tuyến tính hóa thiết kế bộ điều khiển",
                r"Tính chính xác độ rộng xung nhiễu cao tần EMI ở mức nanô-giây trên mạch in PCB",
                r"Thay thế hoàn toàn việc kiểm tra điều kiện dòng đáy $I_{L,\min} > 0$ bằng phương trình đại số",
                r"Chuyển mạch DC–DC thành mạch xoay chiều hình sin thuần túy không có thành phần DC",
            ],
            r"Mạch DC–DC là hệ chuyển mạch phi tuyến biến thiên theo thời gian. Bằng cách lấy trung bình các biến trạng thái $i_L, v_C$ qua một chu kỳ $T_s$ (giả sử $f_s$ lớn hơn nhiều tần số cắt bộ lọc $LC$), ta có mô hình liên tục mượt mà dùng để giải điểm tĩnh $(V_o, I_L)$ và tuyến tính hóa tín hiệu nhỏ thiết kế bộ bù.",
            r"Trung bình theo chu kỳ = bỏ gợn chuyển mạch $f_s$ để giải điểm tĩnh DC & thiết kế bộ điều khiển.",
        ),
        (
            40,
            "Hệ số truyền đạt",
            "Hay ra",
            1,
            None,
            r"Hệ số truyền đạt điện áp $M(D) = V_o/V_s$ ở chế độ CCM lý tưởng của bộ **Buck**, **Boost** và **Buck–Boost đảo cực** lần lượt là:",
            [
                r"$D$; $\quad \frac{1}{1-D}$; $\quad -\frac{D}{1-D}$",
                r"$\frac{1}{D}$; $\quad 1-D$; $\quad -\frac{1-D}{D}$",
                r"$D$; $\quad \frac{D}{1-D}$; $\quad -\frac{1}{1-D}$",
                r"$1-D$; $\quad \frac{1}{D}$; $\quad -\frac{D}{1-D}$",
            ],
            r"Áp dụng cân bằng volt–second $\langle v_L \rangle = 0$ trong CCM lý tưởng: Buck cho $D(V_s - V_o) + (1-D)(-V_o) = 0 \implies M = D$; Boost cho $D V_s + (1-D)(V_s - V_o) = 0 \implies M = \frac{1}{1-D}$; Buck–Boost cho $D V_s + (1-D)V_o = 0 \implies M = -\frac{D}{1-D}$.",
            r"Bộ ba vàng CCM: Buck $= D$, Boost $= \frac{1}{1-D}$, Buck–Boost $= -\frac{D}{1-D}$.",
        ),
        (
            41,
            "Phân tích mạch",
            "Hay ra",
            1,
            None,
            r"Trình tự chuẩn để phân tích một bộ DC–DC CCM bằng **phương trình trạng thái** là gì?",
            [
                r"Vẽ mạch tương đương cho 2 khoảng ON/OFF $\to$ viết $v_L = L\frac{di_L}{dt}$ (KVL) và $i_C = C\frac{dv_C}{dt}$ (KCL) với xấp xỉ gợn nhỏ $\to$ áp dụng $\langle v_L \rangle = 0$ và $\langle i_C \rangle = 0$ để giải $V_o, I_L$",
                r"Áp dụng $\langle v_C \rangle = 0$ trước tiên để tìm $V_o$, sau đó mới vẽ mạch tương đương cho khoảng ON",
                r"Giả sử dòng qua cuộn cảm bằng $0$ ở cả hai khoảng rồi lấy hiệu điện áp chia cho $R$",
                r"Khai triển chuỗi Fourier điện áp xung vuông để tính riêng hài bậc 1 và bậc 3",
            ],
            r"Quy trình chuẩn gồm 4 bước: (1) Xác định trạng thái khóa/diode ở khoảng $0 \le t < DT_s$ và $DT_s \le t < T_s$; (2) Vẽ mạch tương đương từng khoảng; (3) Viết KVL cho $v_L$ và KCL cho $i_C$; (4) Lấy trung bình $\langle v_L \rangle = 0$ tìm $M(D)$ và $\langle i_C \rangle = 0$ tìm $I_L$.",
            r"4 bước vàng: Chia khoảng $\to$ KVL/KCL ($v_L, i_C$) $\to$ $\langle v_L \rangle = 0$ & $\langle i_C \rangle = 0$.",
        ),
        (
            42,
            "So sánh topology",
            "Rất hay ra",
            1,
            None,
            r"Trong 3 topology cơ bản (Buck, Boost, Buck–Boost đảo cực), phát biểu so sánh nào sau đây **đúng hoàn toàn**?",
            [
                r"Buck–Boost có điện áp khóa cực đại trên linh kiện lớn nhất ($V_s + |V_o| = \frac{V_s}{1-D}$); chỉ Buck có dòng đầu ra (trước tụ) liên tục và chỉ Boost có dòng nguồn liên tục",
                r"Boost có cực tính đầu ra đảo dấu và điện áp khóa cực đại trên linh kiện bằng $V_s$",
                r"Buck có dòng nguồn liên tục nhưng dòng đầu ra trước tụ lại gián đoạn dạng xung",
                r"Cả 3 bộ biến đổi đều có điện áp khóa cực đại trên MOSFET bằng đúng $V_s$",
            ],
            r"So sánh chuẩn: (1) Cực tính: Buck và Boost cùng dấu $(+)$, Buck–Boost đảo dấu $(-)$. (2) Dòng liên tục: Buck liên tục ở ngõ ra ($= i_L$), gián đoạn ở ngõ vào; Boost liên tục ở ngõ vào ($= i_L$), gián đoạn ở ngõ ra; Buck–Boost gián đoạn cả hai phía. (3) Áp khóa cực đại $V_{S,\max} = V_{D,\max}$: Buck là $V_s$, Boost là $V_o$, Buck–Boost là $V_s + |V_o|$.",
            r"Áp khóa: Buck $= V_s$, Boost $= V_o$, Buck–Boost $= V_s + |V_o|$. Buck liên tục ngõ ra; Boost liên tục ngõ vào.",
        ),
        (
            43,
            "An toàn vận hành",
            "Đã ra",
            3,
            None,
            r"Hiện tượng nguy hiểm nào cần tránh đặc biệt đối với **cuộn cảm và khóa bán dẫn** khi vận hành bộ DC–DC thực tế ở dòng cao?",
            [
                r"Dòng đỉnh $I_{L,\max}$ vượt dòng bão hòa lõi từ khiến độ tự cảm $L$ sụt đột ngột làm dòng tăng vọt phá hủy MOSFET, kèm quá áp $L_{\text{stray}}di/dt$ và quá nhiệt $T_j$",
                r"Tăng điện dung tụ lọc $C$ lên gấp đôi khiến tần số chuyển mạch tự tăng gấp bốn lần",
                r"Làm việc sâu trong vùng CCM với độ gợn dòng $\Delta i_L$ nhỏ hơn $10\% I_L$",
                r"Đặt tụ gốm bypass sát chân nguồn đầu vào của mạch chuyển mạch",
            ],
            r"Khi lõi từ cuộn cảm bị **bão hòa** ($i_L > I_{\text{sat}}$), giá trị $L$ tụt mạnh gần như dây dẫn, khiến $di_L/dt$ tăng phi mã đốt cháy khóa $S$. Ngoài ra cần tránh quá áp đột biến lúc tắt khóa, dẫn trùng trên mạch hai chiều (shoot-through) và quá nhiệt tiếp giáp $T_j$.",
            r"Cẩn trọng: Bão hòa lõi $L$ ($L$ tụt $\to$ cháy FET), gai quá áp, quá nhiệt $T_j$ và ngắn mạch.",
        ),
        (
            44,
            "Nhiễu EMI",
            "Hay ra",
            3,
            None,
            r"Nguyên nhân gốc rễ sinh ra **nhiễu điện từ (EMI)** trong bộ DC–DC và hai biện pháp giảm nhiễu hiệu quả trên thực tế là gì?",
            [
                r"Do tốc độ biến thiên áp/dòng cực nhanh ($dv/dt, di/dt$) tại nút chuyển mạch kích thích $L, C$ ký sinh; giảm bằng cách thu gọn vòng dòng cao tần (PCB + tụ bypass sát khóa) và thêm $R_g$/snubber/lọc EMI",
                r"Do điện áp đầu ra $V_o$ là một chiều phẳng nên phát sóng vô tuyến; giảm bằng cách hạ $f_s$ xuống $50\text{ Hz}$",
                r"Do tải thuần trở $R$ phát nhiệt; giảm bằng cách bỏ hoàn toàn tụ lọc đầu ra $C$",
                r"Do nguyên lý cân bằng volt–second tạo ra dòng hồi tiếp về tụ đầu ra; giảm bằng cách tháo diode tự do",
            ],
            r"Nút chuyển mạch (switching node) có xung vuông cạnh rất dốc ($dv/dt, di/dt$ lớn), kích thích điện cảm ký sinh dây dẫn và điện dung ký sinh tạo dao động cao tần (ringing) gây EMI dẫn và bức xạ. Biện pháp: (1) Layout PCB vòng dòng xung nhỏ nhất, đặt tụ gốm bypass sát khóa/diode; (2) Dùng điện trở cổng $R_g$ hoặc mạch snubber $RC$ làm dịu cạnh chuyển mạch và lắp lọc EMI ngõ vào.",
            r"EMI do $dv/dt, di/dt$ cao tần; trị bằng: thu nhỏ diện tích vòng xung PCB + $R_g$/snubber/lọc EMI.",
        ),
        (
            45,
            "Diode thực",
            "Hay ra",
            3,
            None,
            r"Khi xét **sụt áp thuận $V_F$ của diode thực** trong bộ Buck (bỏ qua các tổn hao khác), công thức điện áp đầu ra trung bình $V_o$ thay đổi như thế nào?",
            [
                r"$V_o = D V_s - (1 - D) V_F$, làm điện áp thực tế thấp hơn giá trị lý tưởng $D V_s$ (ảnh hưởng rõ nhất khi $V_o$ thấp)",
                r"$V_o = D V_s + (1 - D) V_F$, làm điện áp đầu ra cao hơn mô hình lý tưởng",
                r"$V_o = D (V_s - V_F)$ không phụ thuộc vào thời gian dẫn $(1-D)$ của diode",
                r"$V_o$ không đổi so với lý tưởng vì diode thực chỉ ảnh hưởng tới độ gợn $\Delta V_o$",
            ],
            r"Trong bộ Buck khi khóa $S$ ngắt (khoảng $1-D$), diode $D_f$ dẫn nên nút chuyển mạch ở mức $-V_F$ thay vì $0\text{ V}$, khiến $v_{L,\text{OFF}} = -(V_o + V_F)$. Áp dụng $\langle v_L \rangle = 0$: $D(V_s - V_o) - (1-D)(V_o + V_F) = 0 \implies V_o = D V_s - (1-D)V_F$. Với nguồn $3.3\text{ V}$ hay $5\text{ V}$, $V_F \approx 0.7\text{ V}$ gây sai số hiệu suất đáng kể.",
            r"Buck có diode thực: $v_{L,\text{OFF}} = -(V_o + V_F) \implies V_o = D V_s - (1-D)V_F$.",
        ),
        (
            46,
            "MOSFET thực",
            "Hay ra",
            3,
            None,
            r"Điện trở dẫn **$R_{DS(\text{on})}$ của MOSFET thực** gây ra tác động kép nào trong bộ biến đổi DC–DC?",
            [
                r"Gây sụt áp $i_L R_{DS(\text{on})}$ trong khoảng khóa dẫn làm giảm $V_o$ và sinh tổn hao công suất $P_{\text{cond},S} \approx D I_L^2 R_{DS(\text{on})}$ làm giảm hiệu suất",
                r"Chỉ gây tổn hao khi MOSFET ở trạng thái ngắt hoàn toàn ($i_S = 0$)",
                r"Làm tăng điện áp đầu ra $V_o$ vượt quá $V_s$ ở bộ Buck khi tải nặng",
                r"Triệt tiêu hoàn toàn độ gợn dòng $\Delta i_L$ của cuộn cảm ở tần số cao",
            ],
            r"Khi MOSFET dẫn trong khoảng $DT_s$, kênh dẫn có điện trở $R_{DS(\text{on})} > 0$ tạo điện áp rơi $\approx I_L R_{DS(\text{on})}$ trừ vào $v_{L,\text{ON}}$ (kéo $V_o$ giảm nhẹ) và tiêu tán công suất nhiệt $I_{S,\text{rms}}^2 R_{DS(\text{on})} \approx D(I_L^2 + \Delta i_L^2/12) R_{DS(\text{on})}$, trực tiếp hạ hiệu suất $\eta$.",
            r"$R_{DS(\text{on})}$ $\implies$ vừa sụt áp $I_L R_{DS(\text{on})}$ khi ON, vừa sinh nhiệt $I_{S,\text{rms}}^2 R_{DS(\text{on})}$.",
        ),
        (
            47,
            "Điều chế",
            "Đã ra",
            3,
            None,
            r"So sánh giữa **PWM tần số cố định** và **điều khiển tần số chuyển mạch thay đổi** (PFM / Hysteresis) trong DC–DC:",
            [
                r"PWM cố định $f_s$ dễ thiết kế bộ lọc $L$–$C$ và kiểm soát phổ nhiễu EMI; tần số thay đổi phản ứng quá độ nhanh và đạt hiệu suất cao ở tải nhẹ nhưng phổ nhiễu trải rộng khó lọc",
                r"PWM cố định $f_s$ luôn có hiệu suất tải nhẹ cao hơn PFM vì không bao giờ giảm số lần chuyển mạch",
                r"Điều khiển tần số thay đổi giữ $f_s$ luôn lớn gấp 10 lần khi tải gần bằng $0$ để giảm nhiễu EMI",
                r"Cả hai phương pháp đều tạo ra phổ hài rời rạc cố định duy nhất tại $f_s = 50\text{ Hz}$",
            ],
            r"PWM tần số cố định tập trung năng lượng nhiễu tại $f_s$ và các bội số $kf_s$ xác định, thuận lợi cho thiết kế mạch lọc $LC$ và lọc EMI. Điều khiển tần số thay đổi (như PFM, trễ hysteresis) tự động giãn chu kỳ khi tải nhẹ để giảm $P_{\text{sw}}$ và đáp ứng bước tải rất nhanh, nhưng dải phổ nhiễu phân tán rộng.",
            r"PWM cố định: dễ lọc EMI/LC. PFM/tần số thay đổi: hiệu suất tải nhẹ tốt, quá độ nhanh, nhưng nhiễu trải rộng.",
        ),
        (
            48,
            "Tính ổn định",
            "Hay ra",
            3,
            None,
            r"Vì sao khi thiết kế vòng điều khiển kín cho bộ DC–DC (đặc biệt Boost và Buck–Boost) phải phân tích **tính ổn định (biên độ pha)**?",
            [
                r"Vì mạch lọc $L$–$C$ bậc 2 gây dịch pha tới $-180^\circ$ (riêng Boost và Buck–Boost còn có điểm không bán mặt phẳng phải RHPZ gây trễ pha thêm), dễ tự kích dao động nếu thiếu bộ bù",
                r"Vì điện trở tải $R$ luôn mang giá trị âm trong miền tần số cao",
                r"Vì khóa bán dẫn lý tưởng tự tạo ra cộng hưởng $50\text{ Hz}$ khi $D = 0.5$",
                r"Để ép điện áp đầu ra $V_o$ dao động hình sin liên tục thay vì phẳng DC",
            ],
            r"Hàm truyền từ $D$ đến $V_o$ của bộ DC–DC chứa cặp cực phức $L$–$C$ gây trễ pha $-180^\circ$ quanh tần số cộng hưởng. Ngoài ra, Boost và Buck–Boost ở CCM còn có **Right-Half-Plane Zero (RHPZ)** vì tăng $D$ tức thời lại cắt ngắn khoảng xả năng lượng sang tải trước khi $i_L$ kịp tăng, kéo pha xuống thêm $-90^\circ$. Do đó cần thiết kế bộ bù đảm bảo biên độ pha (thường $\ge 45^\circ$).",
            r"Bộ lọc $LC$ dịch pha $-180^\circ$ + RHPZ ở Boost/Buck–Boost $\implies$ phải bù để giữ phase margin $\ge 45^\circ$.",
        ),
        (
            49,
            "Ứng dụng lưu trữ",
            "Đã ra",
            3,
            None,
            r"Trong hệ thống **kết nối pin lưu trữ với DC-bus** (ví dụ lưới vi mô PV – Pin), bộ biến đổi DC–DC cần đáp ứng yêu cầu nào?",
            [
                r"Phải là bộ DC–DC hai chiều để sạc khi nguồn PV dư (DC-bus cao) và xả giữ áp DC-bus khi thiếu hụt, đồng thời kiểm soát dòng nạp/xả ít gợn và chuyển chế độ êm",
                r"Chỉ cần dùng bộ Buck một chiều không điều khiển để nối thẳng pin vào DC-bus",
                r"Phải biến đổi điện áp DC-bus thành xung vuông $220\text{ V}$ trước khi đưa vào cực pin",
                r"Bắt buộc chạy ở chế độ DCM sâu để tăng tối đa độ gợn dòng nạp vào ắc quy",
            ],
            r"DC-bus thường có điện áp danh định cao hơn điện áp pin (VD $380\text{ V}$ hoặc $48\text{ V}$ so với pin $24\text{ V}$). Bộ DC–DC hai chiều điều tiết công suất sạc (Buck) hoặc xả (Boost) theo điện áp DC-bus, giới hạn dòng nạp/xả an toàn cho pin và giữ gợn dòng nhỏ để tăng tuổi thọ pin.",
            r"Pin – DC bus cần DC–DC hai chiều: dư nguồn $\to$ sạc (Buck); thiếu nguồn $\to$ xả (Boost).",
        ),
        (
            50,
            "Đánh giá dạng sóng",
            "Hay ra",
            3,
            None,
            r"Khi kiểm tra một bộ biến đổi DC–DC trong **phòng thí nghiệm**, phép đo nào giúp đánh giá đồng thời trạng thái CCM/DCM, hiệu suất $\eta$ và độ gợn áp $\Delta V_o$ chính xác?",
            [
                r"Đo $V_s, I_s, V_o, I_o$ để tính $\eta$; dùng probe dòng đo $i_L(t)$ kiểm tra CCM/DCM và $\Delta i_L$; đo $v_{\text{sw}}$ kiểm tra $f_s, D$, gai quá áp; đo $\Delta V_o$ ở chế độ ghép AC (AC-coupling) với dây mass probe thật ngắn",
                r"Chỉ dùng đồng hồ VOM đo một mình điện áp DC đầu ra $V_o$ ở chế độ không tải",
                r"Kẹp dây mass của probe máy hiện sóng trực tiếp vào cực nguồn dương $V_s$ khi đo $v_L$",
                r"Đo độ gợn $\Delta V_o$ ở chế độ ghép DC với thang chia $50\text{ V/div}$ và dây kẹp mass dài $30\text{ cm}$",
            ],
            r"Để kiểm chứng toàn diện mạch DC–DC: (1) Đo công suất $P_i = V_s I_s$ và $P_o = V_o I_o \implies \eta$; (2) Quan sát $v_{\text{sw}}$ kiểm tra $D, f_s$ và độ vọt áp (ringing); (3) Quan sát $i_L(t)$ kiểm tra có đoạn $0$ hay không (CCM/DCM) và $\Delta i_L$; (4) Đo $\Delta V_o$ bằng ghép **AC-coupling** kết hợp vòng mass ngắn (ground spring) tránh vòng lặp cảm ứng nhiễu.",
            r"Lab DC–DC: đo $(V,I)$ vào/ra $\to \eta$; đo $v_{\text{sw}}$ ($D, f_s$); đo $i_L$ (CCM/DCM); đo $\Delta V_o$ AC-coupling + ground spring.",
        ),
    ]

    questions: list[dict[str, Any]] = []
    for num, subtopic, freq, day, fig, prompt, opts, expl, tip in specs:
        qid = f"dcdc-th-{num:03d}"
        if fig is not None:
            assert fig in VALID_FIGURES, f"Invalid figureId {fig} in {qid}"
        shuffled_opts, correct_idx = shuffle_question(qid, opts, 0)
        q: dict[str, Any] = {
            "id": qid,
            "syllabusCode": f"[{num:03d}]",
            "chapter": "DC-DC",
            "subtopic": subtopic,
            "kind": "theory",
            "frequency": freq,
            "roadmapDay": day,
            "source": "Đề cương EE2021 – Lý thuyết Ch.1",
            "prompt": prompt,
            "options": shuffled_opts,
            "correctIndex": correct_idx,
            "explanation": expl,
            "tip": tip,
        }
        if fig is not None:
            q["figureId"] = fig
        questions.append(q)
    return questions


def fmt(val: float, decimals: int = 2) -> str:
    return f"{val:.{decimals}f}"


def make_exercise_items() -> list[dict[str, Any]]:
    """Compute exact numerical answers in Python for all 50 Ch.1 exercises (001-050)."""
    questions: list[dict[str, Any]] = []

    # 001-010: Buck CCM (Vs, D, L_mH, C_uF, fs_kHz, R)
    buck_001_010 = [
        (1, 36, 0.25, 2.20, 220, 20, 12, "Rất hay ra"),
        (2, 48, 0.35, 1.50, 330, 25, 8, "Hay ra"),
        (3, 24, 0.4, 0.68, 470, 40, 4, "Hay ra"),
        (4, 60, 0.2, 3.30, 150, 30, 15, "Đã ra"),
        (5, 32, 0.55, 1.00, 220, 50, 6, "Rất hay ra"),
        (6, 42, 0.3, 2.00, 100, 20, 10, "Đã ra"),
        (7, 28, 0.45, 0.82, 330, 35, 5, "Hay ra"),
        (8, 50, 0.6, 1.80, 220, 45, 20, "Đã ra"),
        (9, 40, 0.15, 2.70, 470, 25, 10, "Đã ra"),
        (10, 72, 0.5, 3.90, 100, 60, 18, "Hay ra"),
    ]
    for num, Vs, D, L_mH, C_uF, fs_kHz, R, freq in buck_001_010:
        L = L_mH * 1e-3
        C = C_uF * 1e-6
        fs = fs_kHz * 1e3
        Vo = D * Vs
        Io = Vo / R
        IL = Io
        diL = (Vs - Vo) * D / (L * fs)
        IL_min = IL - diL / 2
        assert IL_min > 0, f"BT-{num:03d} not CCM! IL_min={IL_min}"
        dVo_mV = (diL / (8 * C * fs)) * 1e3

        # Distractors from common errors
        # D1: forgot (Vs - Vo) -> used Vs*D/(L*fs) for diL, and Boost dVo = Vo*D/(R*C*fs)
        diL_wrong1 = (Vs * D / (L * fs))
        dVo_wrong1_mV = (Vo * D / (R * C * fs)) * 1e3
        # D2: forgot 1/8 factor -> used 1/(4*C*fs) and Boost IL = Io/(1-D)
        IL_wrong2 = Io / (1 - D)
        dVo_wrong2_mV = (diL / (4 * C * fs)) * 1e3
        # D3: wrong Vo = (1-D)*Vs (or if D==0.5, use Vo = Vs/(1-D))
        Vo_wrong3 = Vs / (1 - D) if abs(D - 0.5) < 1e-9 else (1 - D) * Vs
        Io_wrong3 = Vo_wrong3 / R
        diL_wrong3 = abs(Vs - Vo_wrong3) * D / (L * fs)
        dVo_wrong3_mV = (diL_wrong3 / (8 * C * fs)) * 1e3

        correct_str = (
            f"$V_o = {fmt(Vo)}\\text{{ V}}$, $I_o = I_L = {fmt(Io)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$, $\\Delta V_o = {fmt(dVo_mV)}\\text{{ mV}}$"
        )
        d1_str = (
            f"$V_o = {fmt(Vo)}\\text{{ V}}$, $I_o = I_L = {fmt(Io)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL_wrong1 * 1e3)}\\text{{ mA}}$, $\\Delta V_o = {fmt(dVo_wrong1_mV)}\\text{{ mV}}$"
        )
        d2_str = (
            f"$V_o = {fmt(Vo)}\\text{{ V}}$, $I_o = {fmt(Io)}\\text{{ A}}$ ($I_L = {fmt(IL_wrong2)}\\text{{ A}}$), "
            f"$\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$, $\\Delta V_o = {fmt(dVo_wrong2_mV)}\\text{{ mV}}$"
        )
        d3_str = (
            f"$V_o = {fmt(Vo_wrong3)}\\text{{ V}}$, $I_o = I_L = {fmt(Io_wrong3)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL_wrong3 * 1e3)}\\text{{ mA}}$, $\\Delta V_o = {fmt(dVo_wrong3_mV)}\\text{{ mV}}$"
        )

        qid = f"dcdc-ex-{num:03d}"
        opts, cidx = shuffle_question(qid, [correct_str, d1_str, d2_str, d3_str], 0)
        fig = "svg-buck-001" if num == 1 else "sch-buck"
        prompt = (
            f"Bộ giảm áp **Buck** lý tưởng làm việc ở chế độ CCM với "
            f"$V_s = {Vs}\\text{{ V}}$, $D = {D}$, $L = {L_mH:.2f}\\text{{ mH}}$, "
            f"$C = {C_uF}\\ \\mu\\text{{F}}$, $f_s = {fs_kHz}\\text{{ kHz}}$, $R = {R}\\ \\Omega$. "
            f"Xác định $V_o$, $I_o$, $I_L$ trung bình, độ gợn dòng $\\Delta i_L$ đỉnh–đỉnh và độ gợn áp $\\Delta V_o$ (bỏ qua ESR)."
        )
        expl = (
            f"1. Điện áp đầu ra: $V_o = D V_s = {D} \\times {Vs} = {fmt(Vo)}\\text{{ V}}$.\n"
            f"2. Dòng tải và dòng cuộn cảm trung bình: $I_o = I_L = \\frac{{V_o}}{{R}} = \\frac{{{fmt(Vo)}}}{{{R}}} = {fmt(Io)}\\text{{ A}}$.\n"
            f"3. Độ gợn dòng cuộn cảm: $\\Delta i_L = \\frac{{(V_s - V_o)D}}{{L f_s}} = \\frac{{({Vs} - {fmt(Vo)}) \\times {D}}}{{{L_mH:.2f}\\times 10^{{-3}} \\times {fs_kHz}\\times 10^3}} = {fmt(diL, 4)}\\text{{ A}} = {fmt(diL * 1e3)}\\text{{ mA}}$ "
            f"(kiểm tra CCM: $I_{{L,\\min}} = {fmt(IL_min, 4)}\\text{{ A}} > 0$).\n"
            f"4. Độ gợn áp (bỏ qua ESR): $\\Delta V_o = \\frac{{\\Delta i_L}}{{8 C f_s}} = \\frac{{{fmt(diL, 4)}}}{{8 \\times {C_uF}\\times 10^{{-6}} \\times {fs_kHz}\\times 10^3}} = {fmt(dVo_mV)}\\text{{ mV}}$."
        )
        tip = r"Buck CCM: $V_o = D V_s$, $I_L = I_o$, $\Delta i_L = \frac{(V_s-V_o)D}{L f_s}$, và $\Delta V_o = \frac{\Delta i_L}{8 C f_s}$ (nhớ hệ số $8$!)."
        questions.append({
            "id": qid,
            "syllabusCode": f"BT-{num:03d}",
            "chapter": "DC-DC",
            "subtopic": "Buck CCM",
            "kind": "exercise",
            "frequency": freq,
            "roadmapDay": 1,
            "source": "Đề cương EE2021 – Bài tập Ch.1",
            "prompt": prompt,
            "options": opts,
            "correctIndex": cidx,
            "explanation": expl,
            "tip": tip,
            "figureId": fig,
        })

    # 011-020: Boost CCM (Vs, D, L_mH, C_uF, fs_kHz, R)
    boost_011_020 = [
        (11, 18, 0.3, 0.47, 330, 25, 12, "Rất hay ra"),
        (12, 24, 0.4, 1.00, 220, 30, 20, "Hay ra"),
        (13, 36, 0.25, 1.50, 150, 40, 24, "Hay ra"),
        (14, 48, 0.5, 2.20, 100, 20, 30, "Rất hay ra"),
        (15, 12, 0.6, 0.33, 470, 50, 8, "Đã ra"),
        (16, 30, 0.35, 0.82, 220, 35, 15, "Hay ra"),
        (17, 20, 0.45, 0.56, 330, 45, 10, "Đã ra"),
        (18, 42, 0.2, 1.80, 100, 25, 28, "Đã ra"),
        (19, 16, 0.55, 0.39, 680, 60, 6, "Hay ra"),
        (20, 60, 0.3, 3.30, 150, 40, 40, "Đã ra"),
    ]
    for num, Vs, D, L_mH, C_uF, fs_kHz, R, freq in boost_011_020:
        L = L_mH * 1e-3
        C = C_uF * 1e-6
        fs = fs_kHz * 1e3
        Vo = Vs / (1 - D)
        Io = Vo / R
        ID = Io
        IL = Io / (1 - D)
        diL = Vs * D / (L * fs)
        IL_min = IL - diL / 2
        assert IL_min > 0, f"BT-{num:03d} not CCM! IL_min={IL_min}"
        dVo_mV = (Vo * D / (R * C * fs)) * 1e3
        VS_max = Vo

        # Distractors:
        # D1: forgot 1/(1-D) for IL (IL = Io), and VS_max = Vs
        # D2: used Buck dVo = diL/(8*C*fs) and diL = (Vo - Vs)*D/(L*fs)
        diL_wrong2 = (Vo - Vs) * D / (L * fs)
        dVo_wrong2_mV = (diL_wrong2 / (8 * C * fs)) * 1e3
        # D3: wrong Vo = Vs/(D) or Vs*(1+D) and ID = (1-D)*Io
        Vo_wrong3 = Vs * (1 + D)
        Io_wrong3 = Vo_wrong3 / R
        IL_wrong3 = Io_wrong3 / (1 - D)
        dVo_wrong3_mV = (Vo_wrong3 * D / (R * C * fs)) * 1e3

        correct_str = (
            f"$V_o = {fmt(Vo)}\\text{{ V}}$, $I_o = I_D = {fmt(Io)}\\text{{ A}}$, "
            f"$I_L = {fmt(IL)}\\text{{ A}}$, $\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$, "
            f"$\\Delta V_o = {fmt(dVo_mV)}\\text{{ mV}}$, $V_{{S,\\max}} = {fmt(VS_max)}\\text{{ V}}$"
        )
        d1_str = (
            f"$V_o = {fmt(Vo)}\\text{{ V}}$, $I_o = I_D = {fmt(Io)}\\text{{ A}}$, "
            f"$I_L = {fmt(Io)}\\text{{ A}}$, $\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$, "
            f"$\\Delta V_o = {fmt(dVo_mV)}\\text{{ mV}}$, $V_{{S,\\max}} = {fmt(Vs)}\\text{{ V}}$"
        )
        d2_str = (
            f"$V_o = {fmt(Vo)}\\text{{ V}}$, $I_o = I_D = {fmt(Io)}\\text{{ A}}$, "
            f"$I_L = {fmt(IL)}\\text{{ A}}$, $\\Delta i_L = {fmt(diL_wrong2 * 1e3)}\\text{{ mA}}$, "
            f"$\\Delta V_o = {fmt(dVo_wrong2_mV)}\\text{{ mV}}$, $V_{{S,\\max}} = {fmt(VS_max)}\\text{{ V}}$"
        )
        d3_str = (
            f"$V_o = {fmt(Vo_wrong3)}\\text{{ V}}$, $I_o = {fmt(Io_wrong3)}\\text{{ A}}$ ($I_D = {fmt((1-D)*Io_wrong3)}\\text{{ A}}$), "
            f"$I_L = {fmt(IL_wrong3)}\\text{{ A}}$, $\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$, "
            f"$\\Delta V_o = {fmt(dVo_wrong3_mV)}\\text{{ mV}}$, $V_{{S,\\max}} = {fmt(Vo_wrong3)}\\text{{ V}}$"
        )

        qid = f"dcdc-ex-{num:03d}"
        opts, cidx = shuffle_question(qid, [correct_str, d1_str, d2_str, d3_str], 0)
        prompt = (
            f"Bộ tăng áp **Boost** lý tưởng CCM với "
            f"$V_s = {Vs}\\text{{ V}}$, $D = {D}$, $L = {L_mH:.2f}\\text{{ mH}}$, "
            f"$C = {C_uF}\\ \\mu\\text{{F}}$, $f_s = {fs_kHz}\\text{{ kHz}}$, $R = {R}\\ \\Omega$. "
            f"Tính $V_o$, $I_o$, $I_L$ trung bình, dòng diode $I_D$ trung bình, $\\Delta i_L$, độ gợn áp xấp xỉ $\\Delta V_o$ và điện áp khóa cực đại $V_{{S,\\max}}$."
        )
        expl = (
            f"1. Điện áp đầu ra: $V_o = \\frac{{V_s}}{{1-D}} = \\frac{{{Vs}}}{{1-{D}}} = {fmt(Vo, 4)}\\text{{ V}} \\approx {fmt(Vo)}\\text{{ V}}$.\n"
            f"2. Dòng tải & dòng diode trung bình: $I_o = I_D = \\frac{{V_o}}{{R}} = \\frac{{{fmt(Vo, 4)}}}{{{R}}} = {fmt(Io, 4)}\\text{{ A}} \\approx {fmt(Io)}\\text{{ A}}$.\n"
            f"3. Dòng cuộn cảm trung bình: $I_L = \\frac{{I_o}}{{1-D}} = \\frac{{{fmt(Io, 4)}}}{{1-{D}}} = {fmt(IL, 4)}\\text{{ A}} \\approx {fmt(IL)}\\text{{ A}}$.\n"
            f"4. Độ gợn dòng: $\\Delta i_L = \\frac{{V_s D}}{{L f_s}} = \\frac{{{Vs}\\times {D}}}{{{L_mH:.2f}\\times 10^{{-3}} \\times {fs_kHz}\\times 10^3}} = {fmt(diL, 4)}\\text{{ A}} = {fmt(diL * 1e3)}\\text{{ mA}}$ "
            f"($I_{{L,\\min}} = {fmt(IL_min, 4)}\\text{{ A}} > 0 \\implies$ CCM).\n"
            f"5. Độ gợn áp (bỏ qua ESR): $\\Delta V_o = \\frac{{V_o D}}{{R C f_s}} = {fmt(dVo_mV)}\\text{{ mV}}$.\n"
            f"6. Điện áp khóa cực đại trên $S$ và $D$: $V_{{S,\\max}} = V_{{D,\\max}} = V_o = {fmt(VS_max)}\\text{{ V}}$."
        )
        tip = r"Boost CCM: nhớ $I_L = \frac{I_o}{1-D}$ (lớn hơn $I_o$!), $I_D = I_o$, $\Delta V_o = \frac{V_o D}{R C f_s}$ và $V_{S,\max} = V_o$."
        questions.append({
            "id": qid,
            "syllabusCode": f"BT-{num:03d}",
            "chapter": "DC-DC",
            "subtopic": "Boost CCM",
            "kind": "exercise",
            "frequency": freq,
            "roadmapDay": 1,
            "source": "Đề cương EE2021 – Bài tập Ch.1",
            "prompt": prompt,
            "options": opts,
            "correctIndex": cidx,
            "explanation": expl,
            "tip": tip,
            "figureId": "sch-boost",
        })

    # 021-030: Buck-Boost inverting CCM (Vs, D, L_mH, C_uF, fs_kHz, R)
    bb_021_030 = [
        (21, 24, 0.3, 1.00, 220, 25, 12, "Rất hay ra"),
        (22, 36, 0.4, 1.50, 330, 30, 18, "Hay ra"),
        (23, 48, 0.25, 2.20, 150, 40, 20, "Đã ra"),
        (24, 20, 0.5, 0.56, 470, 50, 10, "Hay ra"),
        (25, 30, 0.6, 0.82, 220, 20, 15, "Rất hay ra"),
        (26, 15, 0.35, 0.39, 680, 45, 6, "Đã ra"),
        (27, 42, 0.45, 1.80, 100, 35, 24, "Hay ra"),
        (28, 28, 0.2, 0.68, 330, 60, 8, "Đã ra"),
        (29, 50, 0.55, 2.70, 150, 25, 30, "Hay ra"),
        (30, 18, 0.4, 0.47, 470, 40, 9, "Đã ra"),
    ]
    for num, Vs, D, L_mH, C_uF, fs_kHz, R, freq in bb_021_030:
        L = L_mH * 1e-3
        fs = fs_kHz * 1e3
        Vo = -Vs * D / (1 - D)
        absVo = abs(Vo)
        Io = absVo / R
        IL = Io / (1 - D)
        diL = Vs * D / (L * fs)
        IL_min = IL - diL / 2
        assert IL_min > 0, f"BT-{num:03d} not CCM! IL_min={IL_min}"

        # Distractors:
        # D1: wrong sign (+Vo) and forgot 1/(1-D) for IL (IL = Io)
        # D2: wrong Boost Vo = Vs/(1-D)
        Vo_wrong2 = Vs / (1 - D)
        Io_wrong2 = Vo_wrong2 / R
        IL_wrong2 = Io_wrong2 / (1 - D)
        # D3: correct Vo, Io, IL, but used Buck diL = Vs*D*(1-D)/(L*fs)
        diL_wrong3 = Vs * D * (1 - D) / (L * fs)

        correct_str = (
            f"$V_o = {fmt(Vo)}\\text{{ V}}$ ($|V_o| = {fmt(absVo)}\\text{{ V}}$), "
            f"$I_o = {fmt(Io)}\\text{{ A}}$, $I_L = {fmt(IL)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$"
        )
        d1_str = (
            f"$V_o = +{fmt(absVo)}\\text{{ V}}$ ($|V_o| = {fmt(absVo)}\\text{{ V}}$), "
            f"$I_o = {fmt(Io)}\\text{{ A}}$, $I_L = {fmt(Io)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$"
        )
        d2_str = (
            f"$V_o = -{fmt(Vo_wrong2)}\\text{{ V}}$ ($|V_o| = {fmt(Vo_wrong2)}\\text{{ V}}$), "
            f"$I_o = {fmt(Io_wrong2)}\\text{{ A}}$, $I_L = {fmt(IL_wrong2)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$"
        )
        d3_str = (
            f"$V_o = {fmt(Vo)}\\text{{ V}}$ ($|V_o| = {fmt(absVo)}\\text{{ V}}$), "
            f"$I_o = {fmt(Io)}\\text{{ A}}$, $I_L = {fmt(IL)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL_wrong3 * 1e3)}\\text{{ mA}}$"
        )

        qid = f"dcdc-ex-{num:03d}"
        opts, cidx = shuffle_question(qid, [correct_str, d1_str, d2_str, d3_str], 0)
        fig = "svg-buckboost-021" if num == 21 else "sch-buckboost"
        prompt = (
            f"Bộ **Buck–Boost đảo cực** lý tưởng CCM với "
            f"$V_s = {Vs}\\text{{ V}}$, $D = {D}$, $L = {L_mH:.2f}\\text{{ mH}}$, "
            f"$C = {C_uF}\\ \\mu\\text{{F}}$, $f_s = {fs_kHz}\\text{{ kHz}}$, $R = {R}\\ \\Omega$. "
            f"Tính $V_o$ có dấu, $|V_o|$, $I_o$, $I_L$ trung bình và độ gợn dòng $\\Delta i_L$ (biết dòng khóa $i_S = i_L$ khi ON và dòng diode $i_D = i_L$ khi OFF)."
        )
        expl = (
            f"1. Điện áp đầu ra có dấu: $V_o = -V_s\\frac{{D}}{{1-D}} = -{Vs}\\times\\frac{{{D}}}{{1-{D}}} = {fmt(Vo, 4)}\\text{{ V}} \\approx {fmt(Vo)}\\text{{ V}} \\implies |V_o| = {fmt(absVo)}\\text{{ V}}$.\n"
            f"2. Dòng tải trung bình: $I_o = \\frac{{|V_o|}}{{R}} = \\frac{{{fmt(absVo, 4)}}}{{{R}}} = {fmt(Io, 4)}\\text{{ A}} \\approx {fmt(Io)}\\text{{ A}}$.\n"
            f"3. Dòng cuộn cảm trung bình: $I_L = \\frac{{I_o}}{{1-D}} = \\frac{{{fmt(Io, 4)}}}{{1-{D}}} = {fmt(IL, 4)}\\text{{ A}} \\approx {fmt(IL)}\\text{{ A}}$.\n"
            f"4. Độ gợn dòng cuộn cảm: $\\Delta i_L = \\frac{{V_s D}}{{L f_s}} = \\frac{{{Vs}\\times {D}}}{{{L_mH:.2f}\\times 10^{{-3}} \\times {fs_kHz}\\times 10^3}} = {fmt(diL, 4)}\\text{{ A}} = {fmt(diL * 1e3)}\\text{{ mA}}$ "
            f"($I_{{L,\\min}} = {fmt(IL_min, 4)}\\text{{ A}} > 0 \\implies$ CCM)."
        )
        tip = r"Buck–Boost đảo cực: $V_o = -V_s\frac{D}{1-D}$ luôn mang dấu âm! $I_L = \frac{I_o}{1-D}$ và $\Delta i_L = \frac{V_s D}{L f_s}$."
        questions.append({
            "id": qid,
            "syllabusCode": f"BT-{num:03d}",
            "chapter": "DC-DC",
            "subtopic": "Buck–Boost CCM",
            "kind": "exercise",
            "frequency": freq,
            "roadmapDay": 1,
            "source": "Đề cương EE2021 – Bài tập Ch.1",
            "prompt": prompt,
            "options": opts,
            "correctIndex": cidx,
            "explanation": expl,
            "tip": tip,
            "figureId": fig,
        })

    # 031-035: Buck CCM boundary (Vs, D, L_mH, fs_kHz, R)
    buck_bound_031_035 = [
        (31, 24, 0.25, 1.00, 20, 8, "Rất hay ra"),
        (32, 36, 0.4, 0.68, 40, 12, "Hay ra"),
        (33, 48, 0.3, 1.50, 25, 16, "Đã ra"),
        (34, 20, 0.5, 0.47, 50, 5, "Hay ra"),
        (35, 60, 0.2, 2.20, 30, 25, "Rất hay ra"),
    ]
    for num, Vs, D, L_mH, fs_kHz, R, freq in buck_bound_031_035:
        L = L_mH * 1e-3
        fs = fs_kHz * 1e3
        Vo = D * Vs
        Io = Vo / R
        IL = Io
        diL = (Vs - Vo) * D / (L * fs)
        IL_min = IL - diL / 2
        assert IL_min > 0, f"BT-{num:03d} not CCM! IL_min={IL_min}"
        L_cr_mH = ((1 - D) * R / (2 * fs)) * 1e3

        # Distractors:
        # D1: forgot /2 in IL_min (IL - diL) and missing 2 in L_cr ((1-D)*R/fs)
        IL_min_wrong1 = IL - diL
        L_cr_wrong1 = ((1 - D) * R / fs) * 1e3
        # D2: used Boost L_cr = D*(1-D)^2*R/(2*fs) and diL = Vs*D/(L*fs)
        diL_wrong2 = Vs * D / (L * fs)
        IL_min_wrong2 = IL - diL_wrong2 / 2
        L_cr_wrong2 = (D * (1 - D) ** 2 * R / (2 * fs)) * 1e3
        # D3: used Buck-Boost L_cr = (1-D)^2*R/(2*fs) and wrong D*R/(2*fs) or Io/(1-D)
        IL_wrong3 = Io / (1 - D)
        IL_min_wrong3 = IL_wrong3 - diL / 2
        L_cr_wrong3 = ((1 - D) ** 2 * R / (2 * fs)) * 1e3

        correct_str = (
            f"$\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$, $I_o = {fmt(Io)}\\text{{ A}}$, "
            f"$I_{{L,\\min}} = {fmt(IL_min, 4)}\\text{{ A}}$ (CCM), "
            f"$L_{{\\text{{cr}}}} = {fmt(L_cr_mH, 3)}\\text{{ mH}}$"
        )
        d1_str = (
            f"$\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$, $I_o = {fmt(Io)}\\text{{ A}}$, "
            f"$I_{{L,\\min}} = {fmt(IL_min_wrong1, 4)}\\text{{ A}}$ ({'CCM' if IL_min_wrong1 > 0 else 'DCM'}), "
            f"$L_{{\\text{{cr}}}} = {fmt(L_cr_wrong1, 3)}\\text{{ mH}}$"
        )
        d2_str = (
            f"$\\Delta i_L = {fmt(diL_wrong2 * 1e3)}\\text{{ mA}}$, $I_o = {fmt(Io)}\\text{{ A}}$, "
            f"$I_{{L,\\min}} = {fmt(IL_min_wrong2, 4)}\\text{{ A}}$ ({'CCM' if IL_min_wrong2 > 0 else 'DCM'}), "
            f"$L_{{\\text{{cr}}}} = {fmt(L_cr_wrong2, 3)}\\text{{ mH}}$"
        )
        d3_str = (
            f"$\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$, $I_o = {fmt(Io)}\\text{{ A}}$, "
            f"$I_{{L,\\min}} = {fmt(IL_min_wrong3, 4)}\\text{{ A}}$ ({'CCM' if IL_min_wrong3 > 0 else 'DCM'}), "
            f"$L_{{\\text{{cr}}}} = {fmt(L_cr_wrong3, 3)}\\text{{ mH}}$"
        )

        qid = f"dcdc-ex-{num:03d}"
        opts, cidx = shuffle_question(qid, [correct_str, d1_str, d2_str, d3_str], 0)
        prompt = (
            f"Kiểm tra biên CCM của bộ **Buck** lý tưởng: "
            f"$V_s = {Vs}\\text{{ V}}$, $D = {D}$, $L = {L_mH:.2f}\\text{{ mH}}$, "
            f"$f_s = {fs_kHz}\\text{{ kHz}}$, tải $R = {R}\\ \\Omega$. "
            f"Tính $\\Delta i_L$, dòng tải trung bình $I_o$, dòng cuộn cảm nhỏ nhất $I_{{L,\\min}}$, kết luận CCM/DCM và tìm điện cảm tới hạn $L_{{\\text{{cr}}}}$."
        )
        expl = (
            f"1. Điện áp và dòng tải trung bình: $V_o = D V_s = {fmt(Vo)}\\text{{ V}}$, $I_o = I_L = \\frac{{V_o}}{{R}} = {fmt(Io)}\\text{{ A}}$.\n"
            f"2. Độ gợn dòng: $\\Delta i_L = \\frac{{(V_s - V_o)D}}{{L f_s}} = {fmt(diL, 4)}\\text{{ A}} = {fmt(diL * 1e3)}\\text{{ mA}}$.\n"
            f"3. Dòng đáy: $I_{{L,\\min}} = I_L - \\frac{{\\Delta i_L}}{{2}} = {fmt(Io)} - \\frac{{{fmt(diL, 4)}}}{{2}} = {fmt(IL_min, 4)}\\text{{ A}} > 0 \\implies$ **CCM**.\n"
            f"4. Điện cảm tới hạn Buck: $L_{{\\text{{cr}}}} = \\frac{{(1-D)R}}{{2 f_s}} = \\frac{{(1-{D})\\times {R}}}{{2 \\times {fs_kHz}\\times 10^3}} = {fmt(L_cr_mH, 3)}\\text{{ mH}}$ "
            f"(vì $L = {L_mH:.2f}\\text{{ mH}} > L_{{\\text{{cr}}}}$ nên mạch làm việc ở CCM)."
        )
        tip = r"Buck tới hạn: $I_{L,\min} = I_o - \frac{\Delta i_L}{2} = 0 \implies L_{\text{cr}} = \frac{(1-D)R}{2 f_s}$."
        questions.append({
            "id": qid,
            "syllabusCode": f"BT-{num:03d}",
            "chapter": "DC-DC",
            "subtopic": "Biên CCM/DCM Buck",
            "kind": "exercise",
            "frequency": freq,
            "roadmapDay": 1,
            "source": "Đề cương EE2021 – Bài tập Ch.1",
            "prompt": prompt,
            "options": opts,
            "correctIndex": cidx,
            "explanation": expl,
            "tip": tip,
            "figureId": "sch-buck",
        })

    # 036-040: Boost CCM assessment (Vs, D, L_mH, fs_kHz, R)
    boost_bound_036_040 = [
        (36, 18, 0.35, 0.56, 30, 6, "Rất hay ra"),
        (37, 24, 0.45, 0.82, 45, 10, "Hay ra"),
        (38, 32, 0.25, 1.20, 25, 12, "Đã ra"),
        (39, 40, 0.5, 1.80, 40, 20, "Hay ra"),
        (40, 12, 0.6, 0.33, 60, 4, "Rất hay ra"),
    ]
    for num, Vs, D, L_mH, fs_kHz, R, freq in boost_bound_036_040:
        L = L_mH * 1e-3
        fs = fs_kHz * 1e3
        Vo = Vs / (1 - D)
        Io = Vo / R
        IL = Io / (1 - D)
        diL = Vs * D / (L * fs)
        IL_min = IL - diL / 2
        assert IL_min > 0, f"BT-{num:03d} not CCM! IL_min={IL_min}"
        R_cr = 2 * L * fs / (D * (1 - D) ** 2)

        # Distractors:
        # D1: forgot 1/(1-D) in IL (IL = Io) and used Buck R_cr = 2*L*fs/(1-D)
        R_cr_wrong1 = 2 * L * fs / (1 - D)
        # D2: forgot /2 in IL_min (IL - diL) and used Buck-Boost R_cr = 2*L*fs/(1-D)^2
        R_cr_wrong2 = 2 * L * fs / ((1 - D) ** 2)
        # D3: missing factor 2 in R_cr = L*fs/(D*(1-D)^2) and used (Vo-Vs)*D/(L*fs) for diL
        diL_wrong3 = (Vo - Vs) * D / (L * fs)
        IL_min_wrong3 = IL - diL_wrong3 / 2
        R_cr_wrong3 = L * fs / (D * (1 - D) ** 2)

        correct_str = (
            f"$V_o = {fmt(Vo)}\\text{{ V}}$, $I_L = {fmt(IL)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$, "
            f"$I_{{L,\\min}} = {fmt(IL_min)}\\text{{ A}}$, $R_{{\\text{{cr}}}} = {fmt(R_cr)}\\ \\Omega$"
        )
        d1_str = (
            f"$V_o = {fmt(Vo)}\\text{{ V}}$, $I_L = {fmt(Io)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$, "
            f"$I_{{L,\\min}} = {fmt(Io - diL/2)}\\text{{ A}}$, $R_{{\\text{{cr}}}} = {fmt(R_cr_wrong1)}\\ \\Omega$"
        )
        d2_str = (
            f"$V_o = {fmt(Vo)}\\text{{ V}}$, $I_L = {fmt(IL)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$, "
            f"$I_{{L,\\min}} = {fmt(IL - diL)}\\text{{ A}}$, $R_{{\\text{{cr}}}} = {fmt(R_cr_wrong2)}\\ \\Omega$"
        )
        d3_str = (
            f"$V_o = {fmt(Vo)}\\text{{ V}}$, $I_L = {fmt(IL)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL_wrong3 * 1e3)}\\text{{ mA}}$, "
            f"$I_{{L,\\min}} = {fmt(IL_min_wrong3)}\\text{{ A}}$, $R_{{\\text{{cr}}}} = {fmt(R_cr_wrong3)}\\ \\Omega$"
        )

        qid = f"dcdc-ex-{num:03d}"
        opts, cidx = shuffle_question(qid, [correct_str, d1_str, d2_str, d3_str], 0)
        prompt = (
            f"**Boost** – đánh giá dòng liên tục: "
            f"$V_s = {Vs}\\text{{ V}}$, $D = {D}$, $L = {L_mH:.2f}\\text{{ mH}}$, "
            f"$f_s = {fs_kHz}\\text{{ kHz}}$, $R = {R}\\ \\Omega$. "
            f"Từ mô hình CCM tính $V_o$, $I_L$ trung bình và $\\Delta i_L$; xác định dòng đáy cuộn cảm $I_{{L,\\min}}$ và điện trở tải tới hạn $R_{{\\text{{cr}}}}$ tương ứng."
        )
        expl = (
            f"1. $V_o = \\frac{{V_s}}{{1-D}} = \\frac{{{Vs}}}{{1-{D}}} = {fmt(Vo, 4)}\\text{{ V}} \\approx {fmt(Vo)}\\text{{ V}}$.\n"
            f"2. $I_o = \\frac{{V_o}}{{R}} = {fmt(Io, 4)}\\text{{ A}} \\implies I_L = \\frac{{I_o}}{{1-D}} = {fmt(IL, 4)}\\text{{ A}} \\approx {fmt(IL)}\\text{{ A}}$.\n"
            f"3. $\\Delta i_L = \\frac{{V_s D}}{{L f_s}} = {fmt(diL, 4)}\\text{{ A}} = {fmt(diL * 1e3)}\\text{{ mA}}$.\n"
            f"4. Dòng đáy: $I_{{L,\\min}} = I_L - \\frac{{\\Delta i_L}}{{2}} = {fmt(IL_min, 4)}\\text{{ A}} > 0$ (CCM).\n"
            f"5. Tải tới hạn (biên $I_L = \\Delta i_L/2$): $R_{{\\text{{cr}}}} = \\frac{{2 L f_s}}{{D(1-D)^2}} = \\frac{{2 \\times {L_mH:.2f}\\times 10^{{-3}} \\times {fs_kHz}\\times 10^3}}{{{D}\\times (1-{D})^2}} = {fmt(R_cr)}\\ \\Omega$ (chạy CCM khi $R \\le R_{{\\text{{cr}}}}$)."
        )
        tip = r"Boost tải tới hạn: $R_{\text{cr}} = \frac{2 L f_s}{D(1-D)^2}$; mạch chạy CCM khi $R \le R_{\text{cr}}$."
        questions.append({
            "id": qid,
            "syllabusCode": f"BT-{num:03d}",
            "chapter": "DC-DC",
            "subtopic": "Biên CCM/DCM Boost",
            "kind": "exercise",
            "frequency": freq,
            "roadmapDay": 1,
            "source": "Đề cương EE2021 – Bài tập Ch.1",
            "prompt": prompt,
            "options": opts,
            "correctIndex": cidx,
            "explanation": expl,
            "tip": tip,
            "figureId": "sch-boost",
        })

    # 041-045: Buck-Boost ripple analysis (Vs, D, L_mH, C_uF, fs_kHz, R)
    bb_ripple_041_045 = [
        (41, 28, 0.3, 0.68, 220, 30, 10, "Rất hay ra"),
        (42, 42, 0.4, 1.50, 150, 35, 18, "Hay ra"),
        (43, 16, 0.5, 0.39, 470, 50, 6, "Đã ra"),
        (44, 54, 0.25, 2.20, 100, 25, 24, "Hay ra"),
        (45, 24, 0.6, 0.82, 330, 40, 8, "Rất hay ra"),
    ]
    for num, Vs, D, L_mH, C_uF, fs_kHz, R, freq in bb_ripple_041_045:
        L = L_mH * 1e-3
        C = C_uF * 1e-6
        fs = fs_kHz * 1e3
        Vo = -Vs * D / (1 - D)
        absVo = abs(Vo)
        Io = absVo / R
        IL = Io / (1 - D)
        diL = Vs * D / (L * fs)
        IL_min = IL - diL / 2
        assert IL_min > 0, f"BT-{num:03d} not CCM! IL_min={IL_min}"
        dVo_mV = (absVo * D / (R * C * fs)) * 1e3

        # Distractors:
        # D1: wrong % -> "tăng C hoặc fs thêm 30%" and used Buck dVo = diL/(8*C*fs)
        dVo_wrong1_mV = (diL / (8 * C * fs)) * 1e3
        # D2: wrong variable -> "tăng L hoặc C thêm 42.86%" and forgot 1/(1-D) for IL
        # D3: wrong action -> "giảm C hoặc fs đi 30%" and wrong sign (+Vo)
        correct_str = (
            f"$V_o = {fmt(Vo)}\\text{{ V}}$, $I_o = {fmt(Io)}\\text{{ A}}$, $I_L = {fmt(IL)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$, $\\Delta V_o = {fmt(dVo_mV)}\\text{{ mV}}$; "
            f"tăng $C$ hoặc $f_s$ thêm $42.86\\%$"
        )
        d1_str = (
            f"$V_o = {fmt(Vo)}\\text{{ V}}$, $I_o = {fmt(Io)}\\text{{ A}}$, $I_L = {fmt(IL)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$, $\\Delta V_o = {fmt(dVo_wrong1_mV)}\\text{{ mV}}$; "
            f"tăng $C$ hoặc $f_s$ thêm $30\\%$"
        )
        d2_str = (
            f"$V_o = {fmt(Vo)}\\text{{ V}}$, $I_o = {fmt(Io)}\\text{{ A}}$, $I_L = {fmt(Io)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$, $\\Delta V_o = {fmt(dVo_mV)}\\text{{ mV}}$; "
            f"tăng $L$ hoặc $C$ thêm $42.86\\%$"
        )
        d3_str = (
            f"$V_o = +{fmt(absVo)}\\text{{ V}}$, $I_o = {fmt(Io)}\\text{{ A}}$, $I_L = {fmt(IL)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$, $\\Delta V_o = {fmt(dVo_mV)}\\text{{ mV}}$; "
            f"giảm $C$ hoặc $f_s$ đi $30\\%$"
        )

        qid = f"dcdc-ex-{num:03d}"
        opts, cidx = shuffle_question(qid, [correct_str, d1_str, d2_str, d3_str], 0)
        C_new = C_uF / 0.7
        fs_new = fs_kHz / 0.7
        prompt = (
            f"Phân tích gợn của **Buck–Boost đảo cực** CCM: "
            f"$V_s = {Vs}\\text{{ V}}$, $D = {D}$, $L = {L_mH:.2f}\\text{{ mH}}$, "
            f"$C = {C_uF}\\ \\mu\\text{{F}}$, $f_s = {fs_kHz}\\text{{ kHz}}$, $R = {R}\\ \\Omega$. "
            f"Tính $V_o$, $I_o$, $I_L$, $\\Delta i_L$, ước lượng $\\Delta V_o$ (bỏ qua ESR), và xác định đại lượng cần thay đổi bao nhiêu để giảm $\\Delta V_o$ đi $30\\%$."
        )
        expl = (
            f"1. $V_o = -V_s\\frac{{D}}{{1-D}} = {fmt(Vo)}\\text{{ V}} \\implies |V_o| = {fmt(absVo)}\\text{{ V}}$.\n"
            f"2. $I_o = \\frac{{|V_o|}}{{R}} = {fmt(Io)}\\text{{ A}}$, $I_L = \\frac{{I_o}}{{1-D}} = {fmt(IL)}\\text{{ A}}$.\n"
            f"3. $\\Delta i_L = \\frac{{V_s D}}{{L f_s}} = {fmt(diL * 1e3)}\\text{{ mA}}$ ($I_{{L,\\min}} = {fmt(IL_min, 4)}\\text{{ A}} > 0$).\n"
            f"4. $\\Delta V_o = \\frac{{|V_o| D}}{{R C f_s}} = {fmt(dVo_mV)}\\text{{ mV}}$.\n"
            f"5. Để giảm $\\Delta V_o$ đi $30\\%$ (còn $0.7\\Delta V_o$) khi giữ nguyên $(V_s, D, R)$, vì $\\Delta V_o \\propto \\frac{{1}}{{C f_s}}$ (không phụ thuộc $L$), cần tăng tích $C\\cdot f_s$ lên $\\frac{{1}}{{0.7}} \\approx 1.4286$ lần, tức **tăng $C$ (lên ${fmt(C_new)}\\ \\mu\\text{{F}}$) hoặc tăng $f_s$ (lên ${fmt(fs_new)}\\text{{ kHz}}$) thêm $42.86\\%$**."
        )
        tip = r"Buck–Boost: $\Delta V_o = \frac{|V_o| D}{R C f_s}$ không chứa $L$! Giảm $\Delta V_o$ đi $30\%$ $\implies$ tăng $C$ hoặc $f_s$ thêm $\frac{1}{0.7}-1 = 42.86\%$."
        questions.append({
            "id": qid,
            "syllabusCode": f"BT-{num:03d}",
            "chapter": "DC-DC",
            "subtopic": "Phân tích gợn Buck–Boost",
            "kind": "exercise",
            "frequency": freq,
            "roadmapDay": 1,
            "source": "Đề cương EE2021 – Bài tập Ch.1",
            "prompt": prompt,
            "options": opts,
            "correctIndex": cidx,
            "explanation": expl,
            "tip": tip,
            "figureId": "sch-buckboost",
        })

    # 046-050: State equations + volt-second/charge balance + M(D) & Buck check (Vs, D, L_mH, fs_kHz, R)
    state_046_050 = [
        (46, 24, 0.35, 1.00, 25, 12, "Rất hay ra"),
        (47, 36, 0.5, 1.50, 40, 15, "Hay ra"),
        (48, 48, 0.25, 2.70, 30, 20, "Đã ra"),
        (49, 18, 0.6, 0.47, 50, 8, "Hay ra"),
        (50, 30, 0.4, 0.82, 35, 10, "Đã ra"),
    ]
    for num, Vs, D, L_mH, fs_kHz, R, freq in state_046_050:
        L = L_mH * 1e-3
        fs = fs_kHz * 1e3
        Vo = D * Vs
        Io = Vo / R
        IL = Io
        diL = (Vs - Vo) * D / (L * fs)
        IL_min = IL - diL / 2
        assert IL_min > 0, f"BT-{num:03d} not CCM! IL_min={IL_min}"

        # Distractors:
        # D1: Boost state model M(D) = 1/(1-D)
        Vo_boost = Vs / (1 - D)
        Io_boost = Vo_boost / R
        IL_boost = Io_boost / (1 - D)
        # D2: Buck-Boost state model M(D) = -D/(1-D)
        Vo_bb = -Vs * D / (1 - D)
        Io_bb = abs(Vo_bb) / R
        IL_bb = Io_bb / (1 - D)
        # D3: Correct M(D)=D, Vo, Io, but wrong diL = Vs*D/(L*fs) and IL_min = IL - diL
        diL_wrong3 = Vs * D / (L * fs)
        IL_min_wrong3 = IL - diL_wrong3

        correct_str = (
            f"$M(D) = D = {D}$, $V_o = {fmt(Vo)}\\text{{ V}}$, $I_o = I_L = {fmt(Io)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL * 1e3)}\\text{{ mA}}$, $I_{{L,\\min}} = {fmt(IL_min, 4)}\\text{{ A}}$ (CCM Buck)"
        )
        d1_str = (
            f"$M(D) = \\frac{{1}}{{1-D}} = {fmt(1/(1-D), 3)}$, $V_o = {fmt(Vo_boost)}\\text{{ V}}$, "
            f"$I_o = {fmt(Io_boost)}\\text{{ A}}$, $I_L = {fmt(IL_boost)}\\text{{ A}}$ (mô hình Boost)"
        )
        d2_str = (
            f"$M(D) = -\\frac{{D}}{{1-D}} = {fmt(-D/(1-D), 3)}$, $V_o = {fmt(Vo_bb)}\\text{{ V}}$, "
            f"$I_o = {fmt(Io_bb)}\\text{{ A}}$, $I_L = {fmt(IL_bb)}\\text{{ A}}$ (mô hình Buck–Boost)"
        )
        d3_str = (
            f"$M(D) = D = {D}$, $V_o = {fmt(Vo)}\\text{{ V}}$, $I_o = I_L = {fmt(Io)}\\text{{ A}}$, "
            f"$\\Delta i_L = {fmt(diL_wrong3 * 1e3)}\\text{{ mA}}$, $I_{{L,\\min}} = {fmt(IL_min_wrong3, 4)}\\text{{ A}}$ (CCM Buck)"
        )

        qid = f"dcdc-ex-{num:03d}"
        opts, cidx = shuffle_question(qid, [correct_str, d1_str, d2_str, d3_str], 0)
        prompt = (
            f"Bộ biến đổi DC–DC lý tưởng CCM với $V_s = {Vs}\\text{{ V}}$, $D = {D}$, "
            f"$L = {L_mH:.2f}\\text{{ mH}}$, $f_s = {fs_kHz}\\text{{ kHz}}$, $R = {R}\\ \\Omega$. "
            f"Lập hai phương trình trạng thái theo trạng thái khóa, áp dụng cân bằng volt–second và cân bằng điện tích để tìm $M(D)$ và đối chiếu với mô hình topology **Buck**."
        )
        expl = (
            f"1. **Khoảng ON** ($0 \\le t < DT_s$): $v_{{L1}} = L\\frac{{di_L}}{{dt}} = V_s - V_o$; $i_{{C1}} = C\\frac{{dv_o}}{{dt}} = I_L - \\frac{{V_o}}{{R}}$.\n"
            f"2. **Khoảng OFF** ($DT_s \\le t < T_s$): $v_{{L2}} = L\\frac{{di_L}}{{dt}} = -V_o$; $i_{{C2}} = C\\frac{{dv_o}}{{dt}} = I_L - \\frac{{V_o}}{{R}}$.\n"
            f"3. **Cân bằng volt–second**: $D(V_s - V_o) + (1-D)(-V_o) = 0 \\implies M(D) = \\frac{{V_o}}{{V_s}} = D = {D} \\implies V_o = {fmt(Vo)}\\text{{ V}}$.\n"
            f"4. **Cân bằng điện lượng**: $\\langle i_C \\rangle = I_L - \\frac{{V_o}}{{R}} = 0 \\implies I_o = I_L = {fmt(Io)}\\text{{ A}}$.\n"
            f"5. **Kiểm tra CCM Buck**: $\\Delta i_L = \\frac{{(V_s - V_o)D}}{{L f_s}} = {fmt(diL * 1e3)}\\text{{ mA}}$, $I_{{L,\\min}} = {fmt(Io)} - \\frac{{{fmt(diL, 4)}}}{{2}} = {fmt(IL_min, 4)}\\text{{ A}} > 0 \\implies$ đúng mô hình Buck CCM."
        )
        tip = r"Buck state-space: ON có $v_L = V_s - V_o$, OFF có $v_L = -V_o$; cộng trọng số $D, (1-D)$ ra ngay $M(D) = D$."
        questions.append({
            "id": qid,
            "syllabusCode": f"BT-{num:03d}",
            "chapter": "DC-DC",
            "subtopic": "Phương trình trạng thái Buck",
            "kind": "exercise",
            "frequency": freq,
            "roadmapDay": 1,
            "source": "Đề cương EE2021 – Bài tập Ch.1",
            "prompt": prompt,
            "options": opts,
            "correctIndex": cidx,
            "explanation": expl,
            "tip": tip,
            "figureId": "sch-buck",
        })

    return questions


def verify_questions(all_qs: list[dict[str, Any]]) -> None:
    """Run strict built-in assertions on all 100 generated questions."""
    assert len(all_qs) == 100, f"Expected 100 questions, got {len(all_qs)}"
    ids = [q["id"] for q in all_qs]
    assert len(set(ids)) == 100, "Duplicate question IDs found"

    theory = [q for q in all_qs if q["kind"] == "theory"]
    exercise = [q for q in all_qs if q["kind"] == "exercise"]
    assert len(theory) == 50, f"Expected 50 theory, got {len(theory)}"
    assert len(exercise) == 50, f"Expected 50 exercise, got {len(exercise)}"

    expected_th_ids = [f"dcdc-th-{i:03d}" for i in range(1, 51)]
    expected_ex_ids = [f"dcdc-ex-{i:03d}" for i in range(1, 51)]
    assert [q["id"] for q in theory] == expected_th_ids, "Theory IDs mismatch"
    assert [q["id"] for q in exercise] == expected_ex_ids, "Exercise IDs mismatch"

    expected_th_codes = [f"[{i:03d}]" for i in range(1, 51)]
    expected_ex_codes = [f"BT-{i:03d}" for i in range(1, 51)]
    assert [q["syllabusCode"] for q in theory] == expected_th_codes, "Theory codes mismatch"
    assert [q["syllabusCode"] for q in exercise] == expected_ex_codes, "Exercise codes mismatch"

    forbidden = (
        "chỉnh lưu",
        "rectifier",
        "thyristor",
        "scr",
        "flyback",
        "forward",
        "svpwm",
        "ac-ac",
        "cycloconverter",
        "triac",
    )
    valid_freqs = {"Rất hay ra", "Hay ra", "Đã ra"}
    idx_counts = {0: 0, 1: 0, 2: 0, 3: 0}
    for q in all_qs:
        assert q["chapter"] == "DC-DC"
        assert q["frequency"] in valid_freqs, f"{q['id']} invalid frequency"
        assert q["roadmapDay"] in (1, 3), f"{q['id']} invalid roadmapDay {q['roadmapDay']}"
        opts = q["options"]
        assert len(opts) == 4, f"{q['id']} does not have 4 options"
        assert len(set(opts)) == 4, f"{q['id']} has duplicate options: {opts}"
        cidx = q["correctIndex"]
        assert cidx in (0, 1, 2, 3), f"{q['id']} invalid correctIndex {cidx}"
        idx_counts[cidx] += 1
        assert q["prompt"].strip() and q["explanation"].strip() and q["tip"].strip()
        for field_name in ("prompt", "explanation", "tip"):
            txt = q[field_name]
            low = txt.lower()
            for kw in forbidden:
                assert kw not in low, f"{q['id']} forbidden keyword '{kw}' in {field_name}"
            assert txt.count("$") % 2 == 0, f"{q['id']} unbalanced $ in {field_name}: {txt}"
            assert "\\n" not in txt, f"{q['id']} literal \\n found in {field_name}"
            parts = txt.split("$")
            for k in range(1, len(parts), 2):
                assert parts[k].isascii(), f"{q['id']} non-ASCII inside math in {field_name}: {parts[k]}"
        for j, opt in enumerate(opts):
            low = opt.lower()
            for kw in forbidden:
                assert kw not in low, f"{q['id']} forbidden keyword '{kw}' in option {j}"
            assert opt.count("$") % 2 == 0, f"{q['id']} unbalanced $ in option {j}: {opt}"
            parts = opt.split("$")
            for k in range(1, len(parts), 2):
                assert parts[k].isascii(), f"{q['id']} non-ASCII inside math in option {j}: {parts[k]}"
        if "figureId" in q:
            assert q["figureId"] in VALID_FIGURES, f"{q['id']} invalid figureId {q['figureId']}"

    # Verify svg-buck-001 and svg-buckboost-021 attachments
    q_map = {q["id"]: q for q in all_qs}
    assert q_map["dcdc-ex-001"].get("figureId") == "svg-buck-001"
    assert q_map["dcdc-ex-021"].get("figureId") == "svg-buckboost-021"

    print("Assertions passed! 100 unique questions (50 theory + 50 exercise).")
    print("correctIndex distribution:", idx_counts)
    freq_counts = {f: sum(1 for q in all_qs if q["frequency"] == f) for f in valid_freqs}
    print("frequency distribution:", freq_counts)
    day_counts = {d: sum(1 for q in all_qs if q["roadmapDay"] == d) for d in (1, 3)}
    print("roadmapDay distribution:", day_counts)


def write_ts(all_qs: list[dict[str, Any]]) -> None:
    """Serialize all 100 questions cleanly to src/data/dcdcQuestions.ts."""
    OUT_TS.parent.mkdir(parents=True, exist_ok=True)
    lines: list[str] = [
        "// Auto-generated by scripts/gen_dcdc.py — DO NOT EDIT MANUALLY.",
        "import type { Question } from '../types';",
        "",
        "export const DCDC_QUESTIONS: Question[] = [",
    ]
    for q in all_qs:
        lines.append("  {")
        for key in (
            "id",
            "syllabusCode",
            "chapter",
            "subtopic",
            "kind",
            "frequency",
            "roadmapDay",
            "source",
            "prompt",
            "options",
            "correctIndex",
            "explanation",
            "tip",
            "figureId",
        ):
            if key not in q:
                continue
            val = json.dumps(q[key], ensure_ascii=False)
            lines.append(f"    {key}: {val},")
        lines.append("  },")
    lines.append("];")
    lines.append("")
    OUT_TS.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {len(all_qs)} questions to {OUT_TS}")


def main() -> None:
    theory = make_theory_items()
    exercise = make_exercise_items()
    all_qs = theory + exercise
    verify_questions(all_qs)
    write_ts(all_qs)


if __name__ == "__main__":
    main()
