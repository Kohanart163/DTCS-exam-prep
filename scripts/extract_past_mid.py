"""
Extract clean circuit schematics, blank waveform grids, and official solution
waveforms for the 4 mid-era EE2021 final exams (HK172-CQ, HK182-CQ, HK192-CQ,
HK192-VHVL) into public/past-exams/<examId>/.
"""

from __future__ import annotations

from pathlib import Path
import pymupdf

SRC_DIR = Path(r"C:\Users\mkhoa\Downloads\Đề thi DTCS")
OUT_BASE = Path(r"C:\Users\mkhoa\.gemini\antigravity\scratch\ee2021-exam-prep\public\past-exams")
DPI = 200

# (exam_id, pdf_filename, page_1based, bbox(x0, y0, x1, y1), out_filename)
CROPS: list[tuple[str, str, int, tuple[float, float, float, float], str]] = [
    # === HK172-CQ ===
    ("hk172-cq", "172_EE2021_CSĐTCS_CK (ĐA).pdf", 2, (50, 430, 285, 578), "q1-circuit.png"),
    ("hk172-cq", "172_EE2021_CSĐTCS_CK.pdf", 3, (22, 228, 265, 498), "q1-grid.png"),
    ("hk172-cq", "172_EE2021_CSĐTCS_CK (ĐA).pdf", 6, (48, 86, 270, 348), "q1-ans.png"),
    ("hk172-cq", "172_EE2021_CSĐTCS_CK (ĐA).pdf", 2, (325, 430, 565, 578), "q2-circuit.png"),
    ("hk172-cq", "172_EE2021_CSĐTCS_CK.pdf", 3, (282, 232, 550, 478), "q2-grid.png"),
    ("hk172-cq", "172_EE2021_CSĐTCS_CK (ĐA).pdf", 6, (300, 86, 560, 305), "q2-ans.png"),
    ("hk172-cq", "172_EE2021_CSĐTCS_CK (ĐA).pdf", 4, (65, 465, 285, 635), "q34-circuit.png"),
    ("hk172-cq", "172_EE2021_CSĐTCS_CK.pdf", 4, (10, 55, 260, 298), "q3-grid.png"),
    ("hk172-cq", "172_EE2021_CSĐTCS_CK (ĐA).pdf", 6, (15, 326, 295, 622), "q3-ans.png"),
    ("hk172-cq", "172_EE2021_CSĐTCS_CK.pdf", 4, (278, 55, 565, 335), "q4-grid.png"),
    ("hk172-cq", "172_EE2021_CSĐTCS_CK (ĐA).pdf", 6, (298, 338, 568, 608), "q4-ans.png"),
    ("hk172-cq", "172_EE2021_CSĐTCS_CK (ĐA).pdf", 4, (340, 465, 550, 625), "q5-circuit.png"),
    ("hk172-cq", "172_EE2021_CSĐTCS_CK.pdf", 4, (132, 345, 445, 535), "q5-grid.png"),
    ("hk172-cq", "172_EE2021_CSĐTCS_CK (ĐA).pdf", 7, (148, 68, 495, 258), "q5-ans.png"),

    # === HK182-CQ ===
    ("hk182-cq", "182_EE2021_CSĐTCS_CK (ĐA).pdf", 2, (95, 258, 295, 392), "q1-circuit.png"),
    ("hk182-cq", "182_EE2021_CSĐTCS_CK.pdf", 8, (75, 65, 285, 218), "q1-ans.png"),
    ("hk182-cq", "182_EE2021_CSĐTCS_CK (ĐA).pdf", 2, (325, 258, 545, 412), "q2-circuit.png"),
    ("hk182-cq", "182_EE2021_CSĐTCS_CK.pdf", 8, (312, 62, 515, 238), "q2-ans.png"),
    ("hk182-cq", "182_EE2021_CSĐTCS_CK (ĐA).pdf", 4, (108, 292, 268, 412), "q3-circuit.png"),
    ("hk182-cq", "182_EE2021_CSĐTCS_CK.pdf", 8, (160, 240, 460, 412), "q3-ans.png"),
    ("hk182-cq", "182_EE2021_CSĐTCS_CK (ĐA).pdf", 4, (338, 282, 505, 418), "q4-circuit.png"),
    ("hk182-cq", "182_EE2021_CSĐTCS_CK.pdf", 8, (190, 415, 410, 665), "q4-ans.png"),
    ("hk182-cq", "182_EE2021_CSĐTCS_CK (ĐA).pdf", 7, (88, 42, 315, 215), "q5-circuit.png"),
    ("hk182-cq", "182_EE2021_CSĐTCS_CK.pdf", 9, (82, 42, 305, 355), "q5-ans.png"),
    ("hk182-cq", "182_EE2021_CSĐTCS_CK (ĐA).pdf", 7, (345, 42, 520, 215), "q6-circuit.png"),
    ("hk182-cq", "182_EE2021_CSĐTCS_CK.pdf", 9, (305, 42, 535, 355), "q6-ans.png"),

    # === HK192-CQ ===
    ("hk192-cq", "192_EE2021_CSĐTCS_CK (ĐA) - (1).pdf", 2, (50, 290, 290, 455), "q1-circuit.png"),
    ("hk192-cq", "192_EE2021_CSĐTCS_CK (ĐA) - (1).pdf", 2, (295, 295, 565, 425), "q1-ans.png"),
    ("hk192-cq", "192_EE2021_CSĐTCS_CK (ĐA) - (1).pdf", 3, (75, 40, 260, 225), "q2-circuit.png"),
    ("hk192-cq", "192_EE2021_CSĐTCS_CK (ĐA) - (1).pdf", 3, (275, 35, 591, 315), "q2-ans.png"),
    ("hk192-cq", "192_EE2021_CSĐTCS_CK (ĐA) - (1).pdf", 3, (45, 345, 250, 535), "q3-circuit.png"),
    ("hk192-cq", "192_EE2021_CSĐTCS_CK (ĐA) - (1).pdf", 3, (255, 345, 520, 464), "q3-pwm-ref.png"),
    ("hk192-cq", "192_EE2021_CSĐTCS_CK (ĐA) - (1).pdf", 3, (255, 345, 570, 645), "q3-ans.png"),
    ("hk192-cq", "192_EE2021_CSĐTCS_CK (ĐA) - (1).pdf", 4, (50, 65, 250, 345), "q4-circuit.png"),
    ("hk192-cq", "192_EE2021_CSĐTCS_CK (ĐA) - (1).pdf", 4, (255, 45, 568, 412), "q4-ans.png"),
    ("hk192-cq", "192_EE2021_CSĐTCS_CK (ĐA) - (1).pdf", 4, (55, 450, 205, 575), "q5-circuit.png"),
    ("hk192-cq", "192_EE2021_CSĐTCS_CK (ĐA) - (1).pdf", 4, (245, 445, 568, 635), "q5-ans.png"),

    # === HK192-VHVL ===
    ("hk192-vhvl", "192_EE2021_CSĐTCS_CK_VHVL.pdf", 1, (68, 318, 345, 488), "q1-circuit.png"),
    ("hk192-vhvl", "192_EE2021_CSĐTCS_CK_VHVL.pdf", 1, (68, 480, 540, 715), "q1-grid-ud.png"),
    ("hk192-vhvl", "192_EE2021_CSĐTCS_CK_VHVL.pdf", 2, (68, 32, 540, 265), "q1-grid-v3.png"),
    ("hk192-vhvl", "192_EE2021_CSĐTCS_CK_VHVL.pdf", 2, (380, 238, 575, 368), "q2-circuit.png"),
    ("hk192-vhvl", "192_EE2021_CSĐTCS_CK_VHVL.pdf", 2, (255, 365, 576, 515), "q2-grid.png"),
    ("hk192-vhvl", "192_EE2021_CSĐTCS_CK_VHVL.pdf", 2, (322, 525, 558, 675), "q3-circuit.png"),
    ("hk192-vhvl", "192_EE2021_CSĐTCS_CK_VHVL.pdf", 3, (345, 32, 545, 240), "q3-grid.png"),
    ("hk192-vhvl", "192_EE2021_CSĐTCS_CK_VHVL.pdf", 3, (45, 380, 268, 610), "q4-circuit.png"),
    ("hk192-vhvl", "192_EE2021_CSĐTCS_CK_VHVL.pdf", 3, (265, 385, 560, 718), "q4-grid.png"),
]


def main() -> None:
    docs: dict[str, pymupdf.Document] = {}
    try:
        for exam_id, pdf_name, page_1based, bbox, out_name in CROPS:
            if pdf_name not in docs:
                docs[pdf_name] = pymupdf.open(SRC_DIR / pdf_name)
            doc = docs[pdf_name]
            page = doc[page_1based - 1]
            rect = pymupdf.Rect(*bbox) & page.rect
            pix = page.get_pixmap(clip=rect, dpi=DPI, alpha=False)
            out_dir = OUT_BASE / exam_id
            out_dir.mkdir(parents=True, exist_ok=True)
            out_path = out_dir / out_name
            pix.save(out_path)
            print(f"[OK] {exam_id}/{out_name} <- {pdf_name} p{page_1based} ({pix.width}x{pix.height})")
    finally:
        for d in docs.values():
            d.close()


if __name__ == "__main__":
    main()
