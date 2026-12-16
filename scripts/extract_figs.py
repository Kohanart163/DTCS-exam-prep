"""
Extract 10 crisp circuit schematic and waveform PNGs from the 5 EE2021 lecture PDFs
and copy 4 verified vector SVGs into public/exam-figs/.
"""

from __future__ import annotations

import os
import shutil
from pathlib import Path
import pymupdf

PDF_DIR = Path(
    r"C:\Users\mkhoa\.gemini\antigravity\brain\a1176b1a-dfe8-4391-b260-e2f5eed45e4f\scratch\drive_docs"
)
SVG_DIR = Path(
    r"C:\Users\mkhoa\.gemini\antigravity\scratch\EE2021_On_tap_Cuoi_ky\figures"
)
OUT_DIR = Path(
    r"C:\Users\mkhoa\.gemini\antigravity\scratch\ee2021-exam-prep\public\exam-figs"
)

DPI = 240
TITLE_FONT_PATH = Path(r"C:\Windows\Fonts\segoeuib.ttf")
FALLBACK_FONT_PATH = Path(r"C:\Windows\Fonts\arialbd.ttf")


def find_page_by_keywords(doc: pymupdf.Document, keywords: list[str], default_page_1based: int) -> int:
    """Locate the 0-based page index containing all required keywords (case-insensitive)."""
    for idx, page in enumerate(doc):
        text = page.get_text("text").lower()
        if all(kw.lower() in text for kw in keywords):
            return idx
    return default_page_1based - 1


def save_single_crop(
    pdf_name: str,
    keywords: list[str],
    default_page_1based: int,
    crop_bbox: tuple[float, float, float, float],
    out_filename: str,
    dpi: int = DPI,
) -> None:
    """Render a tightly cropped PDF page region to PNG at the specified DPI."""
    doc = pymupdf.open(PDF_DIR / pdf_name)
    page_idx = find_page_by_keywords(doc, keywords, default_page_1based)
    page = doc[page_idx]
    rect = pymupdf.Rect(*crop_bbox)
    pix = page.get_pixmap(clip=rect, dpi=dpi, alpha=False)
    out_path = OUT_DIR / out_filename
    pix.save(out_path)
    doc.close()
    print(f"[PNG] {out_filename}: {pdf_name} p.{page_idx + 1} -> {pix.width}x{pix.height} px")


def save_side_by_side(
    left_spec: dict,
    right_spec: dict,
    out_filename: str,
    dpi: int = DPI,
) -> None:
    """
    Compose two tightly cropped vector PDF regions side-by-side on a clean white page
    with Vietnamese headers, then rasterize at `dpi`.
    """
    left_doc = pymupdf.open(PDF_DIR / left_spec["pdf"])
    right_doc = pymupdf.open(PDF_DIR / right_spec["pdf"])

    left_idx = find_page_by_keywords(left_doc, left_spec["keywords"], left_spec["default_page"])
    right_idx = find_page_by_keywords(right_doc, right_spec["keywords"], right_spec["default_page"])

    l_rect = pymupdf.Rect(*left_spec["bbox"])
    r_rect = pymupdf.Rect(*right_spec["bbox"])

    pad = 12.0
    gap = 16.0
    header_h = 26.0
    content_h = max(l_rect.height, r_rect.height)
    total_w = pad + l_rect.width + gap + r_rect.width + pad
    total_h = pad + header_h + content_h + pad

    canvas_doc = pymupdf.open()
    canvas_page = canvas_doc.new_page(width=total_w, height=total_h)

    # White background
    canvas_page.draw_rect(canvas_page.rect, color=None, fill=(1, 1, 1))

    font_path = TITLE_FONT_PATH if TITLE_FONT_PATH.exists() else FALLBACK_FONT_PATH
    if font_path.exists():
        canvas_page.insert_font(fontname="vi_bold", fontfile=str(font_path))
        fontname = "vi_bold"
    else:
        fontname = "helv"

    # Left header & panel (top-aligned cleanly)
    l_x0 = pad
    l_y0 = pad + header_h
    l_target = pymupdf.Rect(l_x0, l_y0, l_x0 + l_rect.width, l_y0 + l_rect.height)
    canvas_page.insert_text(
        pymupdf.Point(l_x0 + 6, pad + 16),
        left_spec["label"],
        fontsize=13,
        fontname=fontname,
        color=(0.06, 0.20, 0.38),
    )
    canvas_page.show_pdf_page(l_target, left_doc, left_idx, clip=l_rect)

    # Subtle vertical divider
    div_x = pad + l_rect.width + gap / 2.0
    canvas_page.draw_line(
        pymupdf.Point(div_x, pad + 4),
        pymupdf.Point(div_x, total_h - pad),
        color=(0.82, 0.85, 0.89),
        width=0.8,
    )

    # Right header & panel (top-aligned cleanly)
    r_x0 = pad + l_rect.width + gap
    r_y0 = pad + header_h
    r_target = pymupdf.Rect(r_x0, r_y0, r_x0 + r_rect.width, r_y0 + r_rect.height)
    canvas_page.insert_text(
        pymupdf.Point(r_x0 + 6, pad + 16),
        right_spec["label"],
        fontsize=13,
        fontname=fontname,
        color=(0.06, 0.20, 0.38),
    )
    canvas_page.show_pdf_page(r_target, right_doc, right_idx, clip=r_rect)

    pix = canvas_page.get_pixmap(dpi=dpi, alpha=False)
    out_path = OUT_DIR / out_filename
    pix.save(out_path)

    canvas_doc.close()
    left_doc.close()
    right_doc.close()
    print(
        f"[PNG-2x] {out_filename}: {left_spec['pdf']} p.{left_idx + 1} + "
        f"{right_spec['pdf']} p.{right_idx + 1} -> {pix.width}x{pix.height} px"
    )


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    # 1. Single-panel DC-DC & DC-AC schematics / waveforms
    single_crops = [
        (
            "dcdc_nguon_dong_ngat.pdf",
            ["buck converter", "cấu trúc và hai trạng thái"],
            5,
            (40.0, 103.0, 327.0, 353.0),
            "sch_buck.png",
        ),
        (
            "dcdc_nguon_dong_ngat.pdf",
            ["boost converter", "cấu trúc và hai trạng thái"],
            13,
            (40.0, 103.0, 327.0, 353.0),
            "sch_boost.png",
        ),
        (
            "dcdc_nguon_dong_ngat.pdf",
            ["buck-boost converter", "áp ra đảo dấu"],
            20,
            (40.0, 103.0, 327.0, 323.0),
            "sch_buckboost.png",
        ),
        (
            "dcac_1pha_cauH.pdf",
            ["sơ đồ nguyên lý nghịch lưu cầu h"],
            31,
            (30.0, 120.0, 588.0, 476.0),
            "sch_hbridge_1ph.png",
        ),
        (
            "dcac_1pha_cauH.pdf",
            ["sơ đồ nguyên lý nghịch lưu nửa cầu"],
            10,
            (30.0, 120.0, 588.0, 476.0),
            "sch_halfbridge_1ph.png",
        ),
        (
            "dcac_3pha.pdf",
            ["sơ đồ nguyên lý nghịch lưu áp ba pha"],
            10,
            (32.0, 105.0, 513.0, 499.0),
            "sch_inv_3ph.png",
        ),
        (
            "dcac_3pha.pdf",
            ["dạng áp nghịch lưu", "áp common-mode", "áp tải và áp dây"],
            29,
            (30.0, 120.0, 545.0, 484.0),
            "sch_sixstep_3ph.png",
        ),
    ]

    for pdf_name, keywords, default_p, bbox, out_name in single_crops:
        save_single_crop(pdf_name, keywords, default_p, bbox, out_name)

    # 2. Composite comparison diagrams (CCM vs DCM, 1-ph SinPWM Bipolar vs Unipolar, 3-ph SinPWM)
    save_side_by_side(
        left_spec={
            "pdf": "dcdc_bo_bien_doi.pdf",
            "keywords": ["phân tích ở chế độ dòng tải liên tục"],
            "default_page": 7,
            "bbox": (508.0, 104.0, 916.0, 494.0),
            "label": "CCM — Chế độ dòng liên tục (i_t > 0)",
        },
        right_spec={
            "pdf": "dcdc_bo_bien_doi.pdf",
            "keywords": ["chế độ dòng tải gián đoạn"],
            "default_page": 8,
            "bbox": (508.0, 104.0, 916.0, 494.0),
            "label": "DCM — Chế độ dòng gián đoạn (i_t = 0 trên [t₂, T])",
        },
        out_filename="sch_ccm_dcm.png",
    )

    save_side_by_side(
        left_spec={
            "pdf": "dcac_1pha_cauH.pdf",
            "keywords": ["spwm lưỡng cực (bipolar) — nguyên lý"],
            "default_page": 50,
            "bbox": (29.0, 102.0, 569.0, 485.0),
            "label": "SinPWM Lưỡng cực (Bipolar: u_AB = ±U_d)",
        },
        right_spec={
            "pdf": "dcac_1pha_cauH.pdf",
            "keywords": ["spwm đơn cực phase-shift"],
            "default_page": 57,
            "bbox": (35.0, 102.0, 555.0, 506.0),
            "label": "SinPWM Đơn cực (Unipolar: u_AB = 0, ±U_d)",
        },
        out_filename="sch_sinpwm_1ph.png",
    )

    save_side_by_side(
        left_spec={
            "pdf": "dcac_3pha.pdf",
            "keywords": ["kỹ thuật điều chế độ rộng xung sin (spwm)"],
            "default_page": 38,
            "bbox": (35.0, 102.0, 533.0, 456.0),
            "label": "Sóng mang u_tri, sóng điều khiển 3 pha & xung S1, S3, S5",
        },
        right_spec={
            "pdf": "dcac_3pha.pdf",
            "keywords": ["dạng áp nghịch lưu, v", "áp tải và áp dây"],
            "default_page": 39,
            "bbox": (24.0, 106.0, 566.0, 502.0),
            "label": "Dạng sóng áp nhánh v_AO, v_com, áp pha v_A & áp dây v_AB",
        },
        out_filename="sch_sinpwm_3ph.png",
    )

    # 3. Copy the 4 vector SVGs
    svgs = [
        "fig1_buck_bai001.svg",
        "fig2_buckboost_bai021.svg",
        "fig3_sinpwm_1pha_bai061.svg",
        "fig4_sinpwm_3pha_bai091.svg",
    ]
    for svg_name in svgs:
        src = SVG_DIR / svg_name
        dst = OUT_DIR / svg_name
        if not src.exists():
            raise FileNotFoundError(f"Missing source SVG: {src}")
        shutil.copy2(src, dst)
        print(f"[SVG] Copied {svg_name} ({dst.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
