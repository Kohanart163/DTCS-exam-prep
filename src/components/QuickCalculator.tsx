import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calculator,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { MathText } from './MathText';

type CalcTab =
  | 'buck'
  | 'boost'
  | 'buckboost'
  | 'hbridge-sq'
  | 'hbridge-pwm'
  | '3ph-sixstep'
  | '3ph-sinpwm'
  | 'dcdc-2q4q';

type QuadMode = '2q' | '4q';

interface TabMeta {
  id: CalcTab;
  label: string;
  shortLabel: string;
  chapter: 'DC-DC' | 'DC-AC';
  presetLabel: string;
}

const TABS: TabMeta[] = [
  {
    id: 'buck',
    label: '1. Buck (Giảm áp)',
    shortLabel: 'Buck',
    chapter: 'DC-DC',
    presetLabel: 'Mẫu Bài 001 (Vs=36V, D=0.25)',
  },
  {
    id: 'boost',
    label: '2. Boost (Tăng áp)',
    shortLabel: 'Boost',
    chapter: 'DC-DC',
    presetLabel: 'Mẫu Bài 011 (Vs=18V, D=0.30)',
  },
  {
    id: 'buckboost',
    label: '3. Buck–Boost đảo cực',
    shortLabel: 'Buck–Boost',
    chapter: 'DC-DC',
    presetLabel: 'Mẫu Bài 021 (Vs=24V, D=0.30)',
  },
  {
    id: 'hbridge-sq',
    label: '4. Cầu H 1 pha sóng vuông',
    shortLabel: '1φ Sóng vuông',
    chapter: 'DC-AC',
    presetLabel: 'Mẫu Bài 051 (Vdc=220V, f1=50Hz)',
  },
  {
    id: 'hbridge-pwm',
    label: '5. Cầu H 1 pha SinPWM',
    shortLabel: '1φ SinPWM',
    chapter: 'DC-AC',
    presetLabel: 'Mẫu Bài 061 (Vdc=300V, M=0.65)',
  },
  {
    id: '3ph-sixstep',
    label: '6. 3 pha Six-step 180°',
    shortLabel: '3φ Six-step',
    chapter: 'DC-AC',
    presetLabel: 'Mẫu Bài 081 (Vdc=540V, Y cô lập)',
  },
  {
    id: '3ph-sinpwm',
    label: '7. 3 pha SinPWM (tải Y)',
    shortLabel: '3φ SinPWM',
    chapter: 'DC-AC',
    presetLabel: 'Mẫu Bài 091 (Vdc=600V, M=0.7, mf=15)',
  },
  {
    id: 'dcdc-2q4q',
    label: '8. DC–DC 2Q/4Q (Tải R–L–E)',
    shortLabel: '2Q/4Q (R–L–E)',
    chapter: 'DC-DC',
    presetLabel: 'Mẫu HK152/HK231 (U=200V, γ=0.65, R=2Ω, E=40V)',
  },
];

const PRESETS: Record<CalcTab, Record<string, string>> = {
  buck: { Vs: '36', D: '0.25', L: '2.2', C: '220', fs: '20', R: '12' },
  boost: { Vs: '18', D: '0.3', L: '0.47', C: '330', fs: '25', R: '12' },
  buckboost: { Vs: '24', D: '0.3', L: '1.0', C: '220', fs: '25', R: '12' },
  'hbridge-sq': { Vdc: '220', f1: '50', R: '8', L: '15' },
  'hbridge-pwm': { Vdc: '300', M: '0.65', f1: '50', fc: '2.0', R: '2', L: '12' },
  '3ph-sixstep': { Vdc: '540', f1: '50', R: '2', L: '12' },
  '3ph-sinpwm': { Vdc: '600', M: '0.7', f1: '50', mf: '15', R: '1.5', L: '12' },
  'dcdc-2q4q': { U: '200', gamma: '0.65', R: '2', E: '40', IdTarget: '15' },
};

interface FieldSpec {
  key: string;
  label: string;
  unit: string;
  step?: string;
  hint?: string;
}

const FIELD_SPECS: Record<CalcTab, FieldSpec[]> = {
  buck: [
    { key: 'Vs', label: 'Điện áp nguồn Vs', unit: 'V', step: 'any' },
    { key: 'D', label: 'Tỷ số đóng D', unit: '0 < D < 1', step: '0.01' },
    { key: 'L', label: 'Cuộn cảm L', unit: 'mH', step: 'any' },
    { key: 'C', label: 'Tụ đầu ra C', unit: 'µF', step: 'any' },
    { key: 'fs', label: 'Tần số đóng cắt fs', unit: 'kHz', step: 'any' },
    { key: 'R', label: 'Điện trở tải R', unit: 'Ω', step: 'any' },
  ],
  boost: [
    { key: 'Vs', label: 'Điện áp nguồn Vs', unit: 'V', step: 'any' },
    { key: 'D', label: 'Tỷ số đóng D', unit: '0 < D < 1', step: '0.01' },
    { key: 'L', label: 'Cuộn cảm L', unit: 'mH', step: 'any' },
    { key: 'C', label: 'Tụ đầu ra C', unit: 'µF', step: 'any' },
    { key: 'fs', label: 'Tần số đóng cắt fs', unit: 'kHz', step: 'any' },
    { key: 'R', label: 'Điện trở tải R', unit: 'Ω', step: 'any' },
  ],
  buckboost: [
    { key: 'Vs', label: 'Điện áp nguồn Vs', unit: 'V', step: 'any' },
    { key: 'D', label: 'Tỷ số đóng D', unit: '0 < D < 1', step: '0.01' },
    { key: 'L', label: 'Cuộn cảm L', unit: 'mH', step: 'any' },
    { key: 'C', label: 'Tụ đầu ra C', unit: 'µF', step: 'any' },
    { key: 'fs', label: 'Tần số đóng cắt fs', unit: 'kHz', step: 'any' },
    { key: 'R', label: 'Điện trở tải R', unit: 'Ω', step: 'any' },
  ],
  'hbridge-sq': [
    { key: 'Vdc', label: 'Điện áp DC-link Vdc', unit: 'V', step: 'any' },
    { key: 'f1', label: 'Tần số cơ bản f1', unit: 'Hz', step: 'any' },
    { key: 'R', label: 'Điện trở tải R', unit: 'Ω', step: 'any' },
    { key: 'L', label: 'Điện cảm tải L', unit: 'mH', step: 'any' },
  ],
  'hbridge-pwm': [
    { key: 'Vdc', label: 'Điện áp DC-link Vdc', unit: 'V', step: 'any' },
    { key: 'M', label: 'Chỉ số điều biên M', unit: 'tuyến tính ≤ 1', step: '0.01' },
    { key: 'f1', label: 'Tần số cơ bản f1', unit: 'Hz', step: 'any' },
    { key: 'fc', label: 'Tần số sóng mang fc', unit: 'kHz', step: 'any' },
    { key: 'R', label: 'Điện trở tải R', unit: 'Ω', step: 'any' },
    { key: 'L', label: 'Điện cảm tải L', unit: 'mH', step: 'any' },
  ],
  '3ph-sixstep': [
    { key: 'Vdc', label: 'Điện áp DC-link Vdc', unit: 'V', step: 'any' },
    { key: 'f1', label: 'Tần số cơ bản f1', unit: 'Hz', step: 'any' },
    { key: 'R', label: 'Điện trở mỗi pha R', unit: 'Ω', step: 'any' },
    { key: 'L', label: 'Điện cảm mỗi pha L', unit: 'mH', step: 'any' },
  ],
  '3ph-sinpwm': [
    { key: 'Vdc', label: 'Điện áp DC-link Vdc', unit: 'V', step: 'any' },
    { key: 'M', label: 'Chỉ số điều biên M', unit: 'tuyến tính ≤ 1', step: '0.01' },
    { key: 'f1', label: 'Tần số cơ bản f1', unit: 'Hz', step: 'any' },
    { key: 'mf', label: 'Tỷ số tần số mf = fc/f1', unit: 'nên lẻ bội 3', step: '1' },
    { key: 'R', label: 'Điện trở mỗi pha R', unit: 'Ω', step: 'any' },
    { key: 'L', label: 'Điện cảm mỗi pha L', unit: 'mH', step: 'any' },
  ],
  'dcdc-2q4q': [
    { key: 'U', label: 'Điện áp nguồn DC U', unit: 'V', step: 'any' },
    { key: 'gamma', label: 'Tỷ số đóng cắt γ', unit: '0 ≤ γ ≤ 1', step: '0.01' },
    { key: 'R', label: 'Điện trở tải R', unit: 'Ω', step: 'any' },
    { key: 'E', label: 'Sức điện động E', unit: 'V (có thể âm)', step: 'any' },
    { key: 'IdTarget', label: 'Dòng tải mục tiêu Id* (tìm γ)', unit: 'A (tùy chọn)', step: 'any' },
  ],
};

const FORMULAS: Record<CalcTab, string> = {
  buck:
    '**Công thức Buck (CCM lý tưởng):**\n' +
    '$$V_o = D V_s, \\quad I_o = I_L = \\frac{V_o}{R}, \\quad \\Delta i_L = \\frac{(V_s - V_o)D}{L f_s}, \\quad I_{L,\\max/\\min} = I_L \\pm \\frac{\\Delta i_L}{2}$$\n' +
    '$$\\Delta V_o \\text{ (bỏ qua ESR)} = \\frac{\\Delta i_L}{8 C f_s}, \\quad L_{\\text{cr}} = \\frac{(1-D)R}{2 f_s}, \\quad R_{\\text{cr}} = \\frac{2 L f_s}{1-D}$$\n' +
    '*Nếu $L < L_{\\text{cr}}$ (DCM):* $M = \\frac{V_o}{V_s} = \\frac{2}{1 + \\sqrt{1 + 4K/D^2}}$ với $K = \\frac{2 L f_s}{R}$.',

  boost:
    '**Công thức Boost (CCM lý tưởng):**\n' +
    '$$V_o = \\frac{V_s}{1-D}, \\quad I_o = I_D = \\frac{V_o}{R}, \\quad I_L = \\frac{I_o}{1-D}, \\quad \\Delta i_L = \\frac{V_s D}{L f_s}$$\n' +
    '$$\\Delta V_o \\text{ (bỏ qua ESR)} = \\frac{V_o D}{R C f_s}, \\quad V_{S,\\max} = V_{D,\\max} = V_o, \\quad L_{\\text{cr}} = \\frac{D(1-D)^2 R}{2 f_s}, \\quad R_{\\text{cr}} = \\frac{2 L f_s}{D(1-D)^2}$$\n' +
    '*Nếu $L < L_{\\text{cr}}$ (DCM):* $M = \\frac{V_o}{V_s} = \\frac{1 + \\sqrt{1 + 4 D^2 / K}}{2}$ với $K = \\frac{2 L f_s}{R}$.',

  buckboost:
    '**Công thức Buck–Boost đảo cực (CCM lý tưởng):**\n' +
    '$$V_o = -V_s \\frac{D}{1-D}, \\quad |V_o| = V_s \\frac{D}{1-D}, \\quad I_o = \\frac{|V_o|}{R}, \\quad I_L = \\frac{I_o}{1-D}, \\quad \\Delta i_L = \\frac{V_s D}{L f_s}$$\n' +
    '$$\\Delta V_o \\text{ (bỏ qua ESR)} = \\frac{|V_o| D}{R C f_s}, \\quad V_{S,\\max} = V_s + |V_o|, \\quad L_{\\text{cr}} = \\frac{(1-D)^2 R}{2 f_s}, \\quad R_{\\text{cr}} = \\frac{2 L f_s}{(1-D)^2}$$\n' +
    '*Nếu $L < L_{\\text{cr}}$ (DCM):* $|V_o| = \\frac{V_s D}{\\sqrt{K}}$ với $K = \\frac{2 L f_s}{R}$.',

  'hbridge-sq':
    '**Công thức Cầu H 1 pha Sóng vuông Bipolar ($\\pm V_{dc}$):**\n' +
    '$$V_{\\text{rms}} = V_{dc}, \\quad V_{1,\\text{rms}} = \\frac{2\\sqrt{2}}{\\pi} V_{dc} \\approx 0.9003\\,V_{dc}, \\quad V_{n,\\text{rms}} = \\frac{V_{1,\\text{rms}}}{n} \\; (n = 1, 3, 5, \\dots)$$\n' +
    '$$|Z_n| = \\sqrt{R^2 + (2\\pi n f_1 L)^2}, \\quad I_{n,\\text{rms}} = \\frac{V_{n,\\text{rms}}}{|Z_n|}, \\quad \\varphi_1 = \\arctan\\!\\left(\\frac{2\\pi f_1 L}{R}\\right), \\quad P_1 = V_{1,\\text{rms}} I_{1,\\text{rms}} \\cos\\varphi_1$$',

  'hbridge-pwm':
    '**Công thức Cầu H 1 pha SinPWM Bipolar (vùng tuyến tính $0 < M \\le 1$):**\n' +
    '$$m_f = \\frac{f_c}{f_1}, \\quad \\hat{V}_1 = M V_{dc}, \\quad V_{1,\\text{rms}} = \\frac{M V_{dc}}{\\sqrt{2}}$$\n' +
    '$$|Z_1| = \\sqrt{R^2 + (2\\pi f_1 L)^2}, \\quad I_{1,\\text{rms}} = \\frac{V_{1,\\text{rms}}}{|Z_1|}, \\quad \\varphi_1 = \\arctan\\!\\left(\\frac{2\\pi f_1 L}{R}\\right), \\quad P_1 = I_{1,\\text{rms}}^2 R$$',

  '3ph-sixstep':
    '**Công thức 3 pha Six-step $180^\\circ$ (tải sao $Y$ cô lập):**\n' +
    '$$V_{LL1,\\text{rms}} = \\frac{\\sqrt{6}}{\\pi} V_{dc} \\approx 0.7797\\,V_{dc}, \\quad V_{ph1,\\text{rms}} = \\frac{\\sqrt{2}}{\\pi} V_{dc} = \\frac{V_{LL1,\\text{rms}}}{\\sqrt{3}} \\approx 0.4502\\,V_{dc}$$\n' +
    '$$|Z_1| = \\sqrt{R^2 + (2\\pi f_1 L)^2}, \\quad I_{ph1,\\text{rms}} = \\frac{V_{ph1,\\text{rms}}}{|Z_1|}, \\quad \\varphi_1 = \\arctan\\!\\left(\\frac{2\\pi f_1 L}{R}\\right)$$\n' +
    'Mức áp tức thời: Cực $v_{kO} = \\pm \\frac{V_{dc}}{2}$; trung tính $v_{NO} = \\pm \\frac{V_{dc}}{6}$; pha $v_{kN} = \\pm \\frac{V_{dc}}{3}, \\pm \\frac{2V_{dc}}{3}$ (triệt tiêu hài bội 3).',

  '3ph-sinpwm':
    '**Công thức 3 pha SinPWM (tải sao $Y$, vùng tuyến tính $0 < M \\le 1$):**\n' +
    '$$f_c = m_f f_1, \\quad V_{ph1,\\text{rms}} = \\frac{M V_{dc}}{2\\sqrt{2}} \\approx 0.3536\\,M V_{dc}, \\quad V_{LL1,\\text{rms}} = \\frac{\\sqrt{3}\\,M V_{dc}}{2\\sqrt{2}} \\approx 0.6124\\,M V_{dc}$$\n' +
    '$$|Z_1| = \\sqrt{R^2 + (2\\pi f_1 L)^2}, \\quad I_{ph1,\\text{rms}} = \\frac{V_{ph1,\\text{rms}}}{|Z_1|}, \\quad \\varphi_1 = \\arctan\\!\\left(\\frac{2\\pi f_1 L}{R}\\right)$$\n' +
    '*Lưu ý:* Chọn $m_f$ là **số nguyên lẻ bội của 3** (vd: $15, 21, 27\\dots$) để triệt tiêu hài bội 3 và hài chẵn.',

  'dcdc-2q4q':
    '**Công thức Bộ biến đổi DC–DC 2Q & 4Q Cầu H lưỡng cực (Tải $R–L–E$, dòng liên tục):**\n' +
    '• **Chế độ 2Q:** $U_d = \\gamma U \\in [0, U]$, tìm $\\gamma$ theo dòng mục tiêu: $\\gamma_{\\text{req}} = \\frac{E + I_d^* R}{U}$\n' +
    '• **Chế độ 4Q (Cầu H bipolar):** $U_d = (2\\gamma - 1)U \\in [-U, U]$, tìm $\\gamma$: $\\gamma_{\\text{req}} = \\frac{1}{2}\\!\\left(1 + \\frac{E + I_d^* R}{U}\\right)$\n' +
    '$$I_d = \\frac{U_d - E}{R}, \\quad P_d = U_d \\cdot I_d, \\quad P_E = E \\cdot I_d, \\quad P_R = I_d^2 R$$\n' +
    '*Chiều truyền công suất:* $P_d > 0 \\Rightarrow$ **Nguồn → Tải**; $P_d < 0 \\Rightarrow$ **Tải → Nguồn (Hãm tái sinh)**.',
};

interface OutputMetric {
  label: string;
  value: string;
  sub?: string;
  highlight?: boolean;
}

interface CalcResult {
  error?: string;
  badges?: Array<{ text: string; tone: 'emerald' | 'amber' | 'rose' | 'teal' }>;
  warnings?: string[];
  metrics: OutputMetric[];
}

function fmt(n: number, digits = 4): string {
  if (!Number.isFinite(n)) return '—';
  const abs = Math.abs(n);
  if (abs === 0) return '0';
  if (abs < 0.001) return n.toExponential(3);
  return Number(n.toFixed(digits)).toLocaleString('en-US', {
    maximumFractionDigits: digits,
  });
}

function fmtRippleVoltage(volts: number): string {
  if (!Number.isFinite(volts)) return '—';
  if (Math.abs(volts) < 1) {
    return `${fmt(volts * 1000, 2)} mV (${fmt(volts, 5)} V)`;
  }
  return `${fmt(volts, 4)} V`;
}

function fmtInductance(mH: number): string {
  if (!Number.isFinite(mH)) return '—';
  if (mH < 1) {
    return `${fmt(mH, 4)} mH (${fmt(mH * 1000, 2)} µH)`;
  }
  return `${fmt(mH, 4)} mH`;
}

function computeTab(
  tab: CalcTab,
  raw: Record<string, string>,
  quadMode: QuadMode = '4q'
): CalcResult {
  const num = (k: string) => {
    const v = Number.parseFloat(raw[k] ?? '');
    return Number.isFinite(v) ? v : NaN;
  };

  if (tab === 'buck' || tab === 'boost' || tab === 'buckboost') {
    const Vs = num('Vs');
    const D = num('D');
    const L_mH = num('L');
    const C_uF = num('C');
    const fs_kHz = num('fs');
    const R = num('R');

    if ([Vs, D, L_mH, C_uF, fs_kHz, R].some((x) => Number.isNaN(x))) {
      return { error: 'Vui lòng nhập đầy đủ giá trị số hợp lệ cho tất cả các ô.', metrics: [] };
    }
    if (Vs <= 0 || L_mH <= 0 || C_uF <= 0 || fs_kHz <= 0 || R <= 0) {
      return { error: 'Các thông số Vs, L, C, fs, R phải lớn hơn 0.', metrics: [] };
    }
    if (D <= 0 || D >= 1) {
      return { error: 'Tỷ số đóng D phải nằm trong khoảng (0, 1).', metrics: [] };
    }

    const L = L_mH * 1e-3;
    const C = C_uF * 1e-6;
    const fs = fs_kHz * 1e3;
    const K = (2 * L * fs) / R;

    if (tab === 'buck') {
      const Lcr_mH = (((1 - D) * R) / (2 * fs)) * 1e3;
      const Rcr = (2 * L * fs) / (1 - D);
      const isCCM = K >= 1 - D - 1e-12;

      let Vo: number, Io: number, IL: number, diL: number, IL_max: number, IL_min: number, dVo: number;
      if (isCCM) {
        Vo = D * Vs;
        Io = Vo / R;
        IL = Io;
        diL = ((Vs - Vo) * D) / (L * fs);
        IL_max = IL + diL / 2;
        IL_min = IL - diL / 2;
        dVo = diL / (8 * C * fs);
      } else {
        const M = 2 / (1 + Math.sqrt(1 + (4 * K) / (D * D)));
        Vo = M * Vs;
        Io = Vo / R;
        IL = Io;
        IL_max = ((Vs - Vo) * D) / (L * fs);
        IL_min = 0;
        diL = IL_max;
        const D2 = (D * (Vs - Vo)) / Vo;
        dVo =
          IL_max > Io
            ? ((IL_max - Io) ** 2 * (D + D2)) / (2 * IL_max * C * fs)
            : diL / (8 * C * fs);
      }

      return {
        badges: [
          {
            text: isCCM
              ? 'Chế độ CCM (Dòng liên tục)'
              : 'Chế độ DCM (Dòng gián đoạn — đã tự tính theo công thức DCM)',
            tone: isCCM ? 'emerald' : 'amber',
          },
        ],
        warnings: !isCCM
          ? [
              `Vì L = ${fmt(L_mH, 3)} mH < L_cr = ${fmt(Lcr_mH, 4)} mH (hoặc R > R_cr), mạch chạy ở DCM nên Vo tăng cao hơn D·Vs = ${fmt(D * Vs, 2)} V.`,
            ]
          : undefined,
        metrics: [
          { label: 'Điện áp đầu ra Vo', value: `${fmt(Vo, 4)} V`, highlight: true },
          { label: 'Dòng tải trung bình Io', value: `${fmt(Io, 4)} A` },
          { label: 'Dòng cuộn cảm TB IL', value: `${fmt(IL, 4)} A` },
          { label: 'Độ gợn dòng ΔiL', value: `${fmt(diL, 4)} A (${fmt(diL * 1000, 2)} mA)` },
          { label: 'Dòng đỉnh IL,max', value: `${fmt(IL_max, 4)} A` },
          { label: 'Dòng đáy IL,min', value: `${fmt(IL_min, 4)} A` },
          { label: 'Độ gợn áp ΔVo (no ESR)', value: fmtRippleVoltage(dVo) },
          { label: 'Điện cảm tới hạn L_cr', value: fmtInductance(Lcr_mH) },
          { label: 'Điện trở tải tới hạn R_cr', value: `${fmt(Rcr, 2)} Ω` },
        ],
      };
    }

    if (tab === 'boost') {
      const Kcrit = D * (1 - D) ** 2;
      const Lcr_mH = ((Kcrit * R) / (2 * fs)) * 1e3;
      const Rcr = (2 * L * fs) / Kcrit;
      const isCCM = K >= Kcrit - 1e-12;

      let Vo: number, Io: number, ID: number, IL: number, diL: number, IL_min: number, dVo: number;
      if (isCCM) {
        Vo = Vs / (1 - D);
        Io = Vo / R;
        ID = Io;
        IL = Io / (1 - D);
        diL = (Vs * D) / (L * fs);
        IL_min = IL - diL / 2;
        dVo = (Vo * D) / (R * C * fs);
      } else {
        const M = (1 + Math.sqrt(1 + (4 * D * D) / K)) / 2;
        Vo = M * Vs;
        Io = Vo / R;
        ID = Io;
        const IL_max = (Vs * D) / (L * fs);
        const D2 = (D * Vs) / (Vo - Vs);
        IL = 0.5 * IL_max * (D + D2);
        IL_min = 0;
        diL = IL_max;
        dVo =
          IL_max > Io
            ? ((IL_max - Io) ** 2 * D2) / (2 * IL_max * C * fs)
            : (Vo * D) / (R * C * fs);
      }
      const VS_max = Vo;

      return {
        badges: [
          {
            text: isCCM
              ? 'Chế độ CCM (Dòng liên tục)'
              : 'Chế độ DCM (Dòng gián đoạn — đã tự tính theo công thức DCM)',
            tone: isCCM ? 'emerald' : 'amber',
          },
        ],
        warnings: !isCCM
          ? [
              `Vì L = ${fmt(L_mH, 3)} mH < L_cr = ${fmt(Lcr_mH, 4)} mH (hoặc R > R_cr), mạch chạy ở DCM nên Vo tăng cao hơn Vs/(1-D) = ${fmt(Vs / (1 - D), 2)} V.`,
            ]
          : undefined,
        metrics: [
          { label: 'Điện áp đầu ra Vo', value: `${fmt(Vo, 4)} V`, highlight: true },
          { label: 'Dòng tải trung bình Io', value: `${fmt(Io, 4)} A` },
          { label: 'Dòng diode TB ID', value: `${fmt(ID, 4)} A` },
          { label: 'Dòng cuộn cảm TB IL', value: `${fmt(IL, 4)} A`, highlight: true },
          { label: 'Độ gợn dòng ΔiL', value: `${fmt(diL, 4)} A (${fmt(diL * 1000, 2)} mA)` },
          { label: 'Dòng đáy IL,min', value: `${fmt(IL_min, 4)} A` },
          { label: 'Độ gợn áp ΔVo (no ESR)', value: fmtRippleVoltage(dVo) },
          { label: 'Áp khóa cực đại V_S,max', value: `${fmt(VS_max, 4)} V` },
          { label: 'Điện cảm tới hạn L_cr', value: fmtInductance(Lcr_mH) },
          { label: 'Điện trở tải tới hạn R_cr', value: `${fmt(Rcr, 2)} Ω` },
        ],
      };
    }

    // buckboost
    const Kcrit = (1 - D) ** 2;
    const Lcr_mH = ((Kcrit * R) / (2 * fs)) * 1e3;
    const Rcr = (2 * L * fs) / Kcrit;
    const isCCM = K >= Kcrit - 1e-12;

    let absVo: number, Vo: number, Io: number, IL: number, diL: number, IL_min: number, dVo: number;
    if (isCCM) {
      absVo = (Vs * D) / (1 - D);
      Vo = -absVo;
      Io = absVo / R;
      IL = Io / (1 - D);
      diL = (Vs * D) / (L * fs);
      IL_min = IL - diL / 2;
      dVo = (absVo * D) / (R * C * fs);
    } else {
      absVo = (Vs * D) / Math.sqrt(K);
      Vo = -absVo;
      Io = absVo / R;
      const IL_max = (Vs * D) / (L * fs);
      const D2 = Math.sqrt(K);
      IL = 0.5 * IL_max * (D + D2);
      IL_min = 0;
      diL = IL_max;
      dVo =
        IL_max > Io
          ? ((IL_max - Io) ** 2 * D2) / (2 * IL_max * C * fs)
          : (absVo * D) / (R * C * fs);
    }
    const VS_max = Vs + absVo;

    return {
      badges: [
        {
          text: isCCM
            ? 'Chế độ CCM (Dòng liên tục)'
            : 'Chế độ DCM (Dòng gián đoạn — đã tự tính theo công thức DCM)',
          tone: isCCM ? 'emerald' : 'amber',
        },
      ],
      warnings: !isCCM
        ? [
            `Vì L = ${fmt(L_mH, 3)} mH < L_cr = ${fmt(Lcr_mH, 4)} mH, mạch chạy DCM nên |Vo| lớn hơn Vs·D/(1-D) = ${fmt((Vs * D) / (1 - D), 2)} V.`,
          ]
        : undefined,
      metrics: [
        { label: 'Điện áp đầu ra Vo (có dấu)', value: `${fmt(Vo, 4)} V`, highlight: true },
        { label: 'Độ lớn |Vo|', value: `${fmt(absVo, 4)} V` },
        { label: 'Dòng tải trung bình Io', value: `${fmt(Io, 4)} A` },
        { label: 'Dòng cuộn cảm TB IL', value: `${fmt(IL, 4)} A` },
        { label: 'Độ gợn dòng ΔiL', value: `${fmt(diL, 4)} A (${fmt(diL * 1000, 2)} mA)` },
        { label: 'Dòng đáy IL,min', value: `${fmt(IL_min, 4)} A` },
        { label: 'Độ gợn áp ΔVo (no ESR)', value: fmtRippleVoltage(dVo) },
        { label: 'Áp khóa cực đại V_S,max', value: `${fmt(VS_max, 4)} V` },
        { label: 'Điện cảm tới hạn L_cr', value: fmtInductance(Lcr_mH) },
        { label: 'Điện trở tải tới hạn R_cr', value: `${fmt(Rcr, 2)} Ω` },
      ],
    };
  }

  if (tab === 'hbridge-sq') {
    const Vdc = num('Vdc');
    const f1 = num('f1');
    const R = num('R');
    const L_mH = num('L');
    if ([Vdc, f1, R, L_mH].some((x) => Number.isNaN(x))) {
      return { error: 'Vui lòng nhập đầy đủ giá trị số hợp lệ.', metrics: [] };
    }
    if (Vdc <= 0 || f1 <= 0 || R <= 0 || L_mH < 0) {
      return { error: 'Vdc, f1, R phải > 0 và L phải ≥ 0.', metrics: [] };
    }

    const L = L_mH * 1e-3;
    const w1 = 2 * Math.PI * f1;
    const XL1 = w1 * L;
    const Vrms = Vdc;
    const V1_rms = ((2 * Math.SQRT2) / Math.PI) * Vdc;
    const Z1 = Math.hypot(R, XL1);
    const I1_rms = V1_rms / Z1;
    const V3_rms = V1_rms / 3;
    const Z3 = Math.hypot(R, 3 * XL1);
    const I3_rms = V3_rms / Z3;
    const V5_rms = V1_rms / 5;
    const Z5 = Math.hypot(R, 5 * XL1);
    const I5_rms = V5_rms / Z5;
    const phi1Deg = (Math.atan2(XL1, R) * 180) / Math.PI;
    const cosphi1 = R / Z1;
    const P1 = V1_rms * I1_rms * cosphi1;

    return {
      badges: [{ text: 'Sóng vuông Bipolar • Chỉ có hài lẻ (n = 1, 3, 5...)', tone: 'teal' }],
      metrics: [
        { label: 'Mức điện áp ra ±Vdc', value: `+${fmt(Vdc, 2)} V / -${fmt(Vdc, 2)} V` },
        { label: 'Trị hiệu dụng toàn phần Vrms', value: `${fmt(Vrms, 2)} V` },
        { label: 'Áp cơ bản V1_rms', value: `${fmt(V1_rms, 2)} V`, highlight: true },
        { label: 'Tổng trở cơ bản |Z1|', value: `${fmt(Z1, 4)} Ω` },
        { label: 'Dòng cơ bản I1_rms', value: `${fmt(I1_rms, 2)} A`, highlight: true },
        { label: 'Áp hài bậc 3 (V3_rms)', value: `${fmt(V3_rms, 2)} V` },
        { label: 'Dòng hài bậc 3 (I3_rms)', value: `${fmt(I3_rms, 2)} A` },
        { label: 'Áp hài bậc 5 (V5_rms)', value: `${fmt(V5_rms, 2)} V` },
        { label: 'Dòng hài bậc 5 (I5_rms)', value: `${fmt(I5_rms, 2)} A` },
        { label: 'Góc lệch pha φ1', value: `${fmt(phi1Deg, 2)}°` },
        { label: 'Hệ số công suất cơ bản cos φ1', value: fmt(cosphi1, 4) },
        { label: 'Công suất tác dụng P1', value: `${fmt(P1, 2)} W` },
      ],
    };
  }

  if (tab === 'hbridge-pwm') {
    const Vdc = num('Vdc');
    const M = num('M');
    const f1 = num('f1');
    const fc_kHz = num('fc');
    const R = num('R');
    const L_mH = num('L');
    if ([Vdc, M, f1, fc_kHz, R, L_mH].some((x) => Number.isNaN(x))) {
      return { error: 'Vui lòng nhập đầy đủ giá trị số hợp lệ.', metrics: [] };
    }
    if (Vdc <= 0 || M <= 0 || f1 <= 0 || fc_kHz <= 0 || R <= 0 || L_mH < 0) {
      return { error: 'Vdc, M, f1, fc, R phải > 0 và L ≥ 0.', metrics: [] };
    }

    const mf = (fc_kHz * 1e3) / f1;
    const L = L_mH * 1e-3;
    const XL1 = 2 * Math.PI * f1 * L;
    const V1_rms = (M * Vdc) / Math.SQRT2;
    const Z1 = Math.hypot(R, XL1);
    const I1_rms = V1_rms / Z1;
    const phi1Deg = (Math.atan2(XL1, R) * 180) / Math.PI;
    const P1 = I1_rms * I1_rms * R;
    const isOvermod = M > 1;

    return {
      badges: [
        isOvermod
          ? { text: `Quá điều chế (M = ${fmt(M, 2)} > 1)`, tone: 'rose' }
          : { text: `Vùng tuyến tính (M = ${fmt(M, 2)} ≤ 1)`, tone: 'emerald' },
      ],
      warnings: isOvermod
        ? [
            `Cảnh báo quá điều chế (M > 1): V1_rms không còn tăng tuyến tính theo M·Vdc/√2 mà bị bão hòa dần về mức sóng vuông (${fmt(((2 * Math.SQRT2) / Math.PI) * Vdc, 2)} V) và xuất hiện hài bậc thấp (3, 5, 7...).`,
          ]
        : undefined,
      metrics: [
        { label: 'Tỷ số tần số mf = fc / f1', value: fmt(mf, 2) },
        {
          label: isOvermod ? 'V1_rms (theo công thức tuyến tính)' : 'Áp cơ bản V1_rms',
          value: `${fmt(V1_rms, 2)} V`,
          highlight: true,
        },
        { label: 'Tổng trở cơ bản |Z1|', value: `${fmt(Z1, 4)} Ω` },
        { label: 'Dòng cơ bản I1_rms', value: `${fmt(I1_rms, 2)} A`, highlight: true },
        { label: 'Góc lệch pha φ1', value: `${fmt(phi1Deg, 2)}°` },
        { label: 'Công suất tác dụng cơ bản P1', value: `${fmt(P1, 2)} W` },
      ],
    };
  }

  if (tab === '3ph-sixstep') {
    const Vdc = num('Vdc');
    const f1 = num('f1');
    const R = num('R');
    const L_mH = num('L');
    if ([Vdc, f1, R, L_mH].some((x) => Number.isNaN(x))) {
      return { error: 'Vui lòng nhập đầy đủ giá trị số hợp lệ.', metrics: [] };
    }
    if (Vdc <= 0 || f1 <= 0 || R <= 0 || L_mH < 0) {
      return { error: 'Vdc, f1, R phải > 0 và L ≥ 0.', metrics: [] };
    }

    const L = L_mH * 1e-3;
    const XL1 = 2 * Math.PI * f1 * L;
    const VLL1_rms = (Math.sqrt(6) / Math.PI) * Vdc;
    const Vph1_rms = (Math.SQRT2 / Math.PI) * Vdc;
    const Z1 = Math.hypot(R, XL1);
    const Iph1_rms = Vph1_rms / Z1;
    const phi1Deg = (Math.atan2(XL1, R) * 180) / Math.PI;

    return {
      badges: [
        { text: 'Six-step 180° • Tải Y cô lập • Triệt tiêu hài bội 3', tone: 'teal' },
      ],
      metrics: [
        { label: 'Áp dây cơ bản VLL1_rms', value: `${fmt(VLL1_rms, 2)} V`, highlight: true },
        { label: 'Áp pha cơ bản Vph1_rms', value: `${fmt(Vph1_rms, 2)} V`, highlight: true },
        { label: 'Tổng trở mỗi pha |Z1|', value: `${fmt(Z1, 4)} Ω` },
        { label: 'Dòng pha cơ bản Iph1_rms', value: `${fmt(Iph1_rms, 2)} A`, highlight: true },
        { label: 'Góc lệch pha φ1', value: `${fmt(phi1Deg, 2)}°` },
        { label: 'Mức áp cực nhánh (±Vdc/2)', value: `±${fmt(Vdc / 2, 2)} V` },
        { label: 'Điện thế trung tính vNO (±Vdc/6)', value: `±${fmt(Vdc / 6, 2)} V` },
        {
          label: 'Mức áp pha (±Vdc/3 & ±2Vdc/3)',
          value: `±${fmt(Vdc / 3, 2)} V và ±${fmt((2 * Vdc) / 3, 2)} V`,
        },
      ],
    };
  }

  if (tab === 'dcdc-2q4q') {
    const U = num('U');
    const gamma = num('gamma');
    const R = num('R');
    const E = num('E');
    const IdTargetRaw = (raw.IdTarget ?? '').trim();
    const hasTarget = IdTargetRaw.length > 0;
    const IdTarget = hasTarget ? num('IdTarget') : NaN;

    if ([U, gamma, R, E].some((x) => Number.isNaN(x))) {
      return { error: 'Vui lòng nhập đầy đủ giá trị số hợp lệ cho U, γ, R, E.', metrics: [] };
    }
    if (U <= 0 || R <= 0) {
      return { error: 'Điện áp nguồn U và điện trở R phải lớn hơn 0.', metrics: [] };
    }
    if (gamma < 0 || gamma > 1) {
      return { error: 'Tỷ số đóng cắt γ phải nằm trong đoạn [0, 1].', metrics: [] };
    }
    if (hasTarget && Number.isNaN(IdTarget)) {
      return { error: 'Dòng tải mục tiêu Id* không hợp lệ.', metrics: [] };
    }

    const Ud = quadMode === '2q' ? gamma * U : (2 * gamma - 1) * U;
    const Id = (Ud - E) / R;
    const Pd = Ud * Id;
    const PE = E * Id;
    const PR = Id * Id * R;

    const warnings: string[] = [];
    let gammaReqText = '— (chưa nhập Id*)';
    if (hasTarget) {
      const UdReq = E + IdTarget * R;
      const gammaReq = quadMode === '2q' ? UdReq / U : 0.5 * (1 + UdReq / U);
      gammaReqText = `${fmt(gammaReq, 4)} (ứng với Ud* = ${fmt(UdReq, 2)} V)`;
      if (gammaReq < 0 || gammaReq > 1) {
        warnings.push(
          `Với Id* = ${fmt(IdTarget, 2)} A cần Ud* = ${fmt(UdReq, 2)} V ⇒ γ_req = ${fmt(
            gammaReq,
            4
          )} nằm ngoài [0, 1]!${
            quadMode === '2q' && UdReq < 0
              ? ' Bộ 2Q không tạo được Ud âm — hãy chuyển sang chế độ 4Q (Cầu H lưỡng cực).'
              : ''
          }`
        );
      }
    }

    const powerBadge: { text: string; tone: 'emerald' | 'amber' | 'rose' | 'teal' } =
      Pd > 1e-6
        ? { text: 'Nguồn → Tải (Cấp năng lượng / Động cơ)', tone: 'emerald' }
        : Pd < -1e-6
          ? { text: 'Tải → Nguồn (Hãm tái sinh / Hoàn năng lượng)', tone: 'amber' }
          : { text: 'Cân bằng công suất (Pd = 0)', tone: 'teal' };

    return {
      badges: [
        {
          text: quadMode === '2q' ? '2 góc phần tư (Ud = γU)' : '4 góc phần tư Cầu H (Ud = (2γ − 1)U)',
          tone: 'teal',
        },
        powerBadge,
      ],
      warnings: warnings.length > 0 ? warnings : undefined,
      metrics: [
        { label: 'Điện áp trung bình đầu ra Ud', value: `${fmt(Ud, 4)} V`, highlight: true },
        { label: 'Dòng trung bình qua tải Id', value: `${fmt(Id, 4)} A`, highlight: true },
        {
          label: 'Công suất phía bộ biến đổi Pd = Ud·Id',
          value: `${fmt(Pd, 2)} W`,
          highlight: true,
        },
        { label: 'Công suất phần sức điện động PE = E·Id', value: `${fmt(PE, 2)} W` },
        { label: 'Tổn hao trên điện trở PR = Id²·R', value: `${fmt(PR, 2)} W` },
        { label: 'γ cần thiết để đạt Id*', value: gammaReqText },
      ],
    };
  }

  // 3ph-sinpwm
  const Vdc = num('Vdc');
  const M = num('M');
  const f1 = num('f1');
  const mf = num('mf');
  const R = num('R');
  const L_mH = num('L');
  if ([Vdc, M, f1, mf, R, L_mH].some((x) => Number.isNaN(x))) {
    return { error: 'Vui lòng nhập đầy đủ giá trị số hợp lệ.', metrics: [] };
  }
  if (Vdc <= 0 || M <= 0 || f1 <= 0 || mf <= 0 || R <= 0 || L_mH < 0) {
    return { error: 'Vdc, M, f1, mf, R phải > 0 và L ≥ 0.', metrics: [] };
  }

  const fc = mf * f1;
  const L = L_mH * 1e-3;
  const XL1 = 2 * Math.PI * f1 * L;
  const Vph1_rms = (M * Vdc) / (2 * Math.SQRT2);
  const VLL1_rms = Math.sqrt(3) * Vph1_rms;
  const Z1 = Math.hypot(R, XL1);
  const Iph1_rms = Vph1_rms / Z1;
  const phi1Deg = (Math.atan2(XL1, R) * 180) / Math.PI;

  const isOddTriple = Number.isInteger(mf) && mf % 2 === 1 && mf % 3 === 0;
  const isOvermod = M > 1;
  const warnings: string[] = [];
  if (!isOddTriple) {
    warnings.push(
      `mf = ${fmt(mf, 2)} KHÔNG phải số nguyên lẻ bội 3! Trong SinPWM 3 pha, nên chọn mf là số nguyên lẻ chia hết cho 3 (vd: 9, 15, 21, 27...) để sóng đồng bộ 3 pha, triệt tiêu hài chẵn và hài cụm trung tâm mf.`,
    );
  }
  if (isOvermod) {
    warnings.push(
      `Cảnh báo quá điều chế (M = ${fmt(M, 2)} > 1): Công thức tuyến tính không còn đúng, xuất hiện hài bậc thấp (5, 7, 11...).`,
    );
  }

  return {
    badges: [
      isOddTriple
        ? { text: `mf = ${mf} đạt chuẩn lẻ bội 3 (đồng bộ 3 pha)`, tone: 'emerald' }
        : { text: `mf = ${fmt(mf, 2)} chưa phải lẻ bội 3`, tone: 'amber' },
      isOvermod
        ? { text: `Quá điều chế (M = ${fmt(M, 2)} > 1)`, tone: 'rose' }
        : { text: `Tuyến tính (M = ${fmt(M, 2)} ≤ 1)`, tone: 'teal' },
    ],
    warnings: warnings.length > 0 ? warnings : undefined,
    metrics: [
      {
        label: 'Tần số sóng mang fc = mf · f1',
        value: fc >= 1000 ? `${fmt(fc, 2)} Hz (${fmt(fc / 1000, 3)} kHz)` : `${fmt(fc, 2)} Hz`,
      },
      { label: 'Áp pha cơ bản Vph1_rms', value: `${fmt(Vph1_rms, 2)} V`, highlight: true },
      { label: 'Áp dây cơ bản VLL1_rms', value: `${fmt(VLL1_rms, 2)} V`, highlight: true },
      { label: 'Tổng trở mỗi pha |Z1|', value: `${fmt(Z1, 4)} Ω` },
      { label: 'Dòng pha cơ bản Iph1_rms', value: `${fmt(Iph1_rms, 2)} A`, highlight: true },
      { label: 'Góc lệch pha φ1', value: `${fmt(phi1Deg, 2)}°` },
    ],
  };
}

function getBadgeStyle(tone: 'emerald' | 'amber' | 'rose' | 'teal'): string {
  switch (tone) {
    case 'emerald':
      return 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700';
    case 'amber':
      return 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700';
    case 'rose':
      return 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-700';
    case 'teal':
      return 'bg-teal-100 text-teal-800 border-teal-300 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-700';
  }
}

export function QuickCalculator() {
  const [activeTab, setActiveTab] = useState<CalcTab>('buck');
  const [quadMode, setQuadMode] = useState<QuadMode>('4q');
  const [inputsByTab, setInputsByTab] = useState<Record<CalcTab, Record<string, string>>>(
    () => ({
      buck: { ...PRESETS.buck },
      boost: { ...PRESETS.boost },
      buckboost: { ...PRESETS.buckboost },
      'hbridge-sq': { ...PRESETS['hbridge-sq'] },
      'hbridge-pwm': { ...PRESETS['hbridge-pwm'] },
      '3ph-sixstep': { ...PRESETS['3ph-sixstep'] },
      '3ph-sinpwm': { ...PRESETS['3ph-sinpwm'] },
      'dcdc-2q4q': { ...PRESETS['dcdc-2q4q'] },
    }),
  );

  const currentTabMeta = TABS.find((t) => t.id === activeTab)!;
  const currentInputs = inputsByTab[activeTab];
  const currentFields = FIELD_SPECS[activeTab];

  const result = useMemo(
    () => computeTab(activeTab, currentInputs, quadMode),
    [activeTab, currentInputs, quadMode],
  );

  const handleFieldChange = (key: string, value: string) => {
    setInputsByTab((prev) => ({
      ...prev,
      [activeTab]: {
        ...prev[activeTab],
        [key]: value,
      },
    }));
  };

  const handleLoadPreset = () => {
    setInputsByTab((prev) => ({
      ...prev,
      [activeTab]: { ...PRESETS[activeTab] },
    }));
  };

  return (
    <div className="space-y-5">
      {/* Header + 7 Circuit Tabs */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              Máy tính Nhanh &amp; Kiểm tra Công thức EE2021
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Giải nhanh 8 mạch trọng tâm DC–DC (gồm 2Q/4Q tải R–L–E) và DC–AC, tự phát hiện chế độ CCM/DCM, quá điều chế (<em>M</em> &gt; 1) và điều kiện <em>m<sub>f</sub></em> 3 pha.
            </p>
          </div>
        </div>

        {/* 7 Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-teal-600 border-teal-600 text-white shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-stone-800 dark:text-stone-100 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      active
                        ? 'bg-white/20 text-white'
                        : tab.chapter === 'DC-DC'
                          ? 'bg-teal-100 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300'
                          : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300'
                    }`}
                  >
                    {tab.chapter}
                  </span>
                </div>
                <div className="text-xs sm:text-sm font-semibold mt-1 line-clamp-1">
                  {tab.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Solver Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Input Form */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
              Thông số đầu vào
            </h3>
            <button
              type="button"
              onClick={handleLoadPreset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-xs font-semibold transition-colors cursor-pointer"
              title={currentTabMeta.presetLabel}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Nạp số liệu mẫu đề cương
            </button>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400">
            Gợi ý đề cương: <span className="font-medium">{currentTabMeta.presetLabel}</span>
          </div>

          {activeTab === 'dcdc-2q4q' && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setQuadMode('2q')}
                  className={`py-1.5 px-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    quadMode === '2q'
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  2Q (Ud = γU)
                </button>
                <button
                  type="button"
                  onClick={() => setQuadMode('4q')}
                  className={`py-1.5 px-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    quadMode === '4q'
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  4Q Cầu H (Ud = (2γ−1)U)
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setQuadMode('2q');
                    setInputsByTab((prev) => ({
                      ...prev,
                      'dcdc-2q4q': { U: '200', gamma: '0.65', R: '2', E: '40', IdTarget: '15' },
                    }));
                  }}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800 hover:bg-teal-100 dark:hover:bg-teal-900/60 cursor-pointer"
                >
                  Mẫu HK152 (2Q cấp nguồn)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuadMode('4q');
                    setInputsByTab((prev) => ({
                      ...prev,
                      'dcdc-2q4q': { U: '220', gamma: '0.35', R: '2', E: '-100', IdTarget: '15' },
                    }));
                  }}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/60 cursor-pointer"
                >
                  Mẫu HK231 (4Q tái sinh)
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {currentFields.map((field) => (
              <label key={field.key} className="block space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold text-stone-800 dark:text-stone-200">
                  <span>{field.label}</span>
                  <span className="text-slate-500 dark:text-slate-400 font-normal">
                    {field.unit}
                  </span>
                </div>
                <input
                  type="number"
                  step={field.step ?? 'any'}
                  value={currentInputs[field.key] ?? ''}
                  onChange={(e) => handleFieldChange(field.key, e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-stone-900 dark:text-stone-100 px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </label>
            ))}
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-base font-bold text-stone-900 dark:text-stone-100">
                Kết quả tính toán — {currentTabMeta.shortLabel}
              </h3>
              {result.badges && (
                <div className="flex flex-wrap gap-1.5">
                  {result.badges.map((b, i) => (
                    <span
                      key={i}
                      className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${getBadgeStyle(b.tone)}`}
                    >
                      {b.tone === 'emerald' ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : b.tone === 'amber' || b.tone === 'rose' ? (
                        <AlertTriangle className="w-3.5 h-3.5" />
                      ) : null}
                      {b.text}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {result.error ? (
              <div className="rounded-lg border border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/50 p-4 text-sm text-rose-800 dark:text-rose-200 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{result.error}</span>
              </div>
            ) : (
              <>
                {result.warnings && result.warnings.length > 0 && (
                  <div className="space-y-2">
                    {result.warnings.map((w, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-3 text-xs sm:text-sm text-amber-950 dark:text-amber-100 flex items-start gap-2"
                      >
                        <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
                        <span>{w}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {result.metrics.map((m, idx) => (
                    <div
                      key={idx}
                      className={`rounded-xl border p-3 ${
                        m.highlight
                          ? 'border-teal-300 dark:border-teal-700 bg-teal-50/70 dark:bg-teal-950/30'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60'
                      }`}
                    >
                      <div className="text-xs text-slate-600 dark:text-slate-400">{m.label}</div>
                      <div
                        className={`text-base sm:text-lg font-bold font-mono mt-0.5 ${
                          m.highlight
                            ? 'text-teal-800 dark:text-teal-300'
                            : 'text-stone-900 dark:text-stone-100'
                        }`}
                      >
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Formula Reminders via MathText */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              Nhắc lại công thức chuẩn EE2021
            </div>
            <div className="text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed overflow-x-auto">
              <MathText text={FORMULAS[activeTab]} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuickCalculator;
