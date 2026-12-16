import os
import zipfile
import pymupdf
from PIL import Image

DOWNLOADS_DIR = r"C:\Users\mkhoa\Downloads\Đề thi DTCS"
OUT_ROOT = r"C:\Users\mkhoa\.gemini\antigravity\scratch\ee2021-exam-prep\public\past-exams"


def save_pdf_crop(doc: pymupdf.Document, page_idx: int, rect: tuple[float, float, float, float], out_path: str, dpi: int = 200) -> None:
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    page = doc[page_idx]
    clip = pymupdf.Rect(*rect) & page.rect
    pix = page.get_pixmap(dpi=dpi, clip=clip)
    pix.save(out_path)


def extract_hk221() -> None:
    pdf_path = os.path.join(DOWNLOADS_DIR, "221_EE2021_CSĐTCS_CK_CQ (ĐA).pdf")
    out_dir = os.path.join(OUT_ROOT, "hk221-cq")
    doc = pymupdf.open(pdf_path)

    # Page 1 (0): Hình 1 Flyback circuit
    save_pdf_crop(doc, 0, (135, 388, 465, 575), os.path.join(out_dir, "q1-flyback.png"))

    # Page 2 (1): Hình 2a circuit, Hình 2b gate pulses, and annotated 2c-2e solution
    save_pdf_crop(doc, 1, (55, 50, 290, 215), os.path.join(out_dir, "q2-circuit.png"))
    save_pdf_crop(doc, 1, (280, 50, 515, 138), os.path.join(out_dir, "q2-pulses.png"))
    save_pdf_crop(doc, 1, (280, 134, 575, 342), os.path.join(out_dir, "q2-sol-waveforms.png"))

    # Page 3 (2): Hình 3a circuit, Hình 3b carrier/control, annotated 3c-3d solution
    save_pdf_crop(doc, 2, (70, 42, 260, 200), os.path.join(out_dir, "q3-circuit.png"))
    save_pdf_crop(doc, 2, (265, 30, 525, 122), os.path.join(out_dir, "q3-carrier.png"))
    save_pdf_crop(doc, 2, (258, 114, 570, 278), os.path.join(out_dir, "q3-sol-waveforms.png"))

    # Page 3 (2): Hình 4a 3-phase circuit, Hình 4b annotated six-step pulses
    save_pdf_crop(doc, 2, (65, 472, 325, 665), os.path.join(out_dir, "q4-circuit.png"))
    save_pdf_crop(doc, 2, (332, 468, 572, 675), os.path.join(out_dir, "q4-sol-sixstep.png"))

    # Page 4 (3): Hình 4c-4d annotated carrier PWM & v_AN solution
    save_pdf_crop(doc, 3, (165, 35, 505, 336), os.path.join(out_dir, "q4-sol-pwm.png"))

    # Page 4 (3): Hình 5a AC-AC circuit, Hình 5b annotated i_t solution
    save_pdf_crop(doc, 3, (68, 535, 255, 642), os.path.join(out_dir, "q5-circuit.png"))
    save_pdf_crop(doc, 3, (262, 498, 572, 642), os.path.join(out_dir, "q5-sol-waveforms.png"))

    doc.close()


def extract_hk222() -> None:
    pdf_path = os.path.join(DOWNLOADS_DIR, "222_EE2021_CSĐTCS_CK_CQ.pdf")
    docx_path = os.path.join(DOWNLOADS_DIR, "222_EE2021_CSĐTCS_CK_CQ (ĐA).docx")
    out_dir = os.path.join(OUT_ROOT, "hk222-cq")
    os.makedirs(out_dir, exist_ok=True)

    doc = pymupdf.open(pdf_path)
    # Page 1 (0): Hình 1a & Hình 1b
    save_pdf_crop(doc, 0, (375, 258, 570, 385), os.path.join(out_dir, "q1-circuit.png"))
    save_pdf_crop(doc, 0, (295, 385, 575, 545), os.path.join(out_dir, "q1-grid.png"))

    # Page 2 (1): Hình 2a & Hình 2b
    save_pdf_crop(doc, 1, (315, 58, 560, 188), os.path.join(out_dir, "q2-circuit.png"))
    save_pdf_crop(doc, 1, (240, 188, 560, 492), os.path.join(out_dir, "q2-grid.png"))

    # Page 3 (2): Hình 3a & Hình 3b
    save_pdf_crop(doc, 2, (45, 92, 272, 295), os.path.join(out_dir, "q3-circuit.png"))
    save_pdf_crop(doc, 2, (268, 72, 568, 405), os.path.join(out_dir, "q3-grid.png"))

    # Page 4 (3): Hình 4a & Hình 4b
    save_pdf_crop(doc, 3, (68, 35, 512, 185), os.path.join(out_dir, "q4-circuit.png"))
    doc.close()

    # Extract & orient solution images from DOCX
    # image2, image3, image5, image7, image8 are rotated 90 deg CW in the original photo -> rotate 90 deg CCW (transpose ROTATE_90)
    docx_map = {
        "word/media/image2.png": ("q1-sol-1b.png", 90),
        "word/media/image3.png": ("q1-sol-1c.png", 90),
        "word/media/image4.png": ("q2-sol-waveforms.png", 0),
        "word/media/image5.png": ("q3-sol-calc.png", 90),
        "word/media/image6.png": ("q3-sol-waveforms.png", 0),
        "word/media/image7.png": ("q4-sol-ul.png", 90),
        "word/media/image8.png": ("q4-sol-calc.png", 90),
    }
    with zipfile.ZipFile(docx_path) as zf:
        for member, (target_name, rot_ccw) in docx_map.items():
            tmp_path = os.path.join(out_dir, "_tmp_" + target_name)
            with zf.open(member) as src, open(tmp_path, "wb") as dst:
                dst.write(src.read())
            with Image.open(tmp_path) as im:
                if rot_ccw == 90:
                    im = im.transpose(Image.Transpose.ROTATE_90)
                # Downscale very large photos to max width 1400px for web performance while staying crisp
                if im.width > 1400:
                    new_h = int(im.height * 1400 / im.width)
                    im = im.resize((1400, new_h), Image.Resampling.LANCZOS)
                im.save(os.path.join(out_dir, target_name), optimize=True)
            os.remove(tmp_path)


def extract_hk231_de1() -> None:
    pdf_path = os.path.join(DOWNLOADS_DIR, "231_EE2021_CSĐTCS_CK_CQ (Đề 1).pdf")
    out_dir = os.path.join(OUT_ROOT, "hk231-de1")
    doc = pymupdf.open(pdf_path)

    # Page 1 (0): Hình 1(a)-(b), Hình 2
    save_pdf_crop(doc, 0, (55, 200, 515, 422), os.path.join(out_dir, "q1-circuit.png"))
    save_pdf_crop(doc, 0, (140, 565, 455, 695), os.path.join(out_dir, "q2-circuit.png"))

    # Page 2 (1): Hình 3(a)-(b), Hình 4(a)
    save_pdf_crop(doc, 1, (75, 185, 518, 354), os.path.join(out_dir, "q3-circuit.png"))
    save_pdf_crop(doc, 1, (80, 515, 258, 725), os.path.join(out_dir, "q4-circuit.png"))

    # Page 3 (2): Key Q1 waveform
    save_pdf_crop(doc, 2, (160, 72, 395, 190), os.path.join(out_dir, "q1-sol-waveforms.png"))

    # Page 4 (3): Key Q3 waveforms & Key Q4 six-step pulses
    save_pdf_crop(doc, 3, (150, 70, 415, 390), os.path.join(out_dir, "q3-sol-waveforms.png"))
    save_pdf_crop(doc, 3, (150, 408, 415, 625), os.path.join(out_dir, "q4-sol-pulses.png"))

    # Page 5 (4): Key Q4 V_CA waveform
    save_pdf_crop(doc, 4, (155, 72, 410, 185), os.path.join(out_dir, "q4-sol-vca.png"))

    doc.close()


def extract_hk231_de2() -> None:
    pdf_path = os.path.join(DOWNLOADS_DIR, "231_EE2021_CSĐTCS_CK_CQ (Đề 2).pdf")
    out_dir = os.path.join(OUT_ROOT, "hk231-de2")
    doc = pymupdf.open(pdf_path)

    # Page 1 (0): Hình 2(a),(b),(c)
    save_pdf_crop(doc, 0, (30, 232, 565, 428), os.path.join(out_dir, "q2-circuit.png"))

    # Page 2 (1): Hình 3(a)-(e), Hình 4(a)-(b)
    save_pdf_crop(doc, 1, (45, 72, 540, 352), os.path.join(out_dir, "q3-circuit.png"))
    save_pdf_crop(doc, 1, (35, 518, 545, 752), os.path.join(out_dir, "q4-circuit.png"))

    # Page 3 (2): Hình 4(c)-(d)
    save_pdf_crop(doc, 2, (145, 72, 455, 410), os.path.join(out_dir, "q4-carrier.png"))

    doc.close()


if __name__ == "__main__":
    extract_hk221()
    extract_hk222()
    extract_hk231_de1()
    extract_hk231_de2()
    print("Done extracting all HK221, HK222, HK231-De1, HK231-De2 figures.")
