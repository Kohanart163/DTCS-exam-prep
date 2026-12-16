import type { PastExam } from '../types';

export const PAST_EXAMS_OLD: PastExam[] = [
  {
    id: 'hk152-l04',
    semester: 'HK2 / 2015–2016 (HK152) – Lớp L04',
    shortCode: 'HK152 L04',
    examDate: '24/05/2016',
    durationMinutes: 120,
    hasOfficialKey: true,
    sourceFiles: ['152_EE2021_L04_CSĐTCS_CK.pdf', '152_EE2021_L04_CSĐTCS_CK (ĐA).pdf'],
    headerNotes: [
      'ĐỀ KIỂM TRA CUỐI KỲ MÔN CƠ SỞ ĐIỆN TỬ CÔNG SUẤT — CSĐTCS – 24/05/2016 (Thời gian: 120 phút, gồm 5 trang, Duyệt Bộ môn: PGS.TS. Phan Quốc Dũng).',
      'Sinh viên vẽ hình trực tiếp vào đề thi (các câu hỏi in đậm) & trình bày lời giải cho các câu còn lại trong giấy thi. Sinh viên cần nộp bài làm trong giấy thi + đính kèm đề thi đã trình bày các câu vẽ hình. Sinh viên KHÔNG được sử dụng tài liệu và cán bộ coi thi không giải thích gì thêm.',
      'Tổng 10,0 điểm (8 câu): phần trong đề cương kỳ này (DC–DC & DC–AC) chiếm 8,25/10 điểm (Câu 1, 2, 5, 6, 7, 8); phần AC–AC điều khiển pha (Câu 3, 4 = 1,75đ) thuộc phần giảm tải / ngoài đề cương kỳ này.',
    ],
    questions: [
      {
        id: 'hk152-l04-q1',
        numberLabel: 'Câu 1',
        points: 1.0,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ biến đổi DC–DC 2Q kiểu đảo dòng (Tải R–L–E)',
        prompt:
          'Xét bộ biến đổi điện áp một chiều kiểu đảo dòng như hình 1a. Cho biết nguồn $U = 120\\text{ V}$, tải có $R = 1\\,\\Omega$, $E = 80\\text{ V}$ và $L$. Xét mạch ở trạng thái xác lập.',
        subQuestions: [
          {
            label: '1.1',
            points: 0.5,
            prompt:
              'Giả thiết xung kích $S_1$ và $S_2$ có dạng như hình 1b. Hãy vẽ dạng điện áp ngõ ra $u_d$ vào hình 1c (0.25đ), và tìm quan hệ giữa trị trung bình điện áp ngõ ra $U_d$ với điện áp nguồn $U$ và tỉ số điều chế $\\gamma = \\frac{T_1}{T}$ (0.25đ)',
            answer:
              '• **Dạng điện áp $u_d$ (0.25đ):** Trong khoảng $0 \\le t < T_1$, $S_1$ kích dẫn ($S_2$ ngắt) nên $u_d = U$; trong khoảng $T_1 \\le t < T$, $S_1$ ngắt và $S_2$ (hoặc diode $D_2$ tùy chiều dòng $i_d$) dẫn giữ $u_d = 0$ (xem hình đáp án `q1_da_hinh1.png`).\n\n• **Điện áp trung bình ngõ ra $U_d$ (0.25đ):**\n$$U_d = \\frac{1}{T}\\int_0^T u_d\\,dt = \\frac{1}{T}\\int_0^{T_1} U\\,dt = \\frac{T_1}{T}U = \\gamma U$$',
          },
          {
            label: '1.2',
            points: 0.5,
            prompt:
              'Hãy tính giá trị $\\gamma$ cần thiết để dòng tải trung bình $I_d = 20\\text{ A}$ (0.25đ) và cho biết chiều truyền công suất (nguồn $\\rightarrow$ tải hoặc tải $\\rightarrow$ nguồn) (0.25đ)',
            answer:
              '• **Điện áp trung bình $U_d$ cần thiết để dòng tải trung bình $I_d = 20\\text{ A}$:**\n$$U_d = R I_d + E = 1 \\cdot 20 + 80 = 100\\text{ V}$$\nSuy ra giá trị cần thiết của $\\gamma$:\n$$\\gamma = \\frac{U_d}{U} = \\frac{100}{120} = \\frac{5}{6} \\approx 0{,}833\\text{ (đáp án ghi }0{,}83\\text{)}$$\n\n• **Chiều truyền công suất (0.25đ):** Vì $U_d > 0$ và $I_d > 0$ nên chiều truyền công suất là từ **nguồn $\\rightarrow$ tải**.',
          },
        ],
        figures: [
          {
            filename: 'q1_hinh1.png',
            caption: 'Hình 1: (a) Sơ đồ bộ biến đổi DC–DC 2Q kiểu đảo dòng; (b) Xung kích S1, S2; (c) Lưới vẽ u_d',
            isAnswerFigure: false,
          },
          {
            filename: 'q1_da_hinh1.png',
            caption: 'Đáp án chính thức Hình 1(b,c): Dạng sóng điện áp ngõ ra u_d',
            isAnswerFigure: true,
          },
        ],
      },
      {
        id: 'hk152-l04-q2',
        numberLabel: 'Câu 2',
        points: 1.5,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ biến đổi DC–DC cầu H 4Q (Tải R–L–E)',
        prompt:
          'Xét bộ biến đổi điện áp một chiều như hình 2a. Cho biết nguồn $U = 200\\text{ V}$, tải $R + L + E$ với $R = 5\\,\\Omega$, $E = 100\\text{ V}$ và $L$.',
        subQuestions: [
          {
            label: '2.1',
            points: 0.5,
            prompt:
              'Giả thiết xung kích các khóa bán dẫn $S_1 \\rightarrow S_4$ có dạng như hình 2b. Hãy vẽ dạng áp tải $u_d$ vào hình 2c (0.25đ) và tìm quan hệ giữa trị trung bình điện áp ngõ ra $U_d$ với điện áp ngõ vào $U$ và tỉ số điều chế $\\gamma = \\frac{T_1}{T}$ (0.25đ).',
            answer:
              '• **Dạng áp tải $u_d$ (0.25đ):** Khi kích $S_1, S_2$ ($0 \\le t < T_1$) thì $u_d = +U$; khi kích $S_3, S_4$ ($T_1 \\le t < T$) thì $u_d = -U$ (xem hình đáp án `q2_da_hinh2.png`).\n\n• **Điện áp trung bình ngõ ra $U_d$ (0.25đ):**\n$$U_d = \\frac{1}{T}\\int_0^T u_d\\,dt = \\frac{1}{T}\\int_0^{T_1} U\\,dt + \\frac{1}{T}\\int_{T_1}^T (-U)\\,dt = \\frac{T_1 U - (T - T_1)U}{T} = \\left(2\\frac{T_1}{T} - 1\\right)U = (2\\gamma - 1)U$$',
          },
          {
            label: '2.2',
            points: 0.5,
            prompt:
              'Giả thiết dòng tải $i_d$ có dạng như hình 2d, và chiều dương của dòng điện này có chiều như trên hình 2a. Hãy ghi chú trên hình 2e tên các linh kiện bán dẫn ở trạng thái dẫn (ON) trong từng khoảng thời gian tương ứng. (0.5đ)',
            answer:
              'Chia chu kỳ $T$ theo 4 khoảng từ trái sang phải trên hình 2d–2e (xem `q2_da_hinh2.png`):\n- Khoảng 1 ($0 \\le t < T_1$, $i_d < 0$): **$D_1, D_2$** dẫn.\n- Khoảng 2 ($0 \\le t < T_1$, $i_d > 0$): **$S_1, S_2$** dẫn.\n- Khoảng 3 ($T_1 \\le t < T$, $i_d > 0$): **$D_3, D_4$** dẫn.\n- Khoảng 4 ($T_1 \\le t < T$, $i_d < 0$): **$S_3, S_4$** dẫn.',
          },
          {
            label: '2.3',
            points: 0.5,
            prompt:
              'Tính tỉ số điều chế $\\gamma$ cần thiết nếu muốn dòng tải trung bình $I_d = -10\\text{ A}$ (0.25đ), và cho biết lúc này sức điện động $E$ phát hay nhận công suất (0.25đ).',
            answer:
              '• **Điện áp trung bình $U_d$ cần thiết để dòng tải trung bình $I_d = -10\\text{ A}$:**\n$$U_d = R I_d + E = 5\\cdot(-10) + 100 = 50\\text{ V}$$\nTừ đó suy ra tỉ số điều chế cần thiết:\n$$\\gamma = \\frac{1}{2}\\left(1 + \\frac{U_d}{U}\\right) = \\frac{1}{2}\\left(1 + \\frac{50}{200}\\right) = 0{,}625$$\n\n• **Trạng thái công suất của $E$ (0.25đ):** Công suất nguồn sức điện động $E$ lúc này:\n$$P_E = E I_d = 100\\cdot(-10) = -1000\\text{ W}$$\nNguồn sức điện động $E$ trong trường hợp này là tải và có công suất âm nên **phát ra công suất** (dòng $I_d$ thực tế đi ra khỏi cực $+$ của nguồn $E$).',
          },
        ],
        figures: [
          {
            filename: 'q2_hinh2.png',
            caption: 'Hình 2: Sơ đồ cầu H 4Q và các trục thời gian vẽ u_d, ghi chú linh kiện dẫn',
            isAnswerFigure: false,
          },
          {
            filename: 'q2_da_hinh2.png',
            caption: 'Đáp án chính thức Hình 2(b–e): Dạng sóng u_d và linh kiện dẫn trong 4 khoảng',
            isAnswerFigure: true,
          },
        ],
      },
      {
        id: 'hk152-l04-q3',
        numberLabel: 'Câu 3',
        points: 0.75,
        chapterTag: 'AC-AC',
        inCurrentSyllabus: false,
        topicTag: 'Biến đổi điện áp xoay chiều 1 pha (Tải thuần trở R)',
        prompt:
          'Cho bộ biến đổi điện áp xoay chiều một pha (Hình 3a), nguồn áp xoay chiều có phương trình $u = 220\\sqrt{2}\\sin(100\\pi t)\\text{ [V]}$. Tải thuần trở $R = 10\\,\\Omega$. Góc điều khiển (phương pháp điều khiển pha) bộ biến đổi là $\\alpha = 2\\pi/5\\text{ [rad]}$.',
        subQuestions: [
          {
            label: '3.1',
            points: 0.25,
            prompt: 'Vẽ giản đồ áp tải $u_z$ trên cơ sở đồ thị áp nguồn $u$ đã cho trên hình 3b (0.25đ)',
            answer:
              'Với $\\alpha = 2\\pi/5\\text{ rad}$ ($t_\\alpha = \\frac{2\\pi/5}{100\\pi} = 0{,}004\\text{ s}$), trong nửa chu kỳ dương thyristor $V_1$ dẫn từ $0{,}004\\text{ s}$ đến $0{,}01\\text{ s}$ ($u_z = u$); trong nửa chu kỳ âm $V_2$ dẫn từ $0{,}014\\text{ s}$ đến $0{,}02\\text{ s}$ ($u_z = u$); các khoảng còn lại $u_z = 0$ (xem hình đáp án `q3_da_hinh3.png`).',
          },
          {
            label: '3.2',
            points: 0.5,
            prompt: 'Dẫn giải công thức liên quan giữa trị trung bình dòng qua linh kiện $i_{V1}$ và góc điều khiển $\\alpha$. (0.5đ)',
            answer:
              'Xét chu kỳ của dòng qua linh kiện $V_1$ trên $[0\\ldots 2\\pi]$ với góc $0 \\le \\alpha \\le \\pi\\text{ [rad]}$, ta có phương trình:\n$$\\begin{cases} i_{V1} = i_z = \\dfrac{u_z}{R} = \\dfrac{u}{R}, & \\alpha \\le \\omega t \\le \\pi \\\\ i_{V1} = 0, & 0 \\le \\omega t < \\alpha;\\ \\pi < \\omega t \\le 2\\pi \\end{cases}$$\nvới $u = 220\\sqrt{2}\\sin(100\\pi t)$.\n\nÁp dụng công thức tích phân để tính trị trung bình:\n$$I_{V1} = \\frac{1}{2\\pi}\\int_{\\alpha}^{\\pi} \\frac{220\\sqrt{2}}{10}\\sin(\\omega t)\\,d(\\omega t) = \\frac{11\\sqrt{2}}{\\pi}(\\cos\\alpha + 1)$$\n*(Khi $\\alpha = 2\\pi/5$: $I_{V1} \\approx 6{,}48\\text{ A}$.)*',
          },
        ],
        figures: [
          {
            filename: 'q3_hinh3.png',
            caption: 'Hình 3: (a) Bộ biến đổi AC–AC 1 pha tải R; (b) Đồ thị điện áp nguồn u(t)',
            isAnswerFigure: false,
          },
          {
            filename: 'q3_da_hinh3.png',
            caption: 'Đáp án chính thức Hình 3b: Giản đồ áp tải u_z với α = 2π/5',
            isAnswerFigure: true,
          },
        ],
        notes: 'Nội dung AC–AC điều khiển pha (Thyristor/Triac) thuộc phần ngoài đề cương kỳ này.',
      },
      {
        id: 'hk152-l04-q4',
        numberLabel: 'Câu 4',
        points: 1.0,
        chapterTag: 'AC-AC',
        inCurrentSyllabus: false,
        topicTag: 'Biến đổi điện áp xoay chiều 1 pha (Tải thuần cảm L)',
        prompt:
          'Cho bộ biến đổi điện áp xoay chiều một pha (hình 4a), nguồn áp xoay chiều có phương trình $u = 220\\sqrt{2}\\sin(100\\pi t)\\text{ [V]}$. Tải thuần cảm $L = 0{,}05\\text{ H}$. Áp trên linh kiện $V_1$ có dạng sóng như trên hình 4b. Xét mạch ở xác lập.',
        subQuestions: [
          {
            label: '4.1',
            points: 0.5,
            prompt: 'Vẽ giản đồ áp tải $u_z$ lên hình 4b. (0.5đ)',
            answer:
              'Theo hình 4b, áp $u_{V1} = u$ khi cả hai van cùng ngắt và $u_{V1} = 0$ khi một trong hai van đang dẫn. Do đó $u_z = u - u_{V1}$: bằng $u$ tại các khoảng $u_{V1} = 0$, và bằng $0$ tại các khoảng $u_{V1} = u$ (xem hình đáp án `q4_da_hinh4.png`).',
          },
          {
            label: '4.2',
            points: 0.5,
            prompt: 'Dẫn giải công thức xác định trị hiệu dụng áp trên tải $L$ ($u_z$) và góc điều khiển $\\alpha$. (0.5đ)',
            answer:
              'Xét chu kỳ của áp tải $u_z$ trên $[0\\ldots 2\\pi]$ với góc $0 \\le \\alpha \\le \\pi\\text{ [rad]}$, ta có hai trường hợp:\n1. Khi $0 \\le \\alpha \\le \\pi/2\\text{ [rad]}$, dòng tải liên tục nên $u_z = u = 220\\sqrt{2}\\sin(100\\pi t)$. Khi đó trị hiệu dụng áp tải không phụ thuộc $\\alpha$ và có giá trị $U_z = U = 220\\text{ V}$.\n2. Khi $\\pi/2 \\le \\alpha \\le \\pi\\text{ [rad]}$, dòng tải gián đoạn nên áp tải có phương trình:\n$$\\begin{cases} u_z = u, & 0 \\le \\omega t \\le \\pi - \\alpha;\\ \\alpha \\le \\omega t \\le 2\\pi - \\alpha;\\ \\pi + \\alpha \\le \\omega t \\le 2\\pi \\\\ u_z = 0, & \\pi - \\alpha \\le \\omega t \\le \\alpha;\\ 2\\pi - \\alpha \\le \\omega t \\le \\pi + \\alpha \\end{cases}$$\nÁp dụng công thức tích phân tính trị hiệu dụng:\n$$U_z = \\sqrt{\\frac{1}{\\pi}\\int_{\\alpha}^{2\\pi - \\alpha} \\left(220\\sqrt{2}\\sin(\\omega t)\\right)^2 d(\\omega t)} = 220\\sqrt{2}\\sqrt{1 - \\frac{\\alpha}{\\pi} + \\frac{\\sin(2\\alpha)}{2\\pi}}$$',
          },
        ],
        figures: [
          {
            filename: 'q4_hinh4.png',
            caption: 'Hình 4: (a) Bộ biến đổi AC–AC 1 pha tải thuần cảm L; (b) Dạng sóng áp u_V1',
            isAnswerFigure: false,
          },
          {
            filename: 'q4_da_hinh4.png',
            caption: 'Đáp án chính thức Hình 4b: Giản đồ áp tải u_z',
            isAnswerFigure: true,
          },
        ],
        notes: 'Nội dung AC–AC điều khiển pha (Thyristor/Triac) thuộc phần ngoài đề cương kỳ này.',
      },
      {
        id: 'hk152-l04-q5',
        numberLabel: 'Câu 5',
        points: 1.25,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ nguồn đóng ngắt Buck (CCM & thiết kế L_min, C_min)',
        prompt:
          'Thiết kế bộ biến đổi DC-DC dạng Buck (Hình 5) cung cấp điện áp ngõ ra $V_o$ có giá trị trung bình $10\\text{ V}$ cấp cho tải $R = 2\\,\\Omega$. Điện áp ngõ vào $V_s = 12\\text{ V}$. Độ nhấp nhô điện áp ngõ ra ($\\Delta V_o / V_o\\%$) không được vượt quá $5\\%$. Chọn tần số đóng cắt Mosfet là $f = 40\\text{ kHz}$. Thiết kế sao cho dòng qua cuộn kháng liên tục. Giả thiết các linh kiện lý tưởng và mạch vận hành ở xác lập.',
        subQuestions: [
          {
            label: '5.1',
            points: 0.25,
            prompt: 'Tính tỷ số đóng $D$. (0.25đ)',
            answer:
              'Ở xác lập, biến thiên dòng qua cuộn cảm trong một chu kỳ thỏa $\\Delta i_{L(\\text{ON})} + \\Delta i_{L(\\text{OFF})} = 0$:\n$$\\frac{V_s - V_o}{L}\\cdot D T - \\frac{V_o}{L}(1 - D)T = 0 \\Rightarrow V_o = V_s\\cdot D$$\n$$\\Rightarrow D = \\frac{V_o}{V_s} = \\frac{10}{12} = \\frac{5}{6} \\approx 0{,}833$$',
          },
          {
            label: '5.2',
            points: 0.5,
            prompt:
              'Nêu các công thức xác định mối liên quan giữa 2 biến thông số $L, C$ với điều kiện thiết kế yêu cầu gồm $i_{L\\min}$, $\\Delta V_o/V_o\\%$ và các thông số khác như $R, f, D, V_s$. (0.5đ)',
            answer:
              '• **Quan hệ $I_{L\\min}$ với $L$ (1):**\n$$I_{L\\min} = I_L - \\frac{\\Delta i_L}{2} = \\frac{V_o}{R} - \\frac{1}{2}\\left[\\frac{V_o}{L}(1 - D)T\\right] = V_o\\left[\\frac{1}{R} - \\frac{1 - D}{2 L f}\\right] = D V_s\\left[\\frac{1}{R} - \\frac{1 - D}{2 L f}\\right]$$\n\n• **Quan hệ $\\Delta V_o / V_o$ với $L, C$ (2):**\n$$\\Delta V_o = \\frac{\\Delta Q}{C},\\quad \\Delta Q = \\frac{1}{2}\\left(\\frac{T}{2}\\right)\\left(\\frac{\\Delta i_L}{2}\\right) = \\frac{T\\cdot \\Delta i_L}{8}$$\n$$\\Rightarrow \\frac{\\Delta V_o}{V_o} = \\frac{1 - D}{8 L C f^2}$$',
          },
          {
            label: '5.3',
            points: 0.5,
            prompt: 'Từ câu 5.2, trình bày cách xác định giá trị tối thiểu của $L$ và $C$ và tính toán các giá trị này. (0.5đ)',
            answer:
              '• **Giá trị tối thiểu $L_{\\min}$ để dòng $i_L$ liên tục ($I_{L\\min} \\ge 0$):**\nTừ (1) cho $I_{L\\min} = 0$:\n$$L_{\\min} = \\frac{(1 - D)R}{2 f} = \\frac{\\left(1 - \\frac{5}{6}\\right)\\cdot 2}{2 \\cdot 40\\times 10^3} = \\frac{1}{240\\times 10^3} \\approx 4{,}17\\,\\mu\\text{H}$$\n\n• **Giá trị tối thiểu $C_{\\min}$ theo điều kiện $\\frac{\\Delta V_o}{V_o} \\le 5\\% = 0{,}05$:**\nTừ (2) ứng với $L_{\\min} = 4{,}17\\,\\mu\\text{H}$:\n$$C_{\\min} = \\frac{1 - D}{8 L_{\\min} f^2 \\left(\\frac{\\Delta V_o}{V_o}\\right)} = \\frac{1 - \\frac{5}{6}}{8 \\cdot 4{,}167\\times 10^{-6} \\cdot (40\\times 10^3)^2 \\cdot 0{,}05} = 62{,}5\\,\\mu\\text{F}$$\n\n*(Lưu ý đối chiếu tài liệu gốc: Trong file `152_EE2021_L04_CSĐTCS_CK (ĐA).pdf` đánh máy tr. 5–6, đáp án gõ nhầm $R = 10$ thay cho $R = 2\\,\\Omega$ nên ghi $L_{\\min} \\approx 20{,}83\\,\\mu\\text{H}$ và $C_{\\min} \\approx 12{,}5\\,\\mu\\text{F}$; bản scan ĐA cũ ở cuối file đề thi ghi đúng $4{,}16\\,\\mu\\text{H}$ và $62{,}5\\,\\mu\\text{F}$. Sinh viên có thể chọn $L$ dự trữ thêm 10–20% rồi tính $C_{\\min}$ tương ứng.)*',
          },
        ],
        figures: [
          {
            filename: 'q5_hinh5.png',
            caption: 'Hình 5: Sơ đồ nguyên lý bộ biến đổi DC–DC dạng Buck',
            isAnswerFigure: false,
          },
        ],
      },
      {
        id: 'hk152-l04-q6',
        numberLabel: 'Câu 6',
        points: 1.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp cầu 1 pha (Xung kích & dòng transistor)',
        prompt:
          'Cho bộ nghịch lưu áp cầu 1 pha có dạng như hình 6a với quá trình điện áp và dòng điện tải như hình 6b. Linh kiện theo qui ước có chiều dẫn điện dương. Khóa $S$ gồm một Transistor $T$ mắc đối song với Diode $D$. Vẽ theo thời gian theo cùng tỉ lệ các đồ thị sau đây:',
        subQuestions: [
          {
            label: '6.1',
            points: 0.5,
            prompt: 'Đồ thị xung kích các khóa $S_1, S_2, S_3, S_4$ trên hình 6c). (0.5đ)',
            answer:
              'Theo hình 6b, $V_t = +V_d$ khi cặp $S_1, S_2$ nhận xung kích ON ($S_3, S_4$ OFF); $V_t = -V_d$ khi cặp $S_3, S_4$ nhận xung kích ON ($S_1, S_2$ OFF) (xem hình đáp án `q6_da_hinh6.png`).',
          },
          {
            label: '6.2',
            points: 0.5,
            prompt: 'Đồ thị dòng điện qua Transistor $T_3$ (vẽ tô đậm) trên cùng đồ thị hình 6b). (0.5đ)',
            answer:
              'Transistor $T_3$ chỉ dẫn khi đồng thời $S_3, S_4$ được kích ON (tức $V_t = -V_d$) và dòng tải $i_t < 0$ (chảy ngược từ phải sang trái qua $T_3$, $T_4$). Khi đó dòng qua $T_3$ theo chiều quy ước của $T_3$ là $|i_t| = -i_t > 0$ (nét đứt màu đỏ ghi $i_{T3}$ trên `q6_da_hinh6.png`); các khoảng còn lại $i_{T3} = 0$.',
          },
        ],
        figures: [
          {
            filename: 'q6_hinh6.png',
            caption: 'Hình 6: (a) Sơ đồ cầu 1 pha; (b) Áp tải V_t và dòng tải i_t; (c) Trục vẽ xung kích S1–S4',
            isAnswerFigure: false,
          },
          {
            filename: 'q6_da_hinh6.png',
            caption: 'Đáp án chính thức Hình 6: Xung kích S1–S4 và dòng qua transistor T3',
            isAnswerFigure: true,
          },
        ],
      },
      {
        id: 'hk152-l04-q7',
        numberLabel: 'Câu 7',
        points: 1.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp cầu 1 pha SinPWM (Lưỡng cực)',
        prompt:
          'Cho bộ nghịch lưu áp cầu 1 pha như hình 6a với kỹ thuật điều chế độ rộng xung PWM sin. Giả thiết, $S_1 = S_2$ và $S_3 = S_4$. Trên hình 7a) là đồ thị sóng điều khiển sin và sóng mang tam giác (peak to peak) $=(-1\\text{ to }+1)$.',
        subQuestions: [
          {
            label: '7.1',
            points: 0.5,
            prompt: 'Vẽ đồ thị xung kích cho các khóa bán dẫn theo cùng trục thời gian trên hình 7b). (0.5đ)',
            answer:
              'So sánh sóng điều khiển sin $u_{\\text{đk}}$ với sóng mang tam giác $u_{\\text{tri}}$:\n- Khi $u_{\\text{đk}} > u_{\\text{tri}}$: kích $S_1, S_2$ ON ($S_3, S_4$ OFF).\n- Khi $u_{\\text{đk}} < u_{\\text{tri}}$: kích $S_3, S_4$ ON ($S_1, S_2$ OFF) (xem hình đáp án `q7_da_hinh7.png`).',
          },
          {
            label: '7.2',
            points: 0.5,
            prompt: 'Giả sử tải thuần trở $R$, vẽ theo cùng trục thời gian đồ thị dòng điện qua transistor $T_1$ trên hình 7c). (0.5đ)',
            answer:
              'Với tải thuần trở $R$, dòng $i_t = u_t / R$. Transistor $T_1$ dẫn khi $S_1, S_2$ ON (khi đó $u_t = +V_d > 0$ nên $i_t = +V_d/R > 0$). Do đó $i_{T1}$ có dạng xung vuông dương biên độ $V_d / R$ trùng với các khoảng xung kích của $S_1, S_2$, và bằng $0$ khi $S_3, S_4$ ON (xem hình đáp án `q7_da_hinh7.png`).',
          },
        ],
        figures: [
          {
            filename: 'q7_hinh7.png',
            caption: 'Hình 7: (a) Sóng sin điều khiển và sóng mang tam giác; (b, c) Trục vẽ xung kích và i_T1',
            isAnswerFigure: false,
          },
          {
            filename: 'q7_da_hinh7.png',
            caption: 'Đáp án chính thức Hình 7: Xung kích S1,S2; S3,S4 và dòng qua T1',
            isAnswerFigure: true,
          },
        ],
      },
      {
        id: 'hk152-l04-q8',
        numberLabel: 'Câu 8',
        points: 2.5,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp 3 pha PWM sóng mang',
        prompt:
          'Cho bộ nghịch lưu áp 3 pha như hình 8a. Kỹ thuật PWM sóng mang. Giả thiết tải ba pha đối xứng dạng Y.',
        subQuestions: [
          {
            label: '8.1',
            points: 0.5,
            prompt: 'Dẫn giải công thức xác định điện áp tức thời $v_{AG}, v_{BG}, v_{CG}$ theo trạng thái của các khóa $S_1, S_3, S_5$ và điện áp nguồn $V_d$. (0.5đ)',
            answer:
              'Với điểm giữa nguồn $G$ và cực âm nguồn $0$ ($v_{OG} = -V_d/2$, $v_{AO} = S_1 V_d$, $v_{BO} = S_3 V_d$, $v_{CO} = S_5 V_d$):\n$$v_{AG} = v_{AO} + v_{OG} = S_1 V_d - \\frac{V_d}{2}$$\n$$v_{BG} = v_{BO} + v_{OG} = S_3 V_d - \\frac{V_d}{2}$$\n$$v_{CG} = v_{CO} + v_{OG} = S_5 V_d - \\frac{V_d}{2}$$',
          },
          {
            label: '8.2',
            points: 0.5,
            prompt: 'Dẫn giải công thức xác định điện áp tức thời $v_{AN}, v_{BN}, v_{CN}$ theo trạng thái của các khóa $S_1, S_3, S_5$ và điện áp nguồn $V_d$. (0.5đ)',
            answer:
              'Ta có:\n$$v_{AO} = v_{AN} + v_{NO} = S_1 V_d \\quad (1)$$\n$$v_{BO} = v_{BN} + v_{NO} = S_3 V_d \\quad (2)$$\n$$v_{CO} = v_{CN} + v_{NO} = S_5 V_d \\quad (3)$$\nVì tải 3 pha đối xứng đấu Y nên $v_{AN} + v_{BN} + v_{CN} = 0$. Cộng (1), (2), (3) và rút gọn:\n$$v_{NO} = \\frac{S_1 + S_3 + S_5}{3}V_d \\quad (4)$$\n*(Ghi chú: File ĐA đánh máy ghi thiếu mẫu $/3$ ở bước (4), nhưng bước thế vào dưới đã chia $3$ chính xác.)*\nThế (4) vào (1), (2), (3) thu được:\n$$v_{AN} = \\frac{2S_1 - S_3 - S_5}{3}V_d,\\quad v_{BN} = \\frac{2S_3 - S_5 - S_1}{3}V_d,\\quad v_{CN} = \\frac{2S_5 - S_1 - S_3}{3}V_d$$',
          },
          {
            label: '8.3',
            points: 0.75,
            prompt:
              'Cho biết đại lượng áp điều khiển pha A $v_{dkA}$, chu kỳ sóng tam giác $T_s$. Áp dụng cho $T_s = 100\\,\\mu\\text{s}$; $v_{dk} = +0{,}7$; $V_d = 500\\text{ V}$. Xác định đồ thị điện áp $v_{AG}$ trong chu kỳ lấy mẫu trên hình 8c) (0.25đ). Xác định trị trung bình áp $V_{AG}$ (0.5đ).',
            answer:
              '• **Đồ thị $v_{AG}$ (0.25đ):** Từ giao điểm của $v_{dkA} = +0{,}7$ với sóng mang tam giác để xác định xung kích $S_1$ ($S_1 = 1$ khi $v_{dkA} > u_{\\text{tri}}$, tức phần giữa chu kỳ $T_s$ quanh đáy tam giác $-1$), từ đó suy ra $v_{AG} = S_1 V_d - V_d/2$: nhận mức $+250\\text{ V}$ khi $S_1 = 1$ và $-250\\text{ V}$ khi $S_1 = 0$ (xem hình đáp án `q8_da_hinh8.png`).\n\n• **Trị trung bình $V_{AG}$ (0.5đ):**\n$$V_{AO} = \\frac{v_{dkA} + 1}{2}V_d = \\frac{0{,}7 + 1}{2}\\cdot 500 = 425\\text{ V}$$\n$$V_{AG} = V_{AO} - \\frac{V_d}{2} = 425 - \\frac{500}{2} = 175\\text{ V}\\quad\\left(= v_{dkA}\\cdot\\frac{V_d}{2}\\right)$$',
          },
          {
            label: '8.4',
            points: 0.75,
            prompt:
              'Cho biết đại lượng áp điều khiển pha A,B,C là $v_{dkA} > v_{dkC} > v_{dkB}$, chu kỳ sóng tam giác $T_s$. Áp dụng cho $T_s = 100\\,\\mu\\text{s}$, $v_{dkA} = +0{,}75$; $v_{dkB} = -0{,}5$; $v_{dkC} = -0{,}25$. Vẽ $v_{dkA}, v_{dkB}, v_{dkC}$ trên cùng đồ thị sóng mang tam giác như hình 8b) (0.25đ). Vẽ dạng điện áp pha tải $v_{AN}$ trên hình 8d) (0.5đ).',
            answer:
              'Trên nửa đầu chu kỳ $T_s$ (tam giác đi xuống từ $+1$ về $-1$), thứ tự cắt là $v_{dkA} = +0{,}75$, rồi $v_{dkC} = -0{,}25$, rồi $v_{dkB} = -0{,}5$ (và đối xứng ngược lại trên nửa sau đi lên $+1$). Trạng thái $(S_1, S_3, S_5)$ chuyển lần lượt qua $(0,0,0) \\rightarrow (1,0,0) \\rightarrow (1,0,1) \\rightarrow (1,1,1) \\rightarrow (1,0,1) \\rightarrow (1,0,0) \\rightarrow (0,0,0)$, tạo ra $v_{AN}$ các mức tương ứng:\n$$0 \\rightarrow +\\frac{2V_d}{3} \\rightarrow +\\frac{V_d}{3} \\rightarrow 0 \\rightarrow +\\frac{V_d}{3} \\rightarrow +\\frac{2V_d}{3} \\rightarrow 0$$\n(Xem chi tiết trên hình đáp án `q8_da_hinh8.png`.)',
          },
        ],
        figures: [
          {
            filename: 'q8_hinh8.png',
            caption: 'Hình 8: (a) Nghịch lưu áp 3 pha; (b) Sóng mang tam giác và v_dkA; (c, d) Lưới vẽ v_AG và v_AN',
            isAnswerFigure: false,
          },
          {
            filename: 'q8_da_hinh8.png',
            caption: 'Đáp án chính thức Hình 8: Dạng sóng v_AG (8.3) và v_AN (8.4)',
            isAnswerFigure: true,
          },
        ],
      },
    ],
  },
  {
    id: 'hk152-n4h',
    semester: 'HK2 / 2015–2016 (HK152) – Lớp BK-HTĐ (N4H)',
    shortCode: 'HK152 N4H',
    examDate: '2016 (Lớp BK-HTĐ)',
    durationMinutes: 90,
    hasOfficialKey: true,
    sourceFiles: ['152_EE2021_N4H_CSĐTCS_CK.pdf'],
    headerNotes: [
      'ĐỀ THI CƠ SỞ ĐIỆN TỬ CÔNG SUẤT — Thi HK – ĐTCS - Lớp BK-HTĐ - 2016 (THỜI GIAN: 90 Phút).',
      'Sinh viên làm bài trực tiếp vào đề thi – Đề thi có 06 trang (SV được sử dụng 01 tờ giấy A4). Tài liệu PDF gồm đầy đủ đề thi kèm đáp án chính thức (10 trang).',
      'Cấu trúc đề 3 phần: Phần 1 DC/AC Converter (3 điểm: Bài 8 = 1đ, Bài 2 = 2đ); Phần DC/DC converter (4 điểm theo tiêu đề, tổng điểm lẻ ghi trên câu = 3,5đ: Câu 1 = 1đ, Câu 2 = 1đ, Câu 3 = 1,5đ); Phần AC/AC converter (3 điểm: Câu 1, Bài 2, Bài 3 = 3đ, thuộc phần ngoài đề cương kỳ này).',
    ],
    questions: [
      {
        id: 'hk152-n4h-q1',
        numberLabel: 'Phần 1 – Bài 8',
        points: 1.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp 1 pha cầu H SinPWM lưỡng cực',
        prompt:
          'Phần 1 DC/AC Converter (3 điểm)\nBài 8. Cho bộ nghịch lưu một pha như hình vẽ 1a, điện áp nguồn DC $U_{dc} = 200\\text{ V}$, tải $R = 20\\,\\Omega$, $L = 10\\text{ mH}$. Bộ nghịch lưu được điều khiển bằng phương pháp điều rộng xung (PWM). Sóng điều khiển $v_{\\text{ref}}$ có biên độ $0{,}8$ và sóng mang $v_c$ có biên độ $1$ được cho trên hình 1b.',
        subQuestions: [
          {
            label: 'a',
            points: 0.5,
            prompt: 'Vẽ điện áp tải $u_{AB}$ trên hình 1b, và xác định tần số hài cơ bản của điện áp này (0.5đ).',
            answer:
              '• Trên hình vẽ, SV phải vẽ được điện áp $u_{AB}$ như sau:\n  - Nếu sóng sin > sóng tam giác thì vẽ mức $+200\\text{ V}$\n  - Nếu sóng sin < sóng tam giác thì vẽ mức $-200\\text{ V}$\n• Tần số hài cơ bản: Từ hình 1b, chu kỳ sóng điều khiển $v_{\\text{ref}}$ là $T = 0{,}02\\text{ s}$ nên:\n$$f = \\frac{1}{T} = \\frac{1}{0{,}02} = 50\\text{ Hz}$$',
          },
          {
            label: 'b',
            points: 0.5,
            prompt: 'Tính trị hiệu dụng điện áp dòng điện ở hài cơ bản (0.5đ).',
            answer:
              '• **Trị hiệu dụng điện áp hài cơ bản:**\n$$U_{1(\\text{rms})} = \\frac{0{,}8 \\cdot 200}{\\sqrt{2}} \\approx 113\\text{ V}\\quad (\\text{chính xác: }113{,}14\\text{ V})$$\n\n• **Trị hiệu dụng dòng điện hài cơ bản:**\n$$I_{1(\\text{rms})} = \\frac{113}{\\sqrt{R^2 + (\\omega L)^2}} = \\frac{113}{\\sqrt{20^2 + (2\\cdot 3{,}14\\cdot 50\\cdot 10\\cdot 10^{-3})^2}} = \\frac{113}{20{,}24} = 5{,}58\\text{ A}$$',
          },
        ],
        figures: [
          {
            filename: 'q1_hinh1a.png',
            caption: 'Hình 1a: Sơ đồ mạch nghịch lưu cầu 1 pha',
            isAnswerFigure: false,
          },
          {
            filename: 'q1_hinh1b.png',
            caption: 'Hình 1b: Sóng mang v_c, sóng điều khiển v_ref và lưới vẽ u_AB',
            isAnswerFigure: false,
          },
        ],
        notes: 'Đề gốc in nhãn "Bài 8." cho bài đầu tiên của Phần 1 DC/AC Converter (lưu ý lưới dưới Hình 1b có trục ±100 nhưng áp tải lưỡng cực thực tế là ±200 V).',
      },
      {
        id: 'hk152-n4h-q2',
        numberLabel: 'Phần 1 – Bài 2',
        points: 2.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp 3 pha Six-step 180°',
        prompt:
          'Bài 2. Cho bộ nghịch lưu áp 3 pha như hình vẽ 2a, điện áp nguồn $U_{dc} = 500\\text{ V}$. Bộ nghịch lưu được điều khiển theo phương pháp six-step. Tải $R = 10\\,\\Omega$, $L = 10\\text{ mH}$.',
        subQuestions: [
          {
            label: 'a',
            points: 0.5,
            prompt: 'Xác định giá trị điện áp $u_{AN}$, $u_{BN}$ và $u_{CN}$ khi $S_1$ OFF, $S_3$ ON và $S_5$ ON (0.5đ).',
            answer:
              'Với trạng thái $(S_1, S_3, S_5) = (0, 1, 1)$:\n$$U_{AN} = \\frac{2S_1 - S_3 - S_5}{3}U_{dc} = \\frac{-2 \\cdot 500}{3} = -333{,}33\\text{ V}$$\n$$U_{BN} = \\frac{2S_3 - S_1 - S_5}{3}U_{dc} = \\frac{500}{3} = 166{,}67\\text{ V}$$\n$$U_{CN} = \\frac{2S_5 - S_1 - S_3}{3}U_{dc} = \\frac{500}{3} = 166{,}67\\text{ V}$$',
          },
          {
            label: 'b',
            points: 0.5,
            prompt: 'Vẽ điện áp xung kích các khóa $S_3, S_5$ và điện áp tải $u_{CN}$ trên hình 2b (0.5đ).',
            answer:
              '• Xung kích $S_3$ trễ pha $120^{\\circ}$ ($T/3$) so với $S_1$, xung kích $S_5$ trễ pha $240^{\\circ}$ ($2T/3$) so với $S_1$ (mỗi khóa dẫn $180^{\\circ}$).\n• Điện áp pha $u_{CN}$ có dạng sóng bậc thang 6 bước giống $u_{AN}$ nhưng trễ pha $240^{\\circ}$ (hoặc $u_{BN}$ trễ pha $120^{\\circ}$ như đã vẽ sẵn mẫu trên Hình 2b), biên độ các bậc là $\\pm U_{dc}/3 = \\pm 166{,}67\\text{ V}$ và $\\pm 2U_{dc}/3 = \\pm 333{,}33\\text{ V}$.',
          },
          {
            label: 'c',
            points: 0.5,
            prompt: 'Tính THD điện áp pha tải (0.5 đ)',
            answer:
              '• **Trị hiệu dụng điện áp pha tải:**\n$$U_{\\text{rms}} = \\frac{\\sqrt{2}}{3}U_{dc} = \\frac{\\sqrt{2}}{3}\\cdot 500 = 235{,}7\\text{ V}$$\n• **Hài bậc 1:**\n$$U_{1(\\text{rms})} = \\frac{\\sqrt{2}}{\\pi}U_{dc} = \\frac{\\sqrt{2}}{3{,}14}\\cdot 500 = 225{,}2\\text{ V}\\quad (\\text{dùng }\\pi\\text{ chính xác: }225{,}08\\text{ V})$$\n• **Tổng méo dạng hài (THD):**\n$$\\text{THD} = \\frac{\\sqrt{U_{\\text{RMS}}^2 - U_{(1)\\text{RMS}}^2}}{U_{(1)\\text{RMS}}} = \\frac{\\sqrt{235{,}7^2 - 225{,}2^2}}{225{,}2} = 30{,}8\\%\\quad (\\text{chính xác: }31{,}08\\%)$$',
          },
          {
            label: 'd',
            points: 0.5,
            prompt: 'Tính giá trị nguồn $U_{dc}$ cần thiết để trị hiệu dụng dòng điện hài cơ bản là $2\\text{ A}$ (0.5 đ).',
            answer:
              'Ta có:\n$$I_{1(\\text{rms})} = \\frac{U_{1(\\text{rms})}}{Z_1} = \\frac{\\frac{\\sqrt{2}}{\\pi}U_{dc}}{\\sqrt{R^2 + (\\omega L)^2}} = 2$$\nVới tổng trở hài cơ bản:\n$$\\sqrt{R^2 + (\\omega L)^2} = \\sqrt{10^2 + (2\\cdot\\pi\\cdot 50\\cdot 10\\cdot 10^{-3})^2} = 10{,}48\\,\\Omega$$\n$$\\Rightarrow U_{dc} = \\frac{2 \\cdot 10{,}48 \\cdot 3{,}14}{\\sqrt{2}} \\approx 46\\text{ V}\\quad (\\text{chính xác: }46{,}57\\text{ V})$$',
          },
        ],
        figures: [
          {
            filename: 'q2_hinh2.png',
            caption: 'Hình 2a & 2b: Sơ đồ nghịch lưu áp 3 pha (lỗi in nhãn cả 3 van trên là S1) và giản đồ xung Six-step',
            isAnswerFigure: false,
          },
        ],
      },
      {
        id: 'hk152-n4h-q3',
        numberLabel: 'Phần 2 – Câu 1',
        points: 1.0,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ biến đổi DC–DC cầu H 4Q (Dạng sóng & linh kiện dẫn)',
        prompt:
          'Phần DC/DC converter (4 điểm)\nCâu 1: Xét bộ biến đổi điện áp một chiều như hình 1a.',
        subQuestions: [
          {
            label: '1',
            points: 0.5,
            prompt: 'Giả thiết xung kích $S_1$ và $S_2$ có dạng như hình 1b. Hãy vẽ dạng áp tải $u_d$ vào hình 1c. (0.5đ)',
            answer:
              'Khi $S_1, S_2$ kích ($0 \\le t < T_1$) thì điện áp tải $u_d = +U$; khi $S_3, S_4$ kích ($T_1 \\le t < T$) thì điện áp tải $u_d = -U$.',
          },
          {
            label: '2',
            points: 0.5,
            prompt:
              'Giả thiết dòng tải $i_d$ có dạng như hình 1d, và chiều dương của dòng điện này chọn theo chiều như trên hình 1a. Hãy ghi chú trên hình 1e tên các khóa bán dẫn ở **trạng thái dẫn** (ON) trong từng khoảng thời gian tương ứng. (0.5đ)',
            answer:
              'Trên hình 1e có 4 khoảng từ trái sang phải:\n- Khoảng đầu ($0 \\le t < T_1$, $i_d < 0$): **$D_1, D_2$**\n- Khoảng thứ 2 ($0 \\le t < T_1$, $i_d > 0$): **$S_1, S_2$**\n- Khoảng thứ 3 ($T_1 \\le t < T$, $i_d > 0$): **$D_3, D_4$**\n- Khoảng cuối cùng ($T_1 \\le t < T$, $i_d < 0$): **$S_3, S_4$**',
          },
        ],
        figures: [
          {
            filename: 'q3_hinh1.png',
            caption: 'Hình 1a,b,c,d,e: Sơ đồ cầu H 4Q và các trục vẽ u_d, ghi chú khóa dẫn',
            isAnswerFigure: false,
          },
        ],
      },
      {
        id: 'hk152-n4h-q4',
        numberLabel: 'Phần 2 – Câu 2',
        points: 1.0,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ biến đổi DC–DC 2Q/4Q (tải R–L–E)',
        prompt:
          'Câu 2: Xét bộ biến đổi điện áp một chiều như hình 1a. Cho biết nguồn DC ngõ vào $U = 200\\text{ V}$, tải có điện trở $R = 5\\,\\Omega$, $E = 50\\text{ V}$, $L$ đủ lớn để dòng tải $i_d$ có thể xem là phẳng. Tính giá trị tỉ số điều chế $\\gamma = \\frac{T_1}{T}$ cần thiết để:',
        subQuestions: [
          {
            label: '1',
            points: 0.5,
            prompt: 'Dòng tải trung bình là $20\\text{ A}$. Cho biết chiều công suất lúc này (nguồn $\\rightarrow$ tải hoặc tải $\\rightarrow$ nguồn). (0.5đ)',
            answer:
              'Điện áp trung bình được xác định:\n$$U_{\\text{tải}} = (2\\gamma - 1)U$$\nTrung bình dòng tải:\n$$I_{\\text{tải}} = \\frac{U_{\\text{tải}} - E}{R} = \\frac{(2\\gamma - 1)U - E}{R} = \\frac{(2\\gamma - 1)\\cdot 200 - 50}{5}$$\nVới $I_{\\text{tải}} = 20\\text{ A} \\Rightarrow U_{\\text{tải}} = 5\\cdot 20 + 50 = 150\\text{ V}$:\n$$\\gamma = \\frac{1}{2}\\left(1 + \\frac{150}{200}\\right) = 0{,}875$$\nVì $U_{\\text{tải}} > 0$ và $I_{\\text{tải}} > 0$: chiều công suất từ **nguồn $\\rightarrow$ tải**.',
          },
          {
            label: '2',
            points: 0.5,
            prompt: 'Dòng tải trung bình là $-20\\text{ A}$. Cho biết chiều công suất lúc này (nguồn $\\rightarrow$ tải hoặc tải $\\rightarrow$ nguồn) (0.5đ)',
            answer:
              'Với $I_{\\text{tải}} = -20\\text{ A} \\Rightarrow U_{\\text{tải}} = 5\\cdot(-20) + 50 = -50\\text{ V}$:\n$$\\gamma = \\frac{1}{2}\\left(1 + \\frac{-50}{200}\\right) = 0{,}375$$\nVì $U_{\\text{tải}} < 0$ và $I_{\\text{tải}} < 0$, thực tế $P = U_{\\text{tải}}\\cdot I_{\\text{tải}} = (-50)(-20) = +1000\\text{ W}$ nên nguồn $U$ nhận năng lượng từ $E$ ($P_E = 50\\cdot(-20) = -1000\\text{ W}$ phát công suất về nguồn $U$): chiều công suất **tải $\\rightarrow$ nguồn**.',
          },
        ],
        figures: [
          {
            filename: 'q3_hinh1.png',
            caption: 'Hình 1a (tham chiếu cùng Câu 1 Phần 2): Sơ đồ bộ biến đổi cầu H 4Q',
            isAnswerFigure: false,
          },
        ],
      },
      {
        id: 'hk152-n4h-q5',
        numberLabel: 'Phần 2 – Câu 3',
        points: 1.5,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ nguồn đóng ngắt Buck (CCM & điều kiện biên L_min)',
        prompt:
          'Câu 3: Cho bộ nguồn kiểu giảm áp như hình 2a với điện áp ngõ vào $U_d = 100\\text{ V}$, tần số đóng cắt $f_s = 20\\text{ kHz}$, tụ điện $C = 100\\,\\mu\\text{F}$, tải $R$ có thể biến thiên trong phạm vi $5\\,\\Omega \\rightarrow 10\\,\\Omega$. Giá trị cuộn cảm $L$ được thiết kế sao cho mạch luôn ở chế độ dòng liên tục.',
        subQuestions: [
          {
            label: '1',
            points: 0.5,
            prompt: 'Tính tỷ số điều chế $\\gamma = \\frac{T_1}{T}$ cần thiết để điện áp trung bình ngõ ra là $U_o = 20\\text{ V}$. (0.5đ)',
            answer:
              '$$\\gamma = \\frac{T_{\\text{on}}}{T_{\\text{on}} + T_{\\text{off}}} = \\frac{U_o}{U_d} = \\frac{20}{100} = 0{,}2$$',
          },
          {
            label: '2',
            points: 0.5,
            prompt:
              'Với tỷ số điều chế tìm được ở câu trên, trong một chu kỳ đóng ngắt $T$, hãy vẽ trên hình 2b: giản đồ xung kích transistor $S$ (0.5đ), và trên hình 2c: giản đồ điện áp trên cuộn dây $L$ (ghi rõ giá trị các mức điện áp tương ứng) (0.5đ)',
            answer:
              '• **Hình 2b:** Chu kỳ $T = 1/f_s = 1/(20\\text{ kHz}) = 50\\,\\mu\\text{s}$, thời gian kích $S$ dẫn là $t_{\\text{on}} = \\gamma T = 0{,}2\\cdot 50 = 10\\,\\mu\\text{s}$.\n• **Hình 2c:** Khi mạch xác lập, điện áp trên tụ $U_C = U_o = 20\\text{ V}$:\n  - Khi khóa $S$ ON ($0 \\le t < 10\\,\\mu\\text{s}$): $-U_d + u_L + U_C = 0 \\Rightarrow u_L = U_d - U_C = 100 - 20 = 80\\text{ V}$.\n  - Khi khóa $S$ OFF ($10\\,\\mu\\text{s} \\le t < 50\\,\\mu\\text{s}$): $u_L + U_C = 0 \\Rightarrow u_L = -U_C = -20\\text{ V}$.\n(Xem hình đáp án `q5_da_hinh2.png`.)',
          },
          {
            label: '3',
            points: 0.5,
            prompt: 'Tính giá trị tối thiểu của cuộn cảm $L$ để mạch hoạt động ở chế độ dòng liên tục. (0.5đ)',
            answer:
              'Mạch hoạt động ở chế độ liên tục khi dòng cực tiểu qua cuộn cảm lớn hơn hoặc bằng $0$ ứng với tải lớn nhất $R_{\\max} = 10\\,\\Omega$:\n$$I_{L\\min} = U_o\\left[\\frac{1}{R} - \\frac{1 - \\gamma}{2 L f}\\right] \\ge 0 \\Rightarrow L \\ge \\frac{(1 - \\gamma)R_{\\max}}{2 f}$$\nThay số:\n$$L_{\\min} = \\frac{(1 - 0{,}2)\\times 10}{2\\times 20000} = \\frac{8}{40000} = 0{,}2\\text{ mH}\\ (200\\,\\mu\\text{H})$$\n*(Lưu ý kiểm chứng: Tài liệu gốc in nhầm kết quả là $2\\text{ mH}$ do chia nhầm $8 / 4000$; giá trị đúng theo công thức với $f_s = 20\\text{ kHz}$ là $0{,}2\\text{ mH}$.)*',
          },
        ],
        figures: [
          {
            filename: 'q5_hinh2.png',
            caption: 'Hình 2: (a) Sơ đồ bộ nguồn giảm áp Buck; (b, c) Lưới vẽ xung kích S và áp u_L',
            isAnswerFigure: false,
          },
          {
            filename: 'q5_da_hinh2.png',
            caption: 'Đáp án chính thức Hình 2(b,c): Xung kích S (10 μs / 50 μs) và điện áp u_L (+80 V / −20 V)',
            isAnswerFigure: true,
          },
        ],
        notes: 'Lưu ý nhỏ: Mục 2 in "(0.5đ) ... (0.5đ)" trong khi phần tiêu đề Câu 3 tính 1,5đ (3 ý × 0,5đ).',
      },
      {
        id: 'hk152-n4h-q6',
        numberLabel: 'Phần 3 – Câu 1',
        points: 1.0,
        chapterTag: 'AC-AC',
        inCurrentSyllabus: false,
        topicTag: 'Biến đổi điện áp xoay chiều 1 pha (Tải thuần trở R, α₁=α₂=π/6)',
        prompt:
          'Phần AC/AC converter (3 điểm)\nCâu 1. Cho bộ biến đổi điện áp xoay chiều một pha với tải thuần trở như hình vẽ 1a. Các thông số như sau: điện áp nguồn có trị hiệu dụng $U = 220\\text{ V}$, tần số $f = 50\\text{ Hz}$, tải $R = 20\\,\\Omega$. Góc kích của $T_1$ và $T_2$ giống nhau: $\\alpha_1 = \\alpha_2 = \\pi/6$.',
        subQuestions: [
          {
            label: 'a',
            points: 0.5,
            prompt: 'Vẽ điện áp tải và dòng tải trên hình 3b (0.5đ).',
            answer:
              'Với $\\alpha_1 = \\alpha_2 = \\pi/6$ ($t_\\alpha = \\frac{\\pi/6}{100\\pi} = \\frac{1}{600}\\text{ s} \\approx 1{,}67\\text{ ms}$), van dẫn từ $\\pi/6$ đến $\\pi$ ở nửa chu kỳ dương và từ $7\\pi/6$ đến $2\\pi$ ở nửa chu kỳ âm. Dòng tải $i_z = u_z / R$ có biên độ $I_m = 220\\sqrt{2}/20 \\approx 15{,}56\\text{ A}$ (lưu ý đồ thị mô phỏng PSpice trong tài liệu gốc vẽ ứng với biên độ gần $26\\text{ A}$ như hình `q6_da_ir1.png`). Xem hình đáp án `q6_da_vp1.png` và `q6_da_ir1.png`.',
          },
          {
            label: 'b',
            points: 0.5,
            prompt: 'Tính trị hiệu dụng điện áp tải (0.5 đ).',
            answer:
              '$$V_z = \\sqrt{\\frac{1}{\\pi}\\int_{\\alpha}^{\\pi} (U_m\\sin\\omega t)^2\\,d(\\omega t)} = \\frac{U_m}{\\sqrt{2}}\\sqrt{1 - \\frac{\\alpha}{\\pi} + \\frac{\\sin 2\\alpha}{2\\pi}} = U\\sqrt{1 - \\frac{\\alpha}{\\pi} + \\frac{\\sin 2\\alpha}{2\\pi}}$$\nThay $U = 220\\text{ V}$, $\\alpha = \\pi/6$:\n$$V_z = 220\\sqrt{1 - \\frac{1}{6} + \\frac{\\sqrt{3}}{4\\pi}} = 216{,}8\\text{ V}$$',
          },
        ],
        figures: [
          {
            filename: 'q6_hinh1.png',
            caption: 'Hình 1a & 1b: Bộ biến đổi AC–AC 1 pha tải R và dạng sóng nguồn u',
            isAnswerFigure: false,
          },
          {
            filename: 'q6_da_vp1.png',
            caption: 'Đáp án chính thức Phần 3 Câu 1a: Dạng sóng điện áp tải',
            isAnswerFigure: true,
          },
          {
            filename: 'q6_da_ir1.png',
            caption: 'Đáp án chính thức Phần 3 Câu 1a: Dạng sóng dòng điện tải',
            isAnswerFigure: true,
          },
        ],
        notes: 'Nội dung AC–AC điều khiển pha thuộc phần ngoài đề cương kỳ này.',
      },
      {
        id: 'hk152-n4h-q7',
        numberLabel: 'Phần 3 – Bài 2',
        points: 1.0,
        chapterTag: 'AC-AC',
        inCurrentSyllabus: false,
        topicTag: 'Biến đổi điện áp xoay chiều 1 pha (Tải R, α₁ ≠ α₂)',
        prompt:
          'Bài 2. Cho bộ biến đổi điện áp xoay chiều một pha với tải thuần trở như hình vẽ 3a. Giả thiết góc kích $\\alpha_1 = \\pi/3$, $\\alpha_2 = \\pi/6$.',
        subQuestions: [
          {
            label: 'a',
            points: 0.5,
            prompt: 'Vẽ điện áp tải trên hình 2b (0.5đ).',
            answer:
              'Trong bán kỳ dương ($0 \\rightarrow 0{,}01\\text{ s}$), $T_1$ kích tại $\\alpha_1 = \\pi/3$ ($t = 0{,}00333\\text{ s}$) và dẫn đến $\\pi$ ($0{,}01\\text{ s}$). Trong bán kỳ âm ($0{,}01 \\rightarrow 0{,}02\\text{ s}$), $T_2$ kích tại $\\pi + \\alpha_2 = \\pi + \\pi/6$ ($t = 0{,}01167\\text{ s}$) và dẫn đến $2\\pi$ ($0{,}02\\text{ s}$). Do $\\alpha_1 \\ne \\alpha_2$ nên dạng sóng bất đối xứng và xuất hiện thành phần một chiều DC trên tải.',
          },
          {
            label: 'b',
            points: 0.5,
            prompt: 'Vẽ điện áp và dòng điện qua $T_2$ (0.5đ).',
            answer:
              '• **Dòng điện qua $T_2$:** Bằng dòng âm của tải lấy theo chiều thuận của $T_2$ trong khoảng $[\\pi + \\pi/6,\\ 2\\pi]$, và bằng $0$ ở nửa chu kỳ dương cũng như khoảng $[\\pi,\\ \\pi + \\pi/6]$ (xem đồ thị $I(R1)$ và $I(\\text{THY2})$ trong hình đáp án `q7_da_ir1_t2.png`).\n• **Điện áp trên $T_2$ ($u_{T2} = u_{KA}$ hoặc $u_{AK}$ tùy chiều quy ước):** Bằng $0$ khi $T_2$ đang dẫn, bằng $-u$ ở bán kỳ dương khi $T_1$ chưa dẫn (và bằng $0$ khi $T_1$ dẫn), và bằng $u$ trong khoảng $[\\pi, \\pi + \\pi/6]$ trước khi $T_2$ mở.',
          },
        ],
        figures: [
          {
            filename: 'q7_hinh2b.png',
            caption: 'Hình 2b: Đồ thị điện áp nguồn u(t)',
            isAnswerFigure: false,
          },
          {
            filename: 'q7_da_ir1_t2.png',
            caption: 'Đáp án chính thức Phần 3 Bài 2: Dòng tải I(R1) và dòng qua thyristor T2',
            isAnswerFigure: true,
          },
        ],
        notes: 'Nội dung AC–AC điều khiển pha thuộc phần ngoài đề cương kỳ này.',
      },
      {
        id: 'hk152-n4h-q8',
        numberLabel: 'Phần 3 – Bài 3',
        points: 1.0,
        chapterTag: 'AC-AC',
        inCurrentSyllabus: false,
        topicTag: 'Biến đổi điện áp xoay chiều 1 pha (Tải thuần cảm L)',
        prompt:
          'Bài 3. Cho bộ biến đổi điện áp xoay chiều một pha với tải thuần cảm như hình vẽ 3a. Các thông số như sau: điện áp nguồn có trị hiệu dụng $U = 220\\text{ V}$, tần số $f = 50\\text{ Hz}$. Góc kích $\\alpha_1 = \\alpha_2 = 2\\pi/3$',
        subQuestions: [
          {
            label: 'a',
            points: 0.5,
            prompt: 'Vẽ điện áp tải trên hình 3b (0.5đ)',
            answer:
              'Vì $\\alpha = 2\\pi/3 > \\pi/2$, dòng tải gián đoạn. Trong bán kỳ dương, $T_1$ kích tại $\\alpha = 2\\pi/3$ và tiếp tục dẫn qua $\\pi$ đến góc tắt $2\\pi - \\alpha = 4\\pi/3$; trong bán kỳ âm, $T_2$ dẫn từ $\\pi + \\alpha = 5\\pi/3$ đến $3\\pi - \\alpha = 7\\pi/3$. Điện áp tải $u_z = u$ trong các khoảng van dẫn và $u_z = 0$ khi cả hai van ngắt (xem hình đáp án `q8_da_vp1.png`).',
          },
          {
            label: 'b',
            points: 0.5,
            prompt: 'Vẽ dòng điện qua $T_1$ và điện áp trên $T_1$ trên hình 3c (0.5đ)',
            answer:
              '• **Dòng điện qua $T_1$:** $i_{T1}(\\omega t) = \\frac{\\sqrt{2}U}{\\omega L}(\\cos\\alpha - \\cos\\omega t)$ trên khoảng $[\\frac{2\\pi}{3}, \\frac{4\\pi}{3}]$, đạt cực đại tại $\\omega t = \\pi$ với giá trị $\\frac{\\sqrt{2}\\cdot 220}{100\\pi L}(\\cos\\frac{2\\pi}{3} + 1)$ (hình đáp án vẽ minh họa với $L \\approx 10\\text{ mH}$ nên đỉnh gần $50\\text{ A}$, xem `q8_da_ithy1_vp2.png`).\n• **Điện áp trên $T_1$:** Bằng $0$ khi $T_1$ hoặc $T_2$ đang dẫn, bằng $+u$ (phần còn lại của nửa chu kỳ dương và nửa chu kỳ âm khi hai van cùng khóa) như đồ thị `VP2` trong `q8_da_ithy1_vp2.png`.',
          },
        ],
        figures: [
          {
            filename: 'q8_hinh3a.png',
            caption: 'Hình 3a: Sơ đồ bộ biến đổi AC–AC 1 pha tải thuần cảm L',
            isAnswerFigure: false,
          },
          {
            filename: 'q8_hinh3bc.png',
            caption: 'Hình 3b & 3c: Điện áp nguồn u(t) và lưới trống',
            isAnswerFigure: false,
          },
          {
            filename: 'q8_da_vp1.png',
            caption: 'Đáp án chính thức Phần 3 Bài 3a: Dạng sóng điện áp tải u_z',
            isAnswerFigure: true,
          },
          {
            filename: 'q8_da_ithy1_vp2.png',
            caption: 'Đáp án chính thức Phần 3 Bài 3b: Dòng điện qua T1 và điện áp trên T1',
            isAnswerFigure: true,
          },
        ],
        notes: 'Nội dung AC–AC điều khiển pha thuộc phần ngoài đề cương kỳ này.',
      },
    ],
  },
  {
    id: 'hk162-cq',
    semester: 'HK2 / 2016–2017 (HK162) – Chính quy',
    shortCode: 'HK162 CQ',
    examDate: '25/05/2017',
    durationMinutes: 120,
    hasOfficialKey: true,
    sourceFiles: ['162_EE2021_CSĐTCS_CK.pdf', '162_EE2021_CSĐTCS_CK (ĐA).pdf'],
    headerNotes: [
      'ĐỀ KIỂM TRA CUỐI KỲ MÔN CƠ SỞ ĐIỆN TỬ CÔNG SUẤT — CSĐTCS – 25/05/2017 (THỜI GIAN: 120 phút, đề thi gồm 6 trang).',
      'Sinh viên vẽ hình trực tiếp vào đề thi (các câu hỏi in đậm) & trình bày lời giải cho các câu còn lại trong giấy thi. Sinh viên cần nộp bài làm trong giấy thi + đính kèm đề thi đã trình bày các câu vẽ hình. Sinh viên KHÔNG được sử dụng tài liệu và cán bộ coi thi không giải thích gì thêm.',
      'Tổng 10,0 điểm (7 câu): phần trong đề cương kỳ này (DC–DC & DC–AC) chiếm 8,0/10 điểm (Câu 3, 4, 5, 6, 7); phần AC–AC điều khiển pha (Câu 1, 2 = 2,0đ) thuộc phần giảm tải / ngoài đề cương kỳ này.',
    ],
    questions: [
      {
        id: 'hk162-cq-q1',
        numberLabel: 'Câu 1',
        points: 1.0,
        chapterTag: 'AC-AC',
        inCurrentSyllabus: false,
        topicTag: 'Biến đổi điện áp xoay chiều 1 pha (Tải thuần trở R & Fourier)',
        prompt:
          'Cho bộ biến đổi điện áp xoay chiều một pha (Hình 1a), nguồn áp xoay chiều có phương trình $u(\\omega t) = \\sqrt{2}U\\sin(\\omega t)\\text{ [V]}$. Tải thuần trở $R$. Mạch sử dụng phương pháp điều khiển pha với góc điều khiển bộ biến đổi là $\\alpha\\text{ [rad]}$.',
        subQuestions: [
          {
            label: '1.1',
            points: 0.5,
            prompt: 'Vẽ giản đồ áp trên tải $u_z$ trên hình 1b khi $\\alpha = \\frac{4\\pi}{5}\\text{ [rad]}$ (0.5đ)',
            answer:
              'Với $\\alpha = 4\\pi/5\\text{ rad}$ ($t_\\alpha = 0{,}008\\text{ s}$ khi $f = 50\\text{ Hz}$), tải nhận áp $u_z = u$ trong các khoảng $[4\\pi/5,\\ \\pi]$ ($0{,}008\\text{ s} \\rightarrow 0{,}01\\text{ s}$) và $[9\\pi/5,\\ 2\\pi]$ ($0{,}018\\text{ s} \\rightarrow 0{,}02\\text{ s}$); các khoảng còn lại $u_z = 0$ (xem hình đáp án `q1_da_hinh1.png`).',
          },
          {
            label: '1.2',
            points: 0.5,
            prompt:
              'Sử dụng phân tích Fourier để dẫn giải công thức xác định biên độ hài cơ bản của áp tải ($U_{1m}$) theo $U$ và $\\alpha$. Áp dụng công thức tìm được để tính giá trị $U_{1m}$ khi: $U = 220\\text{ V}$, $f = 50\\text{ Hz}$, $\\alpha = \\frac{4\\pi}{5}\\text{ rad}$. (0.5đ)',
            answer:
              '• **Các hệ số Fourier:** Do tính đối xứng nửa chu kỳ nên $a_0 = 0$:\n$$a_1 = \\frac{1}{\\pi}\\left(\\int_{\\alpha}^{\\pi} \\sqrt{2}U\\sin(x)\\cos(x)\\,dx + \\int_{\\pi+\\alpha}^{2\\pi} \\sqrt{2}U\\sin(x)\\cos(x)\\,dx\\right) = -\\frac{\\sqrt{2}U}{\\pi}\\sin^2(\\alpha) = \\frac{\\sqrt{2}U}{2\\pi}(\\cos(2\\alpha) - 1)$$\n$$b_1 = \\frac{1}{\\pi}\\left(\\int_{\\alpha}^{\\pi} \\sqrt{2}U\\sin^2(x)\\,dx + \\int_{\\pi+\\alpha}^{2\\pi} \\sqrt{2}U\\sin^2(x)\\,dx\\right) = \\frac{\\sqrt{2}U}{\\pi}\\left(\\pi - \\alpha + \\frac{\\sin(2\\alpha)}{2}\\right)$$\n• **Biên độ hài cơ bản áp tải $U_{1m}$:**\n$$U_{1m} = \\sqrt{a_1^2 + b_1^2} = \\frac{\\sqrt{2}U}{\\pi}\\sqrt{\\sin^4(\\alpha) + (\\pi - \\alpha + \\sin\\alpha\\cos\\alpha)^2}$$\n• **Áp dụng** khi $U = 220\\text{ V}$, $f = 50\\text{ Hz}$, $\\alpha = 4\\pi/5\\text{ rad}$:\n$$a_1 \\approx -34{,}22\\text{ V},\\quad b_1 \\approx 15{,}13\\text{ V} \\Rightarrow U_{1m} \\approx 37{,}41\\text{ V}$$',
          },
        ],
        figures: [
          {
            filename: 'q1_hinh1.png',
            caption: 'Hình 1: (a) Bộ biến đổi AC–AC 1 pha tải R; (b) Đồ thị điện áp nguồn u(t)',
            isAnswerFigure: false,
          },
          {
            filename: 'q1_da_hinh1.png',
            caption: 'Đáp án chính thức Hình 1b: Giản đồ áp tải u_z với α = 4π/5',
            isAnswerFigure: true,
          },
        ],
        notes: 'Nội dung AC–AC điều khiển pha thuộc phần ngoài đề cương kỳ này.',
      },
      {
        id: 'hk162-cq-q2',
        numberLabel: 'Câu 2',
        points: 1.0,
        chapterTag: 'AC-AC',
        inCurrentSyllabus: false,
        topicTag: 'Biến đổi điện áp xoay chiều 1 pha (Tải thuần cảm L)',
        prompt:
          'Cho bộ biến đổi điện áp xoay chiều một pha (hình 2a), nguồn áp xoay chiều có phương trình $u(\\omega t) = \\sqrt{2}U\\sin(\\omega t)\\text{ [V]}$. Tải thuần cảm $L\\text{ [H]}$. Mạch sử dụng phương pháp điều khiển pha với góc điều khiển là $\\alpha$ với $\\alpha > \\pi/2\\text{ [rad]}$. Xét mạch ở chế độ xác lập.',
        subQuestions: [
          {
            label: '2.1',
            points: 0.5,
            prompt:
              'Dẫn giải công thức xác định dòng tải tức thời $i_z(\\omega t)$ theo các thông số đã cho như trên. Tính giá trị cực đại của dòng tải $I_z$ khi $U = 220\\text{ V}$, $f = 50\\text{ Hz}$, $L = 0{,}1\\text{ H}$, $\\alpha = \\frac{3\\pi}{5}\\text{ rad}$ (0.5đ)',
            answer:
              '• **Công thức dòng tải tức thời:** Xét chu kỳ $[\\alpha \\ldots 2\\pi + \\alpha]$, khi khóa Thyristor đóng ta có $L\\frac{di_z}{dt} = \\sqrt{2}U\\sin(\\omega t)$, khi khóa ngắt $i_z = 0$ (xem dạng dòng minh họa `q2_da_iz.png`). Suy ra:\n$$i_z(\\omega t) = \\begin{cases} \\dfrac{\\sqrt{2}U}{\\omega L}\\left(\\cos(\\alpha) - \\cos(\\omega t)\\right), & \\alpha \\le \\omega t \\le 2\\pi - \\alpha \\\\ \\dfrac{\\sqrt{2}U}{\\omega L}\\left(-\\cos(\\alpha) - \\cos(\\omega t)\\right), & \\pi + \\alpha \\le \\omega t \\le 3\\pi - \\alpha \\\\ 0, & 2\\pi - \\alpha \\le \\omega t \\le \\pi + \\alpha;\\ 3\\pi - \\alpha \\le \\omega t \\le 2\\pi + \\alpha \\end{cases}$$\n\n• **Dòng tải cực đại:** Đạt được tại $\\omega t = (2k + 1)\\pi$ ($k = 0, 1, 2,\\ldots$):\n$$I_{zm} = \\frac{\\sqrt{2}U}{\\omega L}(\\cos(\\alpha) + 1) = \\frac{\\sqrt{2}\\cdot 220}{2\\pi\\cdot 50\\cdot 0{,}1}\\left(\\cos\\left(\\frac{3\\pi}{5}\\right) + 1\\right) \\approx 6{,}84\\text{ A}$$',
          },
          {
            label: '2.2',
            points: 0.5,
            prompt: 'Vẽ giản đồ áp trên linh kiện $V_1$ ($u_{V1}$) lên hình 2b tương ứng với góc kích cho trong câu 2.1. (0.5đ)',
            answer:
              'Với $\\alpha = 3\\pi/5$, hai van dẫn trong $[3\\pi/5, 7\\pi/5]$ và $[8\\pi/5, 12\\pi/5]$ nên $u_{V1} = 0$ trong các khoảng này; khi cả hai van ngắt ($[0, 3\\pi/5]$, $[7\\pi/5, 8\\pi/5]$ và tương ứng ở bán kỳ tiếp), áp trên van bằng áp nguồn $u_{V1} = u$ (xem hình đáp án `q2_da_uv1.png`, lưu ý trên hình ĐA gốc ghi nhầm nhãn mốc $2\\pi/5$ thay cho $3\\pi/5$, còn phần vạch bước nhảy tại $0{,}006\\text{ s} = 3\\pi/5$ là đúng).',
          },
        ],
        figures: [
          {
            filename: 'q2_hinh2.png',
            caption: 'Hình 2: (a) Bộ biến đổi AC–AC 1 pha tải L; (b) Đồ thị điện áp nguồn u(t)',
            isAnswerFigure: false,
          },
          {
            filename: 'q2_da_iz.png',
            caption: 'Đáp án chính thức Câu 2.1: Dạng dòng tải i_z(ωt) ở chế độ xác lập (α > π/2)',
            isAnswerFigure: true,
          },
          {
            filename: 'q2_da_uv1.png',
            caption: 'Đáp án chính thức Hình 2b: Giản đồ áp trên linh kiện V1 (u_V1)',
            isAnswerFigure: true,
          },
        ],
        notes: 'Nội dung AC–AC điều khiển pha thuộc phần ngoài đề cương kỳ này.',
      },
      {
        id: 'hk162-cq-q3',
        numberLabel: 'Câu 3',
        points: 1.0,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ nguồn đóng ngắt Boost (CCM, thiết kế & giản đồ S, D)',
        prompt:
          'Thiết kế bộ biến đổi DC/DC dạng Boost (Hình 3a). Nguồn áp một chiều ngõ vào có giá trị không đổi $U_d = 24\\text{ V}$. Bộ biến đổi cấp nguồn cho tải $R = 10\\,\\Omega$. Điện áp ngõ ra yêu cầu có giá trị trung bình $U_o = 48\\text{ V}$. Mạch được thiết kế sao cho dòng qua cuộn kháng liên tục và độ nhấp nhô áp trên tải $\\Delta U_o / U_o \\le 1\\%$. Gọi $D$ là tỷ số đóng ($D = t_{\\text{on}}/T_s$) và $f_s = 1/T_s = 20\\text{ kHz}$ là tần số làm việc (đóng cắt) của khoá MOSFET.',
        subQuestions: [
          {
            label: '3.1',
            points: 0.5,
            prompt:
              'Thiết lập các công thức xác định mối liên quan giữa điều kiện thiết kế yêu cầu gồm: $i_{L\\min}$ và $\\Delta U_o / U_o$ với các biến $L, C$ và các thông số khác như $R, f_s, D, U_d$. (0.5đ)',
            answer:
              '• **a) Mối quan hệ $i_{L\\min}$ với các thông số:**\n  - Khi khóa $S$ đóng: $\\frac{di_L}{dt} = \\frac{U_d}{L} \\Rightarrow \\Delta i_{L(\\text{ON})} = \\frac{U_d D T}{L}$ (1)\n  - Khi khóa $S$ ngắt: $\\frac{di_L}{dt} = \\frac{U_d - U_o}{L} \\Rightarrow \\Delta i_{L(\\text{OFF})} = \\frac{(U_d - U_o)(1 - D)T}{L}$ (2)\n  - Cân bằng xác lập $\\Delta i_{L(\\text{ON})} + \\Delta i_{L(\\text{OFF})} = 0 \\Rightarrow U_o = \\frac{U_d}{1 - D}$. Thay $U_d = 24\\text{ V}, U_o = 48\\text{ V} \\Rightarrow D = 0{,}5$.\n  - Cân bằng công suất $P_{\\text{in}} = P_o$: $U_d I_L = \\frac{U_o^2}{R} = \\frac{U_d^2}{(1 - D)^2 R} \\Rightarrow I_L = \\frac{U_d}{(1 - D)^2 R}$ (3).\n  - Từ đó:\n$$i_{L\\min} = I_L - \\frac{\\Delta i_{L(\\text{ON})}}{2} = \\frac{U_d}{(1 - D)^2 R} - \\frac{U_d D}{2 L f_s}$$\nThay số ($D = 0{,}5$, $R = 10\\,\\Omega$, $f_s = 20\\text{ kHz}$):\n$$i_{L\\min} = 9{,}6 - \\frac{0{,}3\\times 10^{-3}}{L}\\quad(\\text{điều kiện }i_{L\\min}\\ge 0 \\Rightarrow L_{\\min} = 31{,}25\\,\\mu\\text{H})$$\n\n• **b) Mối quan hệ $\\Delta U_o / U_o$ với các thông số:**\n$$\\Delta Q = C\\Delta U_o = I_o D T_s = \\frac{U_o}{R}D T_s \\Rightarrow \\frac{\\Delta U_o}{U_o} = \\frac{D}{R C f_s}$$\nThay số:\n$$\\frac{\\Delta U_o}{U_o} = \\frac{0{,}5}{10\\cdot 20\\times 10^3\\cdot C} = \\frac{2{,}5\\times 10^{-6}}{C} \\le 0{,}01 \\Rightarrow C_{\\min} = 250\\,\\mu\\text{F}$$',
          },
          {
            label: '3.2',
            points: 0.5,
            prompt:
              'Biết giản đồ xung kích MOSFET $S$ như hình 3b và dòng $i_L$ qua cuộn $L$ như hình 3c. **Hãy vẽ giản đồ áp và dòng của MOSFET ($u_S, i_S$) và Diode ($i_D, u_D$) trên hình 3d và 3e.** (0.5đ)',
            answer:
              '• **Khi MOSFET $S$ ON ($0 \\le t < t_{\\text{on}}$):** $u_S = 0$, $i_S = i_L$ (tăng tuyến tính); Diode $D$ khóa ngược nên $i_D = 0$, $u_D = -U_o$.\n• **Khi MOSFET $S$ OFF ($t_{\\text{on}} \\le t < T_s$):** $i_S = 0$, $u_S = U_o$; Diode $D$ dẫn nên $u_D = 0$, $i_D = i_L$ (giảm tuyến tính).\n(Xem chi tiết trên hình đáp án `q3_da_hinh3.png`.)',
          },
        ],
        figures: [
          {
            filename: 'q3_hinh3.png',
            caption: 'Hình 3: (a) Sơ đồ Boost; (b,c) Xung kích S và dòng i_L; (d,e) Lưới vẽ u_S, i_S, u_D, i_D',
            isAnswerFigure: false,
          },
          {
            filename: 'q3_da_hinh3.png',
            caption: 'Đáp án chính thức Hình 3(d,e): Giản đồ áp và dòng của MOSFET S và Diode D',
            isAnswerFigure: true,
          },
        ],
      },
      {
        id: 'hk162-cq-q4',
        numberLabel: 'Câu 4',
        points: 2.5,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ biến đổi DC–DC 2Q kiểu đảo dòng (Tải L–E & độ dợn sóng dòng)',
        prompt:
          'Xét bộ biến đổi một chiều kiểu đảo dòng như hình 4a. Xung kích các transistor $T_1$ và $T_4$ có dạng như hình 4b. Nguồn áp một chiều ngõ vào có giá trị không đổi $U_d = 200\\text{ V}$. Tải của bộ biến đổi là động cơ một chiều có mạch tương đương là sức điện động một chiều $E$, điện cảm $L = 0{,}1\\text{ H}$ như trên hình 4a (điện trở động cơ xem như không đáng kể). Gọi $D$ là tỷ số đóng ($D = T_1 / T_s$) và $f_s = 1 / T_s$ tần số đóng cắt của các transistor. Mạch hoạt động ở chế độ xác lập.',
        subQuestions: [
          {
            label: '4.1',
            points: 0.5,
            prompt: 'Tìm quan hệ giữa $E$ với $U_d$ và $D$? (0.5đ).',
            answer:
              'Viết biểu thức cho trị trung bình điện áp ngõ ra bộ biến đổi $U_t$:\n$$U_t = D U_d = E + R I_t = E\\quad(\\text{do điện trở động cơ }R\\approx 0)$$\nVậy: **$E = D U_d$**.',
          },
          {
            label: '4.2',
            points: 0.5,
            prompt: '**Vẽ trên hình 4c dạng sóng điện áp trên tải $u_t$, và trên hình 4d dạng sóng điện áp trên điện cảm $u_L$, lưu ý ghi rõ các giá trị điện áp (ví dụ: $0, U_d, \\ldots$)** (0.5đ).',
            answer:
              '• **Trên hình 4c ($u_t$):** Khi $S_1$ ON ($0 \\le t < T_1$) thì $u_t = U_d$; khi $S_1$ OFF, $S_4$ ($S_2$) ON ($T_1 \\le t < T_s$) thì $u_t = 0$.\n• **Trên hình 4d ($u_L = u_t - E$):** Khi $0 \\le t < T_1$ thì $u_L = U_d - E$; khi $T_1 \\le t < T_s$ thì $u_L = -E$.\n(Xem hình đáp án `q4_da_hinh4.png`.)',
          },
          {
            label: '4.3',
            points: 1.0,
            prompt:
              'Gọi $I_{t\\max}$ và $I_{t\\min}$ lần lượt là giá trị lớn nhất và nhỏ nhất của dòng tải $i_t$ trong một chu kỳ đóng cắt, và $\\Delta i_t = I_{t\\max} - I_{t\\min}$ là độ dợn sóng (nhấp nhô) dòng tải. Tìm công thức biểu diễn $\\Delta i_t$ theo các thông số của mạch là $U_d, D, L$ và $f_s$ (0.5đ). Khi $D$ thay đổi trong khoảng $[0, 1]$, chứng minh rằng $\\Delta i_t$ đạt giá trị lớn nhất là $\\Delta i_{t,\\max}$ tại $D = 0{,}5$, và tìm biểu thức của $\\Delta i_{t,\\max}$ (0.5đ).',
            answer:
              '• **Tìm công thức biểu diễn $\\Delta i_t$ (0.5đ):**\nTrong khoảng thời gian $T_1 = D T_s$, $L\\frac{di_t}{dt} = U_d - E$. Do đó:\n$$\\Delta i_t = I_{t\\max} - I_{t\\min} = \\frac{U_d - E}{L}T_1 = \\frac{U_d - D U_d}{L}D T_s = \\frac{D(1 - D)U_d}{L f_s}$$\n\n• **Chứng minh $\\Delta i_t$ đạt cực đại tại $D = 0{,}5$ và tìm $\\Delta i_{t,\\max}$ (0.5đ):**\nXét hàm $f(D) = \\Delta i_t = \\frac{U_d}{L f_s}D(1 - D)$ trên $[0, 1]$. Lấy đạo hàm theo $D$:\n$$\\frac{d(\\Delta i_t)}{dD} = \\frac{U_d}{L f_s}(1 - 2D) = 0 \\Leftrightarrow D = 0{,}5$$\n(Với $d^2(\\Delta i_t)/dD^2 = -2U_d/(Lf_s) < 0$ nên đạt cực đại tại $D = 0{,}5$.)\nThay $D = 0{,}5$ thu được:\n$$\\Delta i_{t,\\max} = \\frac{0{,}25\\,U_d}{L f_s} = \\frac{U_d}{4 L f_s}$$',
          },
          {
            label: '4.4',
            points: 0.5,
            prompt: 'Áp dụng kết quả ở 4.3, tính tần số đóng cắt tối thiểu của mạch để độ dợn sóng dòng tải không vượt quá $1\\text{ A}$ khi tỉ số đóng $D$ thay đổi. (0.5đ).',
            answer:
              'Để độ dợn sóng dòng tải luôn thỏa $\\Delta i_t \\le \\Delta i_{t,\\max} \\le 1\\text{ A}$ với mọi $D \\in [0, 1]$:\n$$\\frac{U_d}{4 L f_s} \\le 1 \\Rightarrow f_s \\ge \\frac{U_d}{4 \\cdot L \\cdot 1} = \\frac{200}{4 \\cdot 0{,}1 \\cdot 1} = 500\\text{ Hz}$$\nVậy tần số đóng cắt tối thiểu là **$f_{s,\\min} = 500\\text{ Hz}$**.',
          },
        ],
        figures: [
          {
            filename: 'q4_hinh4.png',
            caption: 'Hình 4: (a) Bộ biến đổi DC–DC 2Q đảo dòng; (b) Xung kích S1, S2; (c,d) Lưới vẽ u_t và u_L',
            isAnswerFigure: false,
          },
          {
            filename: 'q4_da_hinh4.png',
            caption: 'Đáp án chính thức Hình 4: Sơ đồ (S1, S4) và dạng sóng u_t, u_L',
            isAnswerFigure: true,
          },
        ],
        notes: 'Đề thi in "transistor T1 và T4" trong khi Hình 4a của đề lại đánh nhãn T1, T2 và Hình 4b đánh nhãn S1, S2 (đáp án sửa nhãn hình thành S1, S4 nhất quán với lời văn).',
      },
      {
        id: 'hk162-cq-q5',
        numberLabel: 'Câu 5',
        points: 2.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp cầu 1 pha điều chế khử hài (Notch PWM)',
        prompt:
          'Cho bộ nghịch lưu áp cầu 1 pha – hình 5a. Nguồn DC không đổi $U_d = 500\\text{ V}$. Áp tải $u_t$ và dòng tải $i_t$ có đồ thị được mô tả trong một chu kỳ $2\\pi$ (chu kỳ $T = 20\\text{ ms}$) như sau:\n$$u_t = \\begin{cases} U_d & \\text{trong phạm vi } (0, \\alpha_1);\\ (\\alpha_2, \\pi - \\alpha_2);\\ (\\pi - \\alpha_1, \\pi) \\\\ -U_d & \\text{trong phạm vi } (\\pi, \\pi + \\alpha_1);\\ (\\pi + \\alpha_2, 2\\pi - \\alpha_2);\\ (2\\pi - \\alpha_1, 2\\pi) \\\\ 0 & \\text{trong phạm vi khác} \\end{cases}$$\n$$i_t = \\begin{cases} +I_d & \\text{trong phạm vi } (0; \\pi) \\\\ -I_d & \\text{trong phạm vi } (\\pi; 2\\pi) \\end{cases}$$\nCho biết $I_d = 10\\text{ A}$ và $0 < \\alpha_1 \\le \\alpha_2 < \\pi/2$.',
        subQuestions: [
          {
            label: '5.1',
            points: 0.5,
            prompt: '**Vẽ đồ thị áp tải và dòng tải trong chu kỳ $T$ vào hình 5b** (0.5đ)',
            answer:
              'Vẽ dạng sóng $u_t$ gồm các xung dương $+500\\text{ V}$ trên $(0, \\alpha_1), (\\alpha_2, \\pi-\\alpha_2), (\\pi-\\alpha_1, \\pi)$ (bằng $0$ tại hai khe $(\\alpha_1, \\alpha_2)$ và $(\\pi-\\alpha_2, \\pi-\\alpha_1)$) và đối xứng âm $-500\\text{ V}$ trên $(\\pi, 2\\pi)$; dòng tải $i_t = +10\\text{ A}$ trên $(0, \\pi)$ và $-10\\text{ A}$ trên $(\\pi, 2\\pi)$ (xem hình đáp án `q5_da_5b.png`).',
          },
          {
            label: '5.2',
            points: 0.5,
            prompt:
              '**Vẽ xung kích cho các khóa $S_1, S_2, S_3, S_4$ để tạo nên dạng áp tải trên vào hình 5c.** Cho biết: khi dòng tải $i_t > 0$, chỉ có các khóa $S_1, S_4$ chuyển mạch và khi $i_t < 0$ chỉ có các khóa $S_3, S_2$ chuyển mạch. (0.5đ)',
            answer:
              '• **Khi $i_t > 0$ ($0 < \\omega t < \\pi$):** Giữ $S_2$ ON liên tục, $S_3$ OFF liên tục; $S_1$ và $S_4$ đóng cắt bù nhau: $S_1 = 1, S_4 = 0$ khi $u_t = +U_d$, còn khi $u_t = 0$ thì $S_1 = 0, S_4 = 1$ (dòng chạy ngắn mạch qua $D_4$ và $S_2$).\n• **Khi $i_t < 0$ ($\\pi < \\omega t < 2\\pi$):** Giữ $S_4$ ON liên tục, $S_1$ OFF liên tục; $S_3$ và $S_2$ đóng cắt bù nhau: $S_3 = 1, S_2 = 0$ khi $u_t = -U_d$, còn khi $u_t = 0$ thì $S_3 = 0, S_2 = 1$ (xem hình đáp án `q5_da_5c.png`).',
          },
          {
            label: '5.3',
            points: 1.0,
            prompt:
              '**Vẽ đồ thị dòng điện nguồn $i_d$ vào hình 5d** (0.25đ). Tính công suất trung bình của nguồn $P_d\\text{ [kW]}$ theo $\\alpha_1, \\alpha_2$ (0.75đ)',
            answer:
              '• **Dạng sóng $i_d$ (0.25đ):** Dòng nguồn $i_d = +I_d = +10\\text{ A}$ trong các khoảng $u_t = +U_d$ (với $i_t > 0$) và $u_t = -U_d$ (với $i_t < 0$), tức trùng các khoảng có xung áp khác $0$, và $i_d = 0$ trong các khoảng $u_t = 0$ (xem hình đáp án `q5_da_5d.png`).\n\n• **Công suất trung bình nguồn $P_d$ (0.75đ):**\nTổng bề rộng các khoảng dẫn dòng $+I_d$ trong nửa chu kỳ $[0, \\pi]$ là:\n$$\\Delta\\theta = \\alpha_1 + [(\\pi - \\alpha_2) - \\alpha_2] + [\\pi - (\\pi - \\alpha_1)] = \\pi + 2\\alpha_1 - 2\\alpha_2$$\nTheo tính đối xứng hai nửa chu kỳ:\n$$P_d = U_d I_{d,\\text{avg}} = U_d \\cdot \\frac{2\\cdot I_d (\\pi + 2\\alpha_1 - 2\\alpha_2)}{2\\pi} = \\frac{U_d I_d (\\pi + 2\\alpha_1 - 2\\alpha_2)}{\\pi} = \\frac{500\\cdot 10(\\pi + 2\\alpha_1 - 2\\alpha_2)}{\\pi}\\text{ [W]} = \\frac{5(\\pi + 2\\alpha_1 - 2\\alpha_2)}{\\pi}\\text{ [kW]}$$\n*(Lưu ý đối chiếu tài liệu ĐA gốc tr. 10: File ĐA viết $P_d = \\frac{4 V_d \\cdot 10 (\\pi + \\alpha_1 - \\alpha_2)}{2\\pi} = \\frac{20 V_d(\\pi + \\alpha_1 - \\alpha_2)}{\\pi}$ bị dư hệ số $2$ và thiếu hệ số $2$ trước $(\\alpha_1 - \\alpha_2)$ — kiểm chứng nhanh với $\\alpha_1 = \\alpha_2$: $u_t$ thành sóng vuông toàn chu kỳ nên $P_d$ bắt buộc bằng $U_d I_d = 500\\cdot 10 = 5\\text{ kW}$, khớp đúng với công thức $\\frac{5(\\pi + 2\\alpha_1 - 2\\alpha_2)}{\\pi}\\text{ [kW]}$.)*',
          },
        ],
        figures: [
          {
            filename: 'q5_hinh5.png',
            caption: 'Hình 5: (a) Sơ đồ cầu 1 pha; (b,c,d) Lưới vẽ u_t, i_t, xung S1–S4 và dòng nguồn i_d',
            isAnswerFigure: false,
          },
          {
            filename: 'q5_da_5b.png',
            caption: 'Đáp án chính thức Hình 5b: Dạng sóng u_t, i_t và i_d minh họa',
            isAnswerFigure: true,
          },
          {
            filename: 'q5_da_5c.png',
            caption: 'Đáp án chính thức Hình 5c: Xung điều khiển S1–S4',
            isAnswerFigure: true,
          },
          {
            filename: 'q5_da_5d.png',
            caption: 'Đáp án chính thức Hình 5d: Đồ thị dòng điện nguồn i_d',
            isAnswerFigure: true,
          },
        ],
      },
      {
        id: 'hk162-cq-q6',
        numberLabel: 'Câu 6',
        points: 1.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp cầu 1 pha SinPWM (Lưỡng cực)',
        prompt:
          'Cho bộ nghịch lưu áp cầu 1 pha như hình 6a. Nguồn DC ngõ vào bộ nghịch lưu: $U_d = 500\\text{ V}$. Các khóa được điều khiển theo nguyên lý điều rộng xung sin (Sine PWM), với xung kích tạo ra bằng cách so sánh giữa sóng mang $u_{\\text{tri}}$ với sóng điều khiển $u_{\\text{đk}}$ như hình 6b. Ngoài ra: xung kích $S_1 = S_2$ và $S_3 = S_4$.',
        subQuestions: [
          {
            label: '6.1',
            points: 0.5,
            prompt: 'Với cùng trục thời gian, hãy **vẽ dạng xung kích cho các khóa vào hình 6c**. (0.5đ)',
            answer:
              'Điều chế Sine PWM lưỡng cực ($S_1 = S_2$, $S_3 = S_4$):\n- Khi $u_{\\text{đk}} > u_{\\text{tri}}$: $S_1, S_2$ ở mức cao (ON) và $S_3, S_4$ ở mức thấp (OFF).\n- Khi $u_{\\text{đk}} < u_{\\text{tri}}$: $S_1, S_2$ ở mức thấp (OFF) và $S_3, S_4$ ở mức cao (ON).\nXác định các điểm chuyển mạch bằng cách gióng thẳng đứng từ giao điểm của đường sin $u_{\\text{đk}}$ và sóng tam giác $u_{\\text{tri}}$ xuống trục $S_1, S_2$ và $S_3, S_4$.',
          },
          {
            label: '6.2',
            points: 0.5,
            prompt:
              'Biết tải có $R = 10\\,\\Omega$, $L = 0{,}1\\text{ H}$. Giả thiết tần số sóng mang khá lớn so với tần số sóng điều khiển, tỉ số điều chế biên độ: $m_a = \\frac{U_{dk}}{U_{tri}} = 0{,}6$, tần số sóng điều khiển $f = 50\\text{ Hz}$. Hãy tính trị hiệu dụng hài bậc 1 (hài cơ bản) $I_{t1}$ của dòng tải. (0.5đ)',
            answer:
              '• **Biên độ hài cơ bản áp tải:**\n$$U_{t(1)m} = m_a U_d = 0{,}6 \\times 500 = 300\\text{ V}$$\n• **Trị hiệu dụng áp hài cơ bản:**\n$$U_{t(1)\\text{rms}} = \\frac{300}{\\sqrt{2}} \\approx 212{,}13\\text{ V}$$\n• **Trở kháng hài cơ bản ($f = 50\\text{ Hz}$):**\n$$Z_1 = \\sqrt{R^2 + (2\\pi f L)^2} = \\sqrt{10^2 + (2\\pi\\cdot 50\\cdot 0{,}1)^2} \\approx 32{,}97\\,\\Omega\\quad (\\text{đáp án gốc làm tròn }33\\,\\Omega)$$\n• **Trị hiệu dụng dòng điện hài cơ bản:**\n$$I_{t1} = \\frac{212{,}13}{33} \\approx 6{,}4\\text{ A}\\quad (\\text{tính chính xác: }6{,}43\\text{ A})$$',
          },
        ],
        figures: [
          {
            filename: 'q6_hinh6.png',
            caption: 'Hình 6: (a) Sơ đồ cầu 1 pha; (b) Sóng mang u_tri và sóng điều khiển u_đk; (c) Trục vẽ xung S1,S2 và S3,S4',
            isAnswerFigure: false,
          },
        ],
      },
      {
        id: 'hk162-cq-q7',
        numberLabel: 'Câu 7',
        points: 1.5,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp 3 pha PWM sóng mang',
        prompt:
          'Cho bộ nghịch lưu áp 3 pha như hình 7a. Nguồn áp DC bằng $U_d = 500\\text{ V}$. Các khóa bán dẫn điều khiển đóng ngắt theo kiểu điều rộng xung (PWM) với sóng mang dạng tam giác, có biên độ thay đổi giữa $-1$ và $+1$ và chu kỳ $T_s = 100\\,\\mu\\text{s}$ như hình 7b. Giả thiết tải ba pha cân bằng và đấu Y. Cho áp điều khiển 3 pha lần lượt là $u_{dkA} = -0{,}25$; $u_{dkB} = 0{,}75$ và $u_{dkC} = -0{,}5$.',
        subQuestions: [
          {
            label: '7.1',
            points: 0.5,
            prompt:
              '**Vẽ áp điều khiển $u_{dkA}$, $u_{dkB}$ và $u_{dkC}$ với các giá trị cho ở trên vào hình 7b, và vẽ giản đồ xung kích tương ứng cho các khóa $S_1, S_3$ và $S_5$ trong chu kỳ $T_s$ vào hình 7c.** (0.5đ)',
            answer:
              'Trên chu kỳ $T_s$ (tam giác đi từ $+1$ xuống $-1$ tại $T_s/2$ rồi lên $+1$), ta kẻ ba đường nằm ngang $v_{dkB} = +0{,}75$, $v_{dkA} = -0{,}25$, $v_{dkC} = -0{,}5$. Khóa trên $S_k = 1$ (ON) khi $v_{dk} > u_{\\text{tri}}$ nên xung kích đối xứng quanh $T_s/2$ với bề rộng xung $S_3$ rộng nhất, rồi đến $S_1$, rồi đến $S_5$ hẹp nhất (xem hình đáp án `q7_da_hinh7.png`).',
          },
          {
            label: '7.2',
            points: 0.5,
            prompt: 'Vẽ đồ thị điện áp tải pha A, $u_{AN}$ trong chu kỳ $T_s$ vào hình 7d (0.5đ).',
            answer:
              'Sử dụng công thức $u_{AN} = \\frac{2S_1 - S_3 - S_5}{3}U_d$. Trong nửa đầu $[0, T_s/2]$, trạng thái $(S_1, S_3, S_5)$ lần lượt đi qua $(0,0,0) \\rightarrow (0,1,0) \\rightarrow (1,1,0) \\rightarrow (1,1,1)$ (và đối xứng ngược lại ở nửa sau), nên $u_{AN}$ nhận lần lượt các mức:\n$$0 \\rightarrow -\\frac{U_d}{3}\\ (-166{,}7\\text{ V}) \\rightarrow +\\frac{U_d}{3}\\ (+166{,}7\\text{ V}) \\rightarrow 0 \\rightarrow +\\frac{U_d}{3} \\rightarrow -\\frac{U_d}{3} \\rightarrow 0$$\n(Xem hình đáp án `q7_da_hinh7.png`.)',
          },
          {
            label: '7.3',
            points: 0.5,
            prompt: 'Tính trị trung bình điện áp $u_{AN}$ trong chu kỳ $T_s$ (0.5đ)',
            answer:
              'Điện áp cực pha trung bình so với cực âm $0$:\n$$U_{A0} = (v_{dkA} + 1)\\cdot\\frac{U_d}{2} = (-0{,}25 + 1)\\cdot\\frac{500}{2} = 187{,}5\\text{ V}$$\n$$U_{B0} = (v_{dkB} + 1)\\cdot\\frac{U_d}{2} = (0{,}75 + 1)\\cdot\\frac{500}{2} = 437{,}5\\text{ V}$$\n$$U_{C0} = (v_{dkC} + 1)\\cdot\\frac{U_d}{2} = (-0{,}5 + 1)\\cdot\\frac{500}{2} = 125\\text{ V}$$\nÁp trung bình trên pha tải A:\n$$U_{AN} = \\frac{2 U_{A0} - U_{B0} - U_{C0}}{3} = \\frac{2\\cdot 187{,}5 - 437{,}5 - 125}{3} = -62{,}5\\text{ V}$$\n*(Hoặc nhận xét $v_{dkA} + v_{dkB} + v_{dkC} = -0{,}25 + 0{,}75 - 0{,}5 = 0 \\Rightarrow U_{AN} = v_{dkA}\\cdot\\frac{U_d}{2} = -0{,}25\\cdot 250 = -62{,}5\\text{ V}$.)*',
          },
        ],
        figures: [
          {
            filename: 'q7_hinh7.png',
            caption: 'Hình 7: (a) Nghịch lưu áp 3 pha; (b) Sóng mang tam giác; (c, d) Trục vẽ xung S1, S3, S5 và u_AN',
            isAnswerFigure: false,
          },
          {
            filename: 'q7_da_hinh7.png',
            caption: 'Đáp án chính thức Hình 7(b–d): Đường điều khiển, xung kích S1, S3, S5 và áp tải pha u_AN',
            isAnswerFigure: true,
          },
        ],
      },
    ],
  },
  {
    id: 'hk171-cq',
    semester: 'HK1 / 2017–2018 (HK171) – Chính quy',
    shortCode: 'HK171 CQ',
    examDate: 'HK171 (2017–2018)',
    durationMinutes: 95,
    hasOfficialKey: false,
    sourceFiles: ['171_EE2021_CSĐTCS_CK.pdf'],
    headerNotes: [
      'ĐỀ THI CUỐI KÌ — MÔN HỌC: CƠ SỞ ĐIỆN TỬ CÔNG SUẤT — HK171 (THỜI GIAN LÀM BÀI: 95 PHÚT, ĐỀ THI CÓ 07 TRANG, SV LÀM TRỰC TIẾP VÀO ĐỀ, SINH VIÊN KHÔNG SỬ DỤNG TÀI LIỆU).',
      'Nguồn PDF gốc là bản scan đề thi có nét viết tay của sinh viên; toàn bộ đề bài dưới đây được số hóa nguyên văn từ chữ in gốc, phần lời giải được nhóm biên soạn tính toán và kiểm chứng độc lập bằng Python (`hasOfficialKey: false`).',
      'Tổng 10,0 điểm (7 câu): phần trong đề cương kỳ này (DC–DC & DC–AC) chiếm 7,0/10 điểm (Câu 1, 2, 5, 6, 7); phần AC–AC điều khiển pha (Câu 3, 4 = 3,0đ) thuộc phần ngoài đề cương kỳ này.',
    ],
    questions: [
      {
        id: 'hk171-cq-q1',
        numberLabel: 'Câu 1',
        points: 1.0,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ biến đổi DC–DC 2Q kiểu đảo dòng (Tải R–L–E)',
        prompt:
          'Xét bộ biến đổi điện áp một chiều kiểu đảo dòng như hình 1a. Cho biết nguồn $U = 120\\text{ V}$, tải có $R = 2\\,\\Omega$, $E = 60\\text{ V}$ và $L$. Xét mạch ở trạng thái xác lập.',
        subQuestions: [
          {
            label: '1.1',
            points: 0.5,
            prompt:
              'Giả thiết xung kích $S_1$ và $S_2$ có dạng như hình 1b. **Hãy vẽ dạng điện áp ngõ ra $u_d$ vào hình 1c (0.25đ)**, và tìm quan hệ giữa trị trung bình điện áp ngõ ra $U_d$ với điện áp nguồn $U$ và tỉ số điều chế $\\gamma = \\frac{T_1}{T}$ (0.25đ)',
            answer:
              '• **Dạng sóng $u_d$ (0.25đ):** Khi $S_1$ dẫn ($0 \\le t < T_1$) thì $u_d = U = 120\\text{ V}$; khi $S_1$ ngắt và $S_2$ kích ($T_1 \\le t < T$) thì $u_d = 0\\text{ V}$.\n• **Quan hệ trung bình (0.25đ):**\n$$U_d = \\frac{1}{T}\\int_0^T u_d\\,dt = \\frac{1}{T}\\int_0^{T_1} U\\,dt = \\frac{T_1}{T}U = \\gamma U$$',
          },
          {
            label: '1.2',
            points: 0.5,
            prompt: 'Hãy tính giá trị $\\gamma$ cần thiết để dòng tải trung bình $I_d = 10\\text{ A}$ (0.5đ)',
            answer:
              'Điện áp trung bình ngõ ra cần thiết:\n$$U_d = R I_d + E = 2\\cdot 10 + 60 = 80\\text{ V}$$\nTỉ số điều chế cần thiết:\n$$\\gamma = \\frac{U_d}{U} = \\frac{80}{120} = \\frac{2}{3} \\approx 0{,}667$$',
          },
        ],
        figures: [
          {
            filename: 'q1_hinh1a.png',
            caption: 'Hình 1a: Sơ đồ bộ biến đổi DC–DC 2Q kiểu đảo dòng',
            isAnswerFigure: false,
          },
          {
            filename: 'q1_hinh1bc.png',
            caption: 'Hình 1b–c (bản scan đề HK171): Xung kích S1, S2 và lưới vẽ u_d',
            isAnswerFigure: false,
          },
        ],
      },
      {
        id: 'hk171-cq-q2',
        numberLabel: 'Câu 2',
        points: 1.5,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ biến đổi DC–DC cầu H 4Q (Tải R–L–E)',
        prompt:
          'Xét bộ biến đổi điện áp một chiều như hình 2a. Cho biết nguồn $U = 150\\text{ V}$, tải $R + L + E$ với $R = 5\\,\\Omega$, $E = 80\\text{ V}$ và $L$.',
        subQuestions: [
          {
            label: '2.1',
            points: 0.25,
            prompt:
              'Giả thiết xung kích các khóa bán dẫn $S_1 \\rightarrow S_4$ có dạng như hình 2b. **Hãy vẽ dạng áp tải $u_d$ vào hình 2c (0.25đ)** và tìm quan hệ giữa trị trung bình điện áp ngõ ra $U_d$ với điện áp ngõ vào $U$ và tỉ số điều chế $\\gamma = \\frac{T_1}{T}$ (0.25đ).',
            answer:
              '• **Dạng sóng $u_d$:** $u_d = +U$ trong $[0, T_1]$ (khi $S_1, S_2$ kích) và $u_d = -U$ trong $[T_1, T]$ (khi $S_3, S_4$ kích).\n• **Trị trung bình $U_d$:**\n$$U_d = \\frac{1}{T}\\left(\\int_0^{T_1} U\\,dt + \\int_{T_1}^T (-U)\\,dt\\right) = \\left(2\\frac{T_1}{T} - 1\\right)U = (2\\gamma - 1)U$$',
          },
          {
            label: '2.2',
            points: 0.5,
            prompt:
              'Giả thiết dòng tải $i_d$ có dạng như hình 2d, và chiều dương của dòng điện này có chiều như trên hình 2a. **Hãy ghi chú trên hình 2e tên các linh kiện bán dẫn ở trạng thái dẫn (ON) trong từng khoảng thời gian tương ứng. (0.5đ)**',
            answer:
              'Từ trái sang phải qua 4 khoảng thời gian:\n1. Khoảng 1 ($0 \\le t < T_1$, $i_d < 0$): **$D_1, D_2$**\n2. Khoảng 2 ($0 \\le t < T_1$, $i_d > 0$): **$S_1, S_2$**\n3. Khoảng 3 ($T_1 \\le t < T$, $i_d > 0$): **$D_3, D_4$**\n4. Khoảng 4 ($T_1 \\le t < T$, $i_d < 0$): **$S_3, S_4$**',
          },
          {
            label: '2.3',
            points: 0.5,
            prompt: 'Tính tỉ số điều chế $\\gamma$ cần thiết nếu muốn dòng tải trung bình $I_d = -5\\text{ A}$ (0.5đ)',
            answer:
              'Điện áp trung bình cần thiết trên tải:\n$$U_d = R I_d + E = 5\\cdot(-5) + 80 = 55\\text{ V}$$\nTừ $U_d = (2\\gamma - 1)U$ suy ra:\n$$\\gamma = \\frac{1}{2}\\left(1 + \\frac{U_d}{U}\\right) = \\frac{1}{2}\\left(1 + \\frac{55}{150}\\right) = \\frac{41}{60} \\approx 0{,}683$$',
          },
        ],
        figures: [
          {
            filename: 'q2_hinh2a.png',
            caption: 'Hình 2a: Sơ đồ cầu H 4Q tải R–L–E',
            isAnswerFigure: false,
          },
          {
            filename: 'q2_hinh2bcde.png',
            caption: 'Hình 2b–e (bản scan đề HK171): Xung kích, u_d, i_d và khoảng dẫn linh kiện',
            isAnswerFigure: false,
          },
        ],
        notes: 'Tổng điểm in ở tiêu đề Câu 2 là 1,5đ (mục 2.1 có 2 ý 0,25đ + 0,25đ = 0,5đ).',
      },
      {
        id: 'hk171-cq-q3',
        numberLabel: 'Câu 3',
        points: 1.5,
        chapterTag: 'AC-AC',
        inCurrentSyllabus: false,
        topicTag: 'Biến đổi điện áp xoay chiều 1 pha (Tải thuần trở R)',
        prompt:
          'Cho bộ biến đổi điện áp xoay chiều một pha (Hình 3a), nguồn áp xoay chiều có phương trình $u = 10\\sqrt{2}\\sin(100\\pi t)\\text{ [V]}$. Tải thuần trở $R = 5\\,\\Omega$. Góc điều khiển (phương pháp điều khiển pha) bộ biến đổi là $\\alpha = \\pi/5\\text{ [rad]}$.',
        subQuestions: [
          {
            label: '3.1',
            points: 0.5,
            prompt: '**Vẽ giản đồ áp tải $u_z$ trên cơ sở đồ thị áp nguồn $u$ đã cho trên hình 3b (0.5đ)**',
            answer:
              'Với $\\alpha = \\pi/5\\text{ rad}$ ($t_\\alpha = \\frac{\\pi/5}{100\\pi} = 0{,}002\\text{ s}$), trong nửa chu kỳ dương $V_1$ dẫn từ $0{,}002\\text{ s}$ đến $0{,}01\\text{ s}$ ($u_z = u$); trong nửa chu kỳ âm $V_2$ dẫn từ $0{,}012\\text{ s}$ đến $0{,}02\\text{ s}$ ($u_z = u$); các khoảng $[0; 0{,}002\\text{ s}]$ và $[0{,}01; 0{,}012\\text{ s}]$ thì $u_z = 0$. *(Ghi chú: Đề gốc in $u = 10\\sqrt{2}\\sin(100\\pi t)\\text{ V}$ trong khi lưới Hình 3b dùng lại trục $\\pm 311\\text{ V}$ của mẫu $220\\text{ V}$.)*',
          },
          {
            label: '3.2',
            points: 0.5,
            prompt: 'Dẫn giải công thức liên quan giữa trị trung bình dòng qua linh kiện $i_{V1}$ và góc điều khiển $\\alpha$. (0.5đ)',
            answer:
              'Với $0 \\le \\alpha \\le \\pi$, linh kiện $V_1$ chỉ dẫn trong khoảng $[\\alpha, \\pi]$ với $i_{V1}(\\omega t) = \\frac{U_m\\sin(\\omega t)}{R}$ ($U_m = \\sqrt{2}U = 10\\sqrt{2}\\text{ V}$):\n$$I_{V1} = \\frac{1}{2\\pi}\\int_{\\alpha}^{\\pi} \\frac{U_m\\sin(x)}{R}\\,dx = \\frac{U_m}{2\\pi R}(1 + \\cos\\alpha) = \\frac{\\sqrt{2}U}{2\\pi R}(1 + \\cos\\alpha)$$\nThay $U = 10\\text{ V}$, $R = 5\\,\\Omega$, $\\alpha = \\pi/5$:\n$$I_{V1} = \\frac{10\\sqrt{2}}{2\\pi\\cdot 5}\\left(1 + \\cos\\frac{\\pi}{5}\\right) \\approx 0{,}814\\text{ A}$$',
          },
          {
            label: '3.3',
            points: 0.5,
            prompt: 'Tính trị hiệu dụng dòng điện qua linh kiện (0.5 đ)',
            answer:
              'Mỗi linh kiện ($V_1$ hoặc $V_2$) chỉ dẫn trong một nửa chu kỳ $[\\alpha, \\pi]$ trên toàn chu kỳ $2\\pi$:\n$$I_{V1,\\text{rms}} = \\sqrt{\\frac{1}{2\\pi}\\int_{\\alpha}^{\\pi} \\left(\\frac{\\sqrt{2}U\\sin x}{R}\\right)^2 dx} = \\frac{U}{R}\\sqrt{\\frac{1}{2}\\left(1 - \\frac{\\alpha}{\\pi} + \\frac{\\sin 2\\alpha}{2\\pi}\\right)}$$\nThay $U = 10\\text{ V}$, $R = 5\\,\\Omega$, $\\alpha = \\pi/5$:\n$$I_{V1,\\text{rms}} = \\frac{10}{5}\\sqrt{\\frac{1}{2}\\left(1 - \\frac{1}{5} + \\frac{\\sin(2\\pi/5)}{2\\pi}\\right)} \\approx 1{,}379\\text{ A}$$\n*(Lưu ý: Trị hiệu dụng dòng tải toàn chu kỳ là $I_{z,\\text{rms}} = \\sqrt{2}\\,I_{V1,\\text{rms}} \\approx 1{,}951\\text{ A}$; bài viết tay trên scan tính $I_{z,\\text{rms}}$ thay vì $I_{V1,\\text{rms}}$.)*',
          },
        ],
        figures: [
          {
            filename: 'q3_hinh3a.png',
            caption: 'Hình 3a: Sơ đồ bộ biến đổi AC–AC 1 pha tải R',
            isAnswerFigure: false,
          },
          {
            filename: 'q3_hinh3b.png',
            caption: 'Hình 3b (bản scan đề HK171): Đồ thị điện áp nguồn u(t)',
            isAnswerFigure: false,
          },
        ],
        notes: 'Nội dung AC–AC điều khiển pha thuộc phần ngoài đề cương kỳ này.',
      },
      {
        id: 'hk171-cq-q4',
        numberLabel: 'Câu 4',
        points: 1.5,
        chapterTag: 'AC-AC',
        inCurrentSyllabus: false,
        topicTag: 'Biến đổi điện áp xoay chiều 1 pha (Tải thuần cảm L)',
        prompt:
          'Cho bộ biến đổi điện áp xoay chiều một pha (hình 4a), nguồn áp xoay chiều có phương trình $u = 220\\sqrt{2}\\sin(100\\pi t)\\text{, [V]}$. Tải thuần cảm $L = 0{,}05\\text{ H}$.',
        subQuestions: [
          {
            label: '4.1',
            points: 0.5,
            prompt: 'Vẽ giản đồ áp tải $u_z$ lên hình 4b biết $\\alpha = 6\\pi/5$. (0.5đ)',
            answer:
              'Đề gốc in nguyên văn $\\alpha = 6\\pi/5$. Lưu ý về mặt vật lý, góc kích thyristor trên nửa chu kỳ phải nằm trong $[0, \\pi]$ (vì tại $\\omega t > \\pi$ áp nguồn âm nên $V_1$ phân cực nghịch; $\\alpha = 6\\pi/5$ thường là lỗi đánh máy từ $3\\pi/5$ hoặc $4\\pi/5$). Với góc $\\alpha \\in (\\pi/2, \\pi)$, dòng tải gián đoạn nên $u_z = u$ trong các khoảng van dẫn $[\\alpha, 2\\pi - \\alpha]$ và $[\\pi + \\alpha, 3\\pi - \\alpha]$, và $u_z = 0$ trong các khoảng van khóa.',
          },
          {
            label: '4.2',
            points: 0.5,
            prompt: 'Dẫn giải công thức xác định trị hiệu dụng áp trên tải $L$ ($u_z$) và góc điều khiển $\\alpha$. (0.5đ)',
            answer:
              '• Nếu $0 \\le \\alpha \\le \\pi/2$: dòng tải liên tục, $u_z = u$ toàn chu kỳ nên $U_z = U = 220\\text{ V}$.\n• Nếu $\\pi/2 \\le \\alpha \\le \\pi$: dòng tải gián đoạn, hai khoảng có áp đối xứng là $[\\alpha, 2\\pi - \\alpha]$ và $[\\pi + \\alpha, 3\\pi - \\alpha]$:\n$$U_z = \\sqrt{\\frac{2}{2\\pi}\\int_{\\alpha}^{2\\pi - \\alpha} \\left(\\sqrt{2}U\\sin x\\right)^2 dx} = U\\sqrt{2\\left(1 - \\frac{\\alpha}{\\pi} + \\frac{\\sin 2\\alpha}{2\\pi}\\right)}$$',
          },
          {
            label: '4.3',
            points: 0.5,
            prompt: 'Tính trị hiệu dụng dòng điện qua linh kiện (0.5 đ)',
            answer:
              'Với $\\pi/2 \\le \\alpha \\le \\pi$, dòng qua $V_1$ trong một chu kỳ $2\\pi$ chỉ tồn tại trên $[\\alpha, 2\\pi - \\alpha]$:\n$$i_{V1}(\\omega t) = \\frac{\\sqrt{2}U}{\\omega L}(\\cos\\alpha - \\cos\\omega t)$$\nTrị hiệu dụng dòng điện qua một linh kiện ($V_1$ hoặc $V_2$):\n$$I_{V1,\\text{rms}} = \\sqrt{\\frac{1}{2\\pi}\\int_{\\alpha}^{2\\pi - \\alpha} \\left[\\frac{\\sqrt{2}U}{\\omega L}(\\cos\\alpha - \\cos x)\\right]^2 dx} = \\frac{U}{\\omega L}\\sqrt{\\left(1 - \\frac{\\alpha}{\\pi}\\right)(1 + 2\\cos^2\\alpha) + \\frac{3\\sin 2\\alpha}{2\\pi}}$$\n*(Còn trị hiệu dụng dòng tải tổng $I_{z,\\text{rms}} = \\sqrt{2}\\,I_{V1,\\text{rms}}$ như công thức viết tay trên đề scan.)*',
          },
        ],
        figures: [
          {
            filename: 'q4_hinh4a.png',
            caption: 'Hình 4a: Sơ đồ bộ biến đổi AC–AC 1 pha tải thuần cảm L',
            isAnswerFigure: false,
          },
          {
            filename: 'q4_hinh4b.png',
            caption: 'Hình 4b (bản scan đề HK171): Đồ thị điện áp nguồn u(t)',
            isAnswerFigure: false,
          },
        ],
        notes: 'Nội dung AC–AC điều khiển pha thuộc phần ngoài đề cương kỳ này.',
      },
      {
        id: 'hk171-cq-q5',
        numberLabel: 'Câu 5',
        points: 1.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp cầu 1 pha (Xung kích & dòng transistor)',
        prompt:
          'Cho bộ nghịch lưu áp cầu 1 pha có dạng như hình 5a với quá trình điện áp và dòng điện tải như hình 5b. Linh kiện theo qui ước có chiều dẫn điện dương. Khóa $S$ gồm một Transistor $T$ mắc đối song với Diode $D$. Vẽ theo thời gian theo cùng tỉ lệ các đồ thị sau đây:',
        subQuestions: [
          {
            label: '5.1',
            points: 0.5,
            prompt: 'Đồ thị xung kích các khóa $S_1, S_2, S_3, S_4$ trên hình 5c). (0.5đ)',
            answer:
              '• Khi $V_t > 0$ ($+V_d$): kích $S_1, S_2$ ON và $S_3, S_4$ OFF.\n• Khi $V_t < 0$ ($-V_d$): kích $S_1, S_2$ OFF và $S_3, S_4$ ON.',
          },
          {
            label: '5.2',
            points: 0.5,
            prompt: 'Đồ thị dòng điện qua Transistor $T_2$ (vẽ tô đậm) trên cùng đồ thị hình 5b). (0.5đ)',
            answer:
              'Transistor $T_2$ thuộc cặp $(S_1, S_2)$, chỉ dẫn khi đồng thời $S_1, S_2$ được kích ON ($V_t = +V_d$) và dòng tải $i_t > 0$ (đi vào collector $T_2$). Do đó $i_{T2} = i_t$ trong các khoảng $V_t > 0$ và $i_t > 0$, và $i_{T2} = 0$ trong các khoảng còn lại (kể cả lúc $V_t > 0$ nhưng $i_t < 0$ thì diode $D_1, D_2$ dẫn hồi tiếp).',
          },
        ],
        figures: [
          {
            filename: 'q5_hinh5a.png',
            caption: 'Hình 5a: Sơ đồ mạch nghịch lưu áp cầu 1 pha',
            isAnswerFigure: false,
          },
          {
            filename: 'q5_hinh5bc.png',
            caption: 'Hình 5b–c (bản scan đề HK171): Dạng sóng V_t, i_t và trục xung kích S1–S4',
            isAnswerFigure: false,
          },
        ],
      },
      {
        id: 'hk171-cq-q6',
        numberLabel: 'Câu 6',
        points: 1.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp cầu 1 pha SinPWM (Unipolar & Bipolar)',
        prompt:
          'Cho bộ nghịch lưu áp cầu 1 pha như hình 6a với kỹ thuật điều chế độ rộng xung PWM sin.. Trên hình 6a) và 7a) là đồ thị sóng điều khiển sin và sóng mang tam giác (peak to peak) $=(-1\\text{ to }+1)$.',
        subQuestions: [
          {
            label: '6.1',
            points: 0.5,
            prompt: 'Vẽ đồ thị xung kích cho các khóa bán dẫn theo cùng trục thời gian trên hình 6b với phương pháp Unipolar. (0.5đ)',
            answer:
              'Với **Unipolar SinPWM** (nhánh trái so sánh $+v_{\\text{sin}}$ với $u_{\\text{tri}}$, nhánh phải so sánh $-v_{\\text{sin}}$ với $u_{\\text{tri}}$):\n- $S_1$ ON ($S_4$ OFF) khi $+v_{\\text{sin}} > u_{\\text{tri}}$; ngược lại $S_4$ ON ($S_1$ OFF).\n- $S_3$ ON ($S_2$ OFF) khi $-v_{\\text{sin}} > u_{\\text{tri}}$; ngược lại $S_2$ ON ($S_3$ OFF).\nNhờ vậy điện áp tải có 3 mức $\\{+U_d, 0, -U_d\\}$ với tần số xung hiệu dụng gấp đôi tần số sóng mang.',
          },
          {
            label: '6.2',
            points: 0.5,
            prompt: 'Vẽ đồ thị xung kích cho các khóa bán dẫn theo cùng trục thời gian trên hình 7b với phương pháp Bipolar (0.5)',
            answer:
              'Với **Bipolar SinPWM** (chỉ dùng một sóng điều khiển $v_{\\text{sin}}$ so sánh với $u_{\\text{tri}}$):\n- Khi $v_{\\text{sin}} > u_{\\text{tri}}$: kích đồng thời $S_1, S_2$ ON (và $S_3, S_4$ OFF) $\\Rightarrow u_t = +U_d$.\n- Khi $v_{\\text{sin}} < u_{\\text{tri}}$: kích đồng thời $S_3, S_4$ ON (và $S_1, S_2$ OFF) $\\Rightarrow u_t = -U_d$.',
          },
        ],
        figures: [
          {
            filename: 'q6_hinh6a.png',
            caption: 'Hình 6a (bản scan đề HK171): Sơ đồ nghịch lưu cầu 1 pha (U_d = 100 V, tải R–L–C)',
            isAnswerFigure: false,
          },
          {
            filename: 'q6_hinh6b.png',
            caption: 'Hình 6b (bản scan đề HK171): Đồ thị sóng sin và sóng mang cho Unipolar PWM',
            isAnswerFigure: false,
          },
          {
            filename: 'q6_hinh7.png',
            caption: 'Hình 7 (bản scan đề HK171): Đồ thị sóng sin và sóng mang cho Bipolar PWM',
            isAnswerFigure: false,
          },
        ],
      },
      {
        id: 'hk171-cq-q7',
        numberLabel: 'Câu 7',
        points: 2.5,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp 3 pha Six-step 180°',
        prompt:
          'Cho bộ nghịch lưu áp 3 pha như hình 8 với kỹ thuật điều chế sáu bước. Điện áp nguồn DC là $1500\\text{ V}$, tải $R = 10\\text{ Ohm}$, $L = 20\\text{ mH}$. Tần số $f = 50\\text{ Hz}$.',
        subQuestions: [
          {
            label: '7.1',
            points: 0.5,
            prompt: 'Vẽ đồ thị xung kích cho $S_1, S_3, S_5$ (0.5 đ)',
            answer:
              'Theo phương pháp điều chế sáu bước $180^{\\circ}$, trong chu kỳ $T = 20\\text{ ms}$:\n- $S_1$ ON trên $[0, T/2]$ ($0 \\rightarrow 180^{\\circ}$), OFF trên $[T/2, T]$.\n- $S_3$ dịch pha $120^{\\circ}$: ON trên $[T/3, 5T/6]$ ($120^{\\circ} \\rightarrow 300^{\\circ}$).\n- $S_5$ dịch pha $240^{\\circ}$: ON trên $[2T/3, T]$ và $[0, T/6]$ ($240^{\\circ} \\rightarrow 420^{\\circ}$).',
          },
          {
            label: '7.2',
            points: 0.5,
            prompt: 'Tính điện áp $V_{AN}, V_{BN}, V_{CN}$ khi trạng thái $S_1 = 1, S_3 = 0$ và $S_5 = 1$ (0.5 đ)',
            answer:
              'Áp dụng công thức với $U_d = 1500\\text{ V}$, $S_1 = 1, S_3 = 0, S_5 = 1$:\n$$V_{AN} = \\frac{2S_1 - S_3 - S_5}{3}U_d = \\frac{2(1) - 0 - 1}{3}\\cdot 1500 = +500\\text{ V}$$\n$$V_{BN} = \\frac{2S_3 - S_1 - S_5}{3}U_d = \\frac{2(0) - 1 - 1}{3}\\cdot 1500 = -1000\\text{ V}$$\n$$V_{CN} = \\frac{2S_5 - S_1 - S_3}{3}U_d = \\frac{2(1) - 1 - 0}{3}\\cdot 1500 = +500\\text{ V}$$',
          },
          {
            label: '7.3',
            points: 0.5,
            prompt: 'Tính trị hiệu dụng điện áp $V_{AN}$ (0.5 đ)',
            answer:
              'Dạng sóng $v_{AN}$ trong một chu kỳ gồm $4$ bước $\\pm U_d/3$ và $2$ bước $\\pm 2U_d/3$ (mỗi bước dài $T/6$):\n$$V_{AN,\\text{rms}} = \\frac{\\sqrt{2}}{3}U_d = \\frac{\\sqrt{2}}{3}\\cdot 1500 = 500\\sqrt{2} \\approx 707{,}11\\text{ V}$$',
          },
          {
            label: '7.4',
            points: 0.5,
            prompt: 'Tính THD của điện áp $V_{AN}$ (0.5 đ)',
            answer:
              'Trị hiệu dụng hài cơ bản (bậc 1) của $v_{AN}$:\n$$V_{AN(1),\\text{rms}} = \\frac{\\sqrt{2}}{\\pi}U_d = \\frac{\\sqrt{2}}{\\pi}\\cdot 1500 \\approx 675{,}24\\text{ V}$$\nTổng méo dạng hài:\n$$\\text{THD} = \\frac{\\sqrt{V_{AN,\\text{rms}}^2 - V_{AN(1),\\text{rms}}^2}}{V_{AN(1),\\text{rms}}} = \\sqrt{\\left(\\frac{\\pi}{3}\\right)^2 - 1} \\approx 0{,}3108 = 31{,}08\\%$$',
          },
          {
            label: '7.5',
            points: 0.5,
            prompt: 'Tính trị hiệu dụng dòng điện ở hài bậc 1. (0.5 đ)',
            answer:
              'Tổng trở pha tải ở tần số cơ bản $f = 50\\text{ Hz}$:\n$$Z_1 = \\sqrt{R^2 + (2\\pi f L)^2} = \\sqrt{10^2 + (2\\pi\\cdot 50\\cdot 20\\times 10^{-3})^2} = \\sqrt{100 + (2\\pi)^2} \\approx 11{,}810\\,\\Omega$$\nTrị hiệu dụng dòng điện pha ở hài bậc 1:\n$$I_{A(1),\\text{rms}} = \\frac{V_{AN(1),\\text{rms}}}{Z_1} = \\frac{675{,}24}{11{,}810} \\approx 57{,}17\\text{ A}$$',
          },
        ],
        figures: [
          {
            filename: 'q7_hinh8.png',
            caption: 'Hình 8 (bản scan đề HK171): Sơ đồ nghịch lưu áp 3 pha nguồn 1500 V',
            isAnswerFigure: false,
          },
        ],
      },
    ],
  },
];
