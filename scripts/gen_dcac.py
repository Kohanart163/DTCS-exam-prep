#!/usr/bin/env python3
"""Generate 100 DC-AC questions (50 theory + 50 Python-verified exercises) into src/data/dcacQuestions.ts."""

import json
import math
import os
import random

VALID_FIGURES = {
    "sch-hbridge-1ph",
    "sch-halfbridge-1ph",
    "sch-sinpwm-1ph",
    "sch-inv-3ph",
    "sch-sixstep-3ph",
    "sch-sinpwm-3ph",
    "svg-sinpwm-1ph-061",
    "svg-sinpwm-3ph-091",
}


def build_theory_questions():
    # Tuple format:
    # (num, subtopic, freq, day, fig, prompt, options_correct_first, explanation, tip)
    raw = [
        (
            51,
            "Tổng quan nghịch lưu DC–AC",
            "Hay ra",
            2,
            None,
            "Bộ nghịch lưu (inverter) DC–AC có chức năng chính là gì trong hệ thống chuyển đổi năng lượng?",
            [
                "Biến đổi nguồn một chiều (DC) thành nguồn xoay chiều (AC) có biên độ và tần số điều chỉnh được",
                "Biến đổi nguồn xoay chiều (AC) thành nguồn một chiều (DC) ổn áp cố định",
                "Thay đổi mức điện áp một chiều (DC) cùng cực tính mà không tạo thành phần xoay chiều",
                "Chỉ biến đổi tần số lưới xoay chiều trực tiếp mà không qua khâu trung gian",
            ],
            "Nghịch lưu DC–AC nhận đầu vào DC (từ ắc quy, pin PV hoặc thanh cái DC-link sau bộ biến đổi DC–DC) và dùng các khóa bán dẫn đóng cắt tuần hoàn để tạo điện áp/dòng điện AC đầu ra có thể điều chỉnh cả biên độ lẫn tần số.",
            "Nhớ cụm từ khóa: DC → AC, điều chỉnh được cả biên độ và tần số.",
        ),
        (
            52,
            "Phân loại nghịch lưu",
            "Đã ra",
            2,
            None,
            "Theo tài liệu môn học EE2021, bộ nghịch lưu được phân loại theo các tiêu chí cơ bản nào?",
            [
                "Theo tính chất nguồn DC (VSI/CSI), số pha đầu ra (1 pha/3 pha) và cấu trúc tải hoặc chế độ làm việc",
                "Chỉ theo loại linh kiện bán dẫn sử dụng (MOSFET hay IGBT)",
                "Theo số góc phần tư làm việc (loại A, B, C, D, E) giống bộ biến đổi DC–DC",
                "Chỉ theo công suất định mức (nhỏ, trung bình, lớn) và phương pháp làm mát",
            ],
            "Nghịch lưu được phân loại theo 3 nhóm tiêu chí chính: nguồn đầu vào (nghịch lưu nguồn áp VSI và nguồn dòng CSI), số pha (1 pha nửa cầu/cầu H và 3 pha), và cấu trúc tải/chế độ (độc lập hoặc nối lưới).",
            "3 tiêu chí phân loại nghịch lưu: Nguồn (VSI/CSI) – Số pha (1P/3P) – Tải (độc lập/nối lưới).",
        ),
        (
            53,
            "Cầu H một pha",
            "Rất hay ra",
            2,
            "sch-hbridge-1ph",
            "Cấu trúc bộ nghịch lưu cầu H một pha tiêu chuẩn gồm bao nhiêu nhánh và cho phép tạo điện áp tải cực đại bằng bao nhiêu?",
            [
                "2 nhánh cầu (4 khóa có điều khiển $S_1$–$S_4$ kèm 4 diode song song ngược), biên độ điện áp tải đạt $\\pm V_{dc}$",
                "1 nhánh cầu (2 khóa và 2 tụ chia áp), biên độ điện áp tải đạt $\\pm V_{dc}$",
                "2 nhánh cầu (4 khóa), nhưng biên độ điện áp tải tối đa chỉ đạt $\\pm V_{dc}/2$",
                "3 nhánh cầu (6 khóa), tải một pha nối giữa một nhánh và điểm trung tính giả định",
            ],
            "Cầu H 1 pha gồm 2 nhánh (nhánh A: $S_1, S_2$; nhánh B: $S_3, S_4$) mỗi khóa có diode song song ngược. Tải nối giữa hai điểm giữa $A$ và $B$ nên nhận toàn bộ hiệu thế $\\pm V_{dc}$.",
            "Cầu H = 2 nhánh = 4 khóa + 4 diode song song ngược, áp tải đạt trọn $\\pm V_{dc}$.",
        ),
        (
            54,
            "Nghịch lưu nửa cầu 1 pha",
            "Hay ra",
            2,
            "sch-halfbridge-1ph",
            "Trong bộ nghịch lưu nửa cầu (half-bridge) một pha với nguồn $V_{dc}$ và hai tụ chia áp bằng nhau, hai mức điện áp đầu ra tạo được trên tải là gì?",
            [
                "$+V_{dc}/2$ khi khóa trên $S_1$ dẫn và $-V_{dc}/2$ khi khóa dưới $S_2$ dẫn",
                "$+V_{dc}$ khi khóa trên $S_1$ dẫn và $-V_{dc}$ khi khóa dưới $S_2$ dẫn",
                "$+V_{dc}$, $0$ và $-V_{dc}$ tùy theo trạng thái dẫn của hai tụ",
                "$+V_{dc}/3$ và $-2V_{dc}/3$ do tụ chia áp lệch pha",
            ],
            "Nghịch lưu nửa cầu dùng 2 tụ giống nhau chia $V_{dc}$ thành điểm giữa $O$ ($+V_{dc}/2$ và $-V_{dc}/2$). Khi $S_1$ ON tải nhận $+V_{dc}/2$; khi $S_2$ ON tải nhận $-V_{dc}/2$ — chỉ bằng một nửa so với cầu H.",
            "Nửa cầu: 2 tụ chia đôi $V_{dc}$ → áp ra chỉ có $\\pm V_{dc}/2$.",
        ),
        (
            55,
            "Trạng thái đóng cắt cầu H",
            "Rất hay ra",
            2,
            "sch-hbridge-1ph",
            "Xét cầu H một pha (nhánh A: $S_1$ trên, $S_2$ dưới; nhánh B: $S_3$ trên, $S_4$ dưới; $v_o = v_{AB}$). Tổ hợp trạng thái khóa ON nào sau đây lần lượt tạo điện áp $+V_{dc}$, $-V_{dc}$ và $0\\text{ V}$?",
            [
                "$(S_1, S_4)$ tạo $+V_{dc}$; $(S_2, S_3)$ tạo $-V_{dc}$; $(S_1, S_3)$ hoặc $(S_2, S_4)$ tạo $0\\text{ V}$",
                "$(S_1, S_3)$ tạo $+V_{dc}$; $(S_2, S_4)$ tạo $-V_{dc}$; $(S_1, S_4)$ hoặc $(S_2, S_3)$ tạo $0\\text{ V}$",
                "$(S_1, S_2)$ tạo $+V_{dc}$; $(S_3, S_4)$ tạo $-V_{dc}$; $(S_1, S_4)$ tạo $0\\text{ V}$",
                "$(S_1, S_4)$ tạo $+V_{dc}$; $(S_2, S_3)$ tạo $-V_{dc}$; không có trạng thái tạo $0\\text{ V}$",
            ],
            "Khi $(S_1, S_4)$ ON: $v_A = V_{dc}, v_B = 0 \\implies v_{AB} = +V_{dc}$. Khi $(S_2, S_3)$ ON: $v_A = 0, v_B = V_{dc} \\implies v_{AB} = -V_{dc}$. Khi cả hai khóa trên $(S_1, S_3)$ hoặc cả hai khóa dưới $(S_2, S_4)$ ON thì $v_A = v_B \\implies v_{AB} = 0$.",
            "Chéo nhau ($S_1S_4$, $S_2S_3$) ra $\\pm V_{dc}$; cùng trên ($S_1S_3$) hoặc cùng dưới ($S_2S_4$) ra $0$.",
        ),
        (
            56,
            "Khóa bổ sung & shoot-through",
            "Rất hay ra",
            2,
            None,
            "Vì sao hai khóa trên cùng một nhánh của nghịch lưu nguồn áp (ví dụ $S_1$ và $S_2$) bắt buộc phải điều khiển bổ sung (đối nghịch) nhau?",
            [
                "Để tránh nối tắt trực tiếp nguồn $V_{dc}$ gây ngắn mạch nhánh (shoot-through) phá hủy linh kiện",
                "Để tăng gấp đôi biên độ điện áp xoay chiều đầu ra so với điện áp nguồn DC",
                "Để triệt tiêu hoàn toàn các hài bậc lẻ trong phổ điện áp đầu ra",
                "Để đảm bảo dòng qua cuộn cảm đầu vào luôn liên tục trong mọi chế độ tải",
            ],
            "Nếu cả khóa trên và khóa dưới trên cùng một nhánh dẫn đồng thời, thanh cái nguồn $V_{dc}$ (với tụ DC-link lớn) bị ngắn mạch trực tiếp qua hai khóa — gọi là hiện tượng shoot-through, sinh dòng rất lớn gây cháy hỏng khóa.",
            "Cùng nhánh: 1 ON thì 1 OFF; cùng ON = shoot-through (ngắn mạch thanh cái DC).",
        ),
        (
            57,
            "Dead-time",
            "Rất hay ra",
            2,
            None,
            "Mục đích của việc chèn khoảng thời gian chết (dead-time) vào xung kích cùng một nhánh nghịch lưu là gì và nó ảnh hưởng thế nào đến điện áp đầu ra?",
            [
                "Ngăn shoot-through do khóa tắt trễ; làm giảm nhẹ biên độ hài cơ bản và phát sinh méo hài bậc thấp",
                "Giảm tổn hao dẫn của khóa; làm tăng biên độ hài cơ bản vượt mức lý tưởng",
                "Triệt tiêu hài bậc 3; làm tần số cơ bản đầu ra tăng gấp đôi",
                "Cho phép hai khóa cùng dẫn trong thời gian ngắn để hồi tiếp dòng cảm",
            ],
            "Khóa bán dẫn thực có thời gian trễ tắt ($t_{\\text{off}}$). Dead-time đảm bảo khóa cũ ngắt hẳn trước khi khóa kia mở. Tuy nhiên trong dead-time cả hai khóa cùng OFF, diode dẫn tùy chiều dòng nên điện áp thực bị sai lệch, làm suy giảm nhẹ $V_1$ và sinh thêm méo hài bậc thấp.",
            "Dead-time chống shoot-through nhưng làm méo áp nhẹ (giảm $V_1$, thêm hài bậc thấp).",
        ),
        (
            58,
            "Diode song song ngược",
            "Rất hay ra",
            2,
            "sch-hbridge-1ph",
            "Vai trò cốt lõi của các diode mắc song song ngược ($D_1$–$D_4$) với khóa bán dẫn trong nghịch lưu nguồn áp cấp cho tải cảm $RL$ là gì?",
            [
                "Tạo đường dẫn cho dòng cảm kháng chạy ngược chiều khóa khi khóa ngắt hoặc khi điện áp đổi dấu, trả năng lượng về nguồn DC",
                "Nhân đôi biên độ điện áp đầu ra lên mức $\\pm 2V_{dc}$ ở mọi chế độ tải",
                "Tăng hệ số công suất của tải lên bằng $1$ trong mọi chế độ làm việc",
                "Cân bằng điện áp chia đều giữa hai nhánh cầu H khi tải mất đối xứng",
            ],
            "Với tải cảm $RL$, dòng điện trễ pha nên không đổi dấu tức thời khi điện áp đảo chiều. Các diode song song ngược cung cấp đường khép kín cho dòng tải đi ngược về nguồn DC (hoặc tuần hoàn trạng thái zero), ngăn quá áp $L\\frac{di}{dt}$ phá hủy khóa.",
            "Không có diode ngược thì dòng tải cảm bị cắt đột ngột → quá áp chết khóa!",
        ),
        (
            59,
            "Quan hệ pha tải RL",
            "Hay ra",
            2,
            None,
            "Ở thành phần cơ bản (tần số $f_1$) của nghịch lưu cấp tải $RL$ nối tiếp, quan hệ pha giữa điện áp $v_1(t)$ và dòng điện $i_1(t)$ là gì?",
            [
                "Dòng điện $i_1(t)$ trễ pha hơn điện áp $v_1(t)$ một góc $\\varphi_1 = \\arctan\\left(\\frac{2\\pi f_1 L}{R}\\right) \\in (0, 90^\\circ)$",
                "Dòng điện $i_1(t)$ sớm pha hơn điện áp $v_1(t)$ một góc $\\varphi_1 = \\arctan\\left(\\frac{2\\pi f_1 L}{R}\\right)$",
                "Dòng điện luôn đồng pha với điện áp vì mạch nghịch lưu cấp áp dạng xung",
                "Dòng điện trễ pha đúng $90^\\circ$ không phụ thuộc vào giá trị $R$",
            ],
            "Tải $RL$ có tổng trở $\\underline{Z}_1 = R + j\\omega_1 L$ mang góc pha dương $\\varphi_1 = \\arctan(\\omega_1 L / R)$, nên dòng điện cơ bản luôn chậm pha sau điện áp một góc $\\varphi_1$ trong khoảng $(0, 90^\\circ)$.",
            "Tải cảm $RL$: dòng luôn trễ pha sau áp, $\\varphi_1 = \\arctan(\\omega_1 L / R)$.",
        ),
        (
            60,
            "Đường dòng hồi tiếp cầu H",
            "Rất hay ra",
            2,
            "sch-hbridge-1ph",
            "Trong cầu H 1 pha cấp tải $RL$, giả sử lệnh vừa đảo từ $(S_1,S_4)$ sang $(S_2,S_3)$ (đặt $v_{AB} = -V_{dc}$) nhưng dòng tải cảm vẫn còn dương ($i_o > 0$, chiều $A \\to B$). Khi đó các phần tử nào dẫn dòng?",
            [
                "Diode $D_2$ và $D_3$ dẫn, trả năng lượng từ tải về nguồn DC ($p_o < 0$) cho đến khi $i_o$ giảm về $0$",
                "Khóa $S_2$ và $S_3$ dẫn ngay lập tức theo chiều từ $A$ sang $B$",
                "Diode $D_1$ và $D_4$ dẫn, tiếp tục lấy công suất dương từ nguồn cấp cho tải",
                "Không có phần tử nào dẫn vì dòng và áp ngược dấu nhau",
            ],
            "Do $i_o > 0$ đi từ $A \\to B$ không thể đi ngược qua $S_2, S_3$ (MOSFET/IGBT chỉ dẫn một chiều thuận), dòng buộc phải đi từ cực âm DC qua $D_2$ lên $A$, qua tải sang $B$, rồi qua $D_3$ về cực dương DC — quá trình hồi tiếp năng lượng về nguồn.",
            "$v_{AB} < 0$ mà $i_o > 0$ ($A\\to B$) → $D_2, D_3$ dẫn hồi tiếp về nguồn!",
        ),
        (
            61,
            "Điều khiển sóng vuông 1 pha",
            "Hay ra",
            2,
            "sch-hbridge-1ph",
            "Trong nghịch lưu cầu H một pha điều khiển sóng vuông bipolar, làm thế nào để thay đổi biên độ điện áp đầu ra khi giữ nguyên tần số $f_1$?",
            [
                "Thay đổi điện áp thanh cái DC đầu vào $V_{dc}$ (phương pháp điều biên)",
                "Thay đổi độ rộng xung trong từng chu kỳ sóng mang bằng chỉ số $M$",
                "Thay đổi giá trị điện trở và điện cảm của tải đầu ra",
                "Chèn thêm khoảng zero bằng cách bật đồng thời $S_1$ và $S_2$",
            ],
            "Ở chế độ sóng vuông bipolar 100% ($S_1,S_4$ dẫn nửa chu kỳ đầu, $S_2,S_3$ dẫn nửa chu kỳ sau), dạng sóng ra cố định ở $\\pm V_{dc}$ nên trị hiệu dụng $V_{\\text{rms}} = V_{dc}$ và $V_{1,\\text{rms}} = \\frac{2\\sqrt{2}}{\\pi}V_{dc}$. Muốn chỉnh biên độ chỉ có thể thay đổi $V_{dc}$.",
            "Sóng vuông 1 pha (duty 50% cố định): chỉnh biên độ bằng cách đổi $V_{dc}$.",
        ),
        (
            62,
            "Phổ hài sóng vuông",
            "Rất hay ra",
            2,
            None,
            "Vì sao phổ Fourier của điện áp sóng vuông lưỡng cực đối xứng ($\\pm V_{dc}$) chỉ chứa các hài bậc lẻ ($n = 1, 3, 5, \\dots$) mà không có thành phần DC và hài bậc chẵn?",
            [
                "Vì sóng có tính đối xứng nửa chu kỳ $v_o(t + T_1/2) = -v_o(t)$ và đối xứng lẻ quanh gốc $v_o(-t) = -v_o(t)$",
                "Vì bộ lọc $RL$ của tải đã triệt tiêu toàn bộ các hài bậc chẵn trước khi đo điện áp",
                "Vì tần số chuyển mạch sóng mang được chọn bằng bội số của 3",
                "Vì bốn diode song song ngược tự động cắt bỏ các nửa chu kỳ chẵn",
            ],
            "Với sóng vuông đối xứng nửa chu kỳ ($v(t+T/2) = -v(t)$), tích phân trong 1 chu kỳ bằng 0 ($a_0 = 0$) và mọi hệ số hài bậc chẵn $a_{2k}, b_{2k}$ đều triệt tiêu bằng 0, chỉ còn các hài lẻ $n = 1, 3, 5, \\dots$ với $\\hat{V}_n = \\frac{4V_{dc}}{n\\pi}$.",
            "Đối xứng nửa chu kỳ $v(t+T/2)=-v(t)$ → triệt tiêu DC và toàn bộ hài chẵn!",
        ),
        (
            63,
            "Nguyên lý SinPWM",
            "Rất hay ra",
            2,
            "sch-sinpwm-1ph",
            "Trong phương pháp điều chế độ rộng xung hình sin (SinPWM), tín hiệu xung đóng cắt khóa bán dẫn được tạo ra bằng cách nào?",
            [
                "So sánh sóng sin tham chiếu $v_{\\text{ref}}$ (tần số $f_1$) với sóng mang tam giác tần số cao $v_{\\text{tri}}$ (tần số $f_c$)",
                "So sánh sóng vuông tần số $f_1$ với một mức điện áp một chiều không đổi",
                "Cho các khóa đóng ngắt tuần tự mỗi $60^\\circ$ không cần sóng mang cao tần",
                "So sánh dòng điện tải trực tiếp với sóng răng cưa để giữ công suất không đổi",
            ],
            "SinPWM so sánh sóng điều khiển hình sin $v_{\\text{ref}}$ ở tần số cơ bản mong muốn $f_1$ với sóng mang tam giác $v_{\\text{tri}}$ ở tần số cao $f_c$. Độ rộng xung đầu ra biến thiên theo hàm sin của góc pha.",
            "SinPWM = Sin tham chiếu ($f_1$) so sánh với Tam giác sóng mang ($f_c$).",
        ),
        (
            64,
            "Chỉ số điều biên M",
            "Rất hay ra",
            2,
            None,
            "Chỉ số điều biên $M$ (hay $m_a$) trong SinPWM được định nghĩa như thế nào và ảnh hưởng ra sao đến thành phần cơ bản trong vùng tuyến tính?",
            [
                "$M = \\hat{V}_{\\text{ref}} / \\hat{V}_{\\text{tri}}$; trong vùng $0 < M \\le 1$, biên độ hài cơ bản $V_1$ tỷ lệ thuận tuyến tính với $M$",
                "$M = f_c / f_1$; khi $M$ tăng thì tần số cơ bản đầu ra tăng tỷ lệ thuận",
                "$M = \\hat{V}_{\\text{tri}} / \\hat{V}_{\\text{ref}}$; $M$ càng lớn thì điện áp cơ bản càng nhỏ",
                "$M = V_{dc} / V_{1,\\text{rms}}$; không phụ thuộc vào biên độ sóng tham chiếu",
            ],
            "Chỉ số điều biên $M = \\hat{V}_{\\text{ref}} / \\hat{V}_{\\text{tri}}$. Khi $0 < M \\le 1$ (vùng tuyến tính), biên độ hài cơ bản tăng tuyến tính theo $M$: $\\hat{V}_1 = M V_{dc}$ (cầu H 1 pha) hoặc $\\hat{V}_{ph1} = M\\frac{V_{dc}}{2}$ (3 pha).",
            "$M = \\hat{V}_{\\text{ref}}/\\hat{V}_{\\text{tri}}$ (biên độ / biên độ), vùng tuyến tính $0 < M \\le 1$.",
        ),
        (
            65,
            "Tỷ số tần số mf",
            "Rất hay ra",
            2,
            None,
            "Tỷ số điều chế tần số $m_f = f_c / f_1$ trong SinPWM tác động như thế nào đến phổ hài điện áp đầu ra?",
            [
                "Tăng $m_f$ đẩy các cụm hài chuyển mạch lên tần số cao quanh $k m_f \\pm j$, giúp dễ lọc hơn nhưng tăng tổn hao chuyển mạch",
                "Tăng $m_f$ làm tăng biên độ thành phần cơ bản $V_{1,\\text{rms}}$ tỷ lệ thuận với $m_f$",
                "Tăng $m_f$ kéo các hài bậc cao về gần tần số cơ bản $f_1$ để giảm kích thước tụ",
                "Giá trị $m_f$ không ảnh hưởng đến vị trí phổ hài mà chỉ quyết định công suất tải",
            ],
            "$m_f = f_c/f_1$ xác định vị trí dải hài chuyển mạch đầu tiên quanh $m_f$ (bipolar) hoặc $2m_f$ (unipolar). Tăng $m_f$ đẩy hài lên tần số cao dễ lọc bằng $LC$ nhỏ, nhưng do $f_c$ tăng nên tổn hao chuyển mạch tăng.",
            "$m_f = f_c/f_1$: tăng $m_f$ → hài lên cao dễ lọc, nhưng tăng tổn hao chuyển mạch.",
        ),
        (
            66,
            "Vùng tuyến tính SinPWM",
            "Hay ra",
            2,
            None,
            "Điều kiện vận hành trong vùng tuyến tính của SinPWM là gì và khi tăng $M$ tiến gần $1$ có lợi ích gì?",
            [
                "$0 < M \\le 1$; tận dụng tốt hơn điện áp DC-link, không sinh hài bậc thấp ($3, 5, 7\\dots$) và giảm $\\text{THD}_u$",
                "$M > 1$; cho phép điện áp cơ bản tăng tuyến tính vô hạn theo $M$",
                "$m_f < 1$; giảm số lần đóng cắt trên một chu kỳ cơ bản",
                "$0 < M \\le 0.5$; đảm bảo không bao giờ xuất hiện hài chuyển mạch quanh $f_c$",
            ],
            "Trong vùng tuyến tính $0 < M \\le 1$, đỉnh sóng sin không vượt đỉnh tam giác nên không có hài bậc thấp ($3, 5, 7$). Tăng $M$ gần $1$ giúp khai thác tối đa điện áp DC và giảm tỷ trọng sóng hài cao tần ($\\text{THD}_u$ giảm).",
            "Vùng tuyến tính: $0 < M \\le 1$. $M$ càng gần $1$, $\\text{THD}_u$ càng nhỏ!",
        ),
        (
            67,
            "Quá điều chế SinPWM",
            "Rất hay ra",
            2,
            None,
            "Hiện tượng gì xảy ra khi nghịch lưu SinPWM hoạt động ở chế độ quá điều chế ($M > 1$)?",
            [
                "Mất xung tại vùng đỉnh sin, quan hệ $V_1$–$M$ trở nên phi tuyến, xuất hiện lại hài bậc thấp ($3, 5, 7\\dots$) và tiến dần về sóng vuông",
                "Điện áp cơ bản $V_1$ tiếp tục tăng tuyến tính đúng bằng $M V_{dc}$ mà không sinh hài bậc thấp",
                "Sóng ra tự động chuyển từ dạng lưỡng cực sang đơn cực 3 mức không có méo hài",
                "Tần số cơ bản $f_1$ bị chia đôi để giữ nguyên biên độ sóng mang",
            ],
            "Khi $M > 1$, $|v_{\\text{ref}}| > \\hat{V}_{\\text{tri}}$ ở gần đỉnh nên khóa giữ nguyên trạng thái (mất xung chuyển mạch). Hệ quả là $V_1$ bão hòa phi tuyến tiến về $\\frac{4}{\\pi}V_{dc}$ (sóng vuông) và phát sinh mạnh các hài bậc thấp $3, 5, 7\\dots$",
            "$M > 1$ (quá điều chế): phi tuyến + xuất hiện lại hài bậc thấp + tiến dần về sóng vuông.",
        ),
        (
            68,
            "Bipolar SinPWM",
            "Rất hay ra",
            2,
            "sch-sinpwm-1ph",
            "Trong điều khiển SinPWM lưỡng cực (Bipolar PWM) cho cầu H một pha, dạng sóng điện áp đầu ra $v_{AB}$ có đặc điểm nào?",
            [
                "Chỉ chuyển đổi giữa 2 mức $+V_{dc}$ và $-V_{dc}$, cụm hài chuyển mạch đầu tiên nằm quanh $m_f$",
                "Có 3 mức $+V_{dc}, 0, -V_{dc}$ và cụm hài đầu tiên nằm quanh $2m_f$",
                "Chỉ có mức $+V_{dc}$ và $0$ trong suốt cả chu kỳ $T_1$",
                "Có 5 mức điện áp và triệt tiêu hoàn toàn hài ở tần số $f_c$",
            ],
            "Bipolar PWM điều khiển chéo $(S_1,S_4)$ và $(S_2,S_3)$ đối nghịch nhau từ một sóng so sánh nên điện áp tải nhảy trực tiếp giữa $+V_{dc}$ và $-V_{dc}$ (2 mức), cụm hài đầu tiên quanh $m_f$ (các biên $m_f \\pm 2$).",
            "Bipolar = 2 mức ($\\pm V_{dc}$), cụm hài đầu quanh $m_f$.",
        ),
        (
            69,
            "Unipolar SinPWM",
            "Rất hay ra",
            2,
            "sch-sinpwm-1ph",
            "So với Bipolar PWM cùng tần số sóng mang $f_c$, điều khiển Unipolar PWM (PWM đơn cực) ở cầu H một pha có ưu điểm nổi bật nào?",
            [
                "Áp ra 3 mức ($+V_{dc}, 0, -V_{dc}$), tần số xung hiệu dụng tăng gấp đôi ($2f_c$), cụm hài đầu đẩy lên quanh $2m_f$ nên $\\text{THD}$ thấp hơn hẳn",
                "Áp ra chỉ có 2 mức $\\pm V_{dc}/2$ nhưng giảm được một nửa số khóa bán dẫn trong mạch",
                "Tăng điện áp cơ bản tối đa trong vùng tuyến tính lên gấp đôi ($2 V_{dc}$)",
                "Loại bỏ hoàn toàn cần thiết phải chèn dead-time cho cả hai nhánh cầu",
            ],
            "Unipolar PWM dùng $+v_{\\text{ref}}$ cho nhánh A và $-v_{\\text{ref}}$ cho nhánh B so với chung $v_{\\text{tri}}$. Nhờ tạo thêm mức $0\\text{ V}$, bước nhảy áp giảm một nửa ($V_{dc}$ thay vì $2V_{dc}$), tần số gợn ra gấp đôi ($2f_c$) và cụm hài đầu lên $2m_f \\pm 1$, giảm mạnh $\\text{THD}$ và kích thước bộ lọc.",
            "Unipolar = 3 mức ($+V_{dc}, 0, -V_{dc}$), hài đầu quanh $2m_f$ → lọc dễ, $\\text{THD}$ nhỏ hơn Bipolar.",
        ),
        (
            70,
            "Điện áp cơ bản SinPWM 1 pha",
            "Rất hay ra",
            2,
            None,
            "Trong vùng tuyến tính ($0 < M \\le 1$), trị hiệu dụng thành phần cơ bản $V_{1,\\text{rms}}$ của nghịch lưu cầu H một pha SinPWM bằng bao nhiêu?",
            [
                "$V_{1,\\text{rms}} = \\dfrac{M V_{dc}}{\\sqrt{2}}$",
                "$V_{1,\\text{rms}} = \\dfrac{M V_{dc}}{2\\sqrt{2}}$",
                "$V_{1,\\text{rms}} = \\dfrac{2\\sqrt{2}}{\\pi} M V_{dc}$",
                "$V_{1,\\text{rms}} = M V_{dc}$",
            ],
            "Với cầu H 1 pha SinPWM tuyến tính ($0 < M \\le 1$), biên độ đỉnh sóng cơ bản là $\\hat{V}_1 = M V_{dc}$, do đó trị hiệu dụng là $V_{1,\\text{rms}} = \\frac{\\hat{V}_1}{\\sqrt{2}} = \\frac{M V_{dc}}{\\sqrt{2}}$. (Chú ý: $\\frac{M V_{dc}}{2\\sqrt{2}}$ là của nửa cầu 1 pha hoặc áp pha 3 pha!).",
            "Cầu H 1 pha SinPWM: $V_{1,\\text{rms}} = M V_{dc}/\\sqrt{2}$ (đừng nhầm chia thêm 2!).",
        ),
        (
            71,
            "Cấu trúc nghịch lưu 3 pha",
            "Hay ra",
            3,
            "sch-inv-3ph",
            "Bộ nghịch lưu áp ba pha hai mức cấp cho tải sao ($Y$) cân bằng trung tính cô lập có cấu trúc phần công suất như thế nào?",
            [
                "Gồm 3 nhánh cầu (6 khóa có điều khiển kèm 6 diode song song ngược); ba đầu pha tải nối vào 3 điểm giữa nhánh, điểm trung tính $N$ để cô lập",
                "Gồm 3 biến áp 1 pha độc lập nối tiếp với 12 khóa bán dẫn",
                "Gồm 2 nhánh cầu và 2 tụ chia áp ở thanh cái DC nối với trung tính $N$ của tải",
                "Điểm trung tính $N$ của tải sao bắt buộc phải nối thẳng xuống cực âm của nguồn $V_{dc}$",
            ],
            "Nghịch lưu 3 pha 2 mức gồm 3 nhánh $A, B, C$ (mỗi nhánh 2 khóa + 2 diode ngược). Tải $Y$ nối vào 3 điểm giữa $A, B, C$; điểm trung tính $N$ của tải thường để cô lập (không nối về nguồn DC) để triệt tiêu dòng thứ tự không/hài bội 3.",
            "3 pha 2 mức = 3 nhánh = 6 khóa + 6 diode ngược; tải $Y$ trung tính $N$ cô lập.",
        ),
        (
            72,
            "Chuyển mạch Six-step 180°",
            "Rất hay ra",
            3,
            "sch-sixstep-3ph",
            "Trong chế độ điều khiển Six-step ($180^\\circ$) của nghịch lưu ba pha hai mức, quy luật dẫn khóa diễn ra như thế nào?",
            [
                "Mỗi khóa dẫn $180^\\circ$, ba nhánh lệch pha $120^\\circ$; tại mỗi thời điểm có đúng 3 khóa dẫn và cứ sau mỗi $60^\\circ$ có 1 nhánh đảo trạng thái",
                "Mỗi khóa chỉ dẫn $120^\\circ$ nên tại mỗi thời điểm chỉ có đúng 2 khóa dẫn đồng thời",
                "Cả 6 khóa đóng ngắt theo sóng mang tam giác tần số cao $f_c \\gg f_1$",
                "Chỉ có một khóa dẫn trong suốt $60^\\circ$, các nhánh còn lại hở mạch hoàn toàn",
            ],
            "Ở chế độ dẫn $180^\\circ$ (Six-step), mỗi khóa dẫn $180^\\circ$ (trên/dưới bù nhau), các pha $A, B, C$ lệch nhau $120^\\circ$. Cứ $60^\\circ$ có 1 nhánh chuyển trạng thái tạo thành 6 bước (6 trạng thái) trong 1 chu kỳ $360^\\circ$; luôn có 3 khóa dẫn (mỗi nhánh 1 khóa).",
            "Six-step 180°: mỗi nhánh luôn có 1 khóa ON → luôn có 3 khóa dẫn, đổi trạng thái mỗi 60°.",
        ),
        (
            73,
            "Điện áp cực nhánh 3 pha",
            "Hay ra",
            3,
            "sch-inv-3ph",
            "Nếu lấy điểm giữa giả định $O$ của thanh cái nguồn $V_{dc}$ làm gốc tham chiếu, điện áp cực nhánh ($v_{AO}, v_{BO}, v_{CO}$) của nghịch lưu 3 pha hai mức có các mức nào?",
            [
                "Hai mức: $+\\dfrac{V_{dc}}{2}$ (khóa trên ON) và $-\\dfrac{V_{dc}}{2}$ (khóa dưới ON)",
                "Ba mức: $+V_{dc}$, $0$ và $-V_{dc}$",
                "Bốn mức: $\\pm \\dfrac{1}{3}V_{dc}$ và $\\pm \\dfrac{2}{3}V_{dc}$",
                "Hai mức: $\\pm \\dfrac{V_{dc}}{6}$",
            ],
            "Vì thanh cái DC có tổng áp $V_{dc}$ đối xứng quanh điểm giữa giả định $O$ ($+V_{dc}/2$ ở thanh trên, $-V_{dc}/2$ ở thanh dưới), nên mỗi điểm giữa nhánh $A, B, C$ chỉ có thể nhận một trong 2 mức $\\pm V_{dc}/2$ (chính vì thế mới gọi là nghịch lưu *hai mức*).",
            "Điện áp cực $v_{kO}$ của nghịch lưu 2 mức: chỉ có $\\pm V_{dc}/2$.",
        ),
        (
            74,
            "Điện áp dây Six-step",
            "Rất hay ra",
            3,
            "sch-sixstep-3ph",
            "Điện áp dây $v_{AB}$ trong nghịch lưu 3 pha Six-step ($180^\\circ$) được tạo ra như thế nào và có dạng sóng ra sao?",
            [
                "$v_{AB} = v_{AO} - v_{BO}$, tạo sóng vuông 3 mức $+V_{dc}, 0, -V_{dc}$ (xung rộng $120^\\circ$, nghỉ $60^\\circ$)",
                "$v_{AB} = v_{AO} + v_{BO}$, tạo sóng vuông 2 mức $\\pm V_{dc}$",
                "$v_{AB} = v_{AO} - v_{NO}$, tạo sóng bậc thang 6 mức $\\pm \\frac{1}{3}V_{dc}, \\pm \\frac{2}{3}V_{dc}$",
                "$v_{AB} = \\frac{1}{3}(v_{AO} + v_{BO} + v_{CO})$, có dạng sóng vuông tần số $3f_1$",
            ],
            "Điện áp dây bằng hiệu hai điện áp cực nhánh: $v_{AB} = v_{AO} - v_{BO}$. Vì $v_{AO}, v_{BO} \\in \\{\\pm V_{dc}/2\\}$ lệch nhau $120^\\circ$, hiệu của chúng tạo thành sóng quasi-square 3 mức $+V_{dc}, 0, -V_{dc}$ (mỗi xung rộng $120^\\circ$).",
            "Điện áp dây Six-step: $v_{AB} = v_{AO} - v_{BO}$ → 3 mức $+V_{dc}, 0, -V_{dc}$.",
        ),
        (
            75,
            "Điện áp pha tải Y cô lập",
            "Rất hay ra",
            3,
            "sch-inv-3ph",
            "Với tải 3 pha đấu sao ($Y$) cân bằng có điểm trung tính $N$ cô lập trong chế độ Six-step ($180^\\circ$), điện áp pha $v_{AN}$ có các mức giá trị nào?",
            [
                "4 mức khác 0 đối xứng: $\\pm \\dfrac{1}{3}V_{dc}$ và $\\pm \\dfrac{2}{3}V_{dc}$ (tạo dạng sóng bậc thang 6 bước)",
                "Chỉ 2 mức: $\\pm \\dfrac{V_{dc}}{2}$ giống điện áp cực $v_{AO}$",
                "3 mức: $+V_{dc}, 0, -V_{dc}$ giống điện áp dây $v_{AB}$",
                "2 mức: $\\pm \\dfrac{V_{dc}}{6}$",
            ],
            "Vì $v_{AN} = v_{AO} - v_{NO}$ với $v_{NO} = \\frac{v_{AO}+v_{BO}+v_{CO}}{3} = \\pm V_{dc}/6$, điện áp pha tải sao cô lập trong 1 chu kỳ đi qua 6 bước với 4 giá trị mức: $+\\frac{1}{3}V_{dc}, +\\frac{2}{3}V_{dc}, +\\frac{1}{3}V_{dc}, -\\frac{1}{3}V_{dc}, -\\frac{2}{3}V_{dc}, -\\frac{1}{3}V_{dc}$.",
            "Áp pha tải $Y$ cô lập (Six-step): các mức $\\pm\\frac{1}{3}V_{dc}$ và $\\pm\\frac{2}{3}V_{dc}$.",
        ),
        (
            76,
            "Điện thế trung tính tải vNO",
            "Rất hay ra",
            3,
            "sch-inv-3ph",
            "Khi cấp nguồn từ nghịch lưu 3 pha Six-step cho tải sao cân bằng trung tính cô lập, điện thế dịch chuyển trung tính $v_{NO}$ được xác định bởi biểu thức và giá trị nào?",
            [
                "$v_{NO} = \\dfrac{v_{AO} + v_{BO} + v_{CO}}{3}$, có dạng sóng vuông tần số $3f_1$ với 2 mức $\\pm \\dfrac{V_{dc}}{6}$",
                "$v_{NO} = v_{AO} + v_{BO} + v_{CO}$, có 2 mức $\\pm \\dfrac{V_{dc}}{2}$",
                "$v_{NO} = 0\\text{ V}$ tại mọi thời điểm vì tải ba pha cân bằng",
                "$v_{NO} = \\dfrac{v_{AB} + v_{BC} + v_{CA}}{3}$, có mức $\\pm \\dfrac{V_{dc}}{3}$",
            ],
            "Do tải cân bằng $i_A + i_B + i_C = 0 \\implies v_{AN} + v_{BN} + v_{CN} = 0$. Thay $v_{kN} = v_{kO} - v_{NO}$ ta được $v_{NO} = \\frac{v_{AO}+v_{BO}+v_{CO}}{3}$. Trong mỗi bước luôn có 2 nhánh một phía và 1 nhánh phía kia nên $v_{NO} = \\pm V_{dc}/6$ ở tần số $3f_1$.",
            "$v_{NO} = \\frac{v_{AO}+v_{BO}+v_{CO}}{3} = \\pm V_{dc}/6$ (tần số $3f_1$, chứa hài bội 3!).",
        ),
        (
            77,
            "Thứ tự pha & chiều quay",
            "Đã ra",
            3,
            None,
            "Nếu hoán đổi thứ tự kích điều khiển hai trong ba nhánh của nghịch lưu 3 pha (ví dụ đổi từ $A \\to B \\to C$ sang $A \\to C \\to B$), điều gì xảy ra ở đầu ra?",
            [
                "Thứ tự pha điện áp đảo ngược, làm đảo chiều quay của từ trường quay (đảo chiều quay động cơ AC 3 pha)",
                "Biên độ điện áp dây giảm đi $\\sqrt{3}$ lần nhưng giữ nguyên chiều quay từ trường",
                "Xuất hiện ngay hiện tượng ngắn mạch nhánh (shoot-through) trên cả ba nhánh",
                "Tần số cơ bản đầu ra tự động tăng lên gấp 3 lần",
            ],
            "Chiều quay của vector không gian điện áp và từ trường quay động cơ 3 pha phụ thuộc vào thứ tự pha ($A\\to B\\to C$). Hoán đổi 2 pha bất kỳ trong phần mềm điều khiển sẽ đảo ngược thứ tự pha và đảo chiều quay động cơ rất dễ dàng.",
            "Đổi thứ tự 2 pha điều khiển ($A\\to B\\to C$ thành $A\\to C\\to B$) = đảo chiều quay động cơ.",
        ),
        (
            78,
            "SinPWM ba pha",
            "Rất hay ra",
            3,
            "sch-sinpwm-3ph",
            "Trong phương pháp SinPWM ba pha (tải sao, vùng tuyến tính $0 < M \\le 1$), người ta tạo xung điều khiển 3 nhánh như thế nào và công thức $V_{ph1,\\text{rms}}$, $V_{LL1,\\text{rms}}$ là gì?",
            [
                "So sánh 3 sóng sin lệch $120^\\circ$ với chung 1 sóng mang tam giác; $V_{ph1,\\text{rms}} = \\dfrac{M V_{dc}}{2\\sqrt{2}}$ và $V_{LL1,\\text{rms}} = \\dfrac{\\sqrt{3}\\, M V_{dc}}{2\\sqrt{2}}$",
                "So sánh 3 sóng sin lệch $120^\\circ$ với 3 sóng mang ngược dấu; $V_{ph1,\\text{rms}} = \\dfrac{M V_{dc}}{\\sqrt{2}}$",
                "So sánh 1 sóng sin duy nhất với 3 sóng tam giác lệch $60^\\circ$; $V_{LL1,\\text{rms}} = \\dfrac{\\sqrt{6}}{\\pi} M V_{dc}$",
                "So sánh 3 sóng vuông lệch $120^\\circ$ với điện áp DC-link; $V_{ph1,\\text{rms}} = \\dfrac{\\sqrt{2}}{\\pi} M V_{dc}$",
            ],
            "SinPWM 3 pha dùng 3 sóng sin tham chiếu đối xứng lệch $120^\\circ$ so sánh với 1 sóng mang tam giác chung. Do biên độ mỗi cực chỉ đạt $\\pm V_{dc}/2$, ta có $\\hat{V}_{ph1} = M\\frac{V_{dc}}{2} \\implies V_{ph1,\\text{rms}} = \\frac{M V_{dc}}{2\\sqrt{2}}$ và $V_{LL1,\\text{rms}} = \\sqrt{3} V_{ph1,\\text{rms}}$.",
            "3 pha SinPWM: nhớ hệ số $2\\sqrt{2}$ ở mẫu của $V_{ph1,\\text{rms}} = \\frac{M V_{dc}}{2\\sqrt{2}}$!",
        ),
        (
            79,
            "Hài bội ba (triplen) 3 pha",
            "Rất hay ra",
            3,
            "sch-sixstep-3ph",
            "Vì sao các hài bội ba ($n = 3, 9, 15, \\dots$) bị triệt tiêu hoàn toàn trong điện áp dây và điện áp pha của tải sao trung tính cô lập ở nghịch lưu 3 pha cân bằng?",
            [
                "Vì các hài bậc $3k$ ở 3 pha đồng pha nhau ($3k \\cdot 120^\\circ = k \\cdot 360^\\circ$) nên triệt tiêu khi lấy hiệu $v_{AO}-v_{BO}$ và rơi hết vào $v_{NO}$",
                "Vì khóa bán dẫn trong nghịch lưu 3 pha tự động không cho dòng hài bậc 3 đi qua",
                "Vì tỷ số điện cảm $L$ ở tải 3 pha luôn lọc sạch hoàn toàn hài bậc 3 trước hài bậc 5",
                "Vì trong chế độ Six-step, điện áp cực nhánh $v_{AO}$ vốn dĩ không chứa hài bậc 3",
            ],
            "Điện áp cực nhánh $v_{AO}$ vẫn chứa hài bậc 3! Nhưng ở hệ 3 pha đối xứng, hài bậc $3k$ ở $A, B, C$ có góc pha lệch nhau $3k \\times 120^\\circ \\equiv 0^\\circ$ (đồng pha). Do đó $v_{AB} = v_{AO}-v_{BO}$ triệt tiêu hài bội 3, và hài bội 3 đi trọn vào $v_{NO}$ nên $v_{AN} = v_{AO}-v_{NO}$ cũng sạch hài bội 3 (chỉ còn $n = 6k \\pm 1 = 5, 7, 11, 13\\dots$).",
            "Hài bội 3 đồng pha trên cả 3 nhánh → triệt tiêu ở áp dây và áp pha tải $Y$ cô lập; chỉ còn $6k\\pm 1$.",
        ),
        (
            80,
            "Phân tích hài Fourier",
            "Hay ra",
            2,
            None,
            "Trong phân tích mạch nghịch lưu cấp tải tuyến tính $RL$ bằng khai triển Fourier, dòng điện ở từng bậc hài $n$ được tính như thế nào?",
            [
                "Phân tích áp ra thành tổng các hài $\\hat{V}_n\\sin(n\\omega_1 t)$ rồi áp dụng xếp chồng: $I_{n,\\text{rms}} = \\dfrac{V_{n,\\text{rms}}}{\\sqrt{R^2 + (n\\omega_1 L)^2}}$",
                "Tính dòng tổng $I_{\\text{rms}} = V_{\\text{rms}}/|Z_1|$ trước rồi chia đều cho bậc hài $n$",
                "Nhân biên độ hài điện áp $V_{n,\\text{rms}}$ với trở kháng tại tần số cơ bản $|Z_1|$",
                "Chỉ xét hài bậc $n=1$, vì chuỗi Fourier không áp dụng được cho tải có cuộn cảm $L$",
            ],
            "Vì tải $RL$ tuyến tính, nguyên lý xếp chồng cho phép giải độc lập ở từng tần số hài $n f_1$: tính biên độ/RMS hài áp $V_{n,\\text{rms}}$ từ chuỗi Fourier, tính tổng trở ở tần số hài đó $|Z_n| = \\sqrt{R^2 + (n\\omega_1 L)^2}$, suy ra $I_{n,\\text{rms}} = V_{n,\\text{rms}}/|Z_n|$.",
            "Xếp chồng Fourier: mỗi bậc hài $n$ có $V_n$ riêng và $|Z_n| = \\sqrt{R^2 + (n\\omega_1 L)^2}$ riêng!",
        ),
        (
            81,
            "THD điện áp (THDu)",
            "Hay ra",
            2,
            None,
            "Tổng độ méo hài điện áp $\\text{THD}_u$ được định nghĩa như thế nào và giá trị $\\text{THD}_u$ chuẩn của sóng vuông cầu H 1 pha là bao nhiêu?",
            [
                "$\\text{THD}_u = \\dfrac{\\sqrt{V_{\\text{rms}}^2 - V_{1,\\text{rms}}^2}}{V_{1,\\text{rms}}} = \\dfrac{\\sqrt{\\sum_{n>1} V_{n,\\text{rms}}^2}}{V_{1,\\text{rms}}}$; với sóng vuông 1 pha $\\text{THD}_u \\approx 48.34\\%$",
                "$\\text{THD}_u = \\dfrac{V_{1,\\text{rms}}}{V_{\\text{rms}}}$; với sóng vuông 1 pha $\\text{THD}_u \\approx 90.03\\%$",
                "$\\text{THD}_u = \\dfrac{V_{3,\\text{rms}}}{V_{\\text{rms}}}$; với sóng vuông 1 pha $\\text{THD}_u \\approx 33.3\\%$",
                "$\\text{THD}_u = \\dfrac{\\sqrt{V_{\\text{rms}}^2 + V_{1,\\text{rms}}^2}}{V_{\\text{rms}}}$; với sóng vuông 1 pha $\\text{THD}_u \\approx 10\\%$",
            ],
            "$\\text{THD}_u$ đo tỷ số giữa trị hiệu dụng toàn bộ các hài bậc cao ($n \\ge 2$) so với thành phần cơ bản $V_{1,\\text{rms}}$. Với sóng vuông 1 pha: $V_{\\text{rms}} = V_{dc}$, $V_{1,\\text{rms}} = \\frac{2\\sqrt{2}}{\\pi}V_{dc} \\implies \\text{THD}_u = \\sqrt{\\frac{\\pi^2}{8}-1} \\approx 48.34\\%$.",
            "Sóng vuông 1 pha: $V_1/V_{\\text{rms}} \\approx 0.9003$, còn $\\text{THD}_u \\approx 48.34\\%$.",
        ),
        (
            82,
            "THD dòng điện (THDi)",
            "Hay ra",
            2,
            None,
            "Vì sao tổng độ méo hài dòng điện $\\text{THD}_i$ phụ thuộc vào cả phổ hài điện áp lẫn đặc tính của tải?",
            [
                "Vì $I_{n,\\text{rms}} = V_{n,\\text{rms}} / |Z_n|$ nên cả phổ $V_n$ của nghịch lưu và đặc tính lọc thông thấp của tổng trở tải $|Z_n|$ đều quyết định biên độ hài dòng",
                "Vì $\\text{THD}_i$ luôn bằng đúng $\\text{THD}_u$ bất kể tải là $R$ hay $RL$",
                "Vì điện trở $R$ tăng theo tần số bậc $n$ giúp triệt tiêu hài dòng",
                "Vì $\\text{THD}_i$ chỉ phụ thuộc vào tần số cơ bản $f_1$ chứ không phụ thuộc vào $V_{n,\\text{rms}}$",
            ],
            "$\\text{THD}_i = \\frac{\\sqrt{\\sum_{n>1} I_{n,\\text{rms}}^2}}{I_{1,\\text{rms}}}$. Với tải thuần trở ($L=0$), $|Z_n| = R$ không đổi nên $\\text{THD}_i = \\text{THD}_u$. Với tải $RL$, cảm kháng $n\\omega_1 L$ tăng theo $n$ làm suy giảm hài dòng mạnh hơn nên $\\text{THD}_i < \\text{THD}_u$.",
            "Tải $R$: $\\text{THD}_i = \\text{THD}_u$. Tải $RL$: nhờ cuộn cảm lọc bậc cao nên $\\text{THD}_i < \\text{THD}_u$.",
        ),
        (
            83,
            "Bộ lọc LC/LCL đầu ra",
            "Hay ra",
            3,
            None,
            "Chức năng của bộ lọc $LC$/$LCL$ ở đầu ra nghịch lưu là gì và cần cân nhắc điều kiện tần số cộng hưởng $f_{\\text{res}}$ như thế nào?",
            [
                "Lọc bỏ hài chuyển mạch cao tần quanh $f_c$ để thu được áp/dòng sin sạch; chọn $10f_1 \\ll f_{\\text{res}} \\ll f_c$ và chú ý giảm chấn cộng hưởng",
                "Tăng biên độ điện áp cơ bản lên gấp đôi nhờ hiệu ứng cộng hưởng tại $f_1$",
                "Chọn $f_{\\text{res}} = f_1$ để triệt tiêu thành phần cơ bản và chỉ cho hài cao tần qua tải",
                "Loại bỏ hoàn toàn nhu cầu dùng khóa điều khiển bổ sung trong cầu nghịch lưu",
            ],
            "Bộ lọc thông thấp $LC$ (tải độc lập) hoặc $LCL$ (nối lưới) suy giảm mạnh hài chuyển mạch ở $f_c, 2f_c$. Cần đặt $f_{\\text{res}} = \\frac{1}{2\\pi\\sqrt{L_f C_f}}$ nằm giữa $10f_1$ và $f_c/5$, đồng thời có điện trở/giảm chấn để dập đỉnh cộng hưởng.",
            "Quy tắc chọn tần số cắt/cộng hưởng bộ lọc: $10f_1 < f_{\\text{res}} < f_c/5$ + cần damping.",
        ),
        (
            84,
            "Phân biệt f1 và fc",
            "Rất hay ra",
            2,
            None,
            "Sự khác biệt giữa tần số cơ bản $f_1$ và tần số chuyển mạch $f_c$ (sóng mang) trong nghịch lưu PWM là gì?",
            [
                "$f_1$ là tần số của sóng sin tham chiếu (tần số xoay chiều đầu ra, VD $50\\text{ Hz}$); $f_c$ là tần số sóng mang tam giác quyết định nhịp đóng cắt khóa (VD vài $\\text{kHz}$)",
                "$f_1$ luôn lớn hơn $f_c$ rất nhiều lần để tránh nhiễu âm thanh",
                "$f_c$ là tần số lưới điện đầu ra, còn $f_1$ là tần số đóng cắt MOSFET",
                "Hai tần số này bắt buộc phải bằng nhau ($f_c = f_1$) trong mọi bộ nghịch lưu PWM",
            ],
            "$f_1$ (tần số cơ bản) ấn định chu kỳ của điện áp xoay chiều cấp cho tải/lưới. $f_c$ (tần số sóng mang) ấn định số lần chuyển mạch của khóa trong 1 giây ($f_c = m_f f_1 \\gg f_1$).",
            "$f_1$ = tần số tải AC (50/60 Hz); $f_c$ = tần số đóng cắt sóng mang (kHz).",
        ),
        (
            85,
            "Tác dụng lọc của tải cảm",
            "Hay ra",
            2,
            None,
            "Trong tải $RL$ nối tiếp, cảm kháng $L$ tác động như thế nào đến biên độ dòng điện ở các tần số hài bậc cao ($n \\ge 3$)?",
            [
                "Vì $X_{Ln} = n\\omega_1 L$ tăng tỷ lệ thuận với bậc hài $n$, tổng trở $|Z_n|$ tăng mạnh nên dòng hài bậc cao bị suy giảm rất nhanh",
                "Cảm kháng $X_{Ln}$ giảm tỷ lệ nghịch với $n$ nên dòng hài bậc cao tăng mạnh hơn hài cơ bản",
                "Cảm kháng không ảnh hưởng đến biên độ dòng hài mà chỉ làm thay đổi góc pha",
                "Cảm kháng làm tăng biên độ điện áp hài bậc 3 và bậc 5 tại hai đầu tải",
            ],
            "Ở hài bậc $n$, trở kháng tải là $|Z_n| = \\sqrt{R^2 + (n\\omega_1 L)^2}$. Với sóng vuông, $V_n = V_1/n$ kết hợp với $|Z_n|$ tăng gần tuyến tính theo $n$ khiến $I_n$ giảm xấp xỉ theo $1/n^2$, làm dòng điện mượt gần hình sin hơn điện áp nhiều.",
            "Cảm kháng $X_{Ln} = n\\omega_1 L$ tăng theo $n$ → tải $RL$ hoạt động như bộ lọc thông thấp cho dòng!",
        ),
        (
            86,
            "Công suất tác dụng tải RL",
            "Rất hay ra",
            2,
            None,
            "Từ thành phần cơ bản ($n=1$) của điện áp $V_{1,\\text{rms}}$ và dòng điện $I_{1,\\text{rms}}$ trên tải $RL$, công suất tác dụng cơ bản $P_1$ được tính bằng công thức nào?",
            [
                "$P_1 = V_{1,\\text{rms}}\\, I_{1,\\text{rms}} \\cos\\varphi_1 = I_{1,\\text{rms}}^2 R$",
                "$P_1 = V_{1,\\text{rms}}\\, I_{1,\\text{rms}}$ (không nhân $\\cos\\varphi_1$)",
                "$P_1 = V_{1,\\text{rms}}\\, I_{1,\\text{rms}} \\sin\\varphi_1 = I_{1,\\text{rms}}^2 X_{L1}$",
                "$P_1 = \\dfrac{V_{1,\\text{rms}}^2}{R}$",
            ],
            "Chỉ điện trở $R$ tiêu tán công suất tác dụng, cuộn cảm $L$ chỉ trao đổi công suất phản kháng $Q_1$. Do đó $P_1 = V_{1,\\text{rms}} I_{1,\\text{rms}} \\cos\\varphi_1 = I_{1,\\text{rms}}^2 R$ (vì $\\cos\\varphi_1 = R/|Z_1|$).",
            "Công suất tác dụng chỉ tiêu tán trên $R$: $P_1 = V_1 I_1 \\cos\\varphi_1 = I_1^2 R$.",
        ),
        (
            87,
            "Hệ số công suất tổng PF vs cosφ1",
            "Rất hay ra",
            2,
            None,
            "Khi dòng điện tải bị méo hài (khác sin), sự khác nhau giữa $\\cos\\varphi_1$ (hệ số dịch pha DPF) và hệ số công suất tổng ($PF$) là gì?",
            [
                "$\\cos\\varphi_1$ chỉ xét độ lệch pha tại tần số cơ bản, còn $PF = \\dfrac{P}{S} = \\dfrac{I_{1,\\text{rms}}}{I_{\\text{rms}}}\\cos\\varphi_1 = \\dfrac{\\cos\\varphi_1}{\\sqrt{1+\\text{THD}_i^2}} \\le \\cos\\varphi_1$",
                "$PF$ luôn lớn hơn $\\cos\\varphi_1$ vì các hài bậc cao đóng góp thêm công suất hữu ích",
                "$PF$ luôn bằng đúng $\\cos\\varphi_1$ dù dòng điện bị méo hài nặng",
                "$\\cos\\varphi_1$ tính bằng $P/S$, còn $PF$ chỉ xét riêng độ lệch pha của hài bậc 3",
            ],
            "Khi nguồn áp là sin chuẩn ($V_{\\text{rms}} = V_{1,\\text{rms}}$) và dòng méo hài ($I_{\\text{rms}} = I_{1,\\text{rms}}\\sqrt{1+\\text{THD}_i^2}$), chỉ dòng cơ bản sinh công suất thực với áp sin nên $PF = \\frac{P}{S} = \\frac{I_{1,\\text{rms}}}{I_{\\text{rms}}}\\cos\\varphi_1 < \\cos\\varphi_1$.",
            "Khi dòng méo hài: $PF = \\text{hệ số méo} \\times \\cos\\varphi_1 \\le \\cos\\varphi_1$.",
        ),
        (
            88,
            "Chuyển mạch an toàn",
            "Hay ra",
            3,
            None,
            "Để các nhánh bán dẫn trong nghịch lưu áp vận hành chuyển mạch an toàn, những điều kiện nào sau đây là bắt buộc?",
            [
                "Chèn dead-time chống shoot-through, dùng mạch lái cách ly cho khóa trên, đặt tụ DC-link sát nhánh và bảo vệ quá dòng/quá áp",
                "Nối chung cực gate của khóa trên và khóa dưới vào cùng một xung kích để đồng bộ",
                "Loại bỏ hoàn toàn tụ DC-link ở đầu vào để tránh tích trữ năng lượng",
                "Tháo bỏ các diode song song ngược để giảm điện dung ký sinh",
            ],
            "Nghịch lưu thực tế bắt buộc có: (1) dead-time ngăn ngắn mạch nhánh; (2) gate driver cách ly (bootstrap/biến áp xung/opto) vì source của khóa trên nối nút chuyển mạch biến thiên mạnh; (3) tụ DC-link áp sát chân nguồn dập gai áp $L_{\\text{stray}}di/dt$; (4) bảo vệ quá dòng.",
            "4 yêu cầu an toàn nhánh nghịch lưu: Dead-time + Driver cách ly + Tụ DC-link sát chân + Bảo vệ quá dòng.",
        ),
        (
            89,
            "Tổn hao nghịch lưu",
            "Hay ra",
            3,
            None,
            "Hai nhóm tổn hao chính trên khóa bán dẫn và diode của nghịch lưu thay đổi như thế nào theo dòng tải và tần số chuyển mạch $f_c$?",
            [
                "Tổn hao dẫn phụ thuộc chủ yếu vào dòng tải ($I^2 R_{\\text{on}}, V_F I$); tổn hao chuyển mạch tăng tỷ lệ thuận với tần số chuyển mạch $f_c$, $V_{dc}$ và dòng tải",
                "Tổn hao dẫn tỷ lệ thuận với $f_c$, còn tổn hao chuyển mạch không phụ thuộc vào $f_c$",
                "Cả hai loại tổn hao đều giảm khi tăng tần số chuyển mạch $f_c$ và tăng dòng tải",
                "Nghịch lưu chỉ có tổn hao trên cuộn cảm lọc, linh kiện bán dẫn lý tưởng thực tế không sinh nhiệt",
            ],
            "Tổn hao dẫn ($P_{\\text{cond}}$) sinh ra trong thời gian linh kiện dẫn dòng, phụ thuộc vào dòng tải và $R_{\\text{on}}$/$V_{CE(\\text{sat})}$, gần như không đổi theo $f_c$. Tổn hao chuyển mạch $P_{\\text{sw}} = (E_{\\text{on}}+E_{\\text{off}}+E_{\\text{rr}})f_c$ tỷ lệ thuận với $f_c$.",
            "Tổn hao dẫn theo dòng tải ($I^2 R_{\\text{on}}$); tổn hao chuyển mạch tỷ lệ thuận với $f_c$.",
        ),
        (
            90,
            "Hiệu suất & phép đo nghịch lưu",
            "Hay ra",
            3,
            None,
            "Để đo và tính chính xác hiệu suất $\\eta = P_{\\text{ac,out}} / P_{\\text{dc,in}}$ của một bộ nghịch lưu trong thực tế (khi tải có $\\cos\\varphi < 1$ hoặc sóng hài), cần thực hiện phép đo nào?",
            [
                "Đo $V_{dc}, I_{dc}$ trung bình tại ngõ vào ($P_{\\text{dc}} = V_{dc}I_{dc}$) và dùng wattmeter (hoặc tích phân $v_o(t)i_o(t)$) đo công suất tác dụng AC ngõ ra",
                "Chỉ cần đo $V_{\\text{rms}}$ và $I_{\\text{rms}}$ đầu ra rồi nhân lại thành $P_{\\text{ac}} = V_{\\text{rms}} I_{\\text{rms}}$",
                "Chỉ cần đo điện áp đỉnh $\\hat{V}_o$ chia cho $V_{dc}$ là ra hiệu suất",
                "Đo nhiệt độ tản nhiệt của MOSFET để suy trực tiếp ra hiệu suất mà không cần đo dòng điện",
            ],
            "Với tải AC có cảm kháng và méo hài, tích $V_{\\text{rms}} I_{\\text{rms}}$ là công suất biểu kiến $S$ chứ không phải công suất tác dụng $P_{\\text{ac}}$. Phải dùng wattmeter (hoặc máy phân tích công suất lấy trung bình $v_o(t)i_o(t)$) để đo đúng $P_{\\text{ac}}$.",
            "Đo $P_{\\text{ac}}$ phải dùng wattmeter / $\\frac{1}{T}\\int v(t)i(t)dt$, tuyệt đối không lấy $V_{\\text{rms}}I_{\\text{rms}}$ thay cho $P$!",
        ),
        (
            91,
            "So sánh VSI và CSI",
            "Hay ra",
            3,
            None,
            "Điểm khác biệt cốt lõi giữa nghịch lưu nguồn dòng (CSI) và nghịch lưu nguồn áp (VSI) về nguồn DC vào và phần tử tích trữ năng lượng là gì?",
            [
                "VSI dùng nguồn áp cứng với tụ DC-link lớn mắc song song; CSI dùng nguồn dòng cứng với cuộn cảm lớn mắc nối tiếp ở đầu vào",
                "VSI dùng cuộn cảm lớn mắc nối tiếp ở đầu vào; CSI dùng tụ DC-link mắc song song",
                "Cả VSI và CSI đều chỉ dùng tụ điện song song ở phía DC, chỉ khác nhau ở tần số $f_c$",
                "CSI tạo điện áp ra dạng xung chữ nhật cứng còn VSI tạo dòng điện ra dạng xung chữ nhật cứng",
            ],
            "VSI (Voltage Source Inverter) có tụ DC-link lớn giữ áp $V_{dc}$ không đổi, tạo điện áp xung đầu ra. CSI (Current Source Inverter) có cuộn cảm DC lớn giữ dòng $I_{dc}$ không đổi, tạo dòng xung đầu ra và khóa phải chịu được áp ngược.",
            "VSI = tụ lớn song song (nguồn áp cứng); CSI = cuộn cảm lớn nối tiếp (nguồn dòng cứng).",
        ),
        (
            92,
            "So sánh nghịch lưu 1 pha và 3 pha",
            "Đã ra",
            3,
            None,
            "So sánh đặc điểm và ứng dụng điển hình giữa nghịch lưu một pha và nghịch lưu ba pha:",
            [
                "1 pha dùng cho công suất nhỏ–trung bình (UPS dân dụng, PV gia đình); 3 pha tạo hệ áp dây đối xứng lệch $120^\\circ$, tự triệt tiêu hài bội 3, dùng cho động cơ và lưới công nghiệp công suất lớn",
                "Nghịch lưu 1 pha luôn có hiệu suất cao hơn và triệt tiêu hài bậc 3 tốt hơn nghịch lưu 3 pha",
                "Nghịch lưu 3 pha chỉ dùng cho tải thuần trở dưới $100\\text{ W}$",
                "Nghịch lưu 1 pha bắt buộc dùng 6 khóa bán dẫn còn 3 pha chỉ dùng 4 khóa",
            ],
            "Nghịch lưu 1 pha (4 khóa cầu H) phù hợp tải dân dụng/UPS nhỏ, nhưng công suất tức thời trên DC-link đập mạch tần số $2f_1$. Nghịch lưu 3 pha (6 khóa) cho công suất tức thời cân bằng không đổi, tự khử hài bội 3, dùng cho biến tần động cơ và PV công nghiệp.",
            "3 pha: áp đối xứng $120^\\circ$, tự khử hài bội 3, công suất lớn (động cơ/công nghiệp).",
        ),
        (
            93,
            "Ứng dụng PV nối lưới",
            "Hay ra",
            3,
            None,
            "Trong hệ thống điện mặt trời (PV) nối lưới, bộ nghịch lưu đảm nhiệm vai trò gì và phải đáp ứng yêu cầu đồng bộ cơ bản nào?",
            [
                "Chuyển đổi DC từ dàn PV thành AC sin hòa lưới; phải đồng bộ pha, tần số và biên độ với điện áp lưới (qua PLL), $\\text{THD}_i$ thấp và có bảo vệ chống phát độc lập (anti-islanding)",
                "Chỉ hạ áp DC từ dàn pin xuống $12\\text{ V}$ để sạc trực tiếp vào lưới xoay chiều",
                "Tạo điện áp sóng vuông tần số tự do không cần đo điện áp hay pha của lưới điện",
                "Biến đổi điện áp AC từ lưới thành DC để cung cấp ngược lại cho tấm pin mặt trời vào ban ngày",
            ],
            "Nghịch lưu hòa lưới hoạt động như nguồn dòng điều khiển bám pha lưới nhờ vòng khóa pha (PLL) để bơm công suất tác dụng đúng hệ số công suất, giữ $\\text{THD}_i$ đạt chuẩn (thường $<5\\%$) và ngắt ngay khi mất điện lưới (anti-islanding).",
            "PV nối lưới: cần PLL đồng bộ pha–tần số–biên độ lưới + $\\text{THD}_i$ thấp + anti-islanding.",
        ),
        (
            94,
            "Ứng dụng truyền động động cơ AC",
            "Hay ra",
            3,
            None,
            "Nghịch lưu điều chỉnh tốc độ động cơ xoay chiều ba pha bằng cách nào và thường phối hợp giữ tỷ số nào để bảo toàn từ thông?",
            [
                "Thay đổi tần số cơ bản $f_1$ (vì $n_s = 120f_1/p$) kết hợp điều chỉnh biên độ $V_1$ theo quy luật $V_1/f_1 = \\text{hằng số}$",
                "Giữ cố định $f_1 = 50\\text{ Hz}$ và chỉ thay đổi tần số sóng mang $f_c$",
                "Tăng tần số $f_1$ đồng thời giảm điện áp $V_1$ theo tỷ lệ nghịch để tăng mô-men",
                "Chỉ thay đổi thứ tự pha liên tục ở tần số cao mà không đổi $f_1$",
            ],
            "Tốc độ đồng bộ động cơ AC tỷ lệ thuận với tần số: $n_s = \\frac{120 f_1}{p}$. Vì từ thông khe hở không khí tỷ lệ với $V_1/f_1$, khi giảm $f_1$ để giảm tốc độ phải giảm $V_1$ tương ứng (giữ $V_1/f_1$ không đổi) tránh bão hòa lõi thép.",
            "Điều khiển tốc độ động cơ AC: thay đổi $f_1$ kèm giữ tỷ số $V_1/f_1 = \\text{const}$.",
        ),
        (
            95,
            "Chỉnh áp bằng M vs Vdc",
            "Hay ra",
            2,
            None,
            "Khi cần điều chỉnh điện áp đầu ra AC của nghịch lưu SinPWM, so sánh giữa việc thay đổi chỉ số điều biên $M$ và thay đổi điện áp $V_{dc}$ thì nhận xét nào đúng?",
            [
                "Chỉnh bằng $M$ nhanh và linh hoạt bằng phần mềm nhưng giảm $M$ quá thấp làm tăng $\\text{THD}_u$; chỉnh bằng $V_{dc}$ giữ $M \\approx 1$ nên $\\text{THD}$ tối ưu nhưng cần thêm tầng DC–DC phía trước",
                "Chỉnh bằng $M$ luôn cho $\\text{THD}_u$ thấp hơn ở mọi mức điện áp từ $0$ đến cực đại",
                "Chỉnh bằng $V_{dc}$ không cần bất kỳ bộ biến đổi DC–DC hay tầng điều chỉnh áp DC nào phía trước",
                "Thay đổi $M$ làm thay đổi tần số cơ bản $f_1$, còn thay đổi $V_{dc}$ chỉ làm đổi pha",
            ],
            "Thay đổi $M$ không tốn phần cứng nhưng khi $M$ nhỏ (xung hẹp) tỷ trọng hài chuyển mạch cao làm $\\text{THD}_u$ xấu đi. Giữ $M$ gần $0.8\\text{–}1.0$ và điều chỉnh $V_{dc}$ bằng tầng tiền xử lý cho dạng sóng sạch nhất nhưng tăng chi phí và khối lượng.",
            "Chỉnh $M$: nhanh nhưng $M$ nhỏ $\\implies \\text{THD}$ tăng; chỉnh $V_{dc}$: $\\text{THD}$ đẹp nhưng tốn tầng công suất.",
        ),
        (
            96,
            "Phân tích xung từ giao điểm",
            "Hay ra",
            2,
            "sch-sinpwm-1ph",
            "Trên giản đồ giao điểm giữa sóng sin tham chiếu $v_{\\text{ref}}$ và sóng mang tam giác $v_{\\text{tri}}$ của một nhánh cầu (quy ước $S_{\\text{trên}}$ ON khi $v_{\\text{ref}} > v_{\\text{tri}}$), các khoảng dẫn của khóa được xác định ra sao?",
            [
                "Tại mỗi giao điểm $v_{\\text{ref}} = v_{\\text{tri}}$ xảy ra chuyển trạng thái; đoạn $v_{\\text{ref}} > v_{\\text{tri}}$ khóa trên ON (khóa dưới OFF), đoạn $v_{\\text{ref}} < v_{\\text{tri}}$ khóa dưới ON (khóa trên OFF)",
                "Khóa trên luôn ON trong suốt nửa chu kỳ dương của $v_{\\text{ref}}$ bất kể $v_{\\text{tri}}$",
                "Tại mỗi giao điểm $v_{\\text{ref}} = v_{\\text{tri}}$ cả hai khóa cùng bật đồng thời trong nửa chu kỳ tam giác",
                "Khóa trên chỉ ON khi $v_{\\text{ref}}$ đạt cực trị dương còn khóa dưới ON phần thời gian còn lại",
            ],
            "Bộ so sánh PWM đưa $v_{\\text{ref}}$ vào cực (+) và $v_{\\text{tri}}$ vào cực (-): khi $v_{\\text{ref}} > v_{\\text{tri}}$, ngõ ra mức cao kích khóa trên ON và khóa dưới OFF (bổ sung). Giao điểm chính là các cạnh lên/xuống của xung điều khiển.",
            "$v_{\\text{ref}} > v_{\\text{tri}}$ → khóa trên ON; $v_{\\text{ref}} < v_{\\text{tri}}$ → khóa dưới ON.",
        ),
        (
            97,
            "Đo kiểm oscilloscope an toàn",
            "Rất hay ra",
            3,
            None,
            "Khi dùng máy hiện sóng (oscilloscope) để quan sát điện áp tải $v_{AB}$ hoặc xung cổng khóa trên của cầu H nối lưới/nguồn đất chung, thao tác nào đảm bảo an toàn?",
            [
                "Dùng probe vi sai cao áp (differential probe) hoặc đo 2 kênh CH1 − CH2 với kẹp mass chung tại cực âm DC-link (không kẹp dây mass probe thường vào điểm $A$ hay $B$)",
                "Kẹp trực tiếp dây mass (GND) của probe thường kênh 1 vào điểm $B$ và đầu dò vào điểm $A$",
                "Nối đất điểm giữa $A$ của nhánh cầu H để làm chuẩn đo cho toàn bộ mạch",
                "Ngắt tất cả diode song song ngược trước khi kẹp đầu dò vào tải",
            ],
            "Vỏ kim loại/kẹp mass các probe thường trên oscilloscope nối thông nhau và nối đất bảo vệ PE. Nếu kẹp mass vào điểm chuyển mạch $A$ hoặc $B$ sẽ gây ngắn mạch nguồn DC qua dây mass probe làm cháy mạch/hỏng máy đo. Phải dùng probe vi sai, máy đo cách ly hoặc phép trừ Math (CH1 − CH2).",
            "Tuyệt đối KHÔNG kẹp GND probe thường vào điểm $A/B$ cầu H! Dùng probe vi sai hoặc Math CH1−CH2.",
        ),
        (
            98,
            "Ngắn mạch nhánh cầu H",
            "Hay ra",
            2,
            "sch-hbridge-1ph",
            "Điều gì xảy ra nếu ta đặt lệnh đóng đồng thời hai khóa trên cùng một nhánh của cầu H (ví dụ $S_1$ và $S_2$ cùng ON)?",
            [
                "Thanh cái nguồn $V_{dc}$ và tụ DC-link bị nối tắt trực tiếp qua hai khóa (shoot-through), sinh dòng ngắn mạch cực lớn phá hỏng khóa",
                "Điện áp trên tải $v_{AB}$ tăng lên gấp đôi thành $+2V_{dc}$",
                "Tải tự động chuyển sang trạng thái hồi tiếp năng lượng êm ái (zero state)",
                "Nghịch lưu chuyển từ chế độ nguồn áp VSI sang chế độ nguồn dòng CSI",
            ],
            "Hai khóa cùng nhánh mắc nối tiếp nhau giữa cực dương ($+V_{dc}$) và cực âm ($0$) của nguồn DC. Đóng cả hai cùng lúc tạo đường ngắn mạch trực tiếp qua nội trở rất nhỏ của khóa và tụ DC-link, gây quá dòng phá hủy ngay lập tức.",
            "Cùng nhánh: $(S_1, S_2)$ hay $(S_3, S_4)$ không bao giờ được ON cùng lúc!",
        ),
        (
            99,
            "Hệ quả hài đối với tải",
            "Hay ra",
            3,
            None,
            "Sự tồn tại của các thành phần hài điện áp/dòng bậc cao gây ra những hệ quả tiêu cực nào đối với tải (đặc biệt là động cơ AC) và hệ thống?",
            [
                "Tăng tổn hao đồng và tổn hao sắt gây phát nhiệt quá mức, tạo mô-men đập mạch/rung ồn trên động cơ và phát sinh nhiễu điện từ (EMI)",
                "Giảm tổn hao đồng trong dây quấn stator nhờ hiệu ứng bề mặt ở tần số cao",
                "Tăng mô-men hữu ích trung bình và kéo dài tuổi thọ cách điện của cuộn dây",
                "Tự động triệt tiêu dòng phản kháng và nâng hệ số công suất lên $1$",
            ],
            "Hài bậc cao làm tăng $I_{\\text{rms}}$ (tăng tổn hao $I^2 R$ và hiệu ứng bề mặt), tăng tổn hao từ trễ/dòng xoáy trong lõi thép gây nóng máy, tạo mô-men đập mạch (hài bậc 5 quay ngược, bậc 7 quay thuận sinh đập mạch bậc 6) gây rung ồn và bức xạ nhiễu EMI.",
            "Tác hại hài: Nóng máy (tổn hao đồng + sắt) – Mô-men đập mạch/rung ồn – Nhiễu EMI.",
        ),
        (
            100,
            "Sai khác dạng sóng thực tế vs lý tưởng",
            "Rất hay ra",
            3,
            None,
            "Những nguyên nhân chủ yếu nào làm dạng sóng điện áp nghịch lưu đo được trên mạch thực tế sai khác so với mô hình lý tưởng?",
            [
                "Chèn dead-time, sụt áp thuận trên khóa/diode thực, gợn điện áp trên tụ DC-link và dao động vọt áp (ringing) do điện cảm/điện dung ký sinh",
                "Chỉ do sai số của đồng hồ vạn năng khi đo tần số cao hơn $50\\text{ Hz}$",
                "Do tải thuần trở $R$ biến thiên tuyến tính theo điện áp tức thời",
                "Do sóng mang tam giác trên mạch thực luôn biến thành sóng sin",
            ],
            "Trên mạch thực: (1) dead-time làm hụt/lệch độ rộng xung; (2) sụt áp dẫn $V_{CE(\\text{sat})}, I R_{\\text{on}}, V_F$ giảm đỉnh xung; (3) tụ DC-link có gợn (đặc biệt gợn $2f_1$ ở mạch 1 pha) làm đỉnh xung không phẳng; (4) ký sinh $L_{\\text{stray}}, C_{\\text{oss}}$ tạo vọt áp và ringing tại mỗi cạnh chuyển mạch.",
            "4 nguyên nhân sóng thực khác lý tưởng: Dead-time – Sụt áp khóa/diode – Gợn DC-link – Ký sinh gây ringing.",
        ),
    ]

    rng = random.Random(202102)
    questions = []
    for item in raw:
        num, subtopic, freq, day, fig, prompt, opts_raw, expl, tip = item
        correct_text = opts_raw[0]
        opts = list(opts_raw)
        rng.shuffle(opts)
        correct_idx = opts.index(correct_text)
        q = {
            "id": f"dcac-th-{num:03d}",
            "syllabusCode": f"[{num:03d}]",
            "chapter": "DC-AC",
            "subtopic": subtopic,
            "kind": "theory",
            "frequency": freq,
            "roadmapDay": day,
            "source": "Đề cương EE2021 – Lý thuyết Ch.2",
            "prompt": prompt,
            "options": opts,
            "correctIndex": correct_idx,
            "explanation": expl,
            "tip": tip,
        }
        if fig:
            q["figureId"] = fig
        questions.append(q)
    return questions


def fmt(val, dec=2):
    return f"{val:.{dec}f}"


def fmt_clean(val):
    if abs(val - round(val)) < 1e-9:
        return str(int(round(val)))
    s = f"{val:.2f}".rstrip("0").rstrip(".")
    return s


def build_exercise_questions():
    questions = []

    # 1. Exercises 051-060: 1-ph H-bridge square-wave bipolar
    sq_cases = [
        (51, 220, 50, 8, 15, "Rất hay ra"),
        (52, 300, 60, 12, 20, "Hay ra"),
        (53, 180, 50, 6, 10, "Hay ra"),
        (54, 280, 40, 10, 18, "Đã ra"),
        (55, 240, 60, 15, 12, "Hay ra"),
        (56, 360, 50, 20, 25, "Đã ra"),
        (57, 200, 50, 5, 8, "Hay ra"),
        (58, 320, 60, 16, 20, "Đã ra"),
        (59, 250, 45, 9, 14, "Đã ra"),
        (60, 400, 50, 25, 30, "Hay ra"),
    ]
    for num, Vdc, f1, R, L_mH, freq in sq_cases:
        L = L_mH * 1e-3
        w1 = 2 * math.pi * f1
        X1 = w1 * L
        Vrms = float(Vdc)
        V1_rms = (2 * math.sqrt(2) / math.pi) * Vdc
        Z1 = math.hypot(R, X1)
        I1 = V1_rms / Z1

        V3_rms = V1_rms / 3.0
        Z3 = math.hypot(R, 3 * X1)
        I3 = V3_rms / Z3

        V5_rms = V1_rms / 5.0
        Z5 = math.hypot(R, 5 * X1)
        I5 = V5_rms / Z5

        # Wrong variants for distractors
        # Mistake A: forget RMS sqrt(2), use peak 4*Vdc/pi as V1_rms
        V1_peak = (4.0 / math.pi) * Vdc
        I1_w1 = V1_peak / Z1
        I3_w1 = (V1_peak / 3.0) / Z3
        I5_w1 = (V1_peak / 5.0) / Z5

        # Mistake B: forget harmonic factor n in Z_n (use Z1 for I3, I5)
        I3_w2 = V3_rms / Z1
        I5_w2 = V5_rms / Z1

        # Mistake C: use half-bridge V1_rms = sqrt(2)*Vdc/pi and Vrms = Vdc/2
        V1_hb = V1_rms / 2.0
        I1_w3 = V1_hb / Z1
        I3_w3 = (V1_hb / 3.0) / Z3
        I5_w3 = (V1_hb / 5.0) / Z5

        correct_str = (
            f"Mức $\\pm {Vdc}\\text{{ V}}$; $V_{{\\text{{rms}}}} = {fmt(Vrms)}\\text{{ V}}$; "
            f"$V_{{1,\\text{{rms}}}} = {fmt(V1_rms)}\\text{{ V}}$; "
            f"$I_{{1,\\text{{rms}}}} = {fmt(I1)}\\text{{ A}}$; "
            f"$I_{{3,\\text{{rms}}}} = {fmt(I3)}\\text{{ A}}$; "
            f"$I_{{5,\\text{{rms}}}} = {fmt(I5)}\\text{{ A}}$"
        )
        d1 = (
            f"Mức $\\pm {Vdc}\\text{{ V}}$; $V_{{\\text{{rms}}}} = {fmt(Vrms)}\\text{{ V}}$; "
            f"$V_{{1,\\text{{rms}}}} = {fmt(V1_peak)}\\text{{ V}}$; "
            f"$I_{{1,\\text{{rms}}}} = {fmt(I1_w1)}\\text{{ A}}$; "
            f"$I_{{3,\\text{{rms}}}} = {fmt(I3_w1)}\\text{{ A}}$; "
            f"$I_{{5,\\text{{rms}}}} = {fmt(I5_w1)}\\text{{ A}}$"
        )
        d2 = (
            f"Mức $\\pm {Vdc}\\text{{ V}}$; $V_{{\\text{{rms}}}} = {fmt(Vrms)}\\text{{ V}}$; "
            f"$V_{{1,\\text{{rms}}}} = {fmt(V1_rms)}\\text{{ V}}$; "
            f"$I_{{1,\\text{{rms}}}} = {fmt(I1)}\\text{{ A}}$; "
            f"$I_{{3,\\text{{rms}}}} = {fmt(I3_w2)}\\text{{ A}}$; "
            f"$I_{{5,\\text{{rms}}}} = {fmt(I5_w2)}\\text{{ A}}$"
        )
        d3 = (
            f"Mức $\\pm {Vdc//2}\\text{{ V}}$; $V_{{\\text{{rms}}}} = {fmt(Vrms/2)}\\text{{ V}}$; "
            f"$V_{{1,\\text{{rms}}}} = {fmt(V1_hb)}\\text{{ V}}$; "
            f"$I_{{1,\\text{{rms}}}} = {fmt(I1_w3)}\\text{{ A}}$; "
            f"$I_{{3,\\text{{rms}}}} = {fmt(I3_w3)}\\text{{ A}}$; "
            f"$I_{{5,\\text{{rms}}}} = {fmt(I5_w3)}\\text{{ A}}$"
        )

        opts = [correct_str, d1, d2, d3]
        rng = random.Random(1000 + num)
        rng.shuffle(opts)
        correct_idx = opts.index(correct_str)

        prompt = (
            f"Cầu H một pha điều khiển sóng vuông bipolar: $V_{{dc}} = {Vdc}\\text{{ V}}$, "
            f"$f_1 = {f1}\\text{{ Hz}}$, tải nối tiếp $R = {R}\\ \\Omega$, $L = {L_mH}\\text{{ mH}}$. "
            f"Xác định mức điện áp đầu ra, trị hiệu dụng điện áp, thành phần cơ bản RMS ($V_{{1,\\text{{rms}}}}$), "
            f"dòng cơ bản RMS ($I_{{1,\\text{{rms}}}}$) và độ lớn dòng các hài bậc 3, bậc 5 ($I_{{3,\\text{{rms}}}}, I_{{5,\\text{{rms}}}}$)."
        )
        expl = (
            f"- Mức điện áp đầu ra cầu H sóng vuông bipolar: $\\pm V_{{dc}} = \\pm {Vdc}\\text{{ V}}$.\n"
            f"- Trị hiệu dụng toàn phần: $V_{{\\text{{rms}}}} = V_{{dc}} = {fmt(Vrms)}\\text{{ V}}$.\n"
            f"- Thành phần cơ bản RMS: $V_{{1,\\text{{rms}}}} = \\dfrac{{2\\sqrt{{2}}}}{{\\pi}} V_{{dc}} = \\dfrac{{2\\sqrt{{2}}}}{{\\pi}} \\times {Vdc} = {fmt(V1_rms)}\\text{{ V}}$.\n"
            f"- Cảm kháng cơ bản: $X_{{L1}} = 2\\pi f_1 L = 2\\pi \\times {f1} \\times {L_mH}\\times 10^{{-3}} = {fmt(X1, 4)}\\ \\Omega$.\n"
            f"- Tại $n=1$: $|Z_1| = \\sqrt{{{R}^2 + {fmt(X1,4)}^2}} = {fmt(Z1, 4)}\\ \\Omega \\implies I_{{1,\\text{{rms}}}} = \\dfrac{{{fmt(V1_rms)}}}{{{fmt(Z1,4)}}} = {fmt(I1)}\\text{{ A}}$.\n"
            f"- Tại $n=3$: $V_{{3,\\text{{rms}}}} = \\dfrac{{V_{{1,\\text{{rms}}}}}}{{3}} = {fmt(V3_rms)}\\text{{ V}}$, $|Z_3| = \\sqrt{{{R}^2 + (3\\times {fmt(X1,4)})^2}} = {fmt(Z3, 4)}\\ \\Omega \\implies I_{{3,\\text{{rms}}}} = {fmt(I3)}\\text{{ A}}$.\n"
            f"- Tại $n=5$: $V_{{5,\\text{{rms}}}} = \\dfrac{{V_{{1,\\text{{rms}}}}}}{{5}} = {fmt(V5_rms)}\\text{{ V}}$, $|Z_5| = \\sqrt{{{R}^2 + (5\\times {fmt(X1,4)})^2}} = {fmt(Z5, 4)}\\ \\Omega \\implies I_{{5,\\text{{rms}}}} = {fmt(I5)}\\text{{ A}}$."
        )
        tip = "Sóng vuông cầu H: $V_{\\text{rms}}=V_{dc}$, $V_{1,\\text{rms}}=\\frac{2\\sqrt{2}}{\\pi}V_{dc}\\approx 0.9003V_{dc}$; nhớ nhân $n$ vào $X_{Ln}=n\\omega_1 L$ khi tính $I_3, I_5$!"
        q = {
            "id": f"dcac-ex-{num:03d}",
            "syllabusCode": f"BT-{num:03d}",
            "chapter": "DC-AC",
            "subtopic": "Cầu H 1 pha sóng vuông bipolar",
            "kind": "exercise",
            "frequency": freq,
            "roadmapDay": 2,
            "source": "Đề cương EE2021 – Bài tập Ch.2",
            "prompt": prompt,
            "options": opts,
            "correctIndex": correct_idx,
            "explanation": expl,
            "tip": tip,
        }
        if num in (51, 53, 57):
            q["figureId"] = "sch-hbridge-1ph"
        questions.append(q)

    # 2. Exercises 061-070: 1-ph H-bridge SinPWM linear
    sin1_cases = [
        (61, 300, 0.65, 50, 2.0, 2, 12, "Rất hay ra"),
        (62, 400, 0.72, 60, 3.0, 4, 15, "Hay ra"),
        (63, 250, 0.80, 40, 1.5, 5, 8, "Hay ra"),
        (64, 360, 0.55, 50, 2.5, 3, 10, "Đã ra"),
        (65, 280, 0.90, 60, 4.0, 6, 20, "Hay ra"),
        (66, 420, 0.60, 50, 5.0, 7, 12, "Đã ra"),
        (67, 220, 0.70, 45, 1.8, 4, 6, "Đã ra"),
        (68, 340, 0.45, 60, 3.6, 8, 18, "Đã ra"),
        (69, 500, 0.50, 50, 4.5, 10, 25, "Hay ra"),
        (70, 320, 0.85, 40, 2.2, 3, 14, "Hay ra"),
    ]
    for num, Vdc, M, f1, fc_kHz, R, L_mH, freq in sin1_cases:
        fc = fc_kHz * 1000.0
        mf = fc / f1
        L = L_mH * 1e-3
        X1 = 2 * math.pi * f1 * L
        Z1 = math.hypot(R, X1)
        V1_rms = M * Vdc / math.sqrt(2)
        I1_rms = V1_rms / Z1
        phi_deg = math.degrees(math.atan2(X1, R))

        # Mistake A: half-bridge formula M*Vdc/(2*sqrt(2))
        V1_hb = M * Vdc / (2 * math.sqrt(2))
        I1_hb = V1_hb / Z1
        # Mistake B: peak M*Vdc instead of RMS
        V1_pk = M * Vdc
        I1_pk = V1_pk / Z1
        # Mistake C: wrong phi = atan(R/X1), plus using |Z1| = R + X1
        Z1_add = R + X1
        I1_add = V1_rms / Z1_add
        phi_inv = 90.0 - phi_deg

        mf_str = fmt_clean(mf)
        correct_str = (
            f"$V_{{1,\\text{{rms}}}} = {fmt(V1_rms)}\\text{{ V}}$; "
            f"$I_{{1,\\text{{rms}}}} = {fmt(I1_rms)}\\text{{ A}}$; "
            f"$\\varphi_1 = {fmt(phi_deg)}^\\circ$; "
            f"$m_f = {mf_str}$"
        )
        d1 = (
            f"$V_{{1,\\text{{rms}}}} = {fmt(V1_hb)}\\text{{ V}}$; "
            f"$I_{{1,\\text{{rms}}}} = {fmt(I1_hb)}\\text{{ A}}$; "
            f"$\\varphi_1 = {fmt(phi_deg)}^\\circ$; "
            f"$m_f = {mf_str}$"
        )
        d2 = (
            f"$V_{{1,\\text{{rms}}}} = {fmt(V1_pk)}\\text{{ V}}$; "
            f"$I_{{1,\\text{{rms}}}} = {fmt(I1_pk)}\\text{{ A}}$; "
            f"$\\varphi_1 = {fmt(phi_deg)}^\\circ$; "
            f"$m_f = {mf_str}$"
        )
        d3 = (
            f"$V_{{1,\\text{{rms}}}} = {fmt(V1_rms)}\\text{{ V}}$; "
            f"$I_{{1,\\text{{rms}}}} = {fmt(I1_add)}\\text{{ A}}$; "
            f"$\\varphi_1 = {fmt(phi_inv)}^\\circ$; "
            f"$m_f = {fmt_clean(f1 / fc)}$"
        )

        opts = [correct_str, d1, d2, d3]
        rng = random.Random(1000 + num)
        rng.shuffle(opts)
        correct_idx = opts.index(correct_str)

        prompt = (
            f"Cầu H một pha SinPWM tuyến tính: $V_{{dc}} = {Vdc}\\text{{ V}}$, $M = {M}$, "
            f"$f_1 = {f1}\\text{{ Hz}}$, $f_c = {fc_kHz}\\text{{ kHz}}$, tải $R = {R}\\ \\Omega$ và $L = {L_mH}\\text{{ mH}}$. "
            f"Tính điện áp cơ bản RMS theo quy ước cầu H bipolar, dòng cơ bản RMS, góc lệch pha $\\varphi_1$ và tỷ số $m_f$."
        )
        expl = (
            f"- Tỷ số điều chế tần số: $m_f = \\dfrac{{f_c}}{{f_1}} = \\dfrac{{{int(fc)}}}{{{f1}}} = {mf_str}$.\n"
            f"- Điện áp cơ bản RMS (cầu H tuyến tính $M = {M} \\le 1$): $V_{{1,\\text{{rms}}}} = \\dfrac{{M V_{{dc}}}}{{\\sqrt{{2}}}} = \\dfrac{{{M} \\times {Vdc}}}{{\\sqrt{{2}}}} = {fmt(V1_rms)}\\text{{ V}}$.\n"
            f"- Cảm kháng & tổng trở tải tại $f_1 = {f1}\\text{{ Hz}}$: $X_{{L1}} = 2\\pi \\times {f1} \\times {L_mH}\\times 10^{{-3}} = {fmt(X1, 4)}\\ \\Omega$, $|Z_1| = \\sqrt{{{R}^2 + {fmt(X1,4)}^2}} = {fmt(Z1, 4)}\\ \\Omega$.\n"
            f"- Dòng cơ bản RMS: $I_{{1,\\text{{rms}}}} = \\dfrac{{V_{{1,\\text{{rms}}}}}}{{|Z_1|}} = \\dfrac{{{fmt(V1_rms)}}}{{{fmt(Z1,4)}}} = {fmt(I1_rms)}\\text{{ A}}$.\n"
            f"- Góc lệch pha (dòng trễ sau áp): $\\varphi_1 = \\arctan\\left(\\dfrac{{X_{{L1}}}}{{R}}\\right) = \\arctan\\left(\\dfrac{{{fmt(X1,4)}}}{{{R}}}\\right) = {fmt(phi_deg)}^\\circ$."
        )
        tip = "Cầu H 1 pha SinPWM ($M\\le 1$): $V_{1,\\text{rms}} = \\frac{M V_{dc}}{\\sqrt{2}}$ (nhớ $\\hat{V}_1 = M V_{dc}$); $m_f = f_c / f_1$."
        q = {
            "id": f"dcac-ex-{num:03d}",
            "syllabusCode": f"BT-{num:03d}",
            "chapter": "DC-AC",
            "subtopic": "Cầu H 1 pha SinPWM",
            "kind": "exercise",
            "frequency": freq,
            "roadmapDay": 2,
            "source": "Đề cương EE2021 – Bài tập Ch.2",
            "prompt": prompt,
            "options": opts,
            "correctIndex": correct_idx,
            "explanation": expl,
            "tip": tip,
        }
        if num == 61:
            q["figureId"] = "svg-sinpwm-1ph-061"
        elif num in (62, 65, 69):
            q["figureId"] = "sch-sinpwm-1ph"
        questions.append(q)

    # 3. Exercises 071-080: 1-ph fundamental RL load
    rl_cases = [
        (71, 230, 50, 3.0, 12, "Rất hay ra"),
        (72, 180, 60, 4.0, 8, "Hay ra"),
        (73, 260, 50, 5.0, 20, "Hay ra"),
        (74, 210, 40, 2.5, 15, "Đã ra"),
        (75, 320, 60, 6.0, 10, "Hay ra"),
        (76, 150, 50, 1.8, 7, "Đã ra"),
        (77, 280, 45, 4.5, 18, "Đã ra"),
        (78, 240, 55, 3.2, 9, "Đã ra"),
        (79, 350, 50, 7.0, 22, "Hay ra"),
        (80, 200, 60, 2.0, 14, "Hay ra"),
    ]
    for num, V1_rms, f1, R, L_mH, freq in rl_cases:
        L = L_mH * 1e-3
        X1 = 2 * math.pi * f1 * L
        Z1 = math.hypot(R, X1)
        phi_deg = math.degrees(math.atan2(X1, R))
        I1 = V1_rms / Z1
        cosphi = R / Z1
        P1 = V1_rms * I1 * cosphi

        # Mistake A: forget cos(phi1) in P1 (apparent power S1)
        P1_app = V1_rms * I1
        # Mistake B: Z1 = R + X1
        Z1_add = R + X1
        I1_add = V1_rms / Z1_add
        cosphi_add = R / Z1_add
        P1_add = (I1_add ** 2) * R
        # Mistake C: swap R and X1 in phi and cos(phi) (use sin(phi))
        phi_inv = 90.0 - phi_deg
        sinphi = X1 / Z1
        P1_sin = V1_rms * I1 * sinphi

        R_str = fmt_clean(R)
        correct_str = (
            f"$|Z_1| = {fmt(Z1)}\\ \\Omega$; $\\varphi_1 = {fmt(phi_deg)}^\\circ$; "
            f"$I_{{1,\\text{{rms}}}} = {fmt(I1)}\\text{{ A}}$; "
            f"$P_1 = {fmt(P1)}\\text{{ W}}$; $\\cos\\varphi_1 = {fmt(cosphi, 4)}$"
        )
        d1 = (
            f"$|Z_1| = {fmt(Z1)}\\ \\Omega$; $\\varphi_1 = {fmt(phi_deg)}^\\circ$; "
            f"$I_{{1,\\text{{rms}}}} = {fmt(I1)}\\text{{ A}}$; "
            f"$P_1 = {fmt(P1_app)}\\text{{ W}}$; $\\cos\\varphi_1 = {fmt(cosphi, 4)}$"
        )
        d2 = (
            f"$|Z_1| = {fmt(Z1_add)}\\ \\Omega$; $\\varphi_1 = {fmt(phi_deg)}^\\circ$; "
            f"$I_{{1,\\text{{rms}}}} = {fmt(I1_add)}\\text{{ A}}$; "
            f"$P_1 = {fmt(P1_add)}\\text{{ W}}$; $\\cos\\varphi_1 = {fmt(cosphi_add, 4)}$"
        )
        d3 = (
            f"$|Z_1| = {fmt(Z1)}\\ \\Omega$; $\\varphi_1 = {fmt(phi_inv)}^\\circ$; "
            f"$I_{{1,\\text{{rms}}}} = {fmt(I1)}\\text{{ A}}$; "
            f"$P_1 = {fmt(P1_sin)}\\text{{ W}}$; $\\cos\\varphi_1 = {fmt(sinphi, 4)}$"
        )

        opts = [correct_str, d1, d2, d3]
        rng = random.Random(1000 + num)
        rng.shuffle(opts)
        correct_idx = opts.index(correct_str)

        prompt = (
            f"Thành phần cơ bản của điện áp nghịch lưu một pha có trị hiệu dụng $V_{{1,\\text{{rms}}}} = {V1_rms}\\text{{ V}}$ "
            f"tại tần số $f_1 = {f1}\\text{{ Hz}}$ cấp cho tải $RL$ nối tiếp $R = {R_str}\\ \\Omega$, $L = {L_mH}\\text{{ mH}}$. "
            f"Tính tổng trở $|Z_1|$, góc lệch pha $\\varphi_1$, dòng cơ bản $I_{{1,\\text{{rms}}}}$, công suất tác dụng cơ bản $P_1$ và hệ số công suất cơ bản $\\cos\\varphi_1$."
        )
        expl = (
            f"- Cảm kháng tại $f_1 = {f1}\\text{{ Hz}}$: $X_{{L1}} = 2\\pi f_1 L = 2\\pi \\times {f1} \\times {L_mH}\\times 10^{{-3}} = {fmt(X1, 4)}\\ \\Omega$.\n"
            f"- Tổng trở cơ bản: $|Z_1| = \\sqrt{{{R_str}^2 + {fmt(X1,4)}^2}} = {fmt(Z1, 4)}\\ \\Omega \\approx {fmt(Z1)}\\ \\Omega$.\n"
            f"- Góc pha: $\\varphi_1 = \\arctan\\left(\\dfrac{{X_{{L1}}}}{{R}}\\right) = \\arctan\\left(\\dfrac{{{fmt(X1,4)}}}{{{R_str}}}\\right) = {fmt(phi_deg)}^\\circ$.\n"
            f"- Dòng cơ bản RMS: $I_{{1,\\text{{rms}}}} = \\dfrac{{{V1_rms}}}{{{fmt(Z1,4)}}} = {fmt(I1)}\\text{{ A}}$.\n"
            f"- Hệ số công suất cơ bản: $\\cos\\varphi_1 = \\dfrac{{R}}{{|Z_1|}} = \\dfrac{{{R_str}}}{{{fmt(Z1,4)}}} = {fmt(cosphi, 4)}$.\n"
            f"- Công suất tác dụng cơ bản: $P_1 = V_{{1,\\text{{rms}}}} I_{{1,\\text{{rms}}}} \\cos\\varphi_1 = I_{{1,\\text{{rms}}}}^2 R = {fmt(P1)}\\text{{ W}}$."
        )
        tip = "Kiểm tra chéo nhanh: $P_1 = V_1 I_1 \\cos\\varphi_1$ phải bằng đúng $I_1^2 R$!"
        questions.append({
            "id": f"dcac-ex-{num:03d}",
            "syllabusCode": f"BT-{num:03d}",
            "chapter": "DC-AC",
            "subtopic": "Tải RL tại tần số cơ bản",
            "kind": "exercise",
            "frequency": freq,
            "roadmapDay": 2,
            "source": "Đề cương EE2021 – Bài tập Ch.2",
            "prompt": prompt,
            "options": opts,
            "correctIndex": correct_idx,
            "explanation": expl,
            "tip": tip,
        })

    # 4. Exercises 081-090: 3-ph two-level six-step Y-isolated
    six_cases = [
        (81, 540, 50, 2.0, 12, "Rất hay ra"),
        (82, 600, 60, 3.0, 15, "Hay ra"),
        (83, 480, 40, 1.5, 10, "Hay ra"),
        (84, 700, 50, 4.0, 20, "Đã ra"),
        (85, 360, 60, 2.2, 8, "Hay ra"),
        (86, 650, 45, 5.0, 18, "Đã ra"),
        (87, 520, 50, 3.5, 14, "Đã ra"),
        (88, 420, 55, 2.8, 11, "Đã ra"),
        (89, 750, 60, 6.0, 25, "Hay ra"),
        (90, 400, 50, 1.2, 6, "Hay ra"),
    ]
    for num, Vdc, f1, R, L_mH, freq in six_cases:
        L = L_mH * 1e-3
        X1 = 2 * math.pi * f1 * L
        Z1 = math.hypot(R, X1)
        VLL1 = (math.sqrt(6) / math.pi) * Vdc
        Vph1 = (math.sqrt(2) / math.pi) * Vdc
        Iph1 = Vph1 / Z1

        pole = Vdc / 2.0
        vNO = Vdc / 6.0
        ph1 = Vdc / 3.0
        ph2 = 2.0 * Vdc / 3.0

        # Mistake A: compute Iph1 using VLL1 instead of Vph1
        Iph1_w1 = VLL1 / Z1
        # Mistake B: use 1-phase square wave formula 2*sqrt(2)/pi * Vdc for VLL1 and divide by sqrt(3)
        VLL1_w2 = (2 * math.sqrt(2) / math.pi) * Vdc
        Vph1_w2 = VLL1_w2 / math.sqrt(3)
        Iph1_w2 = Vph1_w2 / Z1
        # Mistake C: wrong phase levels (±Vdc/2 and ±Vdc/6 instead of ±Vdc/3 and ±2Vdc/3)
        R_str = fmt_clean(R)

        correct_str = (
            f"$V_{{LL1,\\text{{rms}}}} = {fmt(VLL1)}\\text{{ V}}$; "
            f"$V_{{ph1,\\text{{rms}}}} = {fmt(Vph1)}\\text{{ V}}$; "
            f"$I_{{ph1,\\text{{rms}}}} = {fmt(Iph1)}\\text{{ A}}$; "
            f"Mức áp pha: $\\pm {fmt_clean(ph1)}\\text{{ V}},\\ \\pm {fmt_clean(ph2)}\\text{{ V}}$"
        )
        d1 = (
            f"$V_{{LL1,\\text{{rms}}}} = {fmt(VLL1)}\\text{{ V}}$; "
            f"$V_{{ph1,\\text{{rms}}}} = {fmt(Vph1)}\\text{{ V}}$; "
            f"$I_{{ph1,\\text{{rms}}}} = {fmt(Iph1_w1)}\\text{{ A}}$; "
            f"Mức áp pha: $\\pm {fmt_clean(ph1)}\\text{{ V}},\\ \\pm {fmt_clean(ph2)}\\text{{ V}}$"
        )
        d2 = (
            f"$V_{{LL1,\\text{{rms}}}} = {fmt(VLL1_w2)}\\text{{ V}}$; "
            f"$V_{{ph1,\\text{{rms}}}} = {fmt(Vph1_w2)}\\text{{ V}}$; "
            f"$I_{{ph1,\\text{{rms}}}} = {fmt(Iph1_w2)}\\text{{ A}}$; "
            f"Mức áp pha: $\\pm {fmt_clean(ph1)}\\text{{ V}},\\ \\pm {fmt_clean(ph2)}\\text{{ V}}$"
        )
        d3 = (
            f"$V_{{LL1,\\text{{rms}}}} = {fmt(VLL1)}\\text{{ V}}$; "
            f"$V_{{ph1,\\text{{rms}}}} = {fmt(Vph1)}\\text{{ V}}$; "
            f"$I_{{ph1,\\text{{rms}}}} = {fmt(Iph1)}\\text{{ A}}$; "
            f"Mức áp pha: $\\pm {fmt_clean(pole)}\\text{{ V}},\\ \\pm {fmt_clean(vNO)}\\text{{ V}}$"
        )

        opts = [correct_str, d1, d2, d3]
        rng = random.Random(1000 + num)
        rng.shuffle(opts)
        correct_idx = opts.index(correct_str)

        prompt = (
            f"Nghịch lưu áp ba pha two-level six-step ($180^\\circ$), tải sao cân bằng trung tính cô lập: "
            f"$V_{{dc}} = {Vdc}\\text{{ V}}$, $f_1 = {f1}\\text{{ Hz}}$, mỗi pha $R = {R_str}\\ \\Omega$, $L = {L_mH}\\text{{ mH}}$. "
            f"Tính điện áp dây cơ bản RMS, điện áp pha cơ bản RMS, dòng pha cơ bản RMS và các mức điện áp pha trong một chu kỳ."
        )
        expl = (
            f"- Điện áp dây cơ bản RMS: $V_{{LL1,\\text{{rms}}}} = \\dfrac{{\\sqrt{{6}}}}{{\\pi}} V_{{dc}} = \\dfrac{{\\sqrt{{6}}}}{{\\pi}} \\times {Vdc} = {fmt(VLL1)}\\text{{ V}}$.\n"
            f"- Điện áp pha cơ bản RMS: $V_{{ph1,\\text{{rms}}}} = \\dfrac{{\\sqrt{{2}}}}{{\\pi}} V_{{dc}} = \\dfrac{{V_{{LL1,\\text{{rms}}}}}}{{\\sqrt{{3}}}} = {fmt(Vph1)}\\text{{ V}}$.\n"
            f"- Tổng trở mỗi pha tại $f_1 = {f1}\\text{{ Hz}}$: $X_{{L1}} = 2\\pi \\times {f1} \\times {L_mH}\\times 10^{{-3}} = {fmt(X1, 4)}\\ \\Omega$, $|Z_1| = \\sqrt{{{R_str}^2 + {fmt(X1,4)}^2}} = {fmt(Z1, 4)}\\ \\Omega$.\n"
            f"- Dòng pha cơ bản RMS: $I_{{ph1,\\text{{rms}}}} = \\dfrac{{V_{{ph1,\\text{{rms}}}}}}{{|Z_1|}} = \\dfrac{{{fmt(Vph1)}}}{{{fmt(Z1,4)}}} = {fmt(Iph1)}\\text{{ A}}$.\n"
            f"- Các mức điện áp: cực nhánh $v_{{kO}} = \\pm \\dfrac{{V_{{dc}}}}{{2}} = \\pm {fmt_clean(pole)}\\text{{ V}}$; "
            f"trung tính tải $v_{{NO}} = \\pm \\dfrac{{V_{{dc}}}}{{6}} = \\pm {fmt_clean(vNO)}\\text{{ V}}$; "
            f"điện áp pha tải $v_{{AN}}, v_{{BN}}, v_{{CN}}$ gồm 6 bước với các mức $\\pm \\dfrac{{1}}{{3}}V_{{dc}} = \\pm {fmt_clean(ph1)}\\text{{ V}}$ và $\\pm \\dfrac{{2}}{{3}}V_{{dc}} = \\pm {fmt_clean(ph2)}\\text{{ V}}$."
        )
        tip = "Six-step 3 pha: $V_{LL1}=\\frac{\\sqrt{6}}{\\pi}V_{dc}\\approx 0.7797 V_{dc}$, $V_{ph1}=\\frac{\\sqrt{2}}{\\pi}V_{dc}\\approx 0.4502 V_{dc}$; áp pha tải $Y$ cô lập có 4 mức $\\pm\\frac{1}{3}V_{dc}, \\pm\\frac{2}{3}V_{dc}$."
        q = {
            "id": f"dcac-ex-{num:03d}",
            "syllabusCode": f"BT-{num:03d}",
            "chapter": "DC-AC",
            "subtopic": "Nghịch lưu 3 pha Six-step 180°",
            "kind": "exercise",
            "frequency": freq,
            "roadmapDay": 3,
            "source": "Đề cương EE2021 – Bài tập Ch.2",
            "prompt": prompt,
            "options": opts,
            "correctIndex": correct_idx,
            "explanation": expl,
            "tip": tip,
        }
        if num in (81, 83, 89):
            q["figureId"] = "sch-sixstep-3ph"
        elif num in (82, 85):
            q["figureId"] = "sch-inv-3ph"
        questions.append(q)

    # 5. Exercises 091-100: 3-ph SinPWM Y-balanced
    sin3_cases = [
        (91, 600, 0.70, 50, 15, 1.5, 12, "Rất hay ra"),
        (92, 540, 0.80, 60, 21, 2.0, 10, "Hay ra"),
        (93, 720, 0.60, 40, 18, 3.0, 20, "Hay ra"),
        (94, 480, 0.90, 50, 24, 2.5, 14, "Đã ra"),
        (95, 650, 0.50, 60, 30, 4.0, 18, "Hay ra"),
        (96, 400, 0.75, 45, 27, 1.8, 8, "Đã ra"),
        (97, 800, 0.65, 50, 20, 5.0, 22, "Đã ra"),
        (98, 500, 0.40, 60, 36, 3.2, 16, "Đã ra"),
        (99, 680, 0.85, 55, 33, 2.2, 11, "Hay ra"),
        (100, 450, 0.55, 50, 25, 2.8, 9, "Hay ra"),
    ]
    for num, Vdc, M, f1, mf, R, L_mH, freq in sin3_cases:
        fc = mf * f1
        L = L_mH * 1e-3
        X1 = 2 * math.pi * f1 * L
        Z1 = math.hypot(R, X1)
        Vph1 = M * Vdc / (2 * math.sqrt(2))
        VLL1 = math.sqrt(3) * Vph1
        Iph1 = Vph1 / Z1
        phi_deg = math.degrees(math.atan2(X1, R))

        # Mistake A: forget factor 2 in denominator of Vph1 (use 1-ph H-bridge M*Vdc/sqrt(2))
        Vph1_w1 = M * Vdc / math.sqrt(2)
        VLL1_w1 = math.sqrt(3) * Vph1_w1
        Iph1_w1 = Vph1_w1 / Z1
        # Mistake B: compute Iph1 using VLL1 instead of Vph1
        Iph1_w2 = VLL1 / Z1
        # Mistake C: use peak M*Vdc/2 instead of RMS, and atan(R/X1)
        Vph1_pk = M * Vdc / 2.0
        VLL1_pk = math.sqrt(3) * Vph1_pk
        Iph1_pk = Vph1_pk / Z1
        phi_inv = 90.0 - phi_deg

        R_str = fmt_clean(R)
        correct_str = (
            f"$V_{{ph1,\\text{{rms}}}} = {fmt(Vph1)}\\text{{ V}}$; "
            f"$V_{{LL1,\\text{{rms}}}} = {fmt(VLL1)}\\text{{ V}}$; "
            f"$I_{{ph1,\\text{{rms}}}} = {fmt(Iph1)}\\text{{ A}}$; "
            f"$\\varphi_1 = {fmt(phi_deg)}^\\circ$; $f_c = {fc}\\text{{ Hz}}$"
        )
        d1 = (
            f"$V_{{ph1,\\text{{rms}}}} = {fmt(Vph1_w1)}\\text{{ V}}$; "
            f"$V_{{LL1,\\text{{rms}}}} = {fmt(VLL1_w1)}\\text{{ V}}$; "
            f"$I_{{ph1,\\text{{rms}}}} = {fmt(Iph1_w1)}\\text{{ A}}$; "
            f"$\\varphi_1 = {fmt(phi_deg)}^\\circ$; $f_c = {fc}\\text{{ Hz}}$"
        )
        d2 = (
            f"$V_{{ph1,\\text{{rms}}}} = {fmt(Vph1)}\\text{{ V}}$; "
            f"$V_{{LL1,\\text{{rms}}}} = {fmt(VLL1)}\\text{{ V}}$; "
            f"$I_{{ph1,\\text{{rms}}}} = {fmt(Iph1_w2)}\\text{{ A}}$; "
            f"$\\varphi_1 = {fmt(phi_deg)}^\\circ$; $f_c = {fc}\\text{{ Hz}}$"
        )
        d3 = (
            f"$V_{{ph1,\\text{{rms}}}} = {fmt(Vph1_pk)}\\text{{ V}}$; "
            f"$V_{{LL1,\\text{{rms}}}} = {fmt(VLL1_pk)}\\text{{ V}}$; "
            f"$I_{{ph1,\\text{{rms}}}} = {fmt(Iph1_pk)}\\text{{ A}}$; "
            f"$\\varphi_1 = {fmt(phi_inv)}^\\circ$; $f_c = {fc}\\text{{ Hz}}$"
        )

        opts = [correct_str, d1, d2, d3]
        rng = random.Random(1000 + num)
        rng.shuffle(opts)
        correct_idx = opts.index(correct_str)

        prompt = (
            f"Nghịch lưu áp ba pha SinPWM, tải sao cân bằng: $V_{{dc}} = {Vdc}\\text{{ V}}$, $M = {M}$, "
            f"$f_1 = {f1}\\text{{ Hz}}$, $m_f = {mf}$ (sóng mang đồng bộ), $R_{{\\text{{pha}}}} = {R_str}\\ \\Omega$, "
            f"$L_{{\\text{{pha}}}} = {L_mH}\\text{{ mH}}$. Tính điện áp pha cơ bản RMS, điện áp dây cơ bản RMS, "
            f"dòng pha cơ bản RMS, góc lệch pha $\\varphi_1$ và tần số sóng mang $f_c$."
        )
        expl = (
            f"- Tần số sóng mang: $f_c = m_f f_1 = {mf} \\times {f1} = {fc}\\text{{ Hz}}$.\n"
            f"- Điện áp pha cơ bản RMS: $V_{{ph1,\\text{{rms}}}} = \\dfrac{{M V_{{dc}}}}{{2\\sqrt{{2}}}} = \\dfrac{{{M} \\times {Vdc}}}{{2\\sqrt{{2}}}} = {fmt(Vph1)}\\text{{ V}}$.\n"
            f"- Điện áp dây cơ bản RMS: $V_{{LL1,\\text{{rms}}}} = \\sqrt{{3}}\\, V_{{ph1,\\text{{rms}}}} = \\dfrac{{\\sqrt{{3}} \\times {M} \\times {Vdc}}}{{2\\sqrt{{2}}}} = {fmt(VLL1)}\\text{{ V}}$.\n"
            f"- Cảm kháng & tổng trở mỗi pha tại $f_1 = {f1}\\text{{ Hz}}$: $X_{{L1}} = 2\\pi \\times {f1} \\times {L_mH}\\times 10^{{-3}} = {fmt(X1, 4)}\\ \\Omega$, $|Z_1| = \\sqrt{{{R_str}^2 + {fmt(X1,4)}^2}} = {fmt(Z1, 4)}\\ \\Omega$.\n"
            f"- Dòng pha cơ bản RMS: $I_{{ph1,\\text{{rms}}}} = \\dfrac{{V_{{ph1,\\text{{rms}}}}}}{{|Z_1|}} = \\dfrac{{{fmt(Vph1)}}}{{{fmt(Z1,4)}}} = {fmt(Iph1)}\\text{{ A}}$.\n"
            f"- Góc lệch pha: $\\varphi_1 = \\arctan\\left(\\dfrac{{X_{{L1}}}}{{R_{{\\text{{pha}}}}}}\\right) = {fmt(phi_deg)}^\\circ$."
        )
        tip = "3 pha SinPWM: luôn chia $2\\sqrt{2}$ cho $V_{ph1,\\text{rms}}$, nhân $\\sqrt{3}$ ra $V_{LL1,\\text{rms}}$, và chia $V_{ph1}$ (KHÔNG phải $V_{LL1}$) cho $|Z_1|$ để tìm dòng pha tải $Y$!"
        q = {
            "id": f"dcac-ex-{num:03d}",
            "syllabusCode": f"BT-{num:03d}",
            "chapter": "DC-AC",
            "subtopic": "Nghịch lưu 3 pha SinPWM",
            "kind": "exercise",
            "frequency": freq,
            "roadmapDay": 3,
            "source": "Đề cương EE2021 – Bài tập Ch.2",
            "prompt": prompt,
            "options": opts,
            "correctIndex": correct_idx,
            "explanation": expl,
            "tip": tip,
        }
        if num == 91:
            q["figureId"] = "svg-sinpwm-3ph-091"
        elif num in (92, 95, 99):
            q["figureId"] = "sch-sinpwm-3ph"
        questions.append(q)

    return questions


def validate(questions):
    assert len(questions) == 100, f"Expected 100 questions, got {len(questions)}"
    ids = [q["id"] for q in questions]
    assert len(set(ids)) == 100, "Duplicate question IDs"

    th = [q for q in questions if q["kind"] == "theory"]
    ex = [q for q in questions if q["kind"] == "exercise"]
    assert len(th) == 50, f"Expected 50 theory, got {len(th)}"
    assert len(ex) == 50, f"Expected 50 exercise, got {len(ex)}"

    dist = {0: 0, 1: 0, 2: 0, 3: 0}
    for q in questions:
        assert q["chapter"] == "DC-AC"
        assert q["roadmapDay"] in (2, 3)
        assert q["frequency"] in ("Rất hay ra", "Hay ra", "Đã ra")
        assert len(q["options"]) == 4
        assert len(set(q["options"])) == 4, f"Duplicate options in {q['id']}"
        assert q["correctIndex"] in (0, 1, 2, 3)
        dist[q["correctIndex"]] += 1
        assert q["explanation"].strip()
        assert q["tip"].strip()
        if "figureId" in q:
            assert q["figureId"] in VALID_FIGURES, f"Invalid figureId {q['figureId']}"

    print(f"Validated 100 DC-AC questions. correctIndex distribution: {dist}")


def main():
    theory = build_theory_questions()
    exercises = build_exercise_questions()
    all_q = theory + exercises
    validate(all_q)

    out_path = os.path.join(
        os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
        "src",
        "data",
        "dcacQuestions.ts",
    )
    json_str = json.dumps(all_q, ensure_ascii=False, indent=2)
    ts_content = (
        "import { Question } from '../types';\n\n"
        f"export const DCAC_QUESTIONS: Question[] = {json_str};\n"
    )
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(ts_content)
    print(f"Wrote {out_path} ({len(all_q)} questions)")


if __name__ == "__main__":
    main()
