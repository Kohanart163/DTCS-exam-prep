"""
Extract crisp circuit schematics, blank/waveform grids, and official solution
waveform plots from the 4 older HCMUT EE2021 exams (HK152-L04, HK152-N4H,
HK162-CQ, HK171-CQ) into public/past-exams/<examId>/.
"""

from __future__ import annotations

from pathlib import Path
import pymupdf

_CANDIDATE_DIRS = [
    Path(r"C:\Users\mkhoa\Downloads\Đề thi DTCS"),
    Path(r"C:\Users\mkhoa\Downloads\CK DTCS\Đề thi DTCS"),
]
PDF_DIR = next((p for p in _CANDIDATE_DIRS if p.exists()), _CANDIDATE_DIRS[0])
OUT_ROOT = Path(r"C:\Users\mkhoa\.gemini\antigravity\scratch\ee2021-exam-prep\public\past-exams")
DPI = 200

CROPS: dict[str, list[tuple[str, int, tuple[float, float, float, float], str]]] = {
    "hk152-l04": [
        ("152_EE2021_L04_CSĐTCS_CK.pdf", 1, (58, 402, 540, 555), "q1_hinh1.png"),
        ("152_EE2021_L04_CSĐTCS_CK (ĐA).pdf", 1, (285, 212, 558, 378), "q1_da_hinh1.png"),
        ("152_EE2021_L04_CSĐTCS_CK.pdf", 2, (52, 90, 540, 355), "q2_hinh2.png"),
        ("152_EE2021_L04_CSĐTCS_CK (ĐA).pdf", 2, (295, 55, 545, 330), "q2_da_hinh2.png"),
        ("152_EE2021_L04_CSĐTCS_CK.pdf", 2, (52, 455, 545, 615), "q3_hinh3.png"),
        ("152_EE2021_L04_CSĐTCS_CK (ĐA).pdf", 3, (242, 204, 575, 358), "q3_da_hinh3.png"),
        ("152_EE2021_L04_CSĐTCS_CK.pdf", 3, (52, 48, 545, 208), "q4_hinh4.png"),
        ("152_EE2021_L04_CSĐTCS_CK (ĐA).pdf", 4, (245, 190, 568, 360), "q4_da_hinh4.png"),
        ("152_EE2021_L04_CSĐTCS_CK (ĐA).pdf", 6, (210, 180, 438, 280), "q5_hinh5.png"),
        ("152_EE2021_L04_CSĐTCS_CK (ĐA).pdf", 6, (70, 358, 555, 562), "q6_hinh6.png"),
        ("152_EE2021_L04_CSĐTCS_CK (ĐA).pdf", 7, (54, 58, 366, 280), "q6_da_hinh6.png"),
        ("152_EE2021_L04_CSĐTCS_CK (ĐA).pdf", 8, (140, 58, 475, 312), "q7_hinh7.png"),
        ("152_EE2021_L04_CSĐTCS_CK (ĐA).pdf", 8, (136, 306, 476, 534), "q7_da_hinh7.png"),
        ("152_EE2021_L04_CSĐTCS_CK (ĐA).pdf", 11, (54, 58, 558, 478), "q8_hinh8.png"),
        ("152_EE2021_L04_CSĐTCS_CK (ĐA).pdf", 10, (54, 58, 558, 472), "q8_da_hinh8.png"),
    ],
    "hk152-n4h": [
        ("152_EE2021_N4H_CSĐTCS_CK.pdf", 1, (54, 360, 315, 560), "q1_hinh1a.png"),
        ("152_EE2021_N4H_CSĐTCS_CK.pdf", 2, (115, 95, 530, 330), "q1_hinh1b.png"),
        ("152_EE2021_N4H_CSĐTCS_CK.pdf", 2, (54, 480, 535, 745), "q2_hinh2.png"),
        ("152_EE2021_N4H_CSĐTCS_CK.pdf", 4, (60, 102, 515, 398), "q3_hinh1.png"),
        ("152_EE2021_N4H_CSĐTCS_CK.pdf", 5, (68, 152, 530, 335), "q5_hinh2.png"),
        ("152_EE2021_N4H_CSĐTCS_CK.pdf", 5, (155, 422, 475, 628), "q5_da_hinh2.png"),
        ("152_EE2021_N4H_CSĐTCS_CK.pdf", 6, (45, 322, 518, 485), "q6_hinh1.png"),
        ("152_EE2021_N4H_CSĐTCS_CK.pdf", 6, (80, 512, 538, 725), "q6_da_vp1.png"),
        ("152_EE2021_N4H_CSĐTCS_CK.pdf", 7, (80, 92, 538, 298), "q6_da_ir1.png"),
        ("152_EE2021_N4H_CSĐTCS_CK.pdf", 7, (90, 452, 510, 622), "q7_hinh2b.png"),
        ("152_EE2021_N4H_CSĐTCS_CK.pdf", 8, (80, 88, 538, 505), "q7_da_ir1_t2.png"),
        ("152_EE2021_N4H_CSĐTCS_CK.pdf", 8, (170, 578, 430, 720), "q8_hinh3a.png"),
        ("152_EE2021_N4H_CSĐTCS_CK.pdf", 9, (120, 92, 538, 425), "q8_hinh3bc.png"),
        ("152_EE2021_N4H_CSĐTCS_CK.pdf", 9, (115, 442, 565, 645), "q8_da_vp1.png"),
        ("152_EE2021_N4H_CSĐTCS_CK.pdf", 10, (85, 88, 565, 560), "q8_da_ithy1_vp2.png"),
    ],
    "hk162-cq": [
        ("162_EE2021_CSĐTCS_CK.pdf", 1, (54, 435, 550, 610), "q1_hinh1.png"),
        ("162_EE2021_CSĐTCS_CK (ĐA).pdf", 1, (255, 195, 565, 360), "q1_da_hinh1.png"),
        ("162_EE2021_CSĐTCS_CK.pdf", 2, (54, 72, 545, 270), "q2_hinh2.png"),
        ("162_EE2021_CSĐTCS_CK (ĐA).pdf", 2, (72, 200, 565, 365), "q2_da_iz.png"),
        ("162_EE2021_CSĐTCS_CK (ĐA).pdf", 3, (235, 55, 555, 225), "q2_da_uv1.png"),
        ("162_EE2021_CSĐTCS_CK.pdf", 2, (65, 440, 520, 725), "q3_hinh3.png"),
        ("162_EE2021_CSĐTCS_CK (ĐA).pdf", 5, (56, 102, 546, 392), "q3_da_hinh3.png"),
        ("162_EE2021_CSĐTCS_CK.pdf", 3, (65, 302, 545, 562), "q4_hinh4.png"),
        ("162_EE2021_CSĐTCS_CK (ĐA).pdf", 6, (68, 48, 530, 330), "q4_da_hinh4.png"),
        ("162_EE2021_CSĐTCS_CK.pdf", 4, (100, 175, 500, 710), "q5_hinh5.png"),
        ("162_EE2021_CSĐTCS_CK (ĐA).pdf", 8, (56, 98, 554, 602), "q5_da_5b.png"),
        ("162_EE2021_CSĐTCS_CK (ĐA).pdf", 9, (52, 58, 558, 378), "q5_da_5c.png"),
        ("162_EE2021_CSĐTCS_CK (ĐA).pdf", 9, (68, 428, 545, 728), "q5_da_5d.png"),
        ("162_EE2021_CSĐTCS_CK.pdf", 5, (92, 220, 515, 710), "q6_hinh6.png"),
        ("162_EE2021_CSĐTCS_CK.pdf", 6, (60, 195, 545, 625), "q7_hinh7.png"),
        ("162_EE2021_CSĐTCS_CK (ĐA).pdf", 12, (172, 56, 510, 412), "q7_da_hinh7.png"),
    ],
    "hk171-cq": [
        ("171_EE2021_CSĐTCS_CK.pdf", 1, (68, 250, 254, 385), "q1_hinh1a.png"),
        ("171_EE2021_CSĐTCS_CK.pdf", 1, (288, 260, 540, 408), "q1_hinh1bc.png"),
        ("171_EE2021_CSĐTCS_CK.pdf", 2, (54, 192, 245, 315), "q2_hinh2a.png"),
        ("171_EE2021_CSĐTCS_CK.pdf", 2, (295, 148, 538, 412), "q2_hinh2bcde.png"),
        ("171_EE2021_CSĐTCS_CK.pdf", 3, (54, 48, 228, 178), "q3_hinh3a.png"),
        ("171_EE2021_CSĐTCS_CK.pdf", 3, (245, 48, 558, 225), "q3_hinh3b.png"),
        ("171_EE2021_CSĐTCS_CK.pdf", 3, (54, 608, 222, 738), "q4_hinh4a.png"),
        ("171_EE2021_CSĐTCS_CK.pdf", 4, (245, 92, 555, 260), "q4_hinh4b.png"),
        ("171_EE2021_CSĐTCS_CK.pdf", 4, (80, 535, 275, 658), "q5_hinh5a.png"),
        ("171_EE2021_CSĐTCS_CK.pdf", 4, (280, 530, 548, 725), "q5_hinh5bc.png"),
        ("171_EE2021_CSĐTCS_CK.pdf", 5, (180, 145, 465, 315), "q6_hinh6a.png"),
        ("171_EE2021_CSĐTCS_CK.pdf", 5, (125, 355, 470, 548), "q6_hinh6b.png"),
        ("171_EE2021_CSĐTCS_CK.pdf", 6, (132, 98, 465, 290), "q6_hinh7.png"),
        ("171_EE2021_CSĐTCS_CK.pdf", 6, (65, 465, 495, 675), "q7_hinh8.png"),
    ],
}


def main() -> None:
    open_docs: dict[str, pymupdf.Document] = {}
    total = 0
    try:
        for exam_id, items in CROPS.items():
            out_dir = OUT_ROOT / exam_id
            out_dir.mkdir(parents=True, exist_ok=True)
            for pdf_name, page_1based, bbox, out_name in items:
                if pdf_name not in open_docs:
                    open_docs[pdf_name] = pymupdf.open(PDF_DIR / pdf_name)
                doc = open_docs[pdf_name]
                page = doc[page_1based - 1]
                rect = pymupdf.Rect(*bbox)
                pix = page.get_pixmap(clip=rect, dpi=DPI, alpha=False)
                out_path = out_dir / out_name
                pix.save(out_path)
                total += 1
                print(f"[OK] {exam_id}/{out_name}: {pix.width}x{pix.height} px")
    finally:
        for doc in open_docs.values():
            doc.close()
    print(f"Extracted {total} figures across {len(CROPS)} exams.")


if __name__ == "__main__":
    main()
