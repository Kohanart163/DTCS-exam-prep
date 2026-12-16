import type { FigureAsset } from '../types';

export const FIGURES: Record<string, FigureAsset> = {
  'sch-buck': {
    id: 'sch-buck',
    filename: 'sch_buck.png',
    title: 'Sơ đồ nguyên lý bộ biến đổi Buck (giảm áp)',
    caption:
      'Mạch Buck gồm khóa S mắc nối tiếp nguồn Vs, diode hồi tiếp D, cuộn cảm lọc L, tụ lọc ngõ ra C và tải R (Vo = D·Vs ở chế độ CCM).',
    source: 'Slide Ch.3 Phần 2 – Bộ nguồn đóng ngắt SMPS (tr. 5)',
    chapter: 'DC-DC',
  },
  'sch-boost': {
    id: 'sch-boost',
    filename: 'sch_boost.png',
    title: 'Sơ đồ nguyên lý bộ biến đổi Boost (tăng áp)',
    caption:
      'Mạch Boost có cuộn cảm L nối tiếp nguồn vào Vs, khóa S mắc song song, diode D và tụ lọc C cấp cho tải R (Vo = Vs / (1 − D) ở CCM).',
    source: 'Slide Ch.3 Phần 2 – Bộ nguồn đóng ngắt SMPS (tr. 13)',
    chapter: 'DC-DC',
  },
  'sch-buckboost': {
    id: 'sch-buckboost',
    filename: 'sch_buckboost.png',
    title: 'Sơ đồ nguyên lý bộ biến đổi Buck–Boost (tăng–giảm áp đảo cực)',
    caption:
      'Mạch Buck–Boost tích năng lượng vào L khi khóa S đóng và xả qua diode D ra tụ C, tải R khi S ngắt, tạo điện áp ra đảo dấu Vo = −Vs·D/(1 − D).',
    source: 'Slide Ch.3 Phần 2 – Bộ nguồn đóng ngắt SMPS (tr. 20)',
    chapter: 'DC-DC',
  },
  'sch-ccm-dcm': {
    id: 'sch-ccm-dcm',
    filename: 'sch_ccm_dcm.png',
    title: 'So sánh chế độ dòng liên tục (CCM) và dòng gián đoạn (DCM)',
    caption:
      'Ở CCM dòng qua cuộn cảm luôn dương (i_min > 0); ở DCM dòng giảm về 0 trước cuối chu kỳ T (từ t₂ đến T) làm tỉ số áp phụ thuộc thêm tải R, L và tần số f.',
    source: 'Slide Ch.3 Phần 1 – Bộ biến đổi DC–DC (tr. 7–8)',
    chapter: 'DC-DC',
  },
  'sch-hbridge-1ph': {
    id: 'sch-hbridge-1ph',
    filename: 'sch_hbridge_1ph.png',
    title: 'Sơ đồ nguyên lý nghịch lưu áp 1 pha cầu H (Full-Bridge)',
    caption:
      'Cầu H gồm 2 nhánh A (S1–S4) và B (S3–S2) kèm diode ngược D1–D4, cấp áp tải u_AB biên độ tối đa ±U_d (gấp đôi nửa cầu).',
    source: 'Slide Nghịch lưu áp một pha (tr. 31)',
    chapter: 'DC-AC',
  },
  'sch-halfbridge-1ph': {
    id: 'sch-halfbridge-1ph',
    filename: 'sch_halfbridge_1ph.png',
    title: 'Sơ đồ nguyên lý nghịch lưu áp 1 pha nửa cầu (Half-Bridge)',
    caption:
      'Nghịch lưu nửa cầu dùng hai tụ chia áp C1 = C2 tạo điểm giữa O, tải nối giữa A và O nên áp ra có 2 mức ±U_d/2.',
    source: 'Slide Nghịch lưu áp một pha (tr. 10)',
    chapter: 'DC-AC',
  },
  'sch-sinpwm-1ph': {
    id: 'sch-sinpwm-1ph',
    filename: 'sch_sinpwm_1ph.png',
    title: 'Điều chế SinPWM 1 pha cầu H: Lưỡng cực (Bipolar) & Đơn cực (Unipolar)',
    caption:
      'Bên trái: SinPWM lưỡng cực chuyển mạch u_AB giữa +U_d và −U_d (tần số xung f_s). Bên phải: SinPWM đơn cực dịch pha dùng 2 sóng mang ngược pha cho áp 3 mức {0, ±U_d} với tần số xung ra 2f_s.',
    source: 'Slide Nghịch lưu áp một pha (tr. 50, 57)',
    chapter: 'DC-AC',
  },
  'sch-inv-3ph': {
    id: 'sch-inv-3ph',
    filename: 'sch_inv_3ph.png',
    title: 'Sơ đồ nguyên lý nghịch lưu áp 3 pha 2 bậc nối tải sao (Y)',
    caption:
      'Nghịch lưu 3 pha gồm 3 nhánh A (S1–S4), B (S3–S6), C (S5–S2) cấp cho tải 3 pha đối xứng đấu sao cô lập trung tính n; áp common-mode v_com = v_nO.',
    source: 'Slide Nghịch lưu áp ba pha (tr. 10)',
    chapter: 'DC-AC',
  },
  'sch-sixstep-3ph': {
    id: 'sch-sixstep-3ph',
    filename: 'sch_sixstep_3ph.png',
    title: 'Dạng sóng nghịch lưu 3 pha điều khiển 6 bước 180° (Six-step)',
    caption:
      'Áp nhánh v_AO (±U_d/2), áp common-mode v_com (±U_d/6 ở tần số 3f₁), áp pha tải 6 bậc v_A (±U_d/3, ±2U_d/3) và áp dây v_AB dạng xung 120° (±U_d, 0).',
    source: 'Slide Nghịch lưu áp ba pha (tr. 29)',
    chapter: 'DC-AC',
  },
  'sch-sinpwm-3ph': {
    id: 'sch-sinpwm-3ph',
    filename: 'sch_sinpwm_3ph.png',
    title: 'Điều chế SinPWM 3 pha: Sóng mang, xung kích & dạng sóng điện áp',
    caption:
      'So sánh sóng mang tam giác u_tri với 3 sóng điều khiển lệch pha 120° tạo xung kích S1, S3, S5 và dạng sóng v_AO, v_com, áp pha v_A, áp dây v_AB có trung bình hình sin.',
    source: 'Slide Nghịch lưu áp ba pha (tr. 38–39)',
    chapter: 'DC-AC',
  },
  'svg-buck-001': {
    id: 'svg-buck-001',
    filename: 'fig1_buck_bai001.svg',
    title: 'Giản đồ dạng sóng Buck CCM – Bài 001',
    caption:
      'Minh họa điện áp cuộn cảm v_L (+27 V khi S dẫn, −9 V khi S ngắt) và dòng cuộn cảm i_L dao động quanh I_L = 0,75 A với Δi_L = 0,1534 A (Vs = 36 V, Vo = 9 V, D = 0,25, fs = 20 kHz).',
    source: 'Đề cương EE2021 – Bài 001 (SVG vector)',
    chapter: 'DC-DC',
  },
  'svg-buckboost-021': {
    id: 'svg-buckboost-021',
    filename: 'fig2_buckboost_bai021.svg',
    title: 'Dòng qua khóa S và diode D trong Buck–Boost CCM – Bài 021',
    caption:
      'Dạng sóng dòng i_S (dẫn trong D·Ts = 12 µs) và dòng i_D (dẫn trong (1−D)·Ts = 28 µs) với I_L = 1,2245 A và Δi_L = 0,2880 A.',
    source: 'Đề cương EE2021 – Bài 021 (SVG vector)',
    chapter: 'DC-DC',
  },
  'svg-sinpwm-1ph-061': {
    id: 'svg-sinpwm-1ph-061',
    filename: 'fig3_sinpwm_1pha_bai061.svg',
    title: 'Dạng sóng SinPWM Bipolar 1 pha – Bài 061',
    caption:
      'Sóng tham chiếu sin M = 0,65 (50 Hz) so sánh với sóng mang tam giác f_c = 2,0 kHz (m_f = 40) tạo xung áp ra ±300 V với thành phần cơ bản V₁,rms = 137,89 V.',
    source: 'Đề cương EE2021 – Bài 061 (SVG vector)',
    chapter: 'DC-AC',
  },
  'svg-sinpwm-3ph-091': {
    id: 'svg-sinpwm-3ph-091',
    filename: 'fig4_sinpwm_3pha_bai091.svg',
    title: 'Dạng sóng SinPWM 3 pha đồng bộ – Bài 091',
    caption:
      'Ba sóng tham chiếu lệch pha 120° (M = 0,7, f₁ = 50 Hz) so sánh với sóng mang đồng bộ m_f = 15 (f_c = 750 Hz) và xung kích S1 nhánh A (Vdc = 600 V).',
    source: 'Đề cương EE2021 – Bài 091 (SVG vector)',
    chapter: 'DC-AC',
  },
};
