import { EssayModel } from '../types';

export const ESSAY_MODELS: EssayModel[] = [
  {
    id: 'essay-046',
    syllabusCode: 'BT-046',
    chapter: 'DC-DC',
    subtopic: 'Phương trình trạng thái & Cân bằng Volt-second / Điện lượng',
    title: 'Lập phương trình trạng thái, cân bằng volt–second & điện lượng cho Buck (Bài 046)',
    frequency: 'Rất hay ra',
    roadmapDay: 1,
    problemStatement:
      'Bộ biến đổi DC–DC lý tưởng làm việc ở chế độ dòng liên tục (CCM) với $V_s = 24\\text{ V}$, $D = 0.35$, $L = 1.00\\text{ mH}$, $f_s = 25\\text{ kHz}$, $R = 12\\ \\Omega$. Hãy lập hai phương trình trạng thái theo hai khoảng đóng/ngắt khóa, áp dụng nguyên lý cân bằng volt–second và cân bằng điện tích để tìm hệ số truyền đạt $M(D)$; sau đó thay số tính $V_o$, $I_o$, $\\Delta i_L$ và đối chiếu với mô hình topology được chỉ định trong đề bài: **Buck**.',
    steps: [
      {
        stepTitle: 'Bước 1: Lập phương trình trạng thái ở Khoảng 1 (khóa $S$ ON, $0 \\le t < DT_s$)',
        points: 2,
        content:
          'Khi khóa $S$ đóng, diode tự do $D_f$ phân cực ngược nên ngắt. Nguồn $V_s$ nối qua cuộn cảm $L$ vào nút đầu ra $(C \\parallel R)$:\n' +
          '- Áp dụng KVL vòng nguồn – cuộn cảm – tải:\n' +
          '$$v_{L1} = L\\frac{di_L}{dt} = V_s - V_o$$\n' +
          '- Áp dụng KCL tại nút tụ – tải (với xấp xỉ gợn nhỏ $v_C \\approx V_o$, $i_L \\approx I_L$):\n' +
          '$$i_{C1} = C\\frac{dv_o}{dt} = i_L - \\frac{V_o}{R} \\approx I_L - \\frac{V_o}{R}$$',
      },
      {
        stepTitle: 'Bước 2: Lập phương trình trạng thái ở Khoảng 2 (khóa $S$ OFF, $DT_s \\le t < T_s$)',
        points: 2,
        content:
          'Khi khóa $S$ ngắt, diode $D_f$ dẫn tự do khép kín dòng cuộn cảm qua tải, nguồn $V_s$ tách khỏi mạch:\n' +
          '- Áp dụng KVL vòng cuộn cảm – tải – diode:\n' +
          '$$v_{L2} = L\\frac{di_L}{dt} = -V_o$$\n' +
          '- Áp dụng KCL tại nút tụ – tải:\n' +
          '$$i_{C2} = C\\frac{dv_o}{dt} = i_L - \\frac{V_o}{R} \\approx I_L - \\frac{V_o}{R}$$',
      },
      {
        stepTitle: 'Bước 3: Áp dụng cân bằng volt–second để tìm hệ số truyền đạt $M(D)$',
        points: 2.5,
        content:
          'Ở trạng thái xác lập tuần hoàn, $i_L(T_s) = i_L(0)$ nên điện áp trung bình trên cuộn cảm trong một chu kỳ bằng $0$:\n' +
          '$$\\langle v_L \\rangle = D\\, v_{L1} + (1 - D)\\, v_{L2} = D(V_s - V_o) + (1 - D)(-V_o) = 0$$\n' +
          '$$\\implies D V_s - V_o = 0 \\implies M(D) = \\frac{V_o}{V_s} = D$$',
      },
      {
        stepTitle: 'Bước 4: Áp dụng cân bằng điện lượng (ampere–second) trên tụ điện',
        points: 1.5,
        content:
          'Ở trạng thái xác lập, $v_C(T_s) = v_C(0)$ nên dòng trung bình qua tụ trong một chu kỳ bằng $0$:\n' +
          '$$\\langle i_C \\rangle = D\\left(I_L - \\frac{V_o}{R}\\right) + (1 - D)\\left(I_L - \\frac{V_o}{R}\\right) = 0 \\implies I_L = \\frac{V_o}{R} = I_o$$',
      },
      {
        stepTitle: 'Bước 5: Thay số và đối chiếu với điều kiện CCM của Buck',
        points: 2,
        content:
          '- Hệ số truyền đạt: $M(D) = D = 0.35$.\n' +
          '- Điện áp đầu ra: $V_o = D V_s = 0.35 \\times 24 = 8.40\\text{ V}$.\n' +
          '- Dòng tải & cuộn cảm trung bình: $I_o = I_L = \\dfrac{8.40}{12} = 0.70\\text{ A}$.\n' +
          '- Độ gợn dòng cuộn cảm: $\\Delta i_L = \\dfrac{(V_s - V_o)D}{L f_s} = \\dfrac{(24 - 8.40)\\times 0.35}{1.00\\times 10^{-3} \\times 25\\times 10^3} = 0.2184\\text{ A} = 218.40\\text{ mA}$.\n' +
          '- Kiểm tra CCM: $I_{L,\\min} = 0.70 - \\dfrac{0.2184}{2} = 0.5908\\text{ A} > 0 \\implies$ Đúng là chế độ CCM của bộ Buck.',
      },
    ],
    finalAnswer:
      '$M(D) = D = 0.35$; $V_o = 8.40\\text{ V}$; $I_o = I_L = 0.70\\text{ A}$; $\\Delta i_L = 218.40\\text{ mA}$; $I_{L,\\min} = 0.5908\\text{ A} > 0$ (CCM Buck).',
    commonMistakes: [
      'Viết nhầm dấu $v_{L2} = +V_o$ thay vì $-V_o$ ở khoảng khóa OFF.',
      'Quên viết phương trình KCL cho dòng tụ $i_{C1}, i_{C2}$ và bước cân bằng điện lượng dù đề yêu cầu cả hai cân bằng.',
      'Không kiểm tra lại $I_{L,\\min} > 0$ để đối chiếu giả thiết CCM.',
    ],
    figureIds: ['sch-buck'],
  },
  {
    id: 'essay-001',
    syllabusCode: 'BT-001',
    chapter: 'DC-DC',
    subtopic: 'Bộ giảm áp Buck CCM & Giản đồ sóng',
    title: 'Tính toán Buck CCM và vẽ giản đồ vL, iL, iC (Bài 001)',
    frequency: 'Rất hay ra',
    roadmapDay: 1,
    problemStatement:
      'Bộ giảm áp Buck lý tưởng làm việc ở chế độ CCM: $V_s = 36\\text{ V}$, $D = 0.25$, $L = 2.20\\text{ mH}$, $C = 220\\ \\mu\\text{F}$, $f_s = 20\\text{ kHz}$, $R = 12\\ \\Omega$. Xác định $V_o$, $I_o$, $I_L$ trung bình, $\\Delta i_L$ đỉnh–đỉnh và ước lượng $\\Delta V_o$ bỏ qua ESR; vẽ giản đồ $v_L$, $i_L$ và $i_C$ trong một chu kỳ.',
    steps: [
      {
        stepTitle: 'Bước 1: Xác định chu kỳ chuyển mạch và các khoảng thời gian',
        points: 1.5,
        content:
          '$$T_s = \\frac{1}{f_s} = \\frac{1}{20 \\times 10^3} = 50\\ \\mu\\text{s}$$\n' +
          '- Thời gian khóa đóng (ON): $DT_s = 0.25 \\times 50 = 12.5\\ \\mu\\text{s}$.\n' +
          '- Thời gian khóa ngắt (OFF): $(1 - D)T_s = 0.75 \\times 50 = 37.5\\ \\mu\\text{s}$.',
      },
      {
        stepTitle: 'Bước 2: Tính điện áp đầu ra $V_o$, dòng tải $I_o$ và $I_L$',
        points: 1.5,
        content:
          '$$V_o = D V_s = 0.25 \\times 36 = 9.00\\text{ V}$$\n' +
          '$$I_o = I_L = \\frac{V_o}{R} = \\frac{9.00}{12} = 0.75\\text{ A}$$',
      },
      {
        stepTitle: 'Bước 3: Tính độ gợn dòng $\\Delta i_L$ và các mức đỉnh/đáy dòng cuộn cảm',
        points: 2,
        content:
          '$$\\Delta i_L = \\frac{(V_s - V_o) D}{L f_s} = \\frac{(36 - 9) \\times 0.25}{2.20 \\times 10^{-3} \\times 20 \\times 10^3} = 0.1534\\text{ A} = 153.41\\text{ mA}$$\n' +
          '$$I_{L,\\max} = I_L + \\frac{\\Delta i_L}{2} = 0.75 + 0.0767 = 0.8267\\text{ A}$$\n' +
          '$$I_{L,\\min} = I_L - \\frac{\\Delta i_L}{2} = 0.75 - 0.0767 = 0.6733\\text{ A} > 0 \\text{ (thỏa CCM)}$$',
      },
      {
        stepTitle: 'Bước 4: Ước lượng độ gợn điện áp đầu ra $\\Delta V_o$ (bỏ qua ESR)',
        points: 2,
        content:
          'Diện tích tam giác dương của dòng tụ $i_C = i_L - I_o$ là $\\Delta Q = \\frac{\\Delta i_L}{8 f_s}$, suy ra:\n' +
          '$$\\Delta V_o = \\frac{\\Delta i_L}{8 C f_s} = \\frac{0.15341}{8 \\times 220 \\times 10^{-6} \\times 20 \\times 10^3} = 0.004358\\text{ V} \\approx 4.36\\text{ mV}$$',
      },
      {
        stepTitle: 'Bước 5: Vẽ và chú thích đầy đủ giản đồ $v_L$, $i_L$, $i_C$ theo chu kỳ $T_s = 50\\ \\mu\\text{s}$',
        points: 3,
        content:
          '- **$v_L(t)$:** Sóng chữ nhật có mức $+27\\text{ V}$ ($= V_s - V_o$) trên $[0, 12.5\\ \\mu\\text{s}]$ ($S$ ON, $D_f$ OFF) và mức $-9\\text{ V}$ ($= -V_o$) trên $[12.5\\ \\mu\\text{s}, 50\\ \\mu\\text{s}]$ ($S$ OFF, $D_f$ ON).\n' +
          '- **$i_L(t)$:** Tam giác quanh mức trung bình $0.75\\text{ A}$, tăng tuyến tính từ $0.6733\\text{ A}$ lên $0.8267\\text{ A}$ với độ dốc $+12.27\\text{ A/ms}$, rồi giảm tuyến tính về $0.6733\\text{ A}$ với độ dốc $-4.09\\text{ A/ms}$.\n' +
          '- **$i_C(t) = i_L(t) - I_o$:** Tam giác đối xứng quanh $0$ với hai đỉnh $\\pm 0.0767\\text{ A}$ ($\\pm \\Delta i_L/2$), đổi dấu tại đúng giữa khoảng ON ($6.25\\ \\mu\\text{s}$) và giữa khoảng OFF ($31.25\\ \\mu\\text{s}$).',
      },
    ],
    finalAnswer:
      '$V_o = 9.00\\text{ V}$; $I_o = I_L = 0.75\\text{ A}$; $\\Delta i_L = 153.41\\text{ mA}$ ($I_{L,\\min}=0.6733\\text{ A}, I_{L,\\max}=0.8267\\text{ A}$); $\\Delta V_o \\approx 4.36\\text{ mV}$.',
    commonMistakes: [
      'Nhầm $\\Delta i_L$ thành $\\frac{V_s D}{L f_s}$ (công thức Boost) thay vì $\\frac{(V_s - V_o)D}{L f_s}$.',
      'Dùng nhầm công thức gợn áp $\\frac{V_o D}{R C f_s}$ của Boost/Buck–Boost thay cho $\\frac{\\Delta i_L}{8 C f_s}$ của Buck.',
      'Vẽ giản đồ thiếu ghi chú trục thời gian ($DT_s, T_s$), thiếu giá trị đỉnh/đáy hoặc không ghi trạng thái khóa $S$/diode $D_f$.',
    ],
    figureIds: ['sch-buck', 'svg-buck-001'],
  },
  {
    id: 'essay-031',
    syllabusCode: 'BT-031',
    chapter: 'DC-DC',
    subtopic: 'Biên CCM/DCM của Buck',
    title: 'Kiểm tra biên CCM/DCM và tìm L tới hạn cho Buck (Bài 031)',
    frequency: 'Rất hay ra',
    roadmapDay: 1,
    problemStatement:
      'Kiểm tra biên CCM của bộ giảm áp Buck: $V_s = 24\\text{ V}$, $D = 0.25$, $L = 1.00\\text{ mH}$, $f_s = 20\\text{ kHz}$, tải $R = 8\\ \\Omega$. Tính $\\Delta i_L$, dòng tải trung bình $I_o$, dòng cuộn cảm nhỏ nhất $I_{L,\\min}$, kết luận chế độ CCM/DCM và tìm giá trị điện cảm tới hạn $L_{\\text{cr}}$.',
    steps: [
      {
        stepTitle: 'Bước 1: Tính điện áp đầu ra $V_o$ theo mô hình CCM',
        points: 1.5,
        content: '$$V_o = D V_s = 0.25 \\times 24 = 6.00\\text{ V}$$',
      },
      {
        stepTitle: 'Bước 2: Tính dòng tải trung bình $I_o$ và dòng cuộn cảm trung bình $I_L$',
        points: 1.5,
        content: '$$I_o = I_L = \\frac{V_o}{R} = \\frac{6.00}{8} = 0.75\\text{ A}$$',
      },
      {
        stepTitle: 'Bước 3: Tính độ gợn dòng cuộn cảm $\\Delta i_L$',
        points: 2.5,
        content:
          '$$\\Delta i_L = \\frac{(V_s - V_o) D}{L f_s} = \\frac{(24 - 6) \\times 0.25}{1.00 \\times 10^{-3} \\times 20 \\times 10^3} = 0.2250\\text{ A} = 225.00\\text{ mA}$$',
      },
      {
        stepTitle: 'Bước 4: Tính dòng cuộn cảm nhỏ nhất $I_{L,\\min}$ và kết luận chế độ',
        points: 2,
        content:
          '$$I_{L,\\min} = I_L - \\frac{\\Delta i_L}{2} = 0.75 - \\frac{0.2250}{2} = 0.6375\\text{ A} > 0$$\n' +
          'Vì $I_{L,\\min} = 0.6375\\text{ A} > 0$, dòng cuộn cảm luôn dương suốt cả chu kỳ $\\implies$ mạch làm việc ở chế độ **CCM (dòng liên tục)**.',
      },
      {
        stepTitle: 'Bước 5: Xác định điện cảm tới hạn $L_{\\text{cr}}$ và đối chiếu',
        points: 2.5,
        content:
          'Điều kiện biên CCM/DCM xảy ra khi $I_L = \\dfrac{\\Delta i_L}{2} \\iff \\dfrac{D V_s}{R} = \\dfrac{D V_s (1-D)}{2 L_{\\text{cr}} f_s}$:\n' +
          '$$L_{\\text{cr}} = \\frac{(1 - D) R}{2 f_s} = \\frac{(1 - 0.25) \\times 8}{2 \\times 20 \\times 10^3} = 1.50 \\times 10^{-4}\\text{ H} = 0.15\\text{ mH}\\ (150\\ \\mu\\text{H})$$\n' +
          'Đối chiếu: $L = 1.00\\text{ mH} > L_{\\text{cr}} = 0.15\\text{ mH} \\implies$ hoàn toàn nhất quán với kết luận CCM.',
      },
    ],
    finalAnswer:
      '$\\Delta i_L = 0.2250\\text{ A}$; $I_o = 0.75\\text{ A}$; $I_{L,\\min} = 0.6375\\text{ A} > 0 \\implies$ **CCM**; $L_{\\text{cr}} = 0.15\\text{ mH}$.',
    commonMistakes: [
      'So sánh nhầm $I_L < \\Delta i_L$ thay vì $I_L < \\Delta i_L / 2$ khi kiểm tra biên CCM/DCM.',
      'Nhầm công thức $L_{\\text{cr}}$ của Buck thành $\\frac{D(1-D)^2 R}{2f_s}$ (của Boost) hoặc thiếu hệ số $2$ ở mẫu.',
    ],
    figureIds: ['sch-buck', 'sch-ccm-dcm'],
  },
  {
    id: 'essay-011',
    syllabusCode: 'BT-011',
    chapter: 'DC-DC',
    subtopic: 'Bộ tăng áp Boost CCM',
    title: 'Tính toán đầy đủ Boost CCM và điện áp khóa linh kiện (Bài 011)',
    frequency: 'Rất hay ra',
    roadmapDay: 1,
    problemStatement:
      'Bộ tăng áp Boost lý tưởng làm việc CCM: $V_s = 18\\text{ V}$, $D = 0.3$, $L = 0.47\\text{ mH}$, $C = 330\\ \\mu\\text{F}$, $f_s = 25\\text{ kHz}$, $R = 12\\ \\Omega$. Tính $V_o$, $I_o$, $I_L$ trung bình, dòng diode trung bình $I_D$, $\\Delta i_L$ và độ gợn áp xấp xỉ $\\Delta V_o$; xác định điện áp khóa cực đại của linh kiện.',
    steps: [
      {
        stepTitle: 'Bước 1: Tính điện áp đầu ra $V_o$',
        points: 2,
        content: '$$V_o = \\frac{V_s}{1 - D} = \\frac{18}{1 - 0.3} = 25.7143\\text{ V} \\approx 25.71\\text{ V}$$',
      },
      {
        stepTitle: 'Bước 2: Tính dòng tải $I_o$, dòng diode trung bình $I_D$ và dòng cuộn cảm $I_L$',
        points: 2,
        content:
          '- Vì tụ không dẫn dòng DC ($\\langle i_C \\rangle = 0$), dòng trung bình qua diode bằng dòng tải:\n' +
          '$$I_o = I_D = \\frac{V_o}{R} = \\frac{25.7143}{12} = 2.1429\\text{ A}$$\n' +
          '- Diode chỉ dẫn trong khoảng $(1-D)T_s$, nên $I_D = (1-D)I_L \\implies$:\n' +
          '$$I_L = \\frac{I_o}{1 - D} = \\frac{2.1429}{0.7} = 3.0612\\text{ A}$$',
      },
      {
        stepTitle: 'Bước 3: Tính độ gợn dòng $\\Delta i_L$ và kiểm tra điều kiện CCM',
        points: 2,
        content:
          '$$\\Delta i_L = \\frac{V_s D}{L f_s} = \\frac{18 \\times 0.3}{0.47 \\times 10^{-3} \\times 25 \\times 10^3} = 0.4596\\text{ A}\\ (459.57\\text{ mA})$$\n' +
          '$$I_{L,\\min} = I_L - \\frac{\\Delta i_L}{2} = 3.0612 - \\frac{0.4596}{2} = 2.8314\\text{ A} > 0 \\text{ (thỏa CCM)}$$',
      },
      {
        stepTitle: 'Bước 4: Ước lượng độ gợn điện áp đầu ra $\\Delta V_o$ (bỏ qua ESR)',
        points: 2.5,
        content:
          'Trong khoảng $S$ ON ($DT_s$), diode $D$ ngắt nên tụ $C$ xả qua tải với dòng $I_o$, điện lượng $\\Delta Q = I_o D T_s$:\n' +
          '$$\\Delta V_o = \\frac{I_o D}{C f_s} = \\frac{V_o D}{R C f_s} = \\frac{25.7143 \\times 0.3}{12 \\times 330 \\times 10^{-6} \\times 25 \\times 10^3} = 0.07792\\text{ V} \\approx 77.92\\text{ mV}$$',
      },
      {
        stepTitle: 'Bước 5: Xác định điện áp khóa cực đại trên khóa $S$ và diode $D$',
        points: 1.5,
        content:
          '- Khi $S$ ngắt và $D$ dẫn, cực khóa $S$ nối lên $V_o$; khi $S$ đóng và $D$ ngắt, cathode diode ở $V_o$ còn anode nối mass ($0\\text{ V}$). Do đó:\n' +
          '$$V_{S,\\max} = V_{D,\\max} = V_o = 25.71\\text{ V}$$',
      },
    ],
    finalAnswer:
      '$V_o = 25.71\\text{ V}$; $I_o = I_D = 2.14\\text{ A}$; $I_L = 3.06\\text{ A}$; $\\Delta i_L = 0.4596\\text{ A}$; $\\Delta V_o \\approx 77.92\\text{ mV}$; $V_{S,\\max} = V_{D,\\max} = 25.71\\text{ V}$.',
    commonMistakes: [
      'Nhầm $I_L = I_o$ như bộ Buck (quên chia cho $1-D$ để ra $I_L = \\frac{I_o}{1-D}$).',
      'Nhầm $\\Delta V_o$ dùng công thức $\\frac{\\Delta i_L}{8 C f_s}$ của Buck thay vì $\\frac{V_o D}{R C f_s}$.',
      'Cho rằng áp khóa linh kiện Boost chỉ là $V_s$ hoặc $V_o - V_s$ thay vì $V_o$.',
    ],
    figureIds: ['sch-boost'],
  },
  {
    id: 'essay-036',
    syllabusCode: 'BT-036',
    chapter: 'DC-DC',
    subtopic: 'Đánh giá CCM & Tải tới hạn Boost',
    title: 'Boost – đánh giá dòng liên tục và tìm tải tới hạn Rcr (Bài 036)',
    frequency: 'Hay ra',
    roadmapDay: 1,
    problemStatement:
      'Bộ tăng áp Boost: $V_s = 18\\text{ V}$, $D = 0.35$, $L = 0.56\\text{ mH}$, $f_s = 30\\text{ kHz}$, $R = 6\\ \\Omega$. Từ mô hình CCM tính $V_o$, $I_L$ trung bình và $\\Delta i_L$; xác định dòng đáy cuộn cảm $I_{L,\\min}$ và điện trở tải tới hạn $R_{\\text{cr}}$ tương ứng.',
    steps: [
      {
        stepTitle: 'Bước 1: Tính điện áp đầu ra $V_o$',
        points: 1.5,
        content: '$$V_o = \\frac{V_s}{1 - D} = \\frac{18}{1 - 0.35} = 27.6923\\text{ V} \\approx 27.69\\text{ V}$$',
      },
      {
        stepTitle: 'Bước 2: Tính dòng tải $I_o$ và dòng cuộn cảm trung bình $I_L$',
        points: 2,
        content:
          '$$I_o = \\frac{V_o}{R} = \\frac{27.6923}{6} = 4.6154\\text{ A}$$\n' +
          '$$I_L = \\frac{I_o}{1 - D} = \\frac{4.6154}{0.65} = 7.1006\\text{ A}$$',
      },
      {
        stepTitle: 'Bước 3: Tính độ gợn dòng cuộn cảm $\\Delta i_L$',
        points: 2,
        content:
          '$$\\Delta i_L = \\frac{V_s D}{L f_s} = \\frac{18 \\times 0.35}{0.56 \\times 10^{-3} \\times 30 \\times 10^3} = 0.3750\\text{ A}\\ (375.00\\text{ mA})$$',
      },
      {
        stepTitle: 'Bước 4: Tính dòng đáy cuộn cảm $I_{L,\\min}$ và kết luận',
        points: 2,
        content:
          '$$I_{L,\\min} = I_L - \\frac{\\Delta i_L}{2} = 7.1006 - \\frac{0.3750}{2} = 6.9131\\text{ A} > 0$$\n' +
          'Do $I_{L,\\min} > 0$, mạch làm việc ổn định trong chế độ **CCM**.',
      },
      {
        stepTitle: 'Bước 5: Xác định điện trở tải tới hạn $R_{\\text{cr}}$ phân cách CCM/DCM',
        points: 2.5,
        content:
          'Tại biên CCM/DCM của Boost: $I_L = \\dfrac{\\Delta i_L}{2} \\iff \\dfrac{V_s}{(1-D)^2 R_{\\text{cr}}} = \\dfrac{V_s D}{2 L f_s}$:\n' +
          '$$R_{\\text{cr}} = \\frac{2 L f_s}{D (1 - D)^2} = \\frac{2 \\times 0.56 \\times 10^{-3} \\times 30 \\times 10^3}{0.35 \\times (1 - 0.35)^2} = \\frac{33.6}{0.147875} = 227.22\\ \\Omega$$\n' +
          'Mạch giữ CCM khi $R \\le 227.22\\ \\Omega$ (tải đang xét $R = 6\\ \\Omega \\ll R_{\\text{cr}}$ nên rất sâu trong vùng CCM).',
      },
    ],
    finalAnswer:
      '$V_o = 27.69\\text{ V}$; $I_L = 7.10\\text{ A}$; $\\Delta i_L = 0.3750\\text{ A}$; $I_{L,\\min} = 6.91\\text{ A} > 0$ (CCM); $R_{\\text{cr}} = 227.22\\ \\Omega$.',
    commonMistakes: [
      'Nhầm bất đẳng thức: nghĩ $R \\ge R_{\\text{cr}}$ mới là CCM (thực tế tải nhẹ tức $R$ LỚN mới gây DCM, nên CCM đòi hỏi $R \\le R_{\\text{cr}}$!).',
      'Viết sai công thức $R_{\\text{cr}}$ của Boost thành $\\frac{2Lf_s}{(1-D)^2}$ (thiếu $D$ ở mẫu — nhầm sang Buck–Boost).',
    ],
    figureIds: ['sch-boost', 'sch-ccm-dcm'],
  },
  {
    id: 'essay-021',
    syllabusCode: 'BT-021',
    chapter: 'DC-DC',
    subtopic: 'Buck–Boost đảo cực CCM & Dòng khóa/diode',
    title: 'Buck–Boost đảo cực CCM và đường dòng qua khóa S, diode D (Bài 021)',
    frequency: 'Rất hay ra',
    roadmapDay: 1,
    problemStatement:
      'Bộ giảm – tăng áp đảo cực Buck–Boost lý tưởng làm việc CCM: $V_s = 24\\text{ V}$, $D = 0.3$, $L = 1.00\\text{ mH}$, $C = 220\\ \\mu\\text{F}$, $f_s = 25\\text{ kHz}$, $R = 12\\ \\Omega$. Tính $V_o$ có dấu, $|V_o|$, $I_o$, $I_L$ trung bình và $\\Delta i_L$; vẽ đường dòng qua khóa $S$ và diode $D$ ở hai trạng thái.',
    steps: [
      {
        stepTitle: 'Bước 1: Tính điện áp đầu ra $V_o$ có dấu và trị tuyệt đối $|V_o|$',
        points: 2,
        content:
          '$$V_o = -V_s \\frac{D}{1 - D} = -24 \\times \\frac{0.3}{1 - 0.3} = -10.2857\\text{ V} \\approx -10.29\\text{ V}$$\n' +
          '$$|V_o| = 10.29\\text{ V}$$',
      },
      {
        stepTitle: 'Bước 2: Tính dòng tải trung bình $I_o$ và dòng cuộn cảm trung bình $I_L$',
        points: 2,
        content:
          '$$I_o = \\frac{|V_o|}{R} = \\frac{10.2857}{12} = 0.8571\\text{ A}$$\n' +
          '$$I_L = \\frac{I_o}{1 - D} = \\frac{0.8571}{0.7} = 1.2245\\text{ A}$$',
      },
      {
        stepTitle: 'Bước 3: Tính độ gợn dòng $\\Delta i_L$ và các mức đỉnh/đáy $I_{L,\\max}, I_{L,\\min}$',
        points: 2,
        content:
          '$$\\Delta i_L = \\frac{V_s D}{L f_s} = \\frac{24 \\times 0.3}{1.00 \\times 10^{-3} \\times 25 \\times 10^3} = 0.2880\\text{ A}\\ (288.00\\text{ mA})$$\n' +
          '$$I_{L,\\max} = 1.2245 + 0.1440 = 1.3685\\text{ A}, \\qquad I_{L,\\min} = 1.2245 - 0.1440 = 1.0805\\text{ A} > 0\\ (\\text{CCM})$$',
      },
      {
        stepTitle: 'Bước 4: Tính thêm áp khóa cực đại linh kiện (tham khảo kiểm tra)',
        points: 1.5,
        content:
          '$$V_{S,\\max} = V_{D,\\max} = V_s + |V_o| = 24 + 10.2857 = 34.29\\text{ V}$$',
      },
      {
        stepTitle: 'Bước 5: Vẽ và mô tả đường dòng qua khóa $i_S(t)$ và diode $i_D(t)$ trong 1 chu kỳ ($T_s = 40\\ \\mu\\text{s}$)',
        points: 2.5,
        content:
          '- **Khoảng 1 ($0 \\le t < DT_s = 12\\ \\mu\\text{s}$, $S$ ON, $D$ OFF):** Toàn bộ dòng cuộn cảm đi qua khóa $S$: $i_S(t) = i_L(t)$ tăng tuyến tính từ $1.0805\\text{ A}$ lên $1.3685\\text{ A}$; còn $i_D(t) = 0$.\n' +
          '- **Khoảng 2 ($12\\ \\mu\\text{s} \\le t < 40\\ \\mu\\text{s}$, $S$ OFF, $D$ ON):** Khóa ngắt nên $i_S(t) = 0$; dòng cuộn cảm phóng qua diode: $i_D(t) = i_L(t)$ giảm tuyến tính từ $1.3685\\text{ A}$ về $1.0805\\text{ A}$.\n' +
          '- Tổng hai đường dòng tại mọi thời điểm: $i_S(t) + i_D(t) = i_L(t)$.',
      },
    ],
    finalAnswer:
      '$V_o = -10.29\\text{ V}$; $|V_o| = 10.29\\text{ V}$; $I_o = 0.8571\\text{ A}$; $I_L = 1.2245\\text{ A}$; $\\Delta i_L = 0.2880\\text{ A}$ ($I_{L,\\min}=1.0805\\text{ A}, I_{L,\\max}=1.3685\\text{ A}$).',
    commonMistakes: [
      'Quên dấu trừ ở $V_o = -V_s\\frac{D}{1-D}$ khi đề hỏi rõ "$V_o$ có dấu".',
      'Dùng công thức độ gợn dòng $(V_s - V_o)D/(Lf_s)$ của Buck thay vì $V_s D/(Lf_s)$.',
      'Vẽ nhầm $i_D(t)$ giảm về $0$ trong vùng CCM (thực chất nó giảm từ $I_{L,\\max}$ về $I_{L,\\min} = 1.0805\\text{ A} > 0$).',
    ],
    figureIds: ['sch-buckboost', 'svg-buckboost-021'],
  },
  {
    id: 'essay-041',
    syllabusCode: 'BT-041',
    chapter: 'DC-DC',
    subtopic: 'Phân tích gợn & Giảm gợn áp Buck–Boost',
    title: 'Phân tích gợn Buck–Boost và phương án giảm gợn áp 30% (Bài 041)',
    frequency: 'Hay ra',
    roadmapDay: 1,
    problemStatement:
      'Phân tích gợn của Buck–Boost đảo cực CCM: $V_s = 28\\text{ V}$, $D = 0.3$, $L = 0.68\\text{ mH}$, $C = 220\\ \\mu\\text{F}$, $f_s = 30\\text{ kHz}$, $R = 10\\ \\Omega$. Tính điện áp và dòng trung bình, $\\Delta i_L$, ước lượng $\\Delta V_o$, rồi xác định đại lượng nào cần tăng/giảm để giảm gợn áp $30\\%$ khi giữ nguyên điểm làm việc.',
    steps: [
      {
        stepTitle: 'Bước 1: Tính điện áp đầu ra $V_o$ và $|V_o|$',
        points: 1.5,
        content:
          '$$V_o = -V_s \\frac{D}{1 - D} = -28 \\times \\frac{0.3}{0.7} = -12.00\\text{ V} \\implies |V_o| = 12.00\\text{ V}$$',
      },
      {
        stepTitle: 'Bước 2: Tính dòng tải trung bình $I_o$ và dòng cuộn cảm trung bình $I_L$',
        points: 2,
        content:
          '$$I_o = \\frac{|V_o|}{R} = \\frac{12.00}{10} = 1.20\\text{ A}, \\qquad I_L = \\frac{I_o}{1 - D} = \\frac{1.20}{0.7} = 1.7143\\text{ A}$$',
      },
      {
        stepTitle: 'Bước 3: Tính độ gợn dòng $\\Delta i_L$ và kiểm tra CCM',
        points: 2,
        content:
          '$$\\Delta i_L = \\frac{V_s D}{L f_s} = \\frac{28 \\times 0.3}{0.68 \\times 10^{-3} \\times 30 \\times 10^3} = 0.4118\\text{ A}\\ (411.76\\text{ mA})$$\n' +
          '$$I_{L,\\min} = 1.7143 - \\frac{0.4118}{2} = 1.5084\\text{ A} > 0 \\text{ (CCM)}$$',
      },
      {
        stepTitle: 'Bước 4: Ước lượng độ gợn điện áp đầu ra $\\Delta V_o$',
        points: 2,
        content:
          '$$\\Delta V_o = \\frac{|V_o| D}{R C f_s} = \\frac{12.00 \\times 0.3}{10 \\times 220 \\times 10^{-6} \\times 30 \\times 10^3} = 0.05455\\text{ V} \\approx 54.55\\text{ mV}$$',
      },
      {
        stepTitle: 'Bước 5: Xác định phương án giảm $\\Delta V_o$ đi $30\\%$',
        points: 2.5,
        content:
          'Ta muốn $\\Delta V_o\' = (1 - 0.30)\\Delta V_o = 0.70\\,\\Delta V_o = 38.18\\text{ mV}$ khi giữ nguyên $V_s, D, R$.\n' +
          'Từ biểu thức $\\Delta V_o = \\dfrac{|V_o| D}{R C f_s}$, gợn áp tỷ lệ nghịch với $C$ và $f_s$ (**không phụ thuộc vào $L$** trong Buck–Boost CCM):\n' +
          '- Cần **tăng tích $C \\cdot f_s$ lên $\\dfrac{1}{0.70} \\approx 1.4286$ lần (tăng $42.86\\%$)**.\n' +
          '- **Cách 1 (tăng $C$, giữ $f_s = 30\\text{ kHz}$):** $C\' = \\dfrac{220}{0.70} = 314.29\\ \\mu\\text{F}$ (chọn tụ chuẩn $\\ge 330\\ \\mu\\text{F}$, ưu tiên ESR thấp).\n' +
          '- **Cách 2 (tăng $f_s$, giữ $C = 220\\ \\mu\\text{F}$):** $f_s\' = \\dfrac{30}{0.70} = 42.86\\text{ kHz}$ (nhưng làm tăng tổn hao chuyển mạch).',
      },
    ],
    finalAnswer:
      '$V_o = -12.00\\text{ V}$; $I_o = 1.20\\text{ A}$; $I_L = 1.7143\\text{ A}$; $\\Delta i_L = 0.4118\\text{ A}$; $\\Delta V_o \\approx 54.55\\text{ mV}$. Để giảm gợn áp $30\\%$, cần tăng $C$ hoặc $f_s$ thêm $42.86\\%$ ($C\' = 314.29\\ \\mu\\text{F}$ hoặc $f_s\' = 42.86\\text{ kHz}$).',
    commonMistakes: [
      'Trả lời nhầm là "tăng cuộn cảm $L$" để giảm $\\Delta V_o$ — trong Buck–Boost CCM, công thức $\\Delta V_o = \\frac{|V_o|D}{RCf_s}$ không chứa $L$!',
      'Tăng $C$ thêm đúng $30\\%$ ($220 \\times 1.3 = 286\\ \\mu\\text{F}$), dẫn đến gợn áp chỉ giảm $23.1\\%$ chứ không phải $30\\%$ ($1/0.7 = 1.4286$, tăng $42.86\\%$).',
    ],
    figureIds: ['sch-buckboost'],
  },
  {
    id: 'essay-051',
    syllabusCode: 'BT-051',
    chapter: 'DC-AC',
    subtopic: 'Cầu H 1 pha sóng vuông bipolar & Phổ hài',
    title: 'Cầu H 1 pha sóng vuông bipolar: cơ bản và hài bậc 3, bậc 5 (Bài 051)',
    frequency: 'Rất hay ra',
    roadmapDay: 2,
    problemStatement:
      'Nghịch lưu cầu H một pha điều khiển sóng vuông bipolar: $V_{dc} = 220\\text{ V}$, $f_1 = 50\\text{ Hz}$, tải nối tiếp $R = 8\\ \\Omega$, $L = 15\\text{ mH}$. Xác định mức điện áp đầu ra, trị hiệu dụng điện áp, thành phần cơ bản RMS và dòng cơ bản RMS; tính độ lớn dòng các hài bậc 3 và bậc 5 từ trở kháng tải.',
    steps: [
      {
        stepTitle: 'Bước 1: Xác định mức điện áp đầu ra và trị hiệu dụng toàn phần $V_{\\text{rms}}$',
        points: 1.5,
        content:
          '- Vì hai cặp khóa $(S_1, S_4)$ và $(S_2, S_3)$ thay phiên dẫn mỗi nửa chu kỳ, điện áp đầu ra $v_o(t)$ có 2 mức: **$+220\\text{ V}$** và **$-220\\text{ V}$** ($\\pm V_{dc}$).\n' +
          '- Trị hiệu dụng toàn phần của sóng vuông đối xứng $\\pm V_{dc}$:\n' +
          '$$V_{\\text{rms}} = V_{dc} = 220.00\\text{ V}$$',
      },
      {
        stepTitle: 'Bước 2: Tính thành phần điện áp cơ bản RMS ($n = 1$)',
        points: 2,
        content:
          'Từ chuỗi Fourier sóng vuông $\\hat{V}_n = \\dfrac{4 V_{dc}}{n\\pi}$:\n' +
          '$$V_{1,\\text{rms}} = \\frac{2\\sqrt{2}}{\\pi} V_{dc} = \\frac{2\\sqrt{2}}{\\pi} \\times 220 = 198.0696\\text{ V} \\approx 198.07\\text{ V}$$',
      },
      {
        stepTitle: 'Bước 3: Tính trở kháng cơ bản và dòng điện cơ bản RMS ($n = 1$)',
        points: 2.5,
        content:
          '$$\\omega_1 = 2\\pi f_1 = 2\\pi \\times 50 = 100\\pi \\approx 314.159\\text{ rad/s}$$\n' +
          '$$X_{L1} = \\omega_1 L = 100\\pi \\times 15 \\times 10^{-3} = 4.7124\\ \\Omega$$\n' +
          '$$|Z_1| = \\sqrt{R^2 + X_{L1}^2} = \\sqrt{8^2 + 4.7124^2} = 9.2848\\ \\Omega$$\n' +
          '$$I_{1,\\text{rms}} = \\frac{V_{1,\\text{rms}}}{|Z_1|} = \\frac{198.0696}{9.2848} = 21.33\\text{ A}$$',
      },
      {
        stepTitle: 'Bước 4: Tính dòng hài bậc 3 ($n = 3$)',
        points: 2,
        content:
          '$$V_{3,\\text{rms}} = \\frac{V_{1,\\text{rms}}}{3} = \\frac{198.0696}{3} = 66.0232\\text{ V}$$\n' +
          '$$|Z_3| = \\sqrt{R^2 + (3 X_{L1})^2} = \\sqrt{8^2 + (3 \\times 4.7124)^2} = 16.2438\\ \\Omega$$\n' +
          '$$I_{3,\\text{rms}} = \\frac{V_{3,\\text{rms}}}{|Z_3|} = \\frac{66.0232}{16.2438} = 4.06\\text{ A}$$',
      },
      {
        stepTitle: 'Bước 5: Tính dòng hài bậc 5 ($n = 5$)',
        points: 2,
        content:
          '$$V_{5,\\text{rms}} = \\frac{V_{1,\\text{rms}}}{5} = \\frac{198.0696}{5} = 39.6139\\text{ V}$$\n' +
          '$$|Z_5| = \\sqrt{R^2 + (5 X_{L1})^2} = \\sqrt{8^2 + (5 \\times 4.7124)^2} = 24.8830\\ \\Omega$$\n' +
          '$$I_{5,\\text{rms}} = \\frac{V_{5,\\text{rms}}}{|Z_5|} = \\frac{39.6139}{24.8830} = 1.59\\text{ A}$$',
      },
    ],
    finalAnswer:
      'Mức $\\pm 220\\text{ V}$; $V_{\\text{rms}} = 220.00\\text{ V}$; $V_{1,\\text{rms}} = 198.07\\text{ V}$; $I_{1,\\text{rms}} = 21.33\\text{ A}$; $I_{3,\\text{rms}} = 4.06\\text{ A}$; $I_{5,\\text{rms}} = 1.59\\text{ A}$.',
    commonMistakes: [
      'Nhầm $\\hat{V}_1 = \\frac{4}{\\pi}V_{dc}$ là giá trị RMS (quên chia $\\sqrt{2}$).',
      'Quên nhân $n = 3, 5$ vào cảm kháng $X_{Ln} = n\\omega_1 L$, dẫn đến chia $V_3, V_5$ cho $|Z_1|$ hoặc lấy $I_1/3, I_1/5$.',
      'Quên đổi $L = 15\\text{ mH} = 15\\times 10^{-3}\\text{ H}$.',
    ],
    figureIds: ['sch-hbridge-1ph'],
  },
  {
    id: 'essay-071',
    syllabusCode: 'BT-071',
    chapter: 'DC-AC',
    subtopic: 'Tải RL nối tiếp tại thành phần cơ bản',
    title: 'Tính tổng trở, góc pha, dòng và công suất cơ bản tải RL (Bài 071)',
    frequency: 'Rất hay ra',
    roadmapDay: 2,
    problemStatement:
      'Thành phần cơ bản của điện áp nghịch lưu một pha có trị RMS $V_{1,\\text{rms}} = 230\\text{ V}$ tại tần số $f_1 = 50\\text{ Hz}$ cấp cho tải $RL$ nối tiếp $R = 3\\ \\Omega$, $L = 12\\text{ mH}$. Tính $|Z_1|$, góc lệch pha $\\varphi_1$, $I_{1,\\text{rms}}$, công suất tác dụng cơ bản $P_1$ và hệ số công suất cơ bản $\\cos\\varphi_1$.',
    steps: [
      {
        stepTitle: 'Bước 1: Tính cảm kháng tải $X_{L1}$ và tổng trở cơ bản $|Z_1|$',
        points: 2,
        content:
          '$$X_{L1} = 2\\pi f_1 L = 2\\pi \\times 50 \\times 12 \\times 10^{-3} = 3.7699\\ \\Omega$$\n' +
          '$$|Z_1| = \\sqrt{R^2 + X_{L1}^2} = \\sqrt{3^2 + 3.7699^2} = 4.8179\\ \\Omega \\approx 4.82\\ \\Omega$$',
      },
      {
        stepTitle: 'Bước 2: Tính góc lệch pha $\\varphi_1$',
        points: 2,
        content:
          '$$\\varphi_1 = \\arctan\\left(\\frac{X_{L1}}{R}\\right) = \\arctan\\left(\\frac{3.7699}{3}\\right) = 0.8986\\text{ rad} \\approx 51.49^\\circ$$\n' +
          '(Do tải mang tính cảm, dòng $i_1$ trễ pha sau áp $v_1$ một góc $51.49^\\circ$).',
      },
      {
        stepTitle: 'Bước 3: Tính dòng điện cơ bản RMS $I_{1,\\text{rms}}$',
        points: 2,
        content:
          '$$I_{1,\\text{rms}} = \\frac{V_{1,\\text{rms}}}{|Z_1|} = \\frac{230}{4.8179} = 47.7386\\text{ A} \\approx 47.74\\text{ A}$$',
      },
      {
        stepTitle: 'Bước 4: Tính hệ số công suất cơ bản $\\cos\\varphi_1$',
        points: 2,
        content:
          '$$\\cos\\varphi_1 = \\frac{R}{|Z_1|} = \\frac{3}{4.8179} = 0.6227 \\text{ (trễ)}$$',
      },
      {
        stepTitle: 'Bước 5: Tính công suất tác dụng cơ bản $P_1$ và kiểm tra chéo',
        points: 2,
        content:
          '$$P_1 = V_{1,\\text{rms}}\\, I_{1,\\text{rms}} \\cos\\varphi_1 = 230 \\times 47.7386 \\times 0.6227 = 6836.91\\text{ W}\\ (\\approx 6.84\\text{ kW})$$\n' +
          'Kiểm tra chéo bằng công suất tỏa nhiệt trên $R$: $P_1 = I_{1,\\text{rms}}^2 R = 47.7386^2 \\times 3 = 6836.91\\text{ W}$ (khớp chính xác).',
      },
    ],
    finalAnswer:
      '$|Z_1| = 4.82\\ \\Omega$; $\\varphi_1 = 51.49^\\circ$; $I_{1,\\text{rms}} = 47.74\\text{ A}$; $\\cos\\varphi_1 = 0.6227$; $P_1 = 6836.91\\text{ W}$.',
    commonMistakes: [
      'Quên nhân $\\cos\\varphi_1$ khi tính $P_1$ (lấy $V_1 I_1 = 10980\\text{ VA}$ là công suất biểu kiến $S_1$, không phải $P_1$).',
      'Tính $|Z_1| = R + X_{L1}$ thay vì $\\sqrt{R^2 + X_{L1}^2}$.',
      'Nhầm $\\varphi_1 = \\arctan(R/X_{L1})$.',
    ],
    figureIds: ['sch-hbridge-1ph'],
  },
  {
    id: 'essay-061',
    syllabusCode: 'BT-061',
    chapter: 'DC-AC',
    subtopic: 'Cầu H 1 pha SinPWM tuyến tính & Giản đồ',
    title: 'Cầu H 1 pha SinPWM tuyến tính và giản đồ sóng mang/tham chiếu (Bài 061)',
    frequency: 'Rất hay ra',
    roadmapDay: 2,
    problemStatement:
      'Nghịch lưu cầu H một pha điều khiển SinPWM vùng tuyến tính: $V_{dc} = 300\\text{ V}$, $M = 0.65$, $f_1 = 50\\text{ Hz}$, $f_c = 2.0\\text{ kHz}$, tải nối tiếp $R = 2\\ \\Omega$ và $L = 12\\text{ mH}$. Tính điện áp cơ bản RMS theo quy ước cầu H bipolar, dòng cơ bản RMS và góc lệch pha $\\varphi_1$; xác định tỷ số $m_f$ và vẽ giản đồ sóng tham chiếu, sóng mang.',
    steps: [
      {
        stepTitle: 'Bước 1: Tính tỷ số điều chế tần số $m_f$',
        points: 1.5,
        content:
          '$$m_f = \\frac{f_c}{f_1} = \\frac{2000}{50} = 40$$',
      },
      {
        stepTitle: 'Bước 2: Tính thành phần điện áp cơ bản RMS (cầu H bipolar tuyến tính)',
        points: 2,
        content:
          'Với $M = 0.65 \\le 1$, biên độ đỉnh cơ bản cầu H là $\\hat{V}_1 = M V_{dc}$:\n' +
          '$$V_{1,\\text{rms}} = \\frac{M V_{dc}}{\\sqrt{2}} = \\frac{0.65 \\times 300}{\\sqrt{2}} = 137.8858\\text{ V} \\approx 137.89\\text{ V}$$',
      },
      {
        stepTitle: 'Bước 3: Tính cảm kháng và tổng trở tải tại $f_1 = 50\\text{ Hz}$',
        points: 2,
        content:
          '$$X_{L1} = 2\\pi f_1 L = 2\\pi \\times 50 \\times 12 \\times 10^{-3} = 3.7699\\ \\Omega$$\n' +
          '$$|Z_1| = \\sqrt{R^2 + X_{L1}^2} = \\sqrt{2^2 + 3.7699^2} = 4.2676\\ \\Omega$$',
      },
      {
        stepTitle: 'Bước 4: Tính dòng cơ bản RMS $I_{1,\\text{rms}}$ và góc lệch pha $\\varphi_1$',
        points: 2,
        content:
          '$$I_{1,\\text{rms}} = \\frac{V_{1,\\text{rms}}}{|Z_1|} = \\frac{137.8858}{4.2676} = 32.31\\text{ A}$$\n' +
          '$$\\varphi_1 = \\arctan\\left(\\frac{X_{L1}}{R}\\right) = \\arctan\\left(\\frac{3.7699}{2}\\right) = 62.05^\\circ$$',
      },
      {
        stepTitle: 'Bước 5: Vẽ giản đồ sóng tham chiếu $v_{\\text{ref}}$, sóng mang $v_{\\text{tri}}$ và xung $v_o$',
        points: 2.5,
        content:
          '- Vẽ sóng mang tam giác $v_{\\text{tri}}$ biên độ chuẩn hóa $\\pm 1$ với chu kỳ $T_c = 1/2000 = 0.5\\text{ ms}$ (có $m_f = 40$ chu kỳ tam giác trong 1 chu kỳ sin $T_1 = 20\\text{ ms}$).\n' +
          '- Vẽ sóng sin tham chiếu $v_{\\text{ref}}(t) = 0.65\\sin(2\\pi\\cdot 50 t)$ có biên độ đạt $65\\%$ đỉnh sóng tam giác.\n' +
          '- Quy luật tạo xung bipolar: đoạn $v_{\\text{ref}} > v_{\\text{tri}}$ cho $(S_1, S_4)$ ON $\\implies v_o = +300\\text{ V}$; đoạn $v_{\\text{ref}} < v_{\\text{tri}}$ cho $(S_2, S_3)$ ON $\\implies v_o = -300\\text{ V}$.',
      },
    ],
    finalAnswer:
      '$m_f = 40$; $V_{1,\\text{rms}} = 137.89\\text{ V}$; $I_{1,\\text{rms}} = 32.31\\text{ A}$; $\\varphi_1 = 62.05^\\circ$.',
    commonMistakes: [
      'Dùng nhầm công thức nửa cầu $M V_{dc}/(2\\sqrt{2})$ thay vì cầu H $M V_{dc}/\\sqrt{2}$.',
      'Dùng tần số sóng mang $f_c = 2000\\text{ Hz}$ để tính cảm kháng $X_{L1}$ thay vì tần số cơ bản $f_1 = 50\\text{ Hz}$.',
      'Quên chia $\\sqrt{2}$ (lấy $\\hat{V}_1 = M V_{dc} = 195\\text{ V}$ làm trị hiệu dụng).',
    ],
    figureIds: ['sch-hbridge-1ph', 'sch-sinpwm-1ph', 'svg-sinpwm-1ph-061'],
  },
  {
    id: 'essay-081',
    syllabusCode: 'BT-081',
    chapter: 'DC-AC',
    subtopic: 'Nghịch lưu 3 pha Six-step 180° tải Y cô lập',
    title: 'Nghịch lưu 3 pha Six-step 180° và bảng 6 trạng thái (Bài 081)',
    frequency: 'Rất hay ra',
    roadmapDay: 3,
    problemStatement:
      'Nghịch lưu áp ba pha two-level six-step ($180^\\circ$), tải sao ($Y$) cân bằng trung tính $N$ cô lập: $V_{dc} = 540\\text{ V}$, $f_1 = 50\\text{ Hz}$, mỗi pha $R = 2\\ \\Omega$, $L = 12\\text{ mH}$. Tính điện áp dây cơ bản RMS, điện áp pha cơ bản RMS, dòng pha cơ bản RMS; lập bảng 6 trạng thái điện áp cực và xác định các mức điện áp pha trong một chu kỳ.',
    steps: [
      {
        stepTitle: 'Bước 1: Tính điện áp dây cơ bản RMS và điện áp pha cơ bản RMS',
        points: 2,
        content:
          '$$V_{LL1,\\text{rms}} = \\frac{\\sqrt{6}}{\\pi} V_{dc} = \\frac{\\sqrt{6}}{\\pi} \\times 540 = 421.0363\\text{ V} \\approx 421.04\\text{ V}$$\n' +
          '$$V_{ph1,\\text{rms}} = \\frac{V_{LL1,\\text{rms}}}{\\sqrt{3}} = \\frac{\\sqrt{2}}{\\pi} V_{dc} = \\frac{\\sqrt{2}}{\\pi} \\times 540 = 243.0854\\text{ V} \\approx 243.09\\text{ V}$$',
      },
      {
        stepTitle: 'Bước 2: Tính tổng trở pha $|Z_1|$ và dòng pha cơ bản RMS $I_{ph1,\\text{rms}}$',
        points: 2,
        content:
          '$$X_{L1} = 2\\pi f_1 L = 2\\pi \\times 50 \\times 12\\times 10^{-3} = 3.7699\\ \\Omega$$\n' +
          '$$|Z_1| = \\sqrt{R^2 + X_{L1}^2} = \\sqrt{2^2 + 3.7699^2} = 4.2676\\ \\Omega$$\n' +
          '$$I_{ph1,\\text{rms}} = \\frac{V_{ph1,\\text{rms}}}{|Z_1|} = \\frac{243.0854}{4.2676} = 56.96\\text{ A}$$',
      },
      {
        stepTitle: 'Bước 3: Xác định các mức điện áp cực, trung tính tải $v_{NO}$ và điện áp pha tải',
        points: 2,
        content:
          '- Điện áp cực nhánh ($v_{AO}, v_{BO}, v_{CO}$): $\\pm \\dfrac{V_{dc}}{2} = \\pm 270\\text{ V}$.\n' +
          '- Điện thế trung tính tải $v_{NO} = \\dfrac{v_{AO}+v_{BO}+v_{CO}}{3} = \\pm \\dfrac{V_{dc}}{6} = \\pm 90\\text{ V}$.\n' +
          '- Điện áp pha tải $v_{kN} = v_{kO} - v_{NO}$ có **4 mức**: $\\pm \\dfrac{1}{3}V_{dc} = \\pm 180\\text{ V}$ và $\\pm \\dfrac{2}{3}V_{dc} = \\pm 360\\text{ V}$.',
      },
      {
        stepTitle: 'Bước 4: Lập bảng 6 trạng thái ($0^\\circ$–$180^\\circ$)',
        points: 2,
        content:
          'Quy ước $S_1, S_3, S_5$ khóa trên; $S_4, S_6, S_2$ khóa dưới:\n' +
          '- **Bước 1 ($0^\\circ$–$60^\\circ$):** $S_1, S_6, S_5$ ON $\\implies (v_{AO}, v_{BO}, v_{CO}) = (+270, -270, +270)\\text{ V}$; $v_{NO} = +90\\text{ V}$; $(v_{AN}, v_{BN}, v_{CN}) = (+180, -360, +180)\\text{ V}$.\n' +
          '- **Bước 2 ($60^\\circ$–$120^\\circ$):** $S_1, S_6, S_2$ ON $\\implies (+270, -270, -270)\\text{ V}$; $v_{NO} = -90\\text{ V}$; $(+360, -180, -180)\\text{ V}$.\n' +
          '- **Bước 3 ($120^\\circ$–$180^\\circ$):** $S_1, S_3, S_2$ ON $\\implies (+270, +270, -270)\\text{ V}$; $v_{NO} = +90\\text{ V}$; $(+180, +180, -360)\\text{ V}$.',
      },
      {
        stepTitle: 'Bước 5: Lập tiếp bảng 6 trạng thái ($180^\\circ$–$360^\\circ$) và kết luận chu kỳ pha',
        points: 2,
        content:
          '- **Bước 4 ($180^\\circ$–$240^\\circ$):** $S_4, S_3, S_2$ ON $\\implies (-270, +270, -270)\\text{ V}$; $v_{NO} = -90\\text{ V}$; $(-180, +360, -180)\\text{ V}$.\n' +
          '- **Bước 5 ($240^\\circ$–$300^\\circ$):** $S_4, S_3, S_5$ ON $\\implies (-270, +270, +270)\\text{ V}$; $v_{NO} = +90\\text{ V}$; $(-360, +180, +180)\\text{ V}$.\n' +
          '- **Bước 6 ($300^\\circ$–$360^\\circ$):** $S_4, S_6, S_5$ ON $\\implies (-270, -270, +270)\\text{ V}$; $v_{NO} = -90\\text{ V}$; $(-180, -180, +360)\\text{ V}$.\n' +
          'Như vậy trong 1 chu kỳ, $v_{AN}$ lần lượt đi qua 6 bước: $+180, +360, +180, -180, -360, -180\\text{ V}$.',
      },
    ],
    finalAnswer:
      '$V_{LL1,\\text{rms}} = 421.04\\text{ V}$; $V_{ph1,\\text{rms}} = 243.09\\text{ V}$; $I_{ph1,\\text{rms}} = 56.96\\text{ A}$; $v_{kO} = \\pm 270\\text{ V}$; $v_{NO} = \\pm 90\\text{ V}$; mức áp pha: $\\pm 180\\text{ V}, \\pm 360\\text{ V}$.',
    commonMistakes: [
      'Chia $V_{LL1,\\text{rms}}$ trực tiếp cho $|Z_1|$ để tính dòng pha tải sao (quên chia $\\sqrt{3}$ sang điện áp pha).',
      'Cho rằng điện áp pha tải $v_{AN}$ bằng điện áp cực $v_{AO} = \\pm 270\\text{ V}$ (quên trừ điện thế trung tính $v_{NO} = \\pm 90\\text{ V}$).',
    ],
    figureIds: ['sch-inv-3ph', 'sch-sixstep-3ph'],
  },
  {
    id: 'essay-091',
    syllabusCode: 'BT-091',
    chapter: 'DC-AC',
    subtopic: 'Nghịch lưu 3 pha SinPWM tải Y cân bằng',
    title: 'Nghịch lưu 3 pha SinPWM và giản đồ 3 sóng tham chiếu + xung nhánh A (Bài 091)',
    frequency: 'Rất hay ra',
    roadmapDay: 3,
    problemStatement:
      'Nghịch lưu áp ba pha SinPWM, tải sao cân bằng: $V_{dc} = 600\\text{ V}$, $M = 0.7$, $f_1 = 50\\text{ Hz}$, $m_f = 15$ (sóng mang đồng bộ), $R_{\\text{pha}} = 1.5\\ \\Omega$, $L_{\\text{pha}} = 12\\text{ mH}$. Tính điện áp pha cơ bản RMS, điện áp dây cơ bản RMS, dòng pha cơ bản RMS và góc lệch pha $\\varphi_1$; vẽ giản đồ tín hiệu tham chiếu ba pha lệch $120^\\circ$ cùng xung nhánh A.',
    steps: [
      {
        stepTitle: 'Bước 1: Xác định tần số sóng mang $f_c$ và nhận xét $m_f$',
        points: 1.5,
        content:
          '$$f_c = m_f f_1 = 15 \\times 50 = 750\\text{ Hz}$$\n' +
          'Vì $m_f = 15$ là số nguyên lẻ và là bội của $3$, sóng mang đồng bộ với cả 3 pha, giúp triệt tiêu hài bậc chẵn và cụm hài trung tâm tại $m_f$ trong điện áp dây.',
      },
      {
        stepTitle: 'Bước 2: Tính điện áp pha cơ bản RMS $V_{ph1,\\text{rms}}$ và điện áp dây cơ bản RMS $V_{LL1,\\text{rms}}$',
        points: 2,
        content:
          'Trong 3 pha SinPWM vùng tuyến tính ($M = 0.7 \\le 1$), biên độ áp pha đỉnh là $\\hat{V}_{ph1} = M \\dfrac{V_{dc}}{2}$:\n' +
          '$$V_{ph1,\\text{rms}} = \\frac{M V_{dc}}{2\\sqrt{2}} = \\frac{0.7 \\times 600}{2\\sqrt{2}} = 148.4924\\text{ V} \\approx 148.49\\text{ V}$$\n' +
          '$$V_{LL1,\\text{rms}} = \\sqrt{3}\\, V_{ph1,\\text{rms}} = \\frac{\\sqrt{3} \\times 0.7 \\times 600}{2\\sqrt{2}} = 257.1964\\text{ V} \\approx 257.20\\text{ V}$$',
      },
      {
        stepTitle: 'Bước 3: Tính cảm kháng và tổng trở mỗi pha tại $f_1 = 50\\text{ Hz}$',
        points: 2,
        content:
          '$$X_{L1} = 2\\pi f_1 L_{\\text{pha}} = 2\\pi \\times 50 \\times 12\\times 10^{-3} = 3.7699\\ \\Omega$$\n' +
          '$$|Z_1| = \\sqrt{R_{\\text{pha}}^2 + X_{L1}^2} = \\sqrt{1.5^2 + 3.7699^2} = 4.0574\\ \\Omega$$',
      },
      {
        stepTitle: 'Bước 4: Tính dòng pha cơ bản RMS $I_{ph1,\\text{rms}}$ và góc pha $\\varphi_1$',
        points: 2,
        content:
          '$$I_{ph1,\\text{rms}} = \\frac{V_{ph1,\\text{rms}}}{|Z_1|} = \\frac{148.4924}{4.0574} = 36.60\\text{ A}$$\n' +
          '$$\\varphi_1 = \\arctan\\left(\\frac{X_{L1}}{R_{\\text{pha}}}\\right) = \\arctan\\left(\\frac{3.7699}{1.5}\\right) = 68.30^\\circ$$',
      },
      {
        stepTitle: 'Bước 5: Vẽ giản đồ 3 sóng tham chiếu lệch $120^\\circ$, sóng mang đồng bộ và xung nhánh A',
        points: 2.5,
        content:
          '- Vẽ chung 1 sóng mang tam giác $v_{\\text{tri}}$ biên độ $\\pm 1$ có đúng $m_f = 15$ chu kỳ trong một chu kỳ $T_1 = 20\\text{ ms}$.\n' +
          '- Vẽ 3 sóng sin biên độ $M = 0.7$: $v_{\\text{ref},A} = 0.7\\sin(\\omega_1 t)$, $v_{\\text{ref},B} = 0.7\\sin(\\omega_1 t - 120^\\circ)$, $v_{\\text{ref},C} = 0.7\\sin(\\omega_1 t + 120^\\circ)$.\n' +
          '- Xung kích khóa trên nhánh A ($S_1$): mức $1$ ($v_{AO} = +300\\text{ V}$) khi $v_{\\text{ref},A} > v_{\\text{tri}}$; mức $0$ ($S_4$ ON, $v_{AO} = -300\\text{ V}$) khi $v_{\\text{ref},A} < v_{\\text{tri}}$.',
      },
    ],
    finalAnswer:
      '$f_c = 750\\text{ Hz}$; $V_{ph1,\\text{rms}} = 148.49\\text{ V}$; $V_{LL1,\\text{rms}} = 257.20\\text{ V}$; $I_{ph1,\\text{rms}} = 36.60\\text{ A}$; $\\varphi_1 = 68.30^\\circ$.',
    commonMistakes: [
      'Nhầm công thức 3 pha thành $\\frac{M V_{dc}}{\\sqrt{2}}$ (quên chia $2$ ở mẫu vì mỗi cực 3 pha chỉ có biên độ $\\pm V_{dc}/2$).',
      'Lấy $V_{LL1,\\text{rms}}$ chia cho $|Z_1|$ để ra dòng pha (tải đấu sao phải dùng $V_{ph1,\\text{rms}}$!).',
      'Vẽ số chu kỳ sóng mang không khớp $m_f = 15$ hoặc quên độ lệch $120^\\circ$ giữa 3 sóng sin.',
    ],
    figureIds: ['sch-inv-3ph', 'sch-sinpwm-3ph', 'svg-sinpwm-3ph-091'],
  },
];
