import type { PastExam } from '../types';

export const PAST_EXAMS_RECENT: PastExam[] = [
  {
    id: 'hk231-de1',
    semester: 'HK1 / 2023–2024 (HK231) – Đề 1',
    shortCode: 'HK231 Đ1',
    examDate: 'Cuối kỳ HK231 (2023–2024)',
    durationMinutes: 90,
    hasOfficialKey: true,
    sourceFiles: ['231_EE2021_CSĐTCS_CK_CQ (Đề 1).pdf'],
    headerNotes: [
      'Đề thi cuối kỳ chính quy môn Cơ sở Điện tử Công suất (EE2021) – HK231 (Đề 1), kèm bảng đáp án chính thức (tổng 10 điểm: Câu 1 = 2đ, Câu 2 = 3đ, Câu 3 = 2đ, Câu 4 = 3đ).',
      'Trọng tâm trong đề cương kỳ này (DC–DC & DC–AC) chiếm 8,0/10 điểm (Câu 2, Câu 3, Câu 4); Câu 1 (biến đổi AC–AC điều khiển pha, 2,0đ) thuộc phần giảm tải / ngoài đề cương kỳ này.',
    ],
    questions: [
      {
        id: 'hk231-de1-q1',
        numberLabel: 'Câu 1',
        points: 2.0,
        chapterTag: 'AC-AC',
        inCurrentSyllabus: false,
        topicTag: 'Biến đổi điện áp xoay chiều 1 pha (điều khiển pha)',
        prompt:
          'Xét bộ biến đổi điện áp xoay chiều 1 pha như Hình 1. Điện áp xoay chiều $V_s$ cung cấp cho bộ biến đổi có dạng hình sin, tần số $50\\text{ Hz}$, trị hiệu dụng $220\\text{ V}$.',
        subQuestions: [
          {
            label: 'a',
            points: 1.5,
            prompt:
              '(L.O.5.1) Với tải $R = 10\\,\\Omega$ và góc kích $\\text{alpha}\\ (\\alpha)$ tại $\\pi/3$, vẽ dạng sóng dòng tải ($i_t$) vào Hình 1(b), tính công suất trên tải, và hệ số công suất nguồn khi đó (1.5đ)',
            answer:
              '• **Dạng sóng dòng tải $i_t$:** Trong mỗi nửa chu kỳ, khi $\\omega t \\in [0, \\pi/3]$ và $[\\pi, \\pi + \\pi/3]$ hai van $T_1, T_2$ đều khóa nên $i_t = 0$. Khi kích tại $\\alpha = \\pi/3$ đến $\\pi$ (và từ $\\pi + \\pi/3$ đến $2\\pi$), tải thuần trở nên $i_t(\\omega t) = \\frac{v_s(\\omega t)}{R} = \\frac{220\\sqrt{2}}{10}\\sin(\\omega t) = 22\\sqrt{2}\\sin(\\omega t)\\text{ (A)}$ (xem hình đáp án `q1-sol-waveforms.png`).\n\n• **Điện áp hiệu dụng trên tải ($0.25\\text{đ}$):**\n$$V_{t,\\text{rms}} = V\\sqrt{1 - \\frac{\\alpha}{\\pi} + \\frac{\\sin(2\\alpha)}{2\\pi}} = 220\\sqrt{1 - \\frac{\\pi/3}{\\pi} + \\frac{\\sin(2\\pi/3)}{2\\pi}} = 197{,}35\\text{ V}$$\n*(Kiểm tra chính xác bằng số: $197{,}33\\text{ V}$, đáp án chính thức ghi $197{,}35\\text{ V}$.)*\n\n• **Công suất tải ($0.25\\text{đ}$):**\n$$P_t = \\frac{V_{t,\\text{rms}}^2}{R} = \\frac{197{,}35^2}{10} = 3894{,}7\\text{ W}$$\n\n• **Hệ số công suất nguồn ($0.5\\text{đ}$):**\n$$I_{t,\\text{rms}} = \\frac{V_{t,\\text{rms}}}{R} = 19{,}735\\text{ A}, \\quad PF = \\frac{P_t}{V_s I_{t,\\text{rms}}} = \\frac{V_{t,\\text{rms}}}{V_s} = 0{,}897$$',
          },
          {
            label: 'b',
            points: 0.5,
            prompt:
              '(L.O.2.2) Trong trường hợp mắc thêm cuộn $L = 20\\text{ mH}$, để điều khiển được điện áp ngõ ra thì góc kích $\\text{alpha}$ là bao nhiêu? (0.5đ)',
            answer:
              'Với tải $R$–$L$ nối tiếp ($\n\\omega = 2\\pi \\cdot 50 = 100\\pi\\text{ rad/s}$), góc lệch pha của tải là $\\varphi = \\arctan\\!\\left(\\frac{\\omega L}{R}\\right)$:\n$$\\alpha_{\\min} = \\tan^{-1}\\!\\left(\\frac{\\omega L}{R}\\right) = \\tan^{-1}\\!\\left(\\frac{2\\pi \\cdot 50 \\cdot 20\\times 10^{-3}}{10}\\right) = \\tan^{-1}(0{,}6283) = 32{,}1^{\\circ}\\ (\\approx 0{,}561\\text{ rad})$$\nVậy cần góc kích $\\alpha > 32{,}1^{\\circ}$ (nếu $\\alpha \\le \\varphi$, van dẫn liên tục cả chu kỳ như diode và không điều chỉnh được điện áp ngõ ra).',
          },
        ],
        figures: [
          {
            filename: 'q1-circuit.png',
            caption: 'Hình 1(a) & 1(b): Sơ đồ mạch biến đổi điện áp xoay chiều 1 pha và lưới đồ thị vẽ i_t',
            isAnswerFigure: false,
          },
          {
            filename: 'q1-sol-waveforms.png',
            caption: 'Đáp án chính thức Câu 1a: Dạng sóng dòng tải i_t với α = π/3',
            isAnswerFigure: true,
          },
        ],
        notes: 'Nội dung AC–AC điều khiển pha (Thyristor/Triac) thuộc phần ngoài đề cương kỳ này.',
      },
      {
        id: 'hk231-de1-q2',
        numberLabel: 'Câu 2',
        points: 3.0,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ nguồn đóng ngắt Buck (CCM & độ dợn sóng áp ra)',
        prompt:
          'Cho mạch nguồn giảm áp (Buck) như Hình 2. Điện áp đầu vào $V_s = 24\\text{ V}$, tỉ số điều chế $D = 0{,}65$, cuộn cảm có giá trị $L = 25\\,\\mu\\text{H}$, tụ điện có giá trị $C = 15\\,\\mu\\text{F}$ và điện trở có giá trị $R = 10\\,\\Omega$. Tần số đóng cắt là $100\\text{ kHz}$. Giả thiết mạch hoạt động trong trạng thái xác lập, dòng điện qua cuộn cảm liên tục và các linh kiện lý tưởng. Xác định:',
        subQuestions: [
          {
            label: 'a',
            points: 1.0,
            prompt: '(L.O.2.1, L.O.3.1) Trị trung bình của điện áp và dòng điện trên tải. (1đ)',
            answer:
              '• **Điện áp trung bình trên tải ($0.5\\text{đ}$):**\n$$V_o = V_s \\cdot D = 24 \\times 0{,}65 = 15{,}6\\text{ V}$$\n\n• **Dòng điện trung bình trên tải và qua cuộn cảm ($0.5\\text{đ}$):**\n$$I_R = \\frac{V_o}{R} = \\frac{15{,}6}{10} = 1{,}56\\text{ A} = I_L$$',
          },
          {
            label: 'b',
            points: 1.0,
            prompt: '(L.O.2.1, L.O.3.1) Dòng điện lớn nhất và dòng điện nhỏ nhất trên cuộn cảm. (1đ)',
            answer:
              '• **Độ dợn sóng dòng điện cuộn cảm ($0.5\\text{đ}$):** Với $T = 1/f = 10\\,\\mu\\text{s}$:\n$$\\Delta i_L = \\frac{V_o}{L}(1 - D)T = \\frac{15{,}6}{25\\times 10^{-6}}(1 - 0{,}65)\\cdot 10\\times 10^{-6} = 2{,}184\\text{ A} \\approx 2{,}18\\text{ A}$$\n\n• **Dòng cực đại trên cuộn cảm ($0.25\\text{đ}$):**\n$$I_{L,\\max} = I_L + \\frac{\\Delta i_L}{2} = 1{,}56 + \\frac{2{,}18}{2} = 2{,}65\\text{ A}$$\n\n• **Dòng cực tiểu trên cuộn cảm ($0.25\\text{đ}$):**\n$$I_{L,\\min} = I_L - \\frac{\\Delta i_L}{2} = 1{,}56 - \\frac{2{,}18}{2} = 0{,}47\\text{ A} > 0\\text{ (thỏa điều kiện CCM)}$$',
          },
          {
            label: 'c',
            points: 1.0,
            prompt: '(L.O.4.1, L.O.5.2) Tính độ dợn sóng áp ngõ ra $\\Delta V_o$. (1đ)',
            answer:
              'Độ dợn sóng điện áp ngõ ra của mạch Buck ở chế độ CCM:\n$$\\Delta V_o = \\frac{\\Delta i_L}{8 C f_s} = \\frac{V_o (1 - D)}{8 L C f_s^2} = \\frac{2{,}184}{8 \\times 15\\times 10^{-6} \\times 100\\times 10^3} = 0{,}182\\text{ V}$$\n*(Hoặc tính theo phần trăm: $\\Delta V_o\\% = \\frac{0{,}182}{15{,}6}\\times 100\\% \\approx 1{,}17\\%$.)*',
          },
        ],
        figures: [
          {
            filename: 'q2-circuit.png',
            caption: 'Hình 2: Sơ đồ nguyên lý bộ nguồn giảm áp Buck',
            isAnswerFigure: false,
          },
        ],
        notes: 'Lưu ý ở đáp án chính thức trang 3/5 có nêu biểu thức và số liệu Câu 2a–2b; câu 2c (1đ) tính $\\Delta V_o = \\Delta i_L / (8 C f_s) = 0{,}182\\text{ V}$ được bổ sung và kiểm tra số học đầy đủ.',
      },
      {
        id: 'hk231-de1-q3',
        numberLabel: 'Câu 3',
        points: 2.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp 1 pha cầu H SinPWM lưỡng cực',
        prompt:
          'Cho bộ nghịch lưu áp một pha như Hình 3(a) điều khiển kiểu điều rộng xung sin (sin PWM) với điện áp đóng cắt kiểu lưỡng cực. Xung kích cho các transistor tạo ra bằng cách so sánh sóng mang $V_{tri}$ với sóng điều khiển $V_{control}$ trong mạch điều khiển, và các sóng này có dạng như Hình 3(b). Tải có các trị số: $R = 5\\,\\Omega$, $L = 100\\text{ mH}$. Nguồn ngõ vào $V_d = 350\\text{ V}$.',
        subQuestions: [
          {
            label: 'a',
            points: 1.0,
            prompt: '(L.O.2.1) Vẽ dạng xung kích cặp transistor $T_1, T_2$ và $T_3, T_4$ (1đ)',
            answer:
              'Với SinPWM **lưỡng cực** ($V_{control}$ so sánh với sóng mang tam giác $V_{tri}$):\n- Khi $V_{control} > V_{tri}$: kích đóng cặp chéo $(T_1, T_2) = 1$, đồng thời ngắt $(T_3, T_4) = 0$.\n- Khi $V_{control} < V_{tri}$: ngắt $(T_1, T_2) = 0$, kích đóng cặp chéo $(T_3, T_4) = 1$.\n(Xem dạng sóng chuẩn trên 1 chu kỳ $0 \\to 0{,}02\\text{ s}$ ở hình đáp án `q3-sol-waveforms.png`, mỗi cặp đúng được $0{,}5\\text{đ}$.)',
          },
          {
            label: 'b',
            points: 1.0,
            prompt: '(L.O.4.3) Vẽ dạng điện áp ngõ ra $V_o$ (ghi rõ các mức điện áp tương ứng). (1đ)',
            answer:
              'Vì mạch điều chế lưỡng cực:\n- Khi $(T_1, T_2)$ dẫn (hoặc $D_1, D_2$ dẫn): $V_o = +V_d = +350\\text{ V}$.\n- Khi $(T_3, T_4)$ dẫn (hoặc $D_3, D_4$ dẫn): $V_o = -V_d = -350\\text{ V}$.\nDạng sóng $V_o$ là chuỗi xung vuông chuyển mạch giữa 2 mức $+350\\text{ V}$ và $-350\\text{ V}$ trùng pha logic với xung kích $(T_1, T_2)$ (xem hình đáp án `q3-sol-waveforms.png`).',
          },
        ],
        figures: [
          {
            filename: 'q3-circuit.png',
            caption: 'Hình 3(a) & 3(b): Mạch nghịch lưu áp cầu H 1 pha và sóng mang V_tri, sóng điều khiển V_control',
            isAnswerFigure: false,
          },
          {
            filename: 'q3-sol-waveforms.png',
            caption: 'Đáp án chính thức Câu 3: Xung kích (T1,T2), (T3,T4) và điện áp ngõ ra V_o (±350 V)',
            isAnswerFigure: true,
          },
        ],
      },
      {
        id: 'hk231-de1-q4',
        numberLabel: 'Câu 4',
        points: 3.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp 3 pha Six-step 180°',
        prompt:
          'Cho bộ nghịch lưu áp 3 pha như Hình 4. Điện áp DC cung cấp cho mạch là $250\\text{ V}$. Tải ba pha cân bằng có giá trị $5\\,\\Omega$, cuộn cảm có giá trị $100\\text{ mH}$, tải đấu sao (Y). Bộ nghịch lưu điều khiển theo kiểu sóng vuông sáu bước (six-step inverter) với chu kỳ $20\\text{ ms}$.',
        subQuestions: [
          {
            label: 'a',
            points: 1.0,
            prompt:
              '(L.O.5.1) Vẽ các xung kích cần thiết cho các transistor $T_1 \\rightarrow T_6$ vào đồ thị. Vẽ dạng điện áp pha $V_{CA}$ lên Hình 4(b) (1đ)',
            answer:
              '• **Xung kích $T_1 \\rightarrow T_6$ ($0{,}5\\text{đ}$, $0{,}1\\text{đ}$/khóa):** Mỗi khóa dẫn $180^{\\circ}$ ($10\\text{ ms}$) và khóa $180^{\\circ}$ ($10\\text{ ms}$) trong chu kỳ $T = 20\\text{ ms}$; cặp cùng nhánh bù nhau ($T_4 = \\overline{T_1},\\ T_6 = \\overline{T_3},\\ T_2 = \\overline{T_5}$); ba nhánh lệch pha nhau $120^{\\circ}$ ($T/3 = 20/3\\text{ ms} \\approx 6{,}67\\text{ ms}$): $T_3$ trễ $120^{\\circ}$ sau $T_1$, $T_5$ trễ $240^{\\circ}$ sau $T_1$ (xem hình đáp án `q4-sol-pulses.png`).\n\n• **Dạng sóng $V_{CA}$ ($0{,}5\\text{đ}$):** Điện áp dây $V_{CA} = V_{CO} - V_{AO} = (T_5 - T_1)V_d$ có dạng xung bước 120° với 3 mức $+250\\text{ V},\\ 0\\text{ V},\\ -250\\text{ V}$ (xem hình đáp án `q4-sol-vca.png`).',
          },
          {
            label: 'b',
            points: 1.0,
            prompt: '(L.O.4.4) Tính trị hiệu dụng hài bậc 1 của áp pha tải (1đ)',
            answer:
              'Với nghịch lưu 3 pha sóng vuông 6 bước (180°), biên độ hài bậc 1 của điện áp pha tải là $\\hat{V}_{p1} = \\frac{2V_d}{\\pi}$. Do đó trị hiệu dụng hài bậc 1 của áp pha tải là:\n$$V_{p(1),\\text{rms}} = \\frac{1}{\\sqrt{2}}\\cdot\\frac{2}{\\pi}V_d = \\frac{\\sqrt{2}}{\\pi}V_d = \\frac{\\sqrt{2}}{\\pi}\\times 250 \\approx 112{,}54\\text{ V}$$\n*(Đáp án chính thức ghi $112{,}596\\text{ V}$ do làm tròn $\\frac{1}{\\sqrt{2}}\\cdot\\frac{2}{\\pi} \\approx 0{,}4504$.)*',
          },
          {
            label: 'c',
            points: 1.0,
            prompt: '(L.O.4.1) Tính trị hiệu dụng hài bậc 1 của dòng pha tải (1đ)',
            answer:
              'Chu kỳ $T = 20\\text{ ms} \\Rightarrow f_1 = \\frac{1}{0{,}02} = 50\\text{ Hz} \\Rightarrow \\omega_1 = 2\\pi f_1 = 100\\pi\\text{ rad/s}$.\nTổng trở pha tải ở tần số cơ bản:\n$$Z_1 = \\sqrt{R^2 + (\\omega_1 L)^2} = \\sqrt{5^2 + (100\\pi \\times 0{,}1)^2} = \\sqrt{25 + 986{,}96} = 31{,}811\\,\\Omega$$\nTrị hiệu dụng hài bậc 1 của dòng pha tải:\n$$I_{o(1),\\text{rms}} = \\frac{V_{p(1),\\text{rms}}}{\\sqrt{R^2 + (\\omega_1 L)^2}} = \\frac{112{,}54}{31{,}811} \\approx 3{,}538\\text{ A}$$\n*(Đáp án chính thức ghi $3{,}541\\text{ A}$ theo $V_{p(1),\\text{rms}} = 112{,}596\\text{ V}$.)*',
          },
        ],
        figures: [
          {
            filename: 'q4-circuit.png',
            caption: 'Hình 4(a): Sơ đồ mạch nghịch lưu áp 3 pha tải sao R–L',
            isAnswerFigure: false,
          },
          {
            filename: 'q4-sol-pulses.png',
            caption: 'Đáp án chính thức Câu 4a: Xung kích T1 → T6 (six-step 180°, T = 20 ms)',
            isAnswerFigure: true,
          },
          {
            filename: 'q4-sol-vca.png',
            caption: 'Đáp án chính thức Câu 4a: Dạng sóng điện áp V_CA (+250 V, 0, −250 V)',
            isAnswerFigure: true,
          },
        ],
        notes: 'Đề gốc ghi "điện áp pha V_{CA}", thực chất ký hiệu V_{CA} là điện áp dây giữa cực C và cực A (dạng sóng đáp án chính thức là xung 3 mức ±250 V, 0).',
      },
    ],
  },
  {
    id: 'hk231-de2',
    semester: 'HK1 / 2023–2024 (HK231) – Đề 2',
    shortCode: 'HK231 Đ2',
    examDate: 'Cuối kỳ HK231 (2023–2024)',
    durationMinutes: 90,
    hasOfficialKey: false,
    sourceFiles: ['231_EE2021_CSĐTCS_CK_CQ (Đề 2).pdf'],
    headerNotes: [
      'Nguồn PDF chụp 3 trang của Đề 2 – HK231 (chỉ chứa Câu hỏi 2, Câu hỏi 3 và Câu hỏi 4; phần đầu trang 1 và Câu hỏi 1 không có trong bản chụp gốc).',
      'Cả 3 câu trong tài liệu (6,0 điểm) đều thuộc 100% trọng tâm đề cương kỳ này (DC–DC 4Q/2Q, DC–AC 1 pha nửa cầu SinPWM và DC–AC 3 pha Six-step + PWM sóng mang). Chưa có đáp án chính thức kèm PDF — toàn bộ lời giải bên dưới đã được kiểm chứng bằng tính toán Python.',
    ],
    questions: [
      {
        id: 'hk231-de2-q2',
        numberLabel: 'Câu 2',
        points: 2.0,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ biến đổi DC–DC 2Q/4Q (tải R–L–E)',
        prompt:
          'Xét bộ biến đổi điện áp một chiều dạng tổng quát như hình 2a. Cho biết nguồn $U_d = 200\\text{ V}$, tải $R+L+E$ với $R = 2\\,\\Omega$, $E = 116\\text{ V}$ và $L$. Xét mạch ở trạng thái xác lập và các linh kiện lý tưởng.',
        subQuestions: [
          {
            label: 'a',
            points: 0.5,
            prompt:
              '(L.O.2.2) Giả thiết xung kích các khoá bán dẫn $S_1 \\rightarrow S_4$ có dạng như hình 2b. Với tỷ số điều chế $\\gamma = 0{,}6$ hãy vẽ dạng áp tải $u_o$ vào hình 2c (0,5đ).',
            answer:
              'Quan sát **Hình 2(b)**, xung kích các khóa được điều khiển kiểu **đơn cực (unipolar)**:\n- $S_1 = 1$ (đóng suốt cả chu kỳ $[0, T]$), $S_4 = 0$ (ngắt suốt cả chu kỳ $[0, T]$).\n- $S_2 = 1$ trong $[0, \\gamma T]$ và $0$ trong $[\\gamma T, T]$; ngược lại $S_3 = 0$ trong $[0, \\gamma T]$ và $1$ trong $[\\gamma T, T]$.\n\nDo đó điện áp trên tải $u_o(t)$:\n- Khi $t \\in [0, \\gamma T]$ ($S_1, S_2$ kích hoặc $D_1, D_2$ dẫn): $u_o(t) = +U_d = +200\\text{ V}$.\n- Khi $t \\in [\\gamma T, T]$ ($S_1, S_3$ kích; hoặc $S_1, D_3$ nếu $i_o > 0$; hoặc $S_3, D_1$ nếu $i_o < 0$): hai đầu tải nối tắt lên thanh dương nên $u_o(t) = 0\\text{ V}$.\n\n*(Trị trung bình điện áp tải: $U_o = \\gamma U_d = 0{,}6 \\times 200 = 120\\text{ V}$.)*',
          },
          {
            label: 'b',
            points: 1.0,
            prompt:
              '(L.O.3.1, L.O.4.4) Tính trị trung bình dòng tải $i_o$ (0,25đ) và vẽ giản đồ dòng điện này vào hình 2d (0,5đ), biết độ dợn sóng của dòng tải $i_o$ là $\\Delta i_o = 6\\text{ A}$. Cho biết chiều công suất lúc này (nguồn $\\rightarrow$ tải hoặc tải $\\rightarrow$ nguồn) (0,25đ).',
            answer:
              '• **Trị trung bình dòng tải $I_o$ ($0{,}25\\text{đ}$):**\n$$U_o = \\gamma U_d = 0{,}6 \\times 200 = 120\\text{ V}$$\n$$I_o = \\frac{U_o - E}{R} = \\frac{120 - 116}{2} = +2\\text{ A}$$\n\n• **Biên độ dao động và dạng sóng $i_o(t)$ ($0{,}5\\text{đ}$):**\n$$i_{o,\\max} = I_o + \\frac{\\Delta i_o}{2} = 2 + \\frac{6}{2} = +5\\text{ A}, \\qquad i_{o,\\min} = I_o - \\frac{\\Delta i_o}{2} = 2 - \\frac{6}{2} = -1\\text{ A}$$\nVì $i_{o,\\min} = -1\\text{ A} < 0$ và $i_{o,\\max} = +5\\text{ A} > 0$, dòng $i_o(t)$ là đường gấp khúc tam giác **đổi dấu qua $0$** trong mỗi chu kỳ:\n- Trên $[0, \\gamma T]$ ($u_o = +200\\text{ V} > E$): $i_o$ tăng gần tuyến tính từ $-1\\text{ A}$ (qua điểm $0$) lên $+5\\text{ A}$.\n- Trên $[\\gamma T, T]$ ($u_o = 0 < E$): $i_o$ giảm gần tuyến tính từ $+5\\text{ A}$ (qua điểm $0$) xuống $-1\\text{ A}$.\n\n• **Chiều công suất trung bình ($0{,}25\\text{đ}$):** Vì $U_o = 120\\text{ V} > E = 116\\text{ V}$ nên $I_o = +2\\text{ A} > 0$; công suất trung bình do nguồn $U_d$ cấp là $P_d = R I_{o,\\text{rms}}^2 + E I_o > 0$, tức công suất truyền theo chiều **nguồn $\\rightarrow$ tải**.',
          },
          {
            label: 'c',
            points: 0.5,
            prompt: '(L.O.3.1) Vẽ giản đồ dòng điện qua khoá $S_1$ và diode $D_1$ vào hình 2e (0,5đ).',
            answer:
              'Vì $S_1$ luôn được kích đóng trong cả chu kỳ $[0, T]$ (còn $S_4$ luôn ngắt), nhánh trái của cầu H chỉ dẫn qua $S_1$ (khi $i_o > 0$) hoặc qua $D_1$ (khi $i_o < 0$):\n- **Khi $i_o(t) > 0$** (khoảng giữa xung quanh $t = \\gamma T$, với $i_o \\in (0, +5\\text{ A}]$): dòng chạy từ thanh dương qua $S_1$ vào tải $\\Rightarrow i_{S_1} = i_o > 0$, $i_{D_1} = 0$.\n- **Khi $i_o(t) < 0$** (gần đầu/cuối chu kỳ, với $i_o \\in [-1\\text{ A}, 0)$): dòng thực tế chạy từ tải đi lên qua $D_1$ (theo chiều mũi tên $i_{D_1}$ hướng lên trong Hình 2a) $\\Rightarrow i_{S_1} = 0$, $i_{D_1} = -i_o > 0$ (đạt đỉnh $+1\\text{ A}$ tại $t = 0$ và $t = T$).',
          },
        ],
        figures: [
          {
            filename: 'q2-circuit.png',
            caption: 'Hình 2(a)–(c): Mạch DC–DC 4Q tải R–L–E, xung kích S1–S4 (kiểu unipolar) và trục u_o',
            isAnswerFigure: false,
          },
        ],
        notes: 'Lưu ý: Trong Hình 2(b), S1 đóng liên tục cả chu kỳ và S4 hở liên tục (điều chế unipolar 2 mức +Ud và 0), khác với bài tập bipolar (2γ − 1)Ud.',
      },
      {
        id: 'hk231-de2-q3',
        numberLabel: 'Câu 3',
        points: 2.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp 1 pha nửa cầu SinPWM & phổ sóng hài',
        prompt:
          'Cho bộ nghịch lưu áp kiểu bán cầu một pha như hình 3a, điều khiển *kiểu điều rộng xung sin (sin PWM)*. Xung kích cho các transistor được tạo ra bằng cách so sánh sóng mang $v_{tri}$ với sóng điều khiển $v_{control}$ trong mạch điều khiển, và các sóng này có dạng như hình 3b. Nguồn DC cung cấp cho bộ nghịch lưu $U_d = 400\\text{ V}$, tải $R = 10\\,\\Omega$, $L = 100\\text{ mH}$.\n\n**Bảng 1:** Biên độ sóng hài điện áp trên tải (tính bằng $\\hat{U}_h / (U_d/2)$) với các giá trị khác nhau của $m_a$:\n- Hài cơ bản ($h=1$): $0{,}2$ (khi $m_a=0{,}2$); $0{,}4$ ($0{,}4$); $0{,}6$ ($0{,}6$); $0{,}8$ ($0{,}8$); $1$ ($1$).\n- $h = m_f$: $1{,}242$ ($m_a=0{,}2$); $1{,}15$ ($0{,}4$); $1{,}006$ ($0{,}6$); $0{,}818$ ($0{,}8$); $0{,}601$ ($1$).\n- $h = m_f \\pm 2$: $0{,}016$ ($m_a=0{,}2$); $0{,}061$ ($0{,}4$); $0{,}131$ ($0{,}6$); $0{,}220$ ($0{,}8$); $0{,}318$ ($1$).\n- $h = m_f \\pm 4$: $0{,}018$ (tại $m_a = 1$).',
        subQuestions: [
          {
            label: 'a',
            points: 0.75,
            prompt:
              '(L.O.2.2) Hãy vẽ trên hình 3c dạng xung kích các transistor $S_1$ và $S_4$ (0,5đ), và trên hình 3d dạng điện áp ngõ ra $u_o$ (ghi rõ các mức điện áp tương ứng) (0,25đ).',
            answer:
              '• **Xung kích $S_1$ và $S_4$ ($0{,}5\\text{đ}$):**\n- Khi $v_{control} > v_{tri}$: $S_1 = 1$ (đóng), $S_4 = 0$ (ngắt).\n- Khi $v_{control} < v_{tri}$: $S_1 = 0$ (ngắt), $S_4 = 1$ (đóng).\n\n• **Điện áp ngõ ra $u_o$ ($0{,}25\\text{đ}$):** Vì là nghịch lưu **nửa cầu (half-bridge)** có 2 tụ chia áp $U_d/2 = 200\\text{ V}$:\n- Khi $S_1$ (hoặc $D_1$) dẫn: $u_o = +\\frac{U_d}{2} = +200\\text{ V}$.\n- Khi $S_4$ (hoặc $D_4$) dẫn: $u_o = -\\frac{U_d}{2} = -200\\text{ V}$.\nDạng sóng $u_o$ là chuỗi xung 2 mức $\\pm 200\\text{ V}$ cùng pha logic với xung kích $S_1$.',
          },
          {
            label: 'b',
            points: 1.25,
            prompt:
              '(L.O.4.1) Giả thiết mạch có tỷ số tần số: $m_f = f_s/f_1 = 50$, trong đó: $f_s$ là tần số sóng mang ($v_{tri}$) và $f_1$ là tần số sóng điều khiển ($v_{control}$). Biết $f_1 = 50\\text{ Hz}$ và tỷ số điều chế biên độ $m_a = 0{,}6$, hãy tính trị hiệu dụng hài cơ bản của dòng tải $i_t$ (0,5đ). Xác định tần số (0,25đ) và trị hiệu dụng (0,5đ) của dòng hài bậc cao đáng kể nhất trong dòng tải $i_t$ khi đó (tham khảo bảng 1 với lưu ý: $\\hat{U}_h$ là biên độ sóng hài điện áp bậc $h$).',
            answer:
              '• **Trị hiệu dụng hài cơ bản dòng tải ($0{,}5\\text{đ}$):**\nVới nghịch lưu nửa cầu, biên độ hài cơ bản áp ra là $\\hat{U}_1 = m_a \\frac{U_d}{2} = 0{,}6 \\times 200 = 120\\text{ V}$, nên:\n$$U_{1,\\text{rms}} = \\frac{120}{\\sqrt{2}} = 84{,}853\\text{ V}$$\nTổng trở tải ở $f_1 = 50\\text{ Hz}$ ($\\omega_1 = 2\\pi \\cdot 50 = 100\\pi\\text{ rad/s}$):\n$$Z_1 = \\sqrt{R^2 + (\\omega_1 L)^2} = \\sqrt{10^2 + (100\\pi \\times 0{,}1)^2} = 32{,}969\\,\\Omega$$\n$$\\Rightarrow I_{t1,\\text{rms}} = \\frac{84{,}853}{32{,}969} = 2{,}574\\text{ A}$$\n\n• **Tần số dòng hài bậc cao đáng kể nhất ($0{,}25\\text{đ}$):**\nTra Bảng 1 tại cột $m_a = 0{,}6$, bậc hài có biên độ áp lớn nhất là $h = m_f = 50$ (hệ số $1{,}006$, lớn hơn nhiều so với $0{,}131$ ở $m_f \\pm 2$):\n$$f_{m_f} = m_f \\cdot f_1 = 50 \\times 50 = 2500\\text{ Hz}$$\n\n• **Trị hiệu dụng dòng hài bậc $m_f = 50$ ($0{,}5\\text{đ}$):**\n$$\\hat{U}_{m_f} = 1{,}006 \\cdot \\frac{U_d}{2} = 1{,}006 \\times 200 = 201{,}2\\text{ V} \\Rightarrow U_{m_f,\\text{rms}} = \\frac{201{,}2}{\\sqrt{2}} = 142{,}270\\text{ V}$$\n$$Z_{m_f} = \\sqrt{R^2 + (m_f \\omega_1 L)^2} = \\sqrt{10^2 + (2\\pi \\cdot 2500 \\cdot 0{,}1)^2} = 1570{,}83\\,\\Omega$$\n$$\\Rightarrow I_{t,m_f,\\text{rms}} = \\frac{142{,}270}{1570{,}83} = 0{,}0906\\text{ A}$$',
          },
        ],
        figures: [
          {
            filename: 'q3-circuit.png',
            caption: 'Hình 3(a)–(e): Mạch nghịch lưu áp nửa cầu 1 pha, sóng v_control/v_tri và lưới đồ thị S1, S4, u_o',
            isAnswerFigure: false,
          },
        ],
        notes: 'Trên hình 3(d) của bản in gốc bị lặp chữ "S1" thay vì "S4" (đề bài ghi đúng là vẽ S1 và S4 trên hình 3c và u_o trên hình 3d).',
      },
      {
        id: 'hk231-de2-q4',
        numberLabel: 'Câu 4',
        points: 2.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp 3 pha Six-step & PWM sóng mang',
        prompt:
          'Cho bộ nghịch lưu áp 3 pha như hình 4a. Điện áp nguồn DC cung cấp cho bộ nghịch lưu là $U_d = 300\\text{ V}$. Tải 3 pha cân bằng có $R = 10\\,\\Omega$, $L = 50\\text{ mH}$, đấu sao (Y).',
        subQuestions: [
          {
            label: 'a',
            points: 1.0,
            prompt:
              '(L.O.3.1) Bộ nghịch lưu được điều khiển theo kiểu sóng vuông (six-step inverter) với chu kỳ $T_s = 20\\text{ ms}$. Hãy vẽ các xung kích cần thiết cho các khoá $S_1 \\rightarrow S_6$ vào hình 4b (0,5đ), và tính trị hiệu dụng hài bậc 1 của dòng pha tải (0,5đ).',
            answer:
              '• **Xung kích $S_1 \\rightarrow S_6$ ($0{,}5\\text{đ}$):** Mỗi khóa dẫn $180^{\\circ}$ ($T_s/2 = 10\\text{ ms}$) trong chu kỳ $T_s = 20\\text{ ms}$; cặp cùng nhánh bù nhau ($S_4 = \\overline{S_1},\\ S_6 = \\overline{S_3},\\ S_2 = \\overline{S_5}$); $S_3$ trễ $T_s/3$ ($120^{\\circ}$) so với $S_1$, $S_5$ trễ $2T_s/3$ ($240^{\\circ}$) so với $S_1$.\n\n• **Trị hiệu dụng hài bậc 1 của dòng pha tải ($0{,}5\\text{đ}$):**\n$$V_{AN(1),\\text{rms}} = \\frac{\\sqrt{2}}{\\pi} U_d = \\frac{\\sqrt{2}}{\\pi} \\times 300 = 135{,}047\\text{ V}$$\nVới $f_1 = \\frac{1}{T_s} = \\frac{1}{0{,}02} = 50\\text{ Hz} \\Rightarrow \\omega_1 = 100\\pi\\text{ rad/s}$:\n$$Z_1 = \\sqrt{R^2 + (\\omega_1 L)^2} = \\sqrt{10^2 + (100\\pi \\times 0{,}05)^2} = \\sqrt{100 + 246{,}74} = 18{,}621\\,\\Omega$$\n$$\\Rightarrow I_{A(1),\\text{rms}} = \\frac{135{,}047}{18{,}621} = 7{,}252\\text{ A}$$',
          },
          {
            label: 'b',
            points: 1.0,
            prompt:
              '(L.O.2.2) Bộ nghịch lưu được điều khiển theo kỹ thuật PWM sóng mang, chu kỳ sóng tam giác $T_s$. Cho biết đại lượng áp điều khiển A, B, C là $v_{dkA} = +0{,}75$; $v_{dkB} = -0{,}25$; $v_{dkC} = -0{,}5$. Vẽ trạng thái đóng ngắt của các khoá $S_1, S_3, S_5$ trong 1 chu kỳ sóng mang vào hình 4c (0,5đ). Từ đó, vẽ dạng điện áp pha tải $v_{AN}$ vào hình 4d (0,5đ).',
            answer:
              'Sóng mang tam giác đi từ $+1$ (tại $t = 0$) xuống $-1$ (tại $t = T_s/2$) rồi lên $+1$ (tại $t = T_s$). Quy tắc: $S_k = 1$ khi $v_{dk} > v_{tri}$ ($k \\in \\{1,3,5\\}$ ứng với pha $A,B,C$):\n- **Pha A ($v_{dkA} = +0{,}75$):** $S_1 = 1$ trên $\\left[\\frac{0{,}25}{4}T_s,\\ \\frac{3{,}75}{4}T_s\\right] = [0{,}0625T_s,\\ 0{,}9375T_s]$.\n- **Pha B ($v_{dkB} = -0{,}25$):** $S_3 = 1$ trên $\\left[\\frac{1{,}25}{4}T_s,\\ \\frac{2{,}75}{4}T_s\\right] = [0{,}3125T_s,\\ 0{,}6875T_s]$.\n- **Pha C ($v_{dkC} = -0{,}50$):** $S_5 = 1$ trên $\\left[\\frac{1{,}50}{4}T_s,\\ \\frac{2{,}50}{4}T_s\\right] = [0{,}375T_s,\\ 0{,}625T_s]$.\n\nÁp dụng công thức $v_{AN} = \\frac{2S_1 - S_3 - S_5}{3} U_d$, trong 1 chu kỳ $T_s$ ta có 7 khoảng đối xứng qua $T_s/2$:\n1. $[0,\\ 0{,}0625T_s]$: $(S_1,S_3,S_5) = (0,0,0) \\Rightarrow v_{AN} = 0$.\n2. $[0{,}0625T_s,\\ 0{,}3125T_s]$: $(1,0,0) \\Rightarrow v_{AN} = +\\frac{2}{3}U_d = +200\\text{ V}$.\n3. $[0{,}3125T_s,\\ 0{,}375T_s]$: $(1,1,0) \\Rightarrow v_{AN} = +\\frac{1}{3}U_d = +100\\text{ V}$.\n4. $[0{,}375T_s,\\ 0{,}625T_s]$: $(1,1,1) \\Rightarrow v_{AN} = 0$.\n5. $[0{,}625T_s,\\ 0{,}6875T_s]$: $(1,1,0) \\Rightarrow v_{AN} = +100\\text{ V}$.\n6. $[0{,}6875T_s,\\ 0{,}9375T_s]$: $(1,0,0) \\Rightarrow v_{AN} = +200\\text{ V}$.\n7. $[0{,}9375T_s,\\ T_s]$: $(0,0,0) \\Rightarrow v_{AN} = 0$.',
          },
        ],
        figures: [
          {
            filename: 'q4-circuit.png',
            caption: 'Hình 4(a)–(b): Sơ đồ mạch nghịch lưu áp 3 pha tải sao R–L và lưới xung kích S1 → S6',
            isAnswerFigure: false,
          },
          {
            filename: 'q4-carrier.png',
            caption: 'Hình 4(c)–(d): Sóng mang tam giác ±1 và lưới vẽ S1, S3, S5, v_AN trong 1 chu kỳ T_s',
            isAnswerFigure: false,
          },
        ],
      },
    ],
  },
  {
    id: 'hk222-cq',
    semester: 'HK2 / 2022–2023 (HK222)',
    shortCode: 'HK222 CQ',
    examDate: '31/05/2023',
    durationMinutes: 90,
    hasOfficialKey: true,
    sourceFiles: ['222_EE2021_CSĐTCS_CK_CQ.pdf', '222_EE2021_CSĐTCS_CK_CQ (ĐA).docx'],
    headerNotes: [
      'Đề thi cuối kỳ chính quy HK2 / 2022–2023 (ngày thi 31/05/2023, thời lượng 90 phút), không được sử dụng tài liệu.',
      'Tổng 10 điểm gồm 5 câu: Câu 1 (AC–AC, 2đ) nằm ngoài đề cương kỳ này; Câu 2 (DC–DC 4Q, 2,5đ), Câu 3 (DC–AC 3 pha Six-step, 2,5đ), Câu 4 (DC–DC Buck, 2đ) và Câu 5 (So sánh Linear vs SMPS, 1đ) đều thuộc trọng tâm kỳ này (chiếm 8,0/10 điểm).',
    ],
    questions: [
      {
        id: 'hk222-cq-q1',
        numberLabel: 'Câu 1',
        points: 2.0,
        chapterTag: 'AC-AC',
        inCurrentSyllabus: false,
        topicTag: 'Biến đổi điện áp xoay chiều 1 pha (điều khiển pha)',
        prompt:
          'Cho bộ biến đổi điện áp xoay chiều một pha (Hình 1a), nguồn áp xoay chiều có phương trình $u = 220\\sqrt{2}\\sin(\\omega t)\\text{ [V]}$. Tải thuần trở $R = 5\\,\\Omega$. Mạch sử dụng phương pháp điều khiển pha với góc điều khiển bộ biến đổi là $\\alpha\\text{ [rad]}$.',
        subQuestions: [
          {
            label: 'a',
            points: 1.0,
            prompt:
              '(L.O.2.2, L.O.3.1, L.O.5.1) Vẽ giản đồ áp trên tải $u_z$ và dòng điện tải $i_z$ trên hình 1b khi $\\alpha = \\frac{\\pi}{4}\\text{ [rad]}$ (1đ)',
            answer:
              'Với tần số lưới $50\\text{ Hz}$ ($T = 0{,}02\\text{ s}$), góc $\\alpha = \\pi/4$ ứng với thời điểm kích $t_\\alpha = \\frac{\\pi/4}{2\\pi}\\cdot 0{,}02 = 0{,}0025\\text{ s}$ (và $0{,}0125\\text{ s}$ ở bán kỳ âm). Trên $[0; 0{,}0025\\text{ s}]$ và $[0{,}01; 0{,}0125\\text{ s}]$, $u_z = 0,\\ i_z = 0$; phần còn lại $u_z = u,\\ i_z = u/R$ (xem hình đáp án `q1-sol-1b.png`).',
          },
          {
            label: 'b',
            points: 0.5,
            prompt: '(L.O.4.1) Tính giá trị hiệu dụng dòng điện tải $I_z$. (0.5đ)',
            answer:
              '$$U_z = U\\sqrt{1 - \\frac{\\alpha}{\\pi} + \\frac{\\sin(2\\alpha)}{2\\pi}} = 220\\sqrt{1 - \\frac{1}{4} + \\frac{\\sin(\\pi/2)}{2\\pi}} = 209{,}77\\text{ V}$$\n$$I_z = \\frac{U_z}{R} = \\frac{209{,}77}{5} = 41{,}95\\text{ A}$$\n*(ĐÁP SỐ trong file đáp án chính thức: $41{,}95\\text{ A}$.)*',
          },
          {
            label: 'c',
            points: 0.5,
            prompt:
              '(L.O.4.4) Khi thay đổi tải $R$ bằng tải thuần cảm ($L$), dạng sóng dòng và áp tải thay đổi như thế nào khi góc điều khiển $\\alpha$ thay đổi từ $0$ tới $\\pi$ (0.5đ)',
            answer:
              'Với tải thuần cảm ($\\varphi = \\pi/2$):\n- **Trường hợp $0 < \\alpha < \\pi/2$:** Dòng qua tải bị trễ pha $90^{\\circ}$ so với áp, chưa kịp về $0$ tại $\\omega t = \\pi$, xung kích tiếp theo lại xuất hiện trước khi dòng tắt (nếu dùng xung chùm/rộng) khiến hai van dẫn liên tục thay phiên nhau $\\Rightarrow$ **không điều khiển được** ($u_z = u$, $i_z$ hình sin trễ $90^{\\circ}$).\n- **Trường hợp $\\pi/2 < \\alpha < \\pi$:** Van chỉ dẫn từ $\\alpha$ đến $2\\pi - \\alpha$ (dòng gián đoạn đối xứng quanh $\\pi$), $u_z$ có phần dương từ $\\alpha$ đến $\\pi$ và phần âm từ $\\pi$ đến $2\\pi - \\alpha$ $\\Rightarrow$ **điều khiển được** biên độ dòng/áp tải (xem hình đáp án `q1-sol-1c.png`).',
          },
        ],
        figures: [
          {
            filename: 'q1-circuit.png',
            caption: 'Hình 1a: Sơ đồ bộ biến đổi điện áp xoay chiều 1 pha tải R',
            isAnswerFigure: false,
          },
          {
            filename: 'q1-grid.png',
            caption: 'Hình 1b: Lưới vẽ giản đồ u_z và i_z theo thời gian',
            isAnswerFigure: false,
          },
          {
            filename: 'q1-sol-1b.png',
            caption: 'Đáp án chính thức Câu 1a: Giản đồ u_z và i_z khi α = π/4 (t = 0,0025 s)',
            isAnswerFigure: true,
          },
          {
            filename: 'q1-sol-1c.png',
            caption: 'Đáp án chính thức Câu 1c: Phân tích 2 miền 0 < α < π/2 và π/2 < α < π cho tải thuần cảm L',
            isAnswerFigure: true,
          },
        ],
        notes: 'Nội dung AC–AC điều khiển pha thuộc phần ngoài đề cương kỳ này.',
      },
      {
        id: 'hk222-cq-q2',
        numberLabel: 'Câu 2',
        points: 2.5,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ biến đổi DC–DC 2Q/4Q (tải R–L–E)',
        prompt:
          'Cho bộ biến đổi điện áp một chiều như hình 2a. Cho chu kỳ đóng cắt các khoá bán dẫn là $T = 2\\text{ ms}$. Các cặp khoá $(S_1\\text{ và }S_2)$, $(S_3\\text{ và }S_4)$ được điều khiển trạng thái đóng cắt giống nhau; $(S_1\\text{ và }S_4)$, $(S_2\\text{ và }S_3)$ có trạng thái ngược nhau. Thời gian đóng của $S_1$: $T_{ON} = 1{,}2\\text{ ms}$. Vẽ trên hình 2b:',
        subQuestions: [
          {
            label: 'a',
            points: 0.5,
            prompt: '(L.O.5.2, L.O.2.2) Giản đồ đóng cắt các khoá $S$ (0.5đ)',
            answer:
              'Trên lưới 5 ô chia mỗi chu kỳ $T = 2\\text{ ms}$ (mỗi ô $= 0{,}4\\text{ ms}$):\n- $S_1, S_2 = 1$ (đóng) từ $0$ đến $T_{ON} = 1{,}2\\text{ ms}$ (3 ô), và $= 0$ từ $1{,}2\\text{ ms}$ đến $2\\text{ ms}$ (2 ô).\n- $S_3, S_4 = 0$ từ $0$ đến $1{,}2\\text{ ms}$, và $= 1$ (đóng) từ $1{,}2\\text{ ms}$ đến $2\\text{ ms}$ (xem hình đáp án `q2-sol-waveforms.png`).',
          },
          {
            label: 'b',
            points: 0.5,
            prompt: '(L.O.3.1) Điện áp tải $u_t$, dòng điện tải $i_t$ (0.5đ)',
            answer:
              'Vì điều chế lưỡng cực:\n- $u_t = +U_d$ khi $t \\in [0, 1{,}2\\text{ ms}]$ và $u_t = -U_d$ khi $t \\in [1{,}2\\text{ ms}, 2\\text{ ms}]$.\n- Dòng tải $i_t$ tăng gần tuyến tính trong $[0, 1{,}2\\text{ ms}]$ và giảm gần tuyến tính trong $[1{,}2\\text{ ms}, 2\\text{ ms}]$ (xem hình đáp án `q2-sol-waveforms.png` minh họa trường hợp $i_t$ đổi dấu qua $0$ — đảo chiều dòng).',
          },
          {
            label: 'c',
            points: 0.5,
            prompt: '(L.O.5.2, L.O.2.2) Xác định khoảng dẫn của các linh kiện $(S_1, D_1, \\dots S_4, D_4)$ (0.5đ)',
            answer:
              'Theo hình đáp án `q2-sol-waveforms.png` (trường hợp dòng $i_t$ đổi dấu):\n- Trong $[0, T_{ON}]$ ($S_1, S_2$ được kích): khi $i_t < 0$ dẫn qua **$D_1, D_2$**; khi $i_t > 0$ dẫn qua **$S_1, S_2$**.\n- Trong $[T_{ON}, T]$ ($S_3, S_4$ được kích): khi $i_t > 0$ dẫn qua **$D_3, D_4$**; khi $i_t < 0$ dẫn qua **$S_3, S_4$**.',
          },
          {
            label: 'c (ĐA: d)',
            points: 1.0,
            prompt:
              '(L.O.5.2, L.O.2.2, L.O.4.1) Gọi $z$ là tỷ số giữa $T_{ON}$ và $T$. Dẫn giải công thức tính giá trị trung bình $U_z$ theo $z$. Áp dụng với số liệu trong bài, tính $U_z$. (1đ)',
            answer:
              'Tích phân điện áp tải trong 1 chu kỳ $T$:\n$$U_z = \\frac{1}{T}\\int_0^T u_t(t)\\,dt = \\frac{1}{T}\\left[U_d T_{ON} - U_d (T - T_{ON})\\right] = U_d\\left(2\\frac{T_{ON}}{T} - 1\\right) = (2z - 1)U_d$$\nÁp dụng với $z = \\frac{T_{ON}}{T} = \\frac{1{,}2}{2} = 0{,}6$:\n$$U_z = (2 \\times 0{,}6 - 1)U_d = 0{,}2\\,U_d$$',
          },
        ],
        figures: [
          {
            filename: 'q2-circuit.png',
            caption: 'Hình 2a: Sơ đồ bộ biến đổi DC–DC 4Q cầu H tải R–L–E',
            isAnswerFigure: false,
          },
          {
            filename: 'q2-grid.png',
            caption: 'Hình 2b: Lưới đồ thị S1–S4, u_t, i_t',
            isAnswerFigure: false,
          },
          {
            filename: 'q2-sol-waveforms.png',
            caption: 'Đáp án chính thức Câu 2a–c: Giản đồ S1–S4, u_t, i_t và khoảng dẫn S1–S4, D1–D4',
            isAnswerFigure: true,
          },
        ],
        notes: 'Đề in gốc đánh nhầm hai ý "c)" liên tiếp ở Câu 2; file đáp án chính thức gọi ý thứ tư là "Câu d".',
      },
      {
        id: 'hk222-cq-q3',
        numberLabel: 'Câu 3',
        points: 2.5,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp 3 pha Six-step 180°',
        prompt:
          'Cho bộ nghịch lưu áp 3 pha như hình 3a. Nguồn áp một chiều ngõ vào bộ nghịch lưu có giá trị $U_d$. Tải 3 pha thuần trở $R$.',
        subQuestions: [
          {
            label: 'a',
            points: 0.5,
            prompt:
              '(L.O.5.3, L.O.2.2) Vẽ trên hình 3b dạng xung kích cho các khoá bán dẫn $S_1 \\rightarrow S_6$ theo phương pháp 6 bước. (0.5đ)',
            answer:
              'Mỗi khóa dẫn $180^{\\circ}$ (3 ô trên lưới 6 ô = 1 chu kỳ): $S_4 = \\overline{S_1},\\ S_6 = \\overline{S_3},\\ S_2 = \\overline{S_5}$; ba nhánh lệch pha nhau $120^{\\circ}$ (2 ô). Trên hình đáp án `q3-sol-waveforms.png`, $S_1$ đóng ở nửa chu kỳ $[0, \\pi]$? *(Lưu ý: theo hình đáp án `q3-sol-waveforms.png` của GV, trình tự các bước được vẽ trên lưới 6 ô lệch nhau đúng $60^{\\circ}$/ô đảm bảo mỗi thời điểm luôn có 3 khóa khác nhánh cùng dẫn.)*',
          },
          {
            label: 'b',
            points: 1.0,
            prompt:
              '(L.O.3.1) Vẽ trên hình 6b dạng sóng điện áp pha tải $u_{ta}$ và dòng điện tải $i_{ta}$ theo phương pháp 6 bước. (1đ)',
            answer:
              'Điện áp pha tải $u_{ta}$ là dạng sóng **6 bậc** đối xứng qua trục thời gian với các mức $\\pm \\frac{U_d}{3}$ và $\\pm \\frac{2U_d}{3}$ (mỗi bước rộng $60^{\\circ}$). Vì tải thuần trở $R$ nên dòng pha tải $i_{ta} = u_{ta}/R$ có dạng 6 bậc đồng pha hoàn toàn với $u_{ta}$ (các mức $\\pm \\frac{U_d}{3R},\\ \\pm \\frac{2U_d}{3R}$, xem hình `q3-sol-waveforms.png`).',
          },
          {
            label: 'c',
            points: 0.5,
            prompt: '(L.O.4.1) Dẫn giải công thức xác định trị hiệu dụng của điện áp pha tải $u_{ta}$? (0.5đ)',
            answer:
              'Do tính đối xứng nửa chu kỳ, xét trên $[0, T/2]$ gồm 3 khoảng bằng nhau $T/6$ với giá trị $\\frac{U_d}{3},\\ \\frac{2U_d}{3},\\ \\frac{U_d}{3}$ (xem hình `q3-sol-calc.png`):\n$$U_{ta,\\text{rms}} = \\left[\\frac{1}{T/2}\\int_0^{T/2} u_{ta}^2\\,dt\\right]^{1/2} = \\left\\{\\frac{2}{T}\\left[\\left(\\frac{U_d}{3}\\right)^2\\frac{T}{6} + \\left(\\frac{2U_d}{3}\\right)^2\\frac{T}{6} + \\left(\\frac{U_d}{3}\\right)^2\\frac{T}{6}\\right]\\right\\}^{1/2} = \\frac{U_d\\sqrt{2}}{3}$$',
          },
          {
            label: 'd',
            points: 0.5,
            prompt: '(L.O.4.3) Tính hệ số công suất (PF – Power Factor) của bộ biến đổi này (0.5đ)',
            answer:
              'Công suất tác dụng 3 pha trên tải thuần trở $R$:\n$$P = 3\\frac{U_{ta,\\text{rms}}^2}{R} = 3\\frac{\\left(\\frac{U_d\\sqrt{2}}{3}\\right)^2}{R} = \\frac{2 U_d^2}{3R}$$\nTại mỗi thời điểm dẫn 6 bước, một pha nối tiếp với hai pha song song nên điện trở tương đương nhìn từ nguồn DC không đổi bằng $R_{eq} = R + \\frac{R}{2} = 1{,}5R$, suy ra dòng nguồn DC là hằng số $I_d = \\frac{U_d}{1{,}5R} = \\frac{2U_d}{3R}$ (không có độ dợn sóng). Do đó công suất biểu kiến nguồn DC là $S = U_d I_d = \\frac{2U_d^2}{3R}$, nên:\n$$PF = \\frac{P}{S} = \\frac{3\\left(\\frac{U_d\\sqrt{2}}{3}\\right)^2\\frac{1}{R}}{U_d \\cdot U_d\\cdot\\frac{1}{1{,}5R}} = 1$$',
          },
        ],
        figures: [
          {
            filename: 'q3-circuit.png',
            caption: 'Hình 3a: Sơ đồ nghịch lưu áp 3 pha tải thuần trở đấu sao',
            isAnswerFigure: false,
          },
          {
            filename: 'q3-grid.png',
            caption: 'Hình 3b: Lưới đồ thị S1–S6, U_ta, I_ta',
            isAnswerFigure: false,
          },
          {
            filename: 'q3-sol-waveforms.png',
            caption: 'Đáp án chính thức Câu 3a–b: Xung kích S1–S6, áp pha u_ta và dòng i_ta',
            isAnswerFigure: true,
          },
          {
            filename: 'q3-sol-calc.png',
            caption: 'Đáp án chính thức Câu 3c–d: Chứng minh U_ta,rms = Ud√2/3 và PF',
            isAnswerFigure: true,
          },
        ],
        notes: 'Đề gốc ghi "hình 6b" ở Câu 3b là lỗi đánh máy chỉ Hình 3b.',
      },
      {
        id: 'hk222-cq-q4',
        numberLabel: 'Câu 4',
        points: 2.0,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ nguồn đóng ngắt Buck (CCM & điều kiện biên L_min)',
        prompt:
          'Xét bộ nguồn đóng cắt như hình 4a. Nguồn áp một chiều ngõ vào $U_d$ có thể thay đổi trong khoảng $45\\text{ V} \\rightarrow 55\\text{ V}$. Tải của bộ nguồn là $R = 10\\,\\Omega$. Mạch được thiết kế để luôn hoạt động ở chế độ dòng liên tục và điện áp ngõ ra được điều khiển sao cho có thể xem là phẳng và không đổi: $U_o = 40\\text{ V}$. Gọi $D$ là tỷ số đóng ($D = T_{on}/T_s$) và $f_s = 1/T_s = 20\\text{ kHz}$ là tần số làm việc (đóng cắt) của $S$. Mạch hoạt động ở chế độ xác lập.',
        subQuestions: [
          {
            label: 'a',
            points: 0.5,
            prompt:
              '(L.O.2.1) Bộ nguồn này có cấu hình dạng gì (Buck / Boost / Buck& Boost / Cuk / Flyback)? (0.5đ)',
            answer: 'Bộ nguồn có cấu hình dạng **Buck** (bộ giảm áp không cách ly).',
          },
          {
            label: 'b',
            points: 0.5,
            prompt:
              '(L.O.3.1, L.O.3.2) Biết dạng xung kích transistor $S$ như hình 1b và dạng dòng qua cuộn dây $L$ như hình 1c, hãy vẽ dạng điện áp $u_L$ (0.5đ)',
            answer:
              'Điện áp hai đầu cuộn cảm $u_L(t)$ có dạng xung chữ nhật 2 mức:\n- Khi $S$ đóng ($0 \\le t < T_{on}$): diode $D$ khóa, $u_L = U_d - U_o > 0$.\n- Khi $S$ ngắt ($T_{on} \\le t < T_s$): diode $D$ dẫn hồi tiếp, $u_L = -U_o < 0$.\n(Xem hình đáp án `q4-sol-ul.png`.)',
          },
          {
            label: 'c',
            points: 1.0,
            prompt:
              '(L.O.4.1, L.O.4.2) Thiết lập công thức tính giá trị $i_{L\\min}$ theo $U_d, D, R, L$ và $f_s$ (0.5đ), từ đó tính ra giá trị cần thiết của $L$ để mạch luôn ở chế độ dòng liên tục khi điện áp nguồn $U_d$ thay đổi. (0.5đ)',
            answer:
              '• **Thiết lập $i_{L\\min}$ ($0{,}5\\text{đ}$):** Với mạch Buck ở CCM, $U_o = D\\,U_d$ nên dòng trung bình qua cuộn cảm là $I_L = I_R = \\frac{U_o}{R} = \\frac{D U_d}{R}$. Xét khoảng khóa ngắt $[T_{on}, T_s]$ dài $(1 - D)T_s = \\frac{1-D}{f_s}$:\n$$\\Delta i_L = \\left|\\frac{-U_o(T_s - T_{on})}{L}\\right| = \\frac{U_d D(1 - D)}{L f_s}$$\n$$\\Rightarrow i_{L\\min} = I_L - \\frac{\\Delta i_L}{2} = \\frac{U_d D}{R} - \\frac{U_d D(1 - D)}{2 L f_s} = U_d D\\left(\\frac{1}{R} - \\frac{1 - D}{2 L f_s}\\right)$$\n\n• **Giá trị $L$ để luôn hoạt động ở CCM ($0{,}5\\text{đ}$):**\nĐiều kiện $i_{L\\min} \\ge 0 \\Leftrightarrow L \\ge \\frac{R(1 - D)}{2 f_s} = \\frac{R(1 - U_o/U_d)}{2 f_s}$.\nKhi $U_d$ thay đổi trong $[45\\text{ V};\\ 55\\text{ V}]$, vế phải đạt cực đại tại $U_{d,\\max} = 55\\text{ V}$ (tức $D_{\\min} = 40/55$):\n$$L \\ge \\frac{10\\left(1 - \\frac{40}{55}\\right)}{2 \\times 20\\,000} = 68{,}18\\,\\mu\\text{H} \\approx 68{,}2\\,\\mu\\text{H}$$',
          },
        ],
        figures: [
          {
            filename: 'q4-circuit.png',
            caption: 'Hình 4a & 4b: Mạch Buck (a), xung kích S (b) và dòng cuộn cảm i_L (c)',
            isAnswerFigure: false,
          },
          {
            filename: 'q4-sol-ul.png',
            caption: 'Đáp án chính thức Câu 4b: Dạng điện áp u_L (+(Ud − Uo) và −Uo)',
            isAnswerFigure: true,
          },
          {
            filename: 'q4-sol-calc.png',
            caption: 'Đáp án chính thức Câu 4c: Chứng minh i_Lmin và L ≥ 68,2 µH',
            isAnswerFigure: true,
          },
        ],
        notes: 'Đề gốc ghi "hình 1b" và "hình 1c" ở Câu 4b là lỗi đánh máy chỉ Hình 4b (b) và (c).',
      },
      {
        id: 'hk222-cq-q5',
        numberLabel: 'Câu 5',
        points: 1.0,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'So sánh nguồn tuyến tính (Linear/LDO) và nguồn đóng ngắt (SMPS)',
        prompt:
          'So sánh các tính chất, ưu điểm, nhược điểm, phương pháp điều khiển, thiết kế và phạm vi ứng dụng của các bộ nguồn dạng tuyến tính (Linear Regulator) và bộ nguồn dạng đóng cắt (SMPS)? (L.O.4.4)',
        subQuestions: [
          {
            label: 'Đáp án',
            points: 1.0,
            prompt: 'So sánh toàn diện Linear Regulator vs SMPS theo gợi ý đáp án chính thức',
            answer:
              '1. **Nguyên lý & linh kiện sử dụng:**\n- **Linear Regulator (LDO):** BJT/MOSFET hoạt động ở vùng tuyến tính (như điện trở biến đổi nối tiếp tải), **không có** phần tử dự trữ năng lượng từ trường ($L$); chỉ có tụ lọc.\n- **SMPS:** Dùng MOSFET/IGBT/BJT đóng cắt tần số cao kết hợp diode và phần tử dự trữ năng lượng ($L, C$, hoặc biến áp xung).\n\n2. **Hiệu suất & tỏa nhiệt:**\n- **Linear:** Tổn hao $P_{\\text{loss}} = (V_{in} - V_{out})I_{out}$ lớn $\\Rightarrow$ hiệu suất thấp ($30\\text{–}60\\%$), **tỏa nhiệt nhiều** (cần tản nhiệt lớn khi dòng cao), chỉ hạ áp.\n- **SMPS:** Khóa đóng/ngắt nên tổn hao dẫn nhỏ $\\Rightarrow$ hiệu suất cao ($80\\text{–}95\\%$), **tỏa nhiệt ít hơn**.\n\n3. **Nhiễu (Noise / EMI) & gợn sóng:**\n- **Linear:** Ít nhiễu nhất, điện áp ra phẳng, không nhiễu chuyển mạch.\n- **SMPS:** **Nhiều nhiễu hơn (EMI & gợn sóng cao tần)** do dòng/áp biến thiên $di/dt,\\ dv/dt$ nhanh khi đóng cắt linh kiện.\n\n4. **Phương pháp điều khiển, tần số & thiết kế:**\n- **Linear:** Phản hồi tuyến tính analog đơn giản, ít linh kiện, dễ thiết kế.\n- **SMPS:** Điều khiển PWM/PFM (thường vài chục kHz đến hàng MHz: động cơ/LED công suất lớn vài kHz–vài chục kHz; nguồn vi điều khiển/truyền thông vài trăm kHz–MHz), thiết kế phức tạp hơn (tính $L, C$, lọc EMI, ổn định vòng kín), nhưng có thể tăng áp, giảm áp, đảo cực hoặc cách ly.\n\n5. **Phạm vi ứng dụng:**\n- **Linear/LDO:** Mạch đo lường chính xác, mạch vi điều khiển nhạy nhiễu, mạch truyền thông RF/Audio công suất nhỏ.\n- **SMPS:** Phạm vi ứng dụng rộng rãi hơn (bộ nguồn máy tính/adapter, truyền động động cơ, chiếu sáng LED, nguồn tổng cho vi điều khiển và thiết bị công suất lớn).',
          },
        ],
        figures: [],
      },
    ],
  },
  {
    id: 'hk221-cq',
    semester: 'HK1 / 2022–2023 (HK221)',
    shortCode: 'HK221 CQ',
    examDate: '29/12/2022',
    durationMinutes: 90,
    hasOfficialKey: true,
    sourceFiles: ['221_EE2021_CSĐTCS_CK_CQ (ĐA).pdf'],
    headerNotes: [
      'Đề thi cuối kỳ chính quy HK1 / 2022–2023 (ngày thi 29/12/2022, mã đề 01-2022, thời lượng 90 phút), được sử dụng 01 tờ A4 viết tay công thức (không có hình vẽ), kèm đáp án chính thức (5 câu × 2,0đ = 10đ).',
      'Câu 2 (DC–DC 4Q), Câu 3 (DC–AC 1 pha SinPWM) và Câu 4 (DC–AC 3 pha Six-step + PWM sóng mang) thuộc trọng tâm đề cương kỳ này (6,0/10đ). Câu 1 (Flyback cách ly, 2,0đ) và Câu 5 (AC–AC điều khiển pha, 2,0đ) nằm ngoài đề cương kỳ này.',
    ],
    questions: [
      {
        id: 'hk221-cq-q1',
        numberLabel: 'Câu hỏi 1',
        points: 2.0,
        chapterTag: 'DC-DC cách ly',
        inCurrentSyllabus: false,
        topicTag: 'Bộ nguồn cách ly Flyback',
        prompt:
          'Cho bộ SMPS (Switching Mode Power Supply) cách ly dạng Flyback (Hình 1) có nguồn DC ngõ vào có giá trị là $V_s = 4\\text{ V}$, điện áp ngõ ra $V_0 = 24\\text{ V}$, tần số đóng cắt các khoá bán dẫn là $f_{sw} = 100\\text{ kHz}$. Dòng điện ngõ ra $I_R = 0{,}2\\text{ A}$. Độ dợn sóng điện áp ngõ ra là $\\Delta V_0\\% \\le 2\\%$. Biết tỷ số điều chế $D = 0{,}4$. Giả thiết mạch ở trạng thái xác lập, dòng qua $L_m$ liên tục (mạch ở chế độ dòng liên tục) và các linh kiện lý tưởng.',
        subQuestions: [
          {
            label: 'a',
            points: 0.5,
            prompt: 'Hãy xác định tỷ số biến áp $N_2/N_1$ của máy biến áp cách ly (0,5đ).',
            answer:
              'Ta có công thức truyền áp của mạch Flyback (CCM):\n$$V_0 = V_s \\times \\frac{D}{1 - D} \\times \\frac{N_2}{N_1}$$\nSuy ra:\n$$\\frac{N_2}{N_1} = \\frac{V_0}{V_s} \\times \\frac{1 - D}{D} = \\frac{24}{4} \\times \\frac{1 - 0{,}4}{0{,}4} = 9$$',
          },
          {
            label: 'b',
            points: 1.5,
            prompt:
              'Xác định giá trị $L_m$ (1đ) nếu biết độ dợn sóng dòng điện $i_{Lm}$ là $40\\%$ ($\\Delta i_{Lm}\\% = \\frac{\\Delta i_{Lm}}{I_{Lm}}\\cdot 100 = 40\\%$), và tính các giá trị dòng $i_{Lm}$ lớn nhất và nhỏ nhất (0,5đ).',
            answer:
              '• **Dòng điện trung bình qua cuộn cảm từ hóa $L_m$ ($0{,}5\\text{đ}$):**\n$$I_{Lm} = \\frac{V_0}{(1 - D)R} \\times \\frac{N_2}{N_1} = \\frac{I_R}{1 - D} \\times \\frac{N_2}{N_1} = \\frac{0{,}2}{1 - 0{,}4} \\times 9 = 3\\text{ (A)}$$\n\n• **Giá trị $L_m$ ($0{,}5\\text{đ}$):**\n$$\\Delta i_{Lm} = 0{,}4\\,I_{Lm} = 0{,}4 \\times 3 = 1{,}2\\text{ (A)}$$\n$$L_m = \\frac{V_s D}{\\Delta i_{Lm} f} = \\frac{4 \\times 0{,}4}{1{,}2 \\times 100\\times 10^3} = 13{,}33\\text{ (}\\mu\\text{H)}$$\n\n• **Giá trị dòng $i_{Lm}$ lớn nhất và nhỏ nhất ($0{,}5\\text{đ}$):**\n$$i_{Lm,\\max} = I_{Lm} + \\frac{\\Delta i_{Lm}}{2} = 3 + \\frac{1{,}2}{2} = 3{,}6\\text{ (A)}$$\n$$i_{Lm,\\min} = I_{Lm} - \\frac{\\Delta i_{Lm}}{2} = 3 - \\frac{1{,}2}{2} = 2{,}4\\text{ (A)}$$',
          },
        ],
        figures: [
          {
            filename: 'q1-flyback.png',
            caption: 'Hình 1: Sơ đồ nguyên lý bộ biến đổi cách ly Flyback',
            isAnswerFigure: false,
          },
        ],
        notes: 'Bộ nguồn cách ly Flyback thuộc phần ngoài đề cương kỳ này. Ghi chú: bảng đáp án gốc trang 5/7 in nhầm chữ "i_{Lm,max}" ở dòng tính 2,4 (A) — đã chuẩn hóa thành i_{Lm,min}.',
      },
      {
        id: 'hk221-cq-q2',
        numberLabel: 'Câu hỏi 2',
        points: 2.0,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ biến đổi DC–DC 2Q/4Q (tải R–L–E)',
        prompt:
          'Xét bộ biến đổi điện áp một chiều dạng tổng quát như hình 2a. Cho biết nguồn $V_d = 200\\text{ V}$, tải $R + L + E$ với $R = 10\\,\\Omega$, $E = 50\\text{ V}$ và $L$.',
        subQuestions: [
          {
            label: 'a',
            points: 0.75,
            prompt:
              'Giả thiết xung kích các khoá bán dẫn $S_1 \\rightarrow S_4$ có dạng như hình 2b. Hãy vẽ dạng áp tải $v_0$ vào hình 2c (0,25đ) và tìm quan hệ giữa trị trung bình điện áp ngõ ra $V_0$ với $V_d$ và tỷ số điều chế $\\gamma = \\frac{T_1}{T}$ (0,5đ)',
            answer:
              '• **Vẽ $v_0$ vào hình 2c ($0{,}25\\text{đ}$):** $v_0 = +V_d$ trong $[0, T_1]$ (khi $S_1, S_2$ kích) và $v_0 = -V_d$ trong $[T_1, T]$ (khi $S_3, S_4$ kích) — xem hình `q2-sol-waveforms.png`.\n\n• **Dẫn giải quan hệ $V_0$ theo $\\gamma$ ($0{,}5\\text{đ}$, sinh viên phải dẫn giải công thức mới được điểm):**\n$$V_0 = \\frac{1}{T}\\int_0^T v_0\\,dt = \\frac{1}{T}\\left[\\int_0^{T_1} v_0\\,dt + \\int_{T_1}^T v_0\\,dt\\right] = \\frac{1}{T}\\left[V_d T_1 - V_d(T - T_1)\\right]$$\n$$\\Rightarrow V_0 = V_d\\left(2\\frac{T_1}{T} - 1\\right) = V_d(2\\gamma - 1)$$',
          },
          {
            label: 'b',
            points: 0.75,
            prompt:
              'Với tỷ số điều chế $\\gamma = 0{,}4$, tính trị trung bình dòng tải $I_0$ (0,25đ) và vẽ giản đồ dòng điện này vào hình 2d (0,5đ), biết độ dợn sóng của dòng tải $i_0$ là $\\Delta i_0 = 6\\text{ A}$.',
            answer:
              '• **Trị trung bình điện áp và dòng tải ($0{,}25\\text{đ}$):**\n$$V_0 = V_d(2\\gamma - 1) = 200(2\\times 0{,}4 - 1) = -40\\text{ (V)}$$\n$$I_0 = \\frac{V_0 - E}{R} = \\frac{-40 - 50}{10} = -9\\text{ (A)}$$\n\n• **Giá trị lớn nhất/nhỏ nhất và giản đồ dòng tải $i_0$ ($0{,}5\\text{đ}$):**\n$$i_{0,\\max} = I_0 + \\frac{\\Delta i_0}{2} = -9 + \\frac{6}{2} = -6\\text{ (A)}$$\n$$i_{0,\\min} = I_0 - \\frac{\\Delta i_0}{2} = -9 - \\frac{6}{2} = -12\\text{ (A)}$$\nDòng $i_0(t)$ luôn âm (nằm hoàn toàn dưới trục hoành $0$), tăng từ $-12\\text{ A}$ lên $-6\\text{ A}$ trong $[0, T_1]$ và giảm từ $-6\\text{ A}$ về $-12\\text{ A}$ trong $[T_1, T]$ (xem hình `q2-sol-waveforms.png`).',
          },
          {
            label: 'c',
            points: 0.5,
            prompt: 'Vẽ giản đồ dòng qua khoá bán dẫn $S_1$ và $S_3$ vào hình 2e (0,5đ).',
            answer:
              'Vì dòng tải $i_0 < 0$ trong suốt cả chu kỳ (chạy ngược chiều mũi tên từ phải sang trái):\n- Trong $[0, T_1]$ ($S_1, S_2$ được kích): dòng chạy qua cặp diode $D_1, D_2$ $\\Rightarrow i_{S_1} = 0$, $i_{S_3} = 0$.\n- Trong $[T_1, T]$ ($S_3, S_4$ được kích): dòng chạy qua cặp khóa $S_3, S_4$ $\\Rightarrow i_{S_1} = 0$, $i_{S_3} = -i_0 > 0$ (tăng từ $+6\\text{ A}$ đến $+12\\text{ A}$).\nVậy $i_{S_1} = 0$ trong cả chu kỳ và $i_{S_3} = -i_0$ trong $[T_1, T]$ (xem hình `q2-sol-waveforms.png`).',
          },
        ],
        figures: [
          {
            filename: 'q2-circuit.png',
            caption: 'Hình 2(a): Sơ đồ bộ biến đổi DC–DC 4Q tải R–L–E',
            isAnswerFigure: false,
          },
          {
            filename: 'q2-pulses.png',
            caption: 'Hình 2(b): Xung kích các khóa S1–S2 và S3–S4',
            isAnswerFigure: false,
          },
          {
            filename: 'q2-sol-waveforms.png',
            caption: 'Đáp án chú giải trên bài chấm Câu 2: Dạng sóng v_0 (2c), i_0 (2d), i_S1 & i_S3 (2e)',
            isAnswerFigure: true,
          },
        ],
      },
      {
        id: 'hk221-cq-q3',
        numberLabel: 'Câu hỏi 3',
        points: 2.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp 1 pha SinPWM & phổ sóng hài',
        prompt:
          'Cho bộ nghịch lưu áp cầu một pha như hình 3a, điều khiển *kiểu điều rộng xung sin (sin PWM)* với điện áp đóng cắt kiểu lưỡng cực. Xung kích cho các transistor được tạo ra bằng cách so sánh sóng mang $v_{tri}$ với sóng điều khiển $v_{control}$ trong mạch điều khiển, và các sóng này có dạng như hình 3b. Nguồn DC cung cấp cho bộ nghịch lưu $V_d = 350\\text{ V}$, tải $R = 10\\,\\Omega$, $L = 100\\text{ mH}$.\n\n**Bảng 1:** Biên độ sóng hài điện áp trên tải (tính bằng $\\hat{V}_h / V_d$) với các giá trị khác nhau của $m_a$:\n- Hài cơ bản ($h=1$): $0{,}2$ ($m_a=0{,}2$); $0{,}4$ ($0{,}4$); $0{,}6$ ($0{,}6$); $0{,}8$ ($0{,}8$); $1$ ($1$).\n- $m_f$: $1{,}242$ ($0{,}2$); $1{,}15$ ($0{,}4$); $1{,}006$ ($0{,}6$); $0{,}818$ ($0{,}8$); $0{,}601$ ($1$).\n- $m_f \\pm 2$: $0{,}016$ ($0{,}2$); $0{,}061$ ($0{,}4$); $0{,}131$ ($0{,}6$); $0{,}220$ ($0{,}8$); $0{,}318$ ($1$).\n- $m_f \\pm 4$: $0{,}018$ ($m_a=1$).',
        subQuestions: [
          {
            label: 'a',
            points: 0.75,
            prompt:
              'Hãy vẽ trên hình 3c dạng xung kích các cặp transistor $T_1$ và $T_2$, $T_3$ và $T_4$ (0,5đ), và trên hình 3d dạng điện áp ngõ ra $v_t$ (ghi rõ các mức điện áp tương ứng) (0,25đ).',
            answer:
              '• **Hình 3c ($0{,}5\\text{đ}$):** $(T_1, T_2) = 1$ và $(T_3, T_4) = 0$ khi $v_{control} > v_{tri}$; ngược lại $(T_1, T_2) = 0$ và $(T_3, T_4) = 1$ khi $v_{control} < v_{tri}$.\n• **Hình 3d ($0{,}25\\text{đ}$):** Điện áp ngõ ra $v_t$ chuyển mạch lưỡng cực giữa 2 mức **$+V_d$ ($+350\\text{ V}$)** và **$-V_d$ ($-350\\text{ V}$)** (xem hình `q3-sol-waveforms.png`).',
          },
          {
            label: 'b',
            points: 1.25,
            prompt:
              'Giả thiết mạch có tỷ số tần số: $m_f = f_s/f_1 = 50$, trong đó: $f_s$ là tần số sóng mang ($v_{tri}$) và $f_1$ là tần số sóng điều khiển ($v_{control}$). Biết $f_1 = 50\\text{ Hz}$ và tỷ số điều chế biên độ $m_a = 0{,}8$, hãy tính trị hiệu dụng hài cơ bản của dòng tải $i_t$ (0,5đ). Xác định tần số (0,25đ) và trị hiệu dụng (0,5đ) của dòng hài bậc cao đáng kể nhất trong dòng tải $i_t$ khi đó (tham khảo bảng 1 với lưu ý: $\\hat{V}_h$ là biên độ sóng hài điện áp bậc $h$).',
            answer:
              '• **Trị hiệu dụng điện áp hài cơ bản ($0{,}25\\text{đ}$):**\n$$V_{t1,\\text{rms}} = m_a \\times \\frac{V_d}{\\sqrt{2}} = 0{,}8 \\times \\frac{350}{\\sqrt{2}} = 197{,}99\\text{ (V)}$$\n\n• **Trị hiệu dụng hài cơ bản của dòng tải ($0{,}25\\text{đ}$):**\n$$I_{t1,\\text{rms}} = \\frac{V_{t1,\\text{rms}}}{\\sqrt{R^2 + (\\omega_1 L)^2}} = \\frac{197{,}99}{\\sqrt{10^2 + (2\\pi \\times 50 \\times 0{,}1)^2}} = 6{,}005\\text{ (A)}$$\n\n• **Tần số dòng hài bậc cao đáng kể nhất ($0{,}25\\text{đ}$):** Tại $m_a = 0{,}8$, Bảng 1 cho bậc $h = m_f$ có hệ số lớn nhất ($0{,}818$):\n$$f_{m_f} = m_f \\cdot f_1 = 50 \\times 50 = 2500\\text{ (Hz)}$$\n\n• **Trị hiệu dụng dòng hài bậc $m_f$ ($0{,}5\\text{đ}$):**\n$$I_{t,m_f,\\text{rms}} = \\frac{V_{t,m_f,\\text{rms}}}{\\sqrt{R^2 + (\\omega_1 m_f L)^2}} = \\frac{0{,}818 \\times 350}{\\sqrt{2}\\sqrt{10^2 + (2\\pi \\times 50 \\times 50 \\times 0{,}1)^2}} = 0{,}129\\text{ (A)}$$',
          },
        ],
        figures: [
          {
            filename: 'q3-circuit.png',
            caption: 'Hình 3(a): Sơ đồ mạch nghịch lưu áp cầu H 1 pha',
            isAnswerFigure: false,
          },
          {
            filename: 'q3-carrier.png',
            caption: 'Hình 3(b): Sóng điều khiển V_control và sóng mang V_tri',
            isAnswerFigure: false,
          },
          {
            filename: 'q3-sol-waveforms.png',
            caption: 'Đáp án chú giải trên bài chấm Câu 3a: Xung kích (T1,T2), (T3,T4) và áp ra v_t (±V_d)',
            isAnswerFigure: true,
          },
        ],
      },
      {
        id: 'hk221-cq-q4',
        numberLabel: 'Câu hỏi 4',
        points: 2.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp 3 pha Six-step & PWM sóng mang',
        prompt:
          'Cho bộ nghịch lưu áp 3 pha như hình 4a. Điện áp nguồn DC cung cấp cho bộ nghịch lưu là $V_d = 300\\text{ V}$. Tải 3 pha cân bằng có $R = 10\\,\\Omega$, $L = 50\\text{ mH}$, đấu sao (Y).',
        subQuestions: [
          {
            label: 'a',
            points: 0.75,
            prompt:
              'Bộ nghịch lưu được điều khiển theo kiểu sóng vuông (six-step inverter) với chu kỳ $T_s = 40\\text{ ms}$. Hãy vẽ các xung kích cần thiết cho các khoá $S_1 \\rightarrow S_6$ vào hình 4b (0,25đ), và tính trị hiệu dụng hài bậc 1 của dòng pha tải (0,5đ).',
            answer:
              '• **Hình 4b ($0{,}25\\text{đ}$):** Vẽ xung kích $S_1 \\rightarrow S_6$ dạng 6 bước 180° (mỗi khóa dẫn $T/2$, $S_3$ trễ $T/3$, $S_5$ trễ $2T/3$, xem `q4-sol-sixstep.png`).\n\n• **Trị hiệu dụng hài bậc 1 của áp pha tải ($0{,}25\\text{đ}$):**\n$$V_{t1,\\text{rms}} = \\frac{\\sqrt{2}}{\\pi} \\times V_d = \\frac{\\sqrt{2}}{\\pi} \\times 300 = 135{,}047\\text{ (V)}$$\n\n• **Trị hiệu dụng hài bậc 1 của dòng pha tải ($0{,}25\\text{đ}$):** Với $T_s = 0{,}04\\text{ s} \\Rightarrow \\omega_1 = \\frac{2\\pi}{0{,}04} = 50\\pi\\text{ rad/s}$:\n$$I_{t1,\\text{rms}} = \\frac{V_{t1,\\text{rms}}}{\\sqrt{R^2 + (\\omega_1 L)^2}} = \\frac{135{,}047}{\\sqrt{10^2 + \\left(\\frac{2\\pi}{0{,}04} \\times 0{,}05\\right)^2}} = 10{,}621\\text{ (A)}$$\n*(Đáp án chính thức ghi $10{,}628\\text{ A}$ do làm tròn trung gian.)*',
          },
          {
            label: 'b',
            points: 0.5,
            prompt:
              'Dẫn giải công thức xác định điện áp tức thời $v_{AN}, v_{BN}, v_{CN}$ theo trạng thái của các khoá $S_1, S_3, S_5$ và điện áp nguồn $V_d$ (0,5đ).',
            answer:
              'Đặt $S_k \\in \\{0, 1\\}$ là trạng thái đóng ($1$) / ngắt ($0$) của các khóa trên ($k = 1, 3, 5$). Điện áp các nhánh so với cực âm nguồn ($0$) là:\n$$v_{A0} = S_1 V_d = v_{AN} + v_{N0}, \\quad v_{B0} = S_3 V_d = v_{BN} + v_{N0}, \\quad v_{C0} = S_5 V_d = v_{CN} + v_{N0}$$\nCộng 3 phương trình trên và chú ý tải 3 pha đối xứng cô lập trung tính nên $v_{AN} + v_{BN} + v_{CN} = 0$, ta được điện áp common-mode ($0{,}25\\text{đ}$):\n$$v_{N0} = \\frac{S_1 + S_3 + S_5}{3} V_d$$\nTừ đó suy ra ($0{,}25\\text{đ}$):\n$$v_{AN} = \\frac{2S_1 - S_3 - S_5}{3}V_d, \\quad v_{BN} = \\frac{2S_3 - S_1 - S_5}{3}V_d, \\quad v_{CN} = \\frac{2S_5 - S_1 - S_3}{3}V_d$$',
          },
          {
            label: 'c',
            points: 0.75,
            prompt:
              'Bộ nghịch lưu được điều khiển theo kỹ thuật PWM sóng mang, chu kỳ sóng tam giác $T_s$. Cho biết đại lượng áp điều khiển A,B,C là $v_{dkA} = +0{,}75$; $v_{dkB} = -0{,}5$; $v_{dkC} = -0{,}25$. Vẽ trạng thái đóng ngắt của các khoá $S_1, S_3, S_5$ trong 1 chu kỳ sóng mang vào hình 4c (0,5đ). Từ đó, vẽ dạng điện áp pha tải $v_{AN}$ vào hình 4d (0,25đ).',
            answer:
              'So sánh $v_{dkA,B,C}$ với sóng mang tam giác đi từ $+1 \\to -1 \\to +1$ ($S_k = 1$ khi $v_{dk} > v_{tri}$, xem hình `q4-sol-pwm.png`):\n- $S_1 = 1$ trên $[0{,}0625T_s,\\ 0{,}9375T_s]$;\n- $S_5 = 1$ trên $[0{,}3125T_s,\\ 0{,}6875T_s]$;\n- $S_3 = 1$ trên $[0{,}375T_s,\\ 0{,}625T_s]$.\n\nÁp dụng $v_{AN} = \\frac{2S_1 - S_3 - S_5}{3}V_d$, các mức của $v_{AN}$ lần lượt là: $0 \\rightarrow \\frac{2V_d}{3}\\ (200\\text{ V}) \\rightarrow \\frac{V_d}{3}\\ (100\\text{ V}) \\rightarrow 0 \\rightarrow \\frac{V_d}{3}\\ (100\\text{ V}) \\rightarrow \\frac{2V_d}{3}\\ (200\\text{ V}) \\rightarrow 0$.',
          },
        ],
        figures: [
          {
            filename: 'q4-circuit.png',
            caption: 'Hình 4(a): Sơ đồ mạch nghịch lưu áp 3 pha tải sao R–L',
            isAnswerFigure: false,
          },
          {
            filename: 'q4-sol-sixstep.png',
            caption: 'Đáp án chú giải trên bài chấm Câu 4a: Xung kích six-step S1 → S6',
            isAnswerFigure: true,
          },
          {
            filename: 'q4-sol-pwm.png',
            caption: 'Đáp án chú giải trên bài chấm Câu 4c: Đóng ngắt S1, S3, S5 và dạng áp pha v_AN',
            isAnswerFigure: true,
          },
        ],
      },
      {
        id: 'hk221-cq-q5',
        numberLabel: 'Câu hỏi 5',
        points: 2.0,
        chapterTag: 'AC-AC',
        inCurrentSyllabus: false,
        topicTag: 'Biến đổi điện áp xoay chiều 1 pha (điều khiển pha)',
        prompt:
          'Xét bộ biến đổi điện áp xoay chiều 1 pha như hình 5a. Điện áp xoay chiều $v_s$ cung cấp cho bộ biến đổi có dạng hình sin, tần số $50\\text{ Hz}$, trị hiệu dụng $220\\text{ V}$. Tải thuần trở $R = 20\\,\\Omega$. Mạch sử dụng phương pháp điều khiển pha với góc điều khiển bộ biến đổi là $\\alpha = 2\\pi/5\\text{ [rad]}$.',
        subQuestions: [
          {
            label: 'a',
            points: 0.5,
            prompt: 'Vẽ dạng sóng dòng tải $i_t$ vào hình 5b (0,5đ).',
            answer:
              'Với $T = 0{,}02\\text{ s}$ và $\\alpha = 2\\pi/5$ ($t_\\alpha = 0{,}004\\text{ s}$), dòng $i_t = 0$ trong $[0, \\alpha]$ và $[\\pi, \\pi + \\alpha]$, và $i_t = v_s / R$ (biên độ $\\frac{220\\sqrt{2}}{20} \\approx 15{,}56\\text{ A}$) trong $[\\alpha, \\pi]$ và $[\\pi + \\alpha, 2\\pi]$ (xem hình `q5-sol-waveforms.png`).',
          },
          {
            label: 'b',
            points: 0.5,
            prompt:
              'Dẫn giải công thức tính trị hiệu dụng điện áp tải $V_t$ theo trị hiệu dụng điện áp nguồn $V$ và góc kích $\\alpha$ (0,5đ).',
            answer:
              '*(Sinh viên phải chứng minh công thức $V_t$ mới được điểm)*:\n$$V_t = \\sqrt{\\frac{1}{2\\pi}\\int_0^{2\\pi} v_t^2\\,dx} = \\sqrt{\\frac{1}{2\\pi}\\left[\\int_\\alpha^\\pi (V\\sqrt{2}\\sin x)^2\\,dx + \\int_{\\pi+\\alpha}^{2\\pi} (V\\sqrt{2}\\sin x)^2\\,dx\\right]} = V\\sqrt{1 - \\frac{\\alpha}{\\pi} + \\frac{\\sin 2\\alpha}{2\\pi}}$$',
          },
          {
            label: 'c',
            points: 1.0,
            prompt: 'Tính công suất tiêu thụ trên tải (0,5đ) và hệ số công suất nguồn (0,5đ).',
            answer:
              '• **Điện áp hiệu dụng trên tải ($0{,}25\\text{đ}$):**\n$$V_t = 220\\sqrt{1 - \\frac{2\\pi/5}{\\pi} + \\frac{\\sin(4\\pi/5)}{2\\pi}} = 183{,}215\\text{ (V)}$$\n• **Công suất tiêu thụ trên tải ($0{,}25\\text{đ}$):**\n$$P_t = \\frac{V_t^2}{R} = \\frac{183{,}215^2}{20} = 1678{,}387\\text{ (W)}$$\n• **Hệ số công suất nguồn ($0{,}5\\text{đ}$):**\n$$PF = \\frac{P_t}{V \\times I_s} = \\frac{P_t}{V \\times I_t} = \\frac{V_t}{V} = 0{,}833$$',
          },
        ],
        figures: [
          {
            filename: 'q5-circuit.png',
            caption: 'Hình 5(a): Sơ đồ bộ biến đổi điện áp xoay chiều 1 pha tải R',
            isAnswerFigure: false,
          },
          {
            filename: 'q5-sol-waveforms.png',
            caption: 'Đáp án chú giải trên bài chấm Câu 5a: Dạng sóng dòng tải i_t với α = 2π/5',
            isAnswerFigure: true,
          },
        ],
        notes: 'Nội dung AC–AC điều khiển pha thuộc phần ngoài đề cương kỳ này.',
      },
    ],
  },
];
