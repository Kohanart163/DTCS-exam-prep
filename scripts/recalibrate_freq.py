import os
import re
from collections import Counter

DATA_DIR = r"C:\Users\mkhoa\.gemini\antigravity\scratch\ee2021-exam-prep\src\data"

DCDC_VERY_HIGH = {
    "Buck",
    "Buck CCM",
    "Biên CCM/DCM Buck",
    "Phương trình trạng thái Buck",
    "Dạng sóng Buck",
    "Buck hai chiều",
    "Góc phần tư",
    "Dòng tải",
    "Dòng nguồn",
    "Đánh giá dạng sóng",
    "Biên CCM/DCM",
    "Chế độ CCM",
    "Chế độ DCM",
    "Cân bằng volt–second",
    "Lựa chọn L",
    "Cuộn cảm",
    "Gợn dòng",
    "Gợn áp",
    "Lựa chọn C",
    "Tụ điện",
    "Diode tự do",
    "Khóa công suất",
    "Phân tích mạch",
    "Điều khiển PWM",
}

DCDC_HIGH = {
    "Boost",
    "Boost CCM",
    "Biên CCM/DCM Boost",
    "Dạng sóng Boost",
    "Tỷ số đóng Boost",
    "So sánh topology",
    "Hiệu suất",
    "Hệ số truyền đạt",
    "Tỷ số đóng",
    "Tải R",
    "Cân bằng điện lượng",
    "Tần số chuyển mạch",
}

DCAC_VERY_HIGH = {
    "Nghịch lưu 3 pha Six-step 180°",
    "Chuyển mạch Six-step 180°",
    "Cấu trúc nghịch lưu 3 pha",
    "Điện áp cực nhánh 3 pha",
    "Điện thế trung tính tải vNO",
    "Điện áp pha tải Y cô lập",
    "Điện áp dây Six-step",
    "Cầu H 1 pha SinPWM",
    "Bipolar SinPWM",
    "Nguyên lý SinPWM",
    "Phân tích xung từ giao điểm",
    "Chỉ số điều biên M",
    "Tỷ số tần số mf",
    "Điện áp cơ bản SinPWM 1 pha",
    "Phân tích hài Fourier",
    "Tải RL tại tần số cơ bản",
    "Công suất tác dụng tải RL",
    "Quan hệ pha tải RL",
    "Tác dụng lọc của tải cảm",
    "Cầu H một pha",
    "Trạng thái đóng cắt cầu H",
    "Đường dòng hồi tiếp cầu H",
    "Diode song song ngược",
}

DCAC_HIGH = {
    "Cầu H 1 pha sóng vuông bipolar",
    "Điều khiển sóng vuông 1 pha",
    "Nghịch lưu nửa cầu 1 pha",
    "Nghịch lưu 3 pha SinPWM",
    "SinPWM ba pha",
    "Unipolar SinPWM",
    "Phổ hài sóng vuông",
    "Hệ số công suất tổng PF vs cosφ1",
    "Hài bội ba (triplen) 3 pha",
    "Chỉnh áp bằng M vs Vdc",
    "Phân biệt f1 và fc",
    "Vùng tuyến tính SinPWM",
    "Ngắn mạch nhánh cầu H",
    "Dead-time",
    "Khóa bổ sung & shoot-through",
}


def target_freq(chapter: str, subtopic: str) -> str:
    if chapter == "DC-DC":
        if subtopic in DCDC_VERY_HIGH:
            return "Rất hay ra"
        if subtopic in DCDC_HIGH:
            return "Hay ra"
        return "Đã ra"
    else:
        if subtopic in DCAC_VERY_HIGH:
            return "Rất hay ra"
        if subtopic in DCAC_HIGH:
            return "Hay ra"
        return "Đã ra"


def recalibrate_file(filename: str, chapter: str) -> None:
    path = os.path.join(DATA_DIR, filename)
    with open(path, "r", encoding="utf-8") as f:
        lines = f.readlines()

    current_subtopic = None
    before_counts = Counter()
    after_counts = Counter()
    changed = 0

    sub_re = re.compile(r'^\s*"?subtopic"?:\s*"([^"]+)"')
    freq_re = re.compile(r'^(\s*"?frequency"?:\s*")([^"]+)(".*)$')

    out_lines = []
    for line in lines:
        sm = sub_re.match(line)
        if sm:
            current_subtopic = sm.group(1)
        fm = freq_re.match(line)
        if fm and current_subtopic is not None:
            old_freq = fm.group(2)
            new_freq = target_freq(chapter, current_subtopic)
            before_counts[old_freq] += 1
            after_counts[new_freq] += 1
            if old_freq != new_freq:
                changed += 1
                line = f"{fm.group(1)}{new_freq}{fm.group(3)}\n"
            current_subtopic = None
        out_lines.append(line)

    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.writelines(out_lines)

    print(
        f"{filename}: total={sum(after_counts.values())}, changed={changed}, "
        f"before={dict(before_counts)}, after={dict(after_counts)}"
    )


if __name__ == "__main__":
    recalibrate_file("dcdcQuestions.ts", "DC-DC")
    recalibrate_file("dcacQuestions.ts", "DC-AC")
