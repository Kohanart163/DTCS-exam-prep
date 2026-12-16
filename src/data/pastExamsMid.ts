import type { PastExam } from '../types';

export const PAST_EXAMS_MID: PastExam[] = [
  {
    id: 'hk172-cq',
    semester: 'HK172 (2017–2018) – Chính quy',
    shortCode: 'HK172 CQ',
    examDate: '05/06/2018',
    durationMinutes: 120,
    hasOfficialKey: true,
    sourceFiles: ['172_EE2021_CSĐTCS_CK.pdf', '172_EE2021_CSĐTCS_CK (ĐA).pdf'],
    headerNotes: [
      'Sinh viên vẽ hình trực tiếp vào đề thi (các câu hỏi in đậm) & trình bày lời giải cho các câu còn lại trong giấy thi.',
      'Sinh viên cần nộp bài làm trong giấy thi + đính kèm đề thi đã trình bày các câu vẽ hình ở trang 3, 4. Đề thi gồm 04 trang.',
      'Sinh viên KHÔNG được sử dụng tài liệu và cán bộ coi thi không giải thích gì thêm.',
    ],
    questions: [
      {
        id: 'hk172-cq-q1',
        numberLabel: 'Câu 1',
        points: 2.5,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ nguồn đóng ngắt Buck (CCM & điều kiện biên L_min)',
        prompt:
          'Xét bộ nguồn đóng cắt dạng Buck như hình 1a. Nguồn áp một chiều ngõ vào $U_d$ có thể thay đổi trong khoảng $45\\text{V} \\rightarrow 55\\text{V}$. Tải của bộ nguồn là $R = 10\\,\\Omega$. Mạch được thiết kế để luôn hoạt động ở chế độ dòng liên tục và điện áp ngõ ra được điều khiển sao cho có thể xem là phẳng và không đổi: $U_o = 40\\text{V}$. Gọi $D$ là tỷ số đóng ($D = T_{on}/T_s$) và $f_s = 1/T_s = 20\\text{ kHz}$ là tần số làm việc (đóng cắt) của $S$. Mạch hoạt động ở chế độ xác lập.',
        subQuestions: [
          {
            label: '1.1',
            points: 0.5,
            prompt:
              'Biết dạng xung kích transistor $S$ như hình 1b và dạng dòng qua cuộn dây $L$ như hình 1c, hãy vẽ dạng điện áp $u_L$ vào hình 1d. Ghi rõ các giá trị điện áp của dạng sóng này.',
            answer:
              'Khi $S$ dẫn ($0 \\le t < T_{on}$): $u_L = U_d - U_o$ (dương, dòng $i_L$ tăng tuyến tính).\nKhi $S$ ngắt ($T_{on} \\le t < T_s$): diode $D$ dẫn xả dòng qua cuộn cảm, nên $u_L = -U_o = -40\\text{ V}$ (âm, dòng $i_L$ giảm tuyến tính).\n(Sinh viên có thể ghi giá trị dạng sóng theo ký hiệu $(U_d - U_o)$ và $-U_o$, hoặc ghi số cụ thể; xem Hình 1 đáp án).',
          },
          {
            label: '1.2',
            points: 1.0,
            prompt:
              'Thiết lập công thức tính giá trị $i_{L\\min}$ theo $U_d, D, R, L$ và $f_s$ (0.5đ), từ đó tính ra giá trị cần thiết của $L$ để mạch luôn ở chế độ dòng liên tục khi điện áp nguồn $U_d$ thay đổi. (0.5đ)',
            answer:
              'Giả thiết mạch hoạt động ở chế độ dòng liên tục (CCM), ta có: $U_o = D U_d$.\nĐộ biến thiên dòng qua cuộn dây $L$ trong khoảng $T_{on} = D T_s$ là:\n$$\\Delta i_L = \\frac{U_d - U_o}{L} D T_s = \\frac{U_o}{L}(1 - D)T_s = \\frac{U_o(1 - D)}{L f_s}$$\nDòng trung bình qua cuộn dây bằng dòng tải: $I_L = I_o = \\frac{U_o}{R}$. Suy ra:\n$$i_{L\\min} = I_L - \\frac{\\Delta i_L}{2} = U_o\\left[\\frac{1}{R} - \\frac{1 - D}{2 L f_s}\\right] = D U_d\\left[\\frac{1}{R} - \\frac{1 - D}{2 L f_s}\\right]$$\nĐiều kiện để mạch hoạt động ở chế độ dòng liên tục ($i_{L\\min} \\ge 0$):\n$$L \\ge \\frac{(1 - D)R}{2 f_s} = \\frac{(1 - U_o / U_d)R}{2 f_s}$$\nVì $U_o, R, f_s$ không đổi và $U_d \\in [45\\text{V},\\, 55\\text{V}]$, giá trị nhỏ nhất của $L$ để luôn ở CCM ứng với trường hợp $U_d$ lớn nhất ($U_d = 55\\text{V}$):\n$$L \\ge L_{\\min} = \\frac{(1 - 40/55)\\cdot 10}{2 \\cdot 20 \\cdot 1000} \\approx 68.18 \\times 10^{-6}\\text{ H} = 68.2\\,\\mu\\text{H}$$',
          },
          {
            label: '1.3',
            points: 1.0,
            prompt:
              'Vẽ dạng dòng $i_S$ qua transistor $S$ vào hình 1e (0.5đ) và tính trị trung bình của dòng này trong trường hợp $U_d = 50\\text{V}$. (0.5đ)',
            answer:
              'Khi $S$ dẫn ($0 \\le t < T_{on}$): $i_S = i_L$ (dạng hình thang nghiêng từ $i_{L\\min}$ lên $i_{L\\max}$). Khi $S$ ngắt ($T_{on} \\le t < T_s$): $i_S = 0$ (xem Hình 1e đáp án).\nTừ Hình 1a, dòng qua transistor $S$ bằng dòng nguồn $U_d$, nên trị trung bình $I_S = I_d$. Với $U_d = 50\\text{V}$:\n$$D = \\frac{U_o}{U_d} = \\frac{40}{50} = 0.8, \\qquad I_o = \\frac{U_o}{R} = \\frac{40}{10} = 4\\text{ A}$$\n$$I_S = I_T = I_d = I_o D = 4 \\times 0.8 = 3.2\\text{ A}$$',
          },
        ],
        figures: [
          { filename: 'q1-circuit.png', caption: 'Hình 1a) – Sơ đồ bộ nguồn đóng cắt Buck', isAnswerFigure: false },
          { filename: 'q1-grid.png', caption: 'Hình 1 – Khung vẽ dạng sóng u_L và i_S', isAnswerFigure: false },
          { filename: 'q1-ans.png', caption: 'Đáp án Hình 1 – Giản đồ điện áp u_L và dòng i_S', isAnswerFigure: true },
        ],
      },
      {
        id: 'hk172-cq-q2',
        numberLabel: 'Câu 2',
        points: 1.5,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ biến đổi DC–DC 4Q cầu H (tải R–L–E, hãm tái sinh)',
        prompt:
          'Xét bộ biến đổi một chiều kiểu như hình 2a. Xung kích các khóa bán dẫn $S_1 \\rightarrow S_4$ có dạng như hình 2b. Nguồn áp một chiều ngõ vào có giá trị không đổi $U_d = 200\\text{V}$. Tải của bộ biến đổi là động cơ một chiều có mạch tương đương bao gồm: sức điện động một chiều $E = 100\\text{V}$, điện cảm $L$ và điện trở $R = 1\\,\\Omega$. Gọi $D$ là tỷ số đóng ($D = T_1/T_s$) và $f_s = 1/T_s$ tần số đóng cắt của các transistor. Mạch hoạt động ở chế độ xác lập và giả thiết là điện cảm $L$ cũng như tần số đóng cắt $f_s$ là đủ lớn để dòng tải $i_t$ có thể xem là phẳng. Chiều dương của các điện áp, sức điện động và dòng điện chọn như trên hình.',
        subQuestions: [
          {
            label: '2.1',
            points: 1.0,
            prompt:
              'Vẽ trên hình 2c dạng sóng điện áp trên tải $u_t$, lưu ý ghi rõ các giá trị điện áp (ví dụ: $U_d, \\dots$) (0.5đ). Tìm quan hệ giữa trị trung bình điện áp ngõ ra $U_t$, điện áp nguồn $U_d$ và tỉ số đóng $D$ (0.5đ).',
            answer:
              'Trong khoảng $0 \\le t < T_1$: cặp khóa $S_1, S_2$ được kích dẫn $\\Rightarrow u_t = +U_d$.\nTrong khoảng $T_1 \\le t < T_s$: cặp khóa $S_3, S_4$ được kích dẫn $\\Rightarrow u_t = -U_d$.\n(Xem Hình 2c đáp án).\nQuan hệ trị trung bình điện áp ngõ ra $U_t$ theo $U_d$ và $D = T_1/T_s$:\n$$U_t = \\frac{1}{T_s}\\int_0^{T_s} u_t\\,dt = \\frac{U_d T_1 - U_d (T_s - T_1)}{T_s} = U_d(2D - 1)$$',
          },
          {
            label: '2.2',
            points: 0.5,
            prompt:
              'Nếu muốn động cơ hoạt động ở chế độ hãm tái sinh (năng lượng đưa từ động cơ về nguồn) với dòng tải trung bình $I_t = 10\\text{A}$, thì tỉ số đóng cần thiết phải là bao nhiêu?',
            answer:
              'Phương trình mạch tương đương thành phần trung bình trên tải:\n$$U_t = R I_t + E$$\nVới chiều dương $i_t$ như hình vẽ, ở chế độ hãm tái sinh (năng lượng trả từ tải về nguồn), giá trị đại số của dòng tải là $I_t = -10\\text{ A}$. Do đó:\n$$U_t = 1 \\cdot (-10) + 100 = 90\\text{ V}$$\nSuy ra tỉ số đóng cần thiết:\n$$D = \\frac{1}{2}\\left(\\frac{U_t}{U_d} + 1\\right) = \\frac{1}{2}\\left(\\frac{90}{200} + 1\\right) = 0.725$$',
          },
        ],
        figures: [
          { filename: 'q2-circuit.png', caption: 'Hình 2a) – Sơ đồ bộ biến đổi DC–DC cầu H 4 góc phần tư', isAnswerFigure: false },
          { filename: 'q2-grid.png', caption: 'Hình 2 – Xung kích S1..S4 và khung vẽ u_t', isAnswerFigure: false },
          { filename: 'q2-ans.png', caption: 'Đáp án Hình 2 – Dạng sóng điện áp tải u_t', isAnswerFigure: true },
        ],
      },
      {
        id: 'hk172-cq-q3',
        numberLabel: 'Câu 3',
        points: 2.5,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp cầu 1 pha điều khiển xung vuông dịch pha (Quasi-square wave)',
        prompt:
          'Cho bộ nghịch lưu áp cầu 1 pha – hình 3a. Khóa $S_j$ gồm transistor $T_j$ và diode $D_j$, $j = 1,2,3,4$. Các khóa trong cùng một nhánh được điều khiển theo quy tắc kích đối nghịch (một đóng, một ngắt). Nguồn DC không đổi $U_d$. Áp tải $u_t$ có đồ thị được mô tả trong một chu kỳ $2\\pi$ [rad] ($T = 20\\text{ms}$) như sau:\n$$u_t = \\begin{cases} U_d & \\text{trong phạm vi } \\left(\\frac{\\pi}{2} - \\frac{\\alpha}{2},\\; \\frac{\\pi}{2} + \\frac{\\alpha}{2}\\right) \\\\ -U_d & \\text{trong phạm vi } \\left(\\frac{3\\pi}{2} - \\frac{\\alpha}{2},\\; \\frac{3\\pi}{2} + \\frac{\\alpha}{2}\\right),\\; [\\text{rad}] \\\\ 0 & \\text{trong phạm vi khác} \\end{cases}$$',
        subQuestions: [
          {
            label: '3.1',
            points: 0.5,
            prompt: 'Cho biết $\\alpha = \\pi/4$, [rad]. Vẽ đồ thị áp tải vào hình 2b.',
            answer:
              'Với $\\alpha = \\pi/4$, khoảng dẫn $u_t = +U_d$ là $\\left(\\frac{3\\pi}{8},\\; \\frac{5\\pi}{8}\\right)$ và khoảng $u_t = -U_d$ là $\\left(\\frac{11\\pi}{8},\\; \\frac{13\\pi}{8}\\right)$; các khoảng còn lại trong chu kỳ $2\\pi$ có $u_t = 0$ (xem Hình 3b đáp án).',
          },
          {
            label: '3.2',
            points: 1.0,
            prompt:
              'Vẽ một tổ hợp xung điều khiển đóng ngắt cho các khóa $S_1, S_2, S_3, S_4$ để tạo nên dạng áp tải $u_t$ được mô tả như trên vào hình 3c.',
            answer:
              'Có nhiều phương án tổ hợp xung đóng cắt thỏa mãn quy tắc kích đối nghịch theo từng nhánh ($S_1$ nghịch $S_4$; $S_3$ nghịch $S_2$):\n- Để $u_t = +U_d \\Rightarrow$ đóng $S_1, S_2$ (cắt $S_3, S_4$).\n- Để $u_t = -U_d \\Rightarrow$ đóng $S_3, S_4$ (cắt $S_1, S_2$).\n- Để $u_t = 0 \\Rightarrow$ có 2 phương án: đóng $(S_1, S_3)$ hoặc đóng $(S_2, S_4)$.\nMột tổ hợp ví dụ (xem Hình 3c đáp án): $S_1$ đóng trên $[0, \\frac{5\\pi}{8}] \\cup [\\frac{13\\pi}{8}, 2\\pi]$; $S_2$ đóng trên $[\\frac{3\\pi}{8}, \\frac{11\\pi}{8}]$; $S_3$ và $S_4$ đối nghịch tương ứng với $S_2$ và $S_1$.',
          },
          {
            label: '3.3',
            points: 1.0,
            prompt:
              'Giải tích công thức tính trị hiệu dụng áp tải theo $U_d$ và $\\alpha$. Áp dụng tính các giá trị này, cho biết $U_d = 400\\text{V}$, $\\alpha = \\pi/4$, [rad].',
            answer:
              'Trị hiệu dụng điện áp tải $U_t$ theo $U_d$ và $\\alpha$:\n$$U_t = \\sqrt{\\frac{1}{\\pi} \\int_{\\frac{\\pi}{2}-\\frac{\\alpha}{2}}^{\\frac{\\pi}{2}+\\frac{\\alpha}{2}} U_d^2\\, d(\\omega t)} = U_d \\sqrt{\\frac{\\alpha}{\\pi}}$$\nÁp dụng với $U_d = 400\\text{ V}$ và $\\alpha = \\pi/4$ rad:\n$$U_t = 400 \\sqrt{\\frac{\\pi/4}{\\pi}} = 400 \\cdot \\frac{1}{2} = 200\\text{ V}$$',
          },
        ],
        figures: [
          { filename: 'q34-circuit.png', caption: 'Hình 3a) – Sơ đồ nghịch lưu áp cầu 1 pha (dùng cho Câu 3 và Câu 4)', isAnswerFigure: false },
          { filename: 'q3-grid.png', caption: 'Hình 3 – Khung vẽ đồ thị u_t và xung kích S1..S4', isAnswerFigure: false },
          { filename: 'q3-ans.png', caption: 'Đáp án Hình 3 – Đồ thị áp tải u_t và tổ hợp xung S1..S4', isAnswerFigure: true },
        ],
        notes: 'Đề gốc ở mục 3.1 in nhầm "hình 2b"; đồ thị tương ứng nằm ở Hình 3b (trang 4/4 đề thi).',
      },
      {
        id: 'hk172-cq-q4',
        numberLabel: 'Câu 4',
        points: 2.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp cầu 1 pha SinPWM lưỡng cực (hài cơ bản & dòng tải R–L)',
        prompt:
          'Cho bộ nghịch lưu áp cầu 1 pha như hình 3a. Khóa $S_j$ gồm transistor $T_j$ và diode $D_j$, $j = 1, 2, 3, 4$. Nguồn DC ngõ vào bộ nghịch lưu: $U_d = 350\\text{V}$. Các khóa được điều khiển theo nguyên lý điều rộng xung sin (Sine PWM), với xung kích tạo ra bằng cách so sánh giữa sóng mang $u_{tri}$ với sóng điều khiển $u_{dk}$ như hình 4b. Điều khiển kích đóng $S_1$ và $S_2$ khi sóng điều khiển lớn hơn sóng mang, điều khiển kích đóng $S_3, S_4$ khi sóng điều khiển nhỏ hơn sóng mang.',
        subQuestions: [
          {
            label: '4.1',
            points: 0.5,
            prompt: 'Với cùng trục thời gian, hãy vẽ dạng xung kích cho các khóa vào hình 4c.',
            answer:
              'Tại mỗi giao điểm giữa $u_{dk}$ và $u_{tri}$: khi $u_{dk} > u_{tri}$ thì kích đóng $(S_1, S_2)$ và ngắt $(S_3, S_4)$; khi $u_{dk} < u_{tri}$ thì ngắt $(S_1, S_2)$ và kích đóng $(S_3, S_4)$ (xem Hình 4c đáp án).',
          },
          {
            label: '4.2',
            points: 0.5,
            prompt:
              'Giả sử tải thuần trở $R = 1\\,\\Omega$ ($L = 0\\text{H}$), vẽ theo cùng trục thời gian đồ thị dòng điện qua transistor $T_3$ vào hình 4d, ghi rõ giá trị dòng.',
            answer:
              'Vì tải thuần trở ($L = 0$) nên không có dòng qua diode đối song. Khi $S_3, S_4$ đóng ($u_{dk} < u_{tri}$), điện áp đặt lên tải là $u_t = -U_d$, dòng chạy từ cực $+U_d$ qua $T_3$ $\\rightarrow$ tải $\\rightarrow$ $T_4$ về $-U_d$. Do đó dòng qua $T_3$ là chuỗi xung vuông đồng bộ với xung kích $(S_3, S_4)$ có biên độ:\n$$I_{T3} = \\frac{U_d}{R} = \\frac{350}{1} = 350\\text{ A}$$\nKhi $(S_1, S_2)$ đóng thì $i_{T3} = 0$ (xem Hình 4d đáp án).',
          },
          {
            label: '4.3',
            points: 1.0,
            prompt:
              'Giả sử tải có $R = 1\\,\\Omega$, $L = 0.01\\text{H}$. Giả thiết tần số sóng mang khá lớn so với tần số sóng điều khiển, tỉ số điều chế biên độ: $m_a = \\frac{U_{dk}}{U_{tri}} = 0.8$, tần số sóng điều khiển $f = 50\\text{Hz}$. Hãy tính trị hiệu dụng hài bậc 1 (hài cơ bản) $U_{t(1)}$ của áp tải (0.5đ) và trị hiệu dụng hài bậc 1 (hài cơ bản) $I_{t1}$ của dòng tải (0.5đ).',
            answer:
              'Trị hiệu dụng hài cơ bản điện áp tải:\n$$U_{t(1)} = \\frac{m_a U_d}{\\sqrt{2}} = \\frac{0.8 \\times 350}{\\sqrt{2}} \\approx 198\\text{ V} \\quad (197.99\\text{ V})$$\nTrị hiệu dụng hài cơ bản dòng điện tải (với $\\omega = 2\\pi f = 100\\pi\\text{ rad/s}$):\n$$I_{t(1)} = \\frac{U_{t(1)}}{\\sqrt{R^2 + (\\omega L)^2}} = \\frac{198}{\\sqrt{1^2 + (100\\pi \\times 0.01)^2}} = \\frac{198}{\\sqrt{1 + \\pi^2}} \\approx 60\\text{ A} \\quad (60.05\\text{ A})$$',
          },
        ],
        figures: [
          { filename: 'q34-circuit.png', caption: 'Hình 3a) – Sơ đồ nghịch lưu áp cầu 1 pha', isAnswerFigure: false },
          { filename: 'q4-grid.png', caption: 'Hình 4 – Sóng mang/điều khiển và khung vẽ xung kích, i_T3', isAnswerFigure: false },
          { filename: 'q4-ans.png', caption: 'Đáp án Hình 4 – Giản đồ xung kích S1..S4 và dòng i_T3', isAnswerFigure: true },
        ],
      },
      {
        id: 'hk172-cq-q5',
        numberLabel: 'Câu 5',
        points: 1.5,
        chapterTag: 'AC-AC',
        inCurrentSyllabus: false,
        topicTag: 'Biến đổi điện áp xoay chiều 1 pha (điều khiển pha)',
        prompt:
          'Cho bộ biến đổi điện áp xoay chiều một pha (Hình 5a), nguồn áp xoay chiều có phương trình $u(t) = \\sqrt{2} U \\sin(\\omega t)\\text{ [V]}$. Tải thuần trở $R$. Mạch sử dụng phương pháp điều khiển pha với góc điều khiển bộ biến đổi là $\\alpha\\text{ [rad]}$.',
        subQuestions: [
          {
            label: '5.1',
            points: 0.5,
            prompt: 'Vẽ giản đồ áp trên tải $u_z$ trên hình 5b khi $\\alpha = \\frac{2\\pi}{5}\\text{ [rad]}$.',
            answer:
              'Với $\\alpha = \\frac{2\\pi}{5}$ (tương ứng $t = 0.004\\text{ s}$ khi $f = 50\\text{Hz}$): trong bán kỳ dương, $u_z = 0$ trên $[0, \\frac{2\\pi}{5}]$ và $u_z = u(t)$ trên $[\\frac{2\\pi}{5}, \\pi]$; trong bán kỳ âm, $u_z = 0$ trên $[\\pi, \\frac{7\\pi}{5}]$ và $u_z = u(t)$ trên $[\\frac{7\\pi}{5}, 2\\pi]$ (xem Hình 5b đáp án).',
          },
          {
            label: '5.2',
            points: 1.0,
            prompt:
              'Dẫn giải công thức xác định trị hiệu dụng áp tải ($U_z$) theo $U$ và $\\alpha$. Áp dụng công thức tìm được để tính giá trị $U_z$ khi: $U = 220\\text{V}$, $f = 50\\text{Hz}$, $\\alpha = \\frac{2\\pi}{5}\\text{ rad}$.',
            answer:
              'Trị hiệu dụng áp tải:\n$$U_z = \\sqrt{\\frac{1}{\\pi} \\int_\\alpha^\\pi 2 U^2 \\sin^2(\\omega t)\\,d(\\omega t)} = U \\sqrt{1 - \\frac{\\alpha}{\\pi} + \\frac{\\sin(2\\alpha)}{2\\pi}}$$\nThay $U = 220\\text{ V}$ và $\\alpha = \\frac{2\\pi}{5}\\text{ rad}$:\n$$U_z = 220 \\sqrt{1 - \\frac{2}{5} + \\frac{\\sin(4\\pi/5)}{2\\pi}} \\approx 183.22\\text{ V}$$',
          },
        ],
        figures: [
          { filename: 'q5-circuit.png', caption: 'Hình 5a) – Sơ đồ bộ biến đổi điện áp AC–AC 1 pha', isAnswerFigure: false },
          { filename: 'q5-grid.png', caption: 'Hình 5b) – Khung đồ thị nguồn sin cho Câu 5.1', isAnswerFigure: false },
          { filename: 'q5-ans.png', caption: 'Đáp án Hình 5b) – Giản đồ điện áp tải u_z với α = 2π/5', isAnswerFigure: true },
        ],
      },
    ],
  },
  {
    id: 'hk182-cq',
    semester: 'HK182 (2018–2019) – Chính quy',
    shortCode: 'HK182 CQ',
    examDate: '29/05/2019',
    durationMinutes: 120,
    hasOfficialKey: true,
    sourceFiles: ['182_EE2021_CSĐTCS_CK.pdf', '182_EE2021_CSĐTCS_CK (ĐA).pdf'],
    headerNotes: [
      'Sinh viên KHÔNG được sử dụng tài liệu.',
      'Sinh viên vẽ vào hình trong đề thi và NỘP đề này cùng với bài làm trên giấy thi.',
      'Sinh viên làm tối đa 5 câu: Câu 1, 2, 3, 4 là bắt buộc + Câu 5 hoặc Câu 6.',
    ],
    questions: [
      {
        id: 'hk182-cq-q1',
        numberLabel: 'Câu 1',
        points: 2.0,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ biến đổi DC–DC 2Q đảo dòng (tải R–L–E, công suất nhận/phát)',
        prompt:
          'Xét bộ biến đổi một chiều kiểu đảo dòng như hình 1. Xung kích các transistor $S_1$ và $S_4$ có dạng như hình 7a. Nguồn áp một chiều ngõ vào có giá trị không đổi $U_d = 200\\text{V}$. Tải của bộ biến đổi là động cơ một chiều có mạch tương đương như trên hình, bao gồm: sức điện động một chiều $E = 150\\text{V}$, $R = 1\\,\\Omega$ và điện cảm $L$ đủ lớn để dòng tải $i_t$ có thể xem là phẳng. Gọi $D$ là tỷ số đóng ($D = t_{on}/T_s$) và $f_s = 1/T_s$ tần số đóng cắt các transistor. Mạch hoạt động ở chế độ xác lập.',
        subQuestions: [
          {
            label: '1.1',
            points: 0.5,
            prompt: 'Vẽ trên hình 7b dạng sóng điện áp trên tải $u_t$.',
            answer:
              'Khi $T_1$ kích dẫn ($0 \\le t < t_{on}$) với dòng $i_t$ dương hoặc liên tục qua nhánh ($T_1$ hoặc $D_1$ dẫn): $u_t = +U_d$.\nKhi $T_4$ kích dẫn ($t_{on} \\le t < T_s$) ($T_4$ hoặc $D_4$ dẫn): $u_t = 0$ (xem Hình 7 đáp án).',
          },
          {
            label: '1.2',
            points: 0.5,
            prompt: 'Tìm quan hệ giữa điện áp trung bình trên tải $U_t$, điện áp nguồn $U_d$ và tỉ số đóng $D$.',
            answer:
              'Từ dạng sóng $u_t$, trị trung bình điện áp trên tải là:\n$$U_t = \\frac{1}{T_s}\\int_0^{T_s} u_t\\,dt = \\frac{1}{T_s}\\int_0^{t_{on}} U_d\\,dt = \\frac{t_{on}}{T_s} U_d = D U_d \\quad (U_t \\ge 0)$$',
          },
          {
            label: '1.3',
            points: 1.0,
            prompt:
              'Tìm tỉ số đóng cần thiết trong trường hợp: (a) Tải nhận công suất $2\\text{kW}$, (0.5đ) và (b) Tải phát công suất $2\\text{kW}$. Lưu ý điều kiện về giá trị trung bình của dòng tải: $|I_t| \\le 20\\text{A}$ (0.5đ).',
            answer:
              'Công suất trên tải (vì $i_t$ xem như phẳng): $P_t = U_t I_t = (E + R I_t) I_t$.\n**(a) Tải nhận công suất $2\\text{kW}$:**\n$$(150 + 1\\cdot I_t)I_t = 2000 \\Rightarrow I_t^2 + 150 I_t - 2000 = 0 \\Rightarrow I_t = -162.3\\text{ A (loại)} \\text{ hoặc } I_t = 12.32\\text{ A}$$\n(Nghiệm $I_t = -162.3\\text{ A}$ bị loại vì $U_t = E + R I_t \\le 0$ và $|I_t| > 20\\text{ A}$).\nVới $I_t = 12.32\\text{ A}$: $U_t = 150 + 12.32 = 162.32\\text{ V} \\Rightarrow D = \\frac{162.32}{200} \\approx 0.81$ ($0.812$).\n**(b) Tải phát công suất $2\\text{kW}$:**\n$$(150 + 1\\cdot I_t)I_t = -2000 \\Rightarrow I_t^2 + 150 I_t + 2000 = 0 \\Rightarrow I_t = -135.2\\text{ A (loại)} \\text{ hoặc } I_t = -14.79\\text{ A}$$\n(Nghiệm $-135.2\\text{ A}$ bị loại do không thỏa $|I_t| \\le 20\\text{ A}$).\nVới $I_t = -14.79\\text{ A}$: $U_t = 150 + 1\\cdot(-14.79) = 135.21\\text{ V} \\Rightarrow D = \\frac{135.21}{200} \\approx 0.68$ ($0.676$).',
          },
        ],
        figures: [
          { filename: 'q1-circuit.png', caption: 'Hình 1 – Sơ đồ bộ biến đổi DC–DC 2Q đảo dòng', isAnswerFigure: false },
          { filename: 'q1-ans.png', caption: 'Đáp án Hình 7 – Xung kích T1, T4 và điện áp tải u_t', isAnswerFigure: true },
        ],
      },
      {
        id: 'hk182-cq-q2',
        numberLabel: 'Câu 2',
        points: 2.0,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ nguồn đóng ngắt Boost (CCM & điều kiện biên L_min)',
        prompt:
          'Xét bộ nguồn đóng ngắt kiểu tăng áp (boost) như hình 2, trong đó $U_d = 12\\text{V}$. Mạch được thiết kế sao cho khi công suất tải ngõ ra $P_o$ thay đổi trong khoảng $20\\text{W}$ đến $100\\text{W}$, mạch luôn hoạt động ở chế độ dòng liên tục và điện áp ngõ ra giữ không đổi ở mức $U_o = 20\\text{V}$. Gọi $D$ là tỷ số đóng ($D = t_{on}/T_s$) và $f_s = 1/T_s = 20\\text{kHz}$ là tần số đóng cắt của khoá bán dẫn $S$.',
        subQuestions: [
          {
            label: '2.1',
            points: 1.0,
            prompt:
              'Biết giản đồ xung kích của $S$ như hình 8a và dòng $i_L$ qua cuộn $L$ như hình 8b. Hãy vẽ giản đồ áp và dòng của khóa $S$ trên hình 8c (0.5đ). Xác định dòng trung bình qua $S$ khi tải là $100\\text{W}$ (0.5đ).',
            answer:
              'Giản đồ khóa $S$ (xem Hình 8 đáp án): khi $S$ dẫn ($0 \\le t < t_{on}$), $u_S = 0$ và $i_S = i_L$; khi $S$ ngắt ($t_{on} \\le t < T_s$), $i_S = 0$ và $u_S = U_o$.\nTính dòng trung bình qua $S$ khi $P_o = 100\\text{W}$:\n- Tỉ số đóng ở CCM: $U_o = \\frac{U_d}{1 - D} \\Rightarrow D = 1 - \\frac{U_d}{U_o} = 1 - \\frac{12}{20} = 0.4$.\n- Dòng ngõ ra: $I_o = \\frac{P_o}{U_o} = \\frac{100}{20} = 5\\text{ A}$.\n- Dòng nguồn (bằng dòng cuộn cảm $I_d = I_L$): $I_d = \\frac{I_o}{1 - D} = \\frac{5}{1 - 0.4} = 8.33\\text{ A}$.\n- Xét nút $A$ và $B$ ($i_d = i_S + i_D = i_S + i_C + i_o$), lấy trung bình với $I_C = 0$: $I_d = I_S + I_o$.\n$$\\Rightarrow I_S = I_d - I_o = 8.33 - 5 = 3.33\\text{ A}$$',
          },
          {
            label: '2.2',
            points: 1.0,
            prompt:
              'Dẫn giải công thức tính $i_{L\\min}$ theo $f_s, D$ và tải (0.5đ), từ đó tính ra giá trị tối thiểu của $L$ để đảm bảo mạch hoạt động ở chế độ dòng liên tục (0.5đ).',
            answer:
              'Độ gợn dòng cuộn cảm trong khoảng $t_{on} = D T_s$: $\\Delta i_L = \\frac{U_d D}{L f_s} = \\frac{U_o D(1 - D)}{L f_s}$.\nDòng trung bình cuộn cảm: $I_L = \\frac{I_o}{1 - D} = \\frac{U_o}{(1 - D)R} = \\frac{P_o}{(1 - D)U_o}$.\nDo đó:\n$$i_{L\\min} = I_L - \\frac{\\Delta i_L}{2} = \\frac{P_o}{(1 - D)U_o} - \\frac{U_o D(1 - D)}{2 L f_s}$$\nĐiều kiện dòng liên tục ($i_{L\\min} \\ge 0$):\n$$L f_s \\ge \\frac{D(1 - D)^2 R}{2} = \\frac{D(1 - D)^2 U_o^2}{2 P_o} \\Rightarrow L \\ge L_{\\min} = \\frac{D(1 - D)^2 U_o^2}{2 f_s P_o}$$\nĐể luôn ở CCM khi $P_o \\in [20\\text{W},\\, 100\\text{W}]$, $L_{\\min}$ ứng với công suất tải nhỏ nhất $P_{o,\\min} = 20\\text{W}$:\n$$L \\ge L_{\\min} = \\frac{0.4(1 - 0.4)^2 \\cdot 20^2}{2 \\cdot 20 \\cdot 10^3 \\cdot 20} = 0.072\\text{ mH} = 72\\,\\mu\\text{H}$$',
          },
        ],
        figures: [
          { filename: 'q2-circuit.png', caption: 'Hình 2 – Sơ đồ bộ nguồn tăng áp Boost', isAnswerFigure: false },
          { filename: 'q2-ans.png', caption: 'Đáp án Hình 8 – Dạng sóng u_S và i_S của khóa S', isAnswerFigure: true },
        ],
      },
      {
        id: 'hk182-cq-q3',
        numberLabel: 'Câu 3',
        points: 2.0,
        chapterTag: 'AC-AC',
        inCurrentSyllabus: false,
        topicTag: 'Biến đổi điện áp xoay chiều 1 pha (điều khiển pha & phân tích Fourier)',
        prompt:
          'Cho bộ biến đổi điện áp xoay chiều một pha như hình 3, nguồn áp xoay chiều có phương trình $u(t) = \\sqrt{2} U \\sin(\\omega t)\\text{ [V]}$ với $U = 220\\text{V}$, $f = 50\\text{Hz}$ như vẽ trên hình 8. Tải thuần trở $R = 10\\,\\Omega$. Mạch sử dụng phương pháp điều khiển pha với góc điều khiển bộ biến đổi là $\\alpha = \\frac{2\\pi}{5}\\text{ [rad]}$.',
        subQuestions: [
          {
            label: '3.1',
            points: 0.5,
            prompt: 'Vẽ giản đồ áp trên khóa $T_2$ ($u_{T2}$) trên hình 9.',
            answer:
              'Theo cực tính dấu $+,-$ của $u_{T2}$ trên Hình 3: khi cả $T_1, T_2$ đều khóa ($[0, \\alpha]$ và $[\\pi, \\pi+\\alpha]$), dòng $i_t = 0$ nên $u_{T2} = u(t)$ ($>0$ trên $[0, \\alpha]$ và $<0$ trên $[\\pi, \\pi+\\alpha]$); khi một trong hai thyristor dẫn ($[\\alpha, \\pi]$ và $[\\pi+\\alpha, 2\\pi]$), $u_{T2} = 0$ (xem Hình 9 đáp án; lưu ý bản đáp án PDF có ghi chú "Sua Dap An: UT2 dao lai so voi hinh ben").',
          },
          {
            label: '3.2',
            points: 0.5,
            prompt: 'Vẽ giản đồ dòng nguồn $i$ trên hình 9.',
            answer:
              'Theo KCL, dòng nguồn $i(\\omega t) = i_t(\\omega t) = \\frac{u_t(\\omega t)}{R}$: bằng $0$ trên $[0, \\alpha]$ và $[\\pi, \\pi+\\alpha]$; bằng $\\frac{\\sqrt{2} U}{R}\\sin(\\omega t)$ trên $[\\alpha, \\pi]$ và $[\\pi+\\alpha, 2\\pi]$ (biên độ đỉnh $\\approx 31.11\\text{ A}$, xem Hình 9 đáp án).',
          },
          {
            label: '3.3',
            points: 1.0,
            prompt:
              'Sử dụng phân tích Fourier để dẫn giải công thức xác định biên độ hài cơ bản của dòng nguồn ($I_{1m}$) theo $U, R$ và $\\alpha$ (0.75đ). Áp dụng công thức tìm được và các dữ liệu đã cho để tính giá trị $I_{1m}$ (0.25đ).',
            answer:
              'Các hệ số Fourier của dòng nguồn $i(\\omega t)$ (chu kỳ $2\\pi$):\n$$a_0 = 0$$\n$$a_1 = \\frac{1}{\\pi}\\left(\\int_\\alpha^\\pi \\frac{\\sqrt{2}U}{R}\\sin x\\cos x\\,dx + \\int_{\\pi+\\alpha}^{2\\pi} \\frac{\\sqrt{2}U}{R}\\sin x\\cos x\\,dx\\right) = -\\frac{\\sqrt{2}U}{\\pi R}\\sin^2\\alpha$$\n$$b_1 = \\frac{1}{\\pi}\\left(\\int_\\alpha^\\pi \\frac{\\sqrt{2}U}{R}\\sin^2 x\\,dx + \\int_{\\pi+\\alpha}^{2\\pi} \\frac{\\sqrt{2}U}{R}\\sin^2 x\\,dx\\right) = \\frac{\\sqrt{2}U}{\\pi R}\\left(\\pi - \\alpha + \\frac{\\sin(2\\alpha)}{2}\\right)$$\nBiên độ hài cơ bản dòng nguồn:\n$$I_{1m} = \\sqrt{a_1^2 + b_1^2} = \\frac{\\sqrt{2}U}{\\pi R}\\sqrt{\\sin^4\\alpha + (\\pi - \\alpha + \\sin\\alpha\\cos\\alpha)^2}$$\nÁp dụng với $U = 220\\text{ V}$, $R = 10\\,\\Omega$, $\\alpha = \\frac{2\\pi}{5}$:\n$$a_1 \\approx -8.96\\text{ A}, \\quad b_1 \\approx 21.58\\text{ A} \\Rightarrow I_{1m} = 23.36\\text{ A}$$',
          },
        ],
        figures: [
          { filename: 'q3-circuit.png', caption: 'Hình 3 – Sơ đồ bộ biến đổi AC–AC 1 pha dùng hai SCR đối song', isAnswerFigure: false },
          { filename: 'q3-ans.png', caption: 'Đáp án Hình 9 – Dạng sóng u_T2 và dòng nguồn i', isAnswerFigure: true },
        ],
        notes: 'Đề gốc ghi "như vẽ trên hình 8" (lưới hình sin nguồn thực tế nằm ở Hình 9).',
      },

      {
        id: 'hk182-cq-q4',
        numberLabel: 'Câu 4',
        points: 2.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp cầu 1 pha PWM (mô hình đóng cắt s1, s3 & áp tải)',
        prompt:
          'Cho bộ nghịch lưu áp cầu 1 pha như hình 4. Khóa $S_j$ có cấu tạo gồm transistor $T_j$ và diode $D_j$ mắc đối song, $j = 1,2,3,4$. Nguồn DC $U_d = 500\\text{V}$. Bộ nghịch lưu được điều khiển theo kiểu điều rộng xung (PWM) với khoảng thời gian khảo sát $T_s = 100\\,\\mu\\text{s}$.\nCác khóa trên cùng một nhánh được điều khiển đóng cắt theo quy tắc đối nghịch ($S_1 + S_4 = 1$; $S_2 + S_3 = 1$, trong đó $S_j = 1$ khi điều khiển khóa ON và $S_j = 0$ khi điều khiển khóa OFF).\nChuỗi trạng thái xung kích dẫn cho các khóa ($S_1(t)$ và $S_3(t)$) và thời gian kích dẫn tương ứng [$\\mu\\text{s}$] được mô tả tuần tự trong khoảng thời gian $T_s$ như sau:\n$(01)[10\\,\\mu\\text{s}] \\rightarrow (11)[20\\,\\mu\\text{s}] \\rightarrow (10)[40\\,\\mu\\text{s}] \\rightarrow (11)[20\\,\\mu\\text{s}] \\rightarrow (01)[10\\,\\mu\\text{s}]$.\n(Giải thích: $(01)[10\\,\\mu\\text{s}]$: Điều khiển $S_1 = \\text{OFF}$ và $S_3 = \\text{ON}$ trong khoảng thời gian $10\\,\\mu\\text{s}$).',
        subQuestions: [
          {
            label: '4.1',
            points: 0.5,
            prompt: 'Vẽ giản đồ xung điều khiển $S_1$–$S_4$ vào hình 10a.',
            answer:
              'Trong chu kỳ $T_s = 100\\,\\mu\\text{s}$:\n- $S_1 = 1$ trên $[10, 90]\\,\\mu\\text{s}$ và $0$ trên $[0, 10], [90, 100]\\,\\mu\\text{s}$; $S_4 = 1 - S_1$.\n- $S_3 = 1$ trên $[0, 30], [70, 100]\\,\\mu\\text{s}$ và $0$ trên $[30, 70]\\,\\mu\\text{s}$; $S_2 = 1 - S_3$.\n(Xem Hình 10a đáp án).',
          },
          {
            label: '4.2',
            points: 1.0,
            prompt:
              'Thiết lập mô tả toán học quan hệ giữa áp tải $u_t(t)$ với hàm đóng cắt khóa $S_1(t)$ và $S_3(t)$ (0.5đ). Áp dụng vẽ giản đồ áp tải $u_t$ trên hình 10b (0.5đ).',
            answer:
              'Chia nguồn $U_d$ thành hai nguồn đối xứng $U_d/2$ với điểm giữa $0$:\n- Nhánh 1 ($s_1 + s_4 = 1$): $u_{10} = s_1 \\frac{U_d}{2} - s_4 \\frac{U_d}{2} = (2 s_1 - 1)\\frac{U_d}{2}$.\n- Nhánh 2 ($s_3 + s_2 = 1$): $u_{20} = s_3 \\frac{U_d}{2} - s_2 \\frac{U_d}{2} = (2 s_3 - 1)\\frac{U_d}{2}$.\nSuy ra quan hệ áp tải $u_t(t) = u_{12} = u_{10} - u_{20}$:\n$$u_t(t) = (S_1(t) - S_3(t))\\cdot U_d$$\nÁp dụng cho chuỗi trạng thái: $u_t = -U_d$ trên $[0,10]\\,\\mu\\text{s}$ và $[90,100]\\,\\mu\\text{s}$; $u_t = 0$ trên $[10,30]\\,\\mu\\text{s}$ và $[70,90]\\,\\mu\\text{s}$; $u_t = +U_d$ trên $[30,70]\\,\\mu\\text{s}$ (xem Hình 10b đáp án).',
          },
          {
            label: '4.3',
            points: 0.5,
            prompt: 'Xác định trị trung bình áp trên tải $u_t$ [V].',
            answer:
              '$$U_t = \\frac{1}{100}\\left(\\int_0^{10}(-U_d)\\,dt + \\int_{30}^{70} U_d\\,dt + \\int_{90}^{100}(-U_d)\\,dt\\right) = \\frac{-10 + 40 - 10}{100} U_d = \\frac{1}{5} \\cdot 500 = 100\\text{ V}$$',
          },
        ],
        figures: [
          { filename: 'q4-circuit.png', caption: 'Hình 4 – Sơ đồ nghịch lưu áp cầu 1 pha', isAnswerFigure: false },
          { filename: 'q4-ans.png', caption: 'Đáp án Hình 10 – Giản đồ xung S1..S4 và áp tải u_t', isAnswerFigure: true },
        ],
      },
      {
        id: 'hk182-cq-q5',
        numberLabel: 'Câu 5 (Tự chọn: Câu 5 hoặc Câu 6)',
        points: 2.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu dòng 3 pha 6 bước (CSI Six-step & phổ Fourier)',
        prompt:
          '*(Sinh viên chọn một trong 2 câu: Câu 5 hoặc Câu 6)*\nCho bộ nghịch lưu dòng mạch cầu 3 pha như hình 5. Nguồn dòng một chiều ngõ vào bộ nghịch lưu có giá trị $I_d$. Tải 3 pha thuần trở $R$.',
        subQuestions: [
          {
            label: '5.1',
            points: 0.5,
            prompt: 'Vẽ trên hình 11a xung kích cho các khóa nghịch lưu theo phương pháp 6 bước trong 1 chu kỳ đóng cắt $T_s$.',
            answer:
              'Mỗi khóa dẫn trong khoảng $120^\\circ$ ($T_s/3$), thứ tự $S_1, S_2, S_3, S_4, S_5, S_6$ dịch nhau $60^\\circ$ ($T_s/6$), luôn có đúng 1 khóa nhánh trên và 1 khóa nhánh dưới dẫn đồng thời (xem Hình 11a Câu 5 đáp án).',
          },
          {
            label: '5.2',
            points: 0.5,
            prompt: 'Vẽ trên hình 11b dạng sóng dòng điện pha tải ($i_{R1}$) theo phương pháp 6 bước.',
            answer:
              'Dòng pha tải $i_{R1}$ có dạng xung chữ nhật đối xứng biên độ $\\pm I_d$: bằng $+I_d$ trên $[0, T_s/3]$, bằng $0$ trên $[T_s/3, T_s/2]$ và $[5T_s/6, T_s]$, bằng $-I_d$ trên $[T_s/2, 5T_s/6]$ (hoặc dịch pha tương ứng theo mốc chọn xung kích, xem Hình 11b Câu 5 đáp án).',
          },
          {
            label: '5.3',
            points: 0.5,
            prompt: 'Dẫn giải công thức xác định biên độ sóng hài bậc $k$ dòng điện tải? Với $k$ bằng bao nhiêu thì biên độ sóng hài bậc $k$ nhỏ hơn $5\\%$ so với sóng hài cơ bản.',
            answer:
              'Phân tích Fourier dòng điện pha tải (với $a_0 = 0$):\n$$a_k = \\frac{2}{T_s}\\left(\\int_0^{T_s/3} I_d\\cos(k\\omega_0 t)\\,dt + \\int_{T_s/2}^{5T_s/6} (-I_d)\\cos(k\\omega_0 t)\\,dt\\right)$$\n$$b_k = \\frac{2}{T_s}\\left(\\int_0^{T_s/3} I_d\\sin(k\\omega_0 t)\\,dt + \\int_{T_s/2}^{5T_s/6} (-I_d)\\sin(k\\omega_0 t)\\,dt\\right)$$\nBiên độ sóng hài bậc $k$ (với $k = 1, 5, 7, 11, 13, 17, 19, 23, \\dots$):\n$$c_k = \\sqrt{a_k^2 + b_k^2} = \\frac{4 I_d}{k \\pi}\\left|\\cos\\left(k\\frac{\\pi}{6}\\right)\\right|$$\nXét tỉ số so với hài cơ bản $c_1$ (vì $|\\cos(k\\pi/6)| = \\cos(\\pi/6) = \\frac{\\sqrt{3}}{2}$ với mọi $k = 6m \\pm 1$):\n$$\\left|\\frac{c_k}{c_1}\\right| = \\frac{1}{k}\\left|\\frac{\\cos(k\\pi/6)}{\\cos(\\pi/6)}\\right| = \\frac{1}{k} < 5\\% \\iff k > 20 \\Rightarrow k = 23$$',
          },
          {
            label: '5.4',
            points: 0.5,
            prompt:
              'Giả sử điện trở tải mỗi pha có giá trị $R = 10\\,\\Omega$. Dẫn giải công thức tính giá trị nguồn dòng $I_d$ khi biết công suất tải 3 pha có giá trị $P$. Áp dụng tính $I_d$ khi $P = 10\\text{ kW}$.',
            answer:
              'Trị hiệu dụng dòng điện pha tải:\n$$I_t = \\sqrt{\\frac{2}{T_s}\\int_0^{T_s/3} I_d^2\\,dt} = \\sqrt{\\frac{2}{3}}\\,I_d$$\nCông suất tải 3 pha:\n$$P = 3 R I_t^2 = 3 R \\cdot \\frac{2}{3} I_d^2 = 2 R I_d^2 \\Rightarrow I_d = \\sqrt{\\frac{P}{2R}}$$\nThay $P = 10\\text{ kW} = 10^4\\text{ W}$ và $R = 10\\,\\Omega$:\n$$I_d = \\sqrt{\\frac{10^4}{2 \\cdot 10}} = \\sqrt{500} \\approx 22.36\\text{ A}$$',
          },
        ],
        figures: [
          { filename: 'q5-circuit.png', caption: 'Hình 5 – Sơ đồ nghịch lưu dòng cầu 3 pha (CSI)', isAnswerFigure: false },
          { filename: 'q5-ans.png', caption: 'Đáp án Hình 11 (Câu 5) – Xung kích 6 bước và dòng pha i_{R1}', isAnswerFigure: true },
        ],
        notes: 'Lưu ý kiểm tra tính toán: ở mục 5.4, đáp án PDF viết đúng công thức I_d = √(10^4 / (2·10)) nhưng đánh máy nhầm kết quả số thành 70.71 A (do quên nhân 10 ở mẫu); giá trị chính xác là √500 ≈ 22.36 A.',
      },
      {
        id: 'hk182-cq-q6',
        numberLabel: 'Câu 6 (Tự chọn: Câu 5 hoặc Câu 6)',
        points: 2.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp 3 pha 6 bước (VSI Six-step 180°, áp pha RMS & công suất)',
        prompt:
          '*(Sinh viên chọn một trong 2 câu: Câu 5 hoặc Câu 6)*\nCho bộ nghịch lưu áp mạch cầu 3 pha như hình 6. Nguồn áp một chiều ngõ vào bộ nghịch lưu có giá trị $U_d$. Tải 3 pha thuần trở $R$.',
        subQuestions: [
          {
            label: '6.1',
            points: 0.5,
            prompt: 'Vẽ trên hình 11a xung kích cho các khóa nghịch lưu theo phương pháp 6 bước trong 1 chu kỳ đóng cắt $T_s$.',
            answer:
              'Mỗi khóa dẫn $180^\\circ$ ($T_s/2$), hai khóa cùng nhánh kích đối nghịch, thứ tự kích lệch nhau $60^\\circ$ ($T_s/6$): $S_1$ dẫn $[0, T_s/2]$, $S_2$ dẫn $[T_s/6, 2T_s/3]$, $S_3$ dẫn $[T_s/3, 5T_s/6]$, $S_4$ dẫn $[T_s/2, T_s]$, $S_5$ dẫn $[0, T_s/6] \\cup [2T_s/3, T_s]$, $S_6$ dẫn $[0, T_s/3] \\cup [5T_s/6, T_s]$ (xem Hình 11a Câu 6 đáp án).',
          },
          {
            label: '6.2',
            points: 0.5,
            prompt: 'Vẽ trên hình 11b dạng sóng điện áp pha tải $u_{ta}$ theo phương pháp 6 bước.',
            answer:
              'Điện áp pha tải $u_{ta}$ có dạng bậc thang 6 bước đối xứng với các mức $\\pm \\frac{1}{3}U_d$ và $\\pm \\frac{2}{3}U_d$: lần lượt $\\frac{1}{3}U_d$, $\\frac{2}{3}U_d$, $\\frac{1}{3}U_d$, $-\\frac{1}{3}U_d$, $-\\frac{2}{3}U_d$, $-\\frac{1}{3}U_d$ trên 6 khoảng $T_s/6$ (xem Hình 11b Câu 6 đáp án).',
          },
          {
            label: '6.3',
            points: 0.5,
            prompt: 'Dẫn giải công thức xác định trị hiệu dụng của điện áp pha tải $u_{ta}$?',
            answer:
              'Từ dạng sóng đối xứng $u_{ta}$ trong nửa chu kỳ $[0, \\pi]$:\n$$U_{ta,\\text{rms}} = \\sqrt{\\frac{1}{2\\pi}\\int_0^{2\\pi} u_{ta}^2\\,d(\\omega t)} = \\sqrt{\\frac{2}{2\\pi}\\left[\\int_0^{\\pi/3}\\left(\\frac{U_d}{3}\\right)^2 d(\\omega t) + \\int_{\\pi/3}^{2\\pi/3}\\left(\\frac{2U_d}{3}\\right)^2 d(\\omega t) + \\int_{2\\pi/3}^{\\pi}\\left(\\frac{U_d}{3}\\right)^2 d(\\omega t)\\right]} = \\frac{\\sqrt{2}}{3} U_d$$',
          },
          {
            label: '6.4',
            points: 0.5,
            prompt:
              'Giả sử điện trở tải mỗi pha có giá trị $R = 10\\,\\Omega$. Dẫn giải công thức tính giá trị nguồn áp $U_d$ khi biết công suất tải 3 pha có giá trị $P$. Hãy tính giá trị cần thiết của $U_d$ khi công suất tải 3 pha ngõ ra là $10\\text{kW}$.',
            answer:
              'Công suất tải 3 pha:\n$$P = \\frac{3 U_{ta,\\text{rms}}^2}{R} = \\frac{3 \\cdot \\frac{2}{9} U_d^2}{R} = \\frac{2}{3}\\frac{U_d^2}{R} \\Rightarrow U_d = \\sqrt{\\frac{3 P R}{2}}$$\nVới $P = 10\\text{ kW} = 10000\\text{ W}$, $R = 10\\,\\Omega$:\n$$U_d = \\sqrt{\\frac{3 \\cdot 10000 \\cdot 10}{2}} = \\sqrt{150000} \\approx 387.3\\text{ V} \\quad (387\\text{ V})$$',
          },
        ],
        figures: [
          { filename: 'q6-circuit.png', caption: 'Hình 6 – Sơ đồ nghịch lưu áp cầu 3 pha (VSI)', isAnswerFigure: false },
          { filename: 'q6-ans.png', caption: 'Đáp án Hình 11 (Câu 6) – Xung kích 180° và áp pha u_{ta}', isAnswerFigure: true },
        ],
      },
    ],
  },
  {
    id: 'hk192-cq',
    semester: 'HK192 (2019–2020) – Chính quy',
    shortCode: 'HK192 CQ',
    examDate: '29/07/2020',
    durationMinutes: 90,
    hasOfficialKey: true,
    sourceFiles: ['192_EE2021_CSĐTCS_CK (ĐA) - (1).pdf'],
    headerNotes: [
      'KHÔNG sử dụng tài liệu.',
      'Được sử dụng viết chì hoặc viết màu để vẽ hình.',
      'Nộp lại đề thi cùng với bài làm.',
    ],
    questions: [
      {
        id: 'hk192-cq-q1',
        numberLabel: 'Câu 1',
        points: 2.0,
        chapterTag: 'DC-DC cách ly',
        inCurrentSyllabus: false,
        topicTag: 'Bộ nguồn cách ly Flyback (CCM & dòng từ hóa i_{Lm})',
        prompt:
          'Cho bộ SMPS (Switching Mode Power Supply) cách ly dạng Flyback (Hình 1a) có nguồn DC ngõ vào có giá trị là $V_d = 24\\text{V}$, tải $R = 5\\,\\Omega$ và có các thông số như sau: $N_1/N_2 = 2$, $L_m = 300\\,\\mu\\text{H}$, $C = 200\\,\\mu\\text{F}$, tần số đóng cắt khóa bán dẫn $T$ là $f_{sw} = 50\\text{ kHz}$. Điện áp ngõ ra trên tải được điều khiển để có trị trung bình $V_o = 12\\text{V}$. Giả thiết mạch ở xác lập, dòng qua $L_m$ liên tục (mạch ở chế độ dòng liên tục) và các linh kiện là lý tưởng.',
        subQuestions: [
          {
            label: '1',
            points: 0.5,
            prompt: 'Tính tỷ số đóng (tỉ số điều chế) $D$ cần thiết.',
            answer:
              'Ở chế độ dòng liên tục (CCM), quan hệ áp ngõ ra bộ Flyback là:\n$$V_o = V_d \\cdot \\frac{D}{1 - D} \\cdot \\frac{N_2}{N_1}$$\nSuy ra:\n$$\\frac{D}{1 - D} = \\frac{V_o}{V_d} \\cdot \\frac{N_1}{N_2} = \\frac{12}{24} \\times 2 = 1 \\Rightarrow D = 1 - D \\Rightarrow D = 0.5$$',
          },
          {
            label: '2',
            points: 1.5,
            prompt:
              'Vẽ giản đồ dòng qua $L_m$ vào hình 1b ứng với tỷ số đóng $D$ đã tính ở câu 1 (0.5đ), và tính các giá trị dòng $i_{Lm}$ lớn nhất và nhỏ nhất. (1đ)',
            answer:
              'Giản đồ dòng $i_{Lm}$ dạng tam giác tăng tuyến tính trên $[0, D T_s]$ từ $I_{Lm,\\min}$ lên $I_{Lm,\\max}$ và giảm tuyến tính trên $[D T_s, T_s]$ (xem Hình 1b đáp án).\nĐộ biến thiên dòng từ hóa:\n$$\\Delta i_{Lm} = \\frac{V_d D}{L_m f_s} = \\frac{24 \\times 0.5}{300 \\times 10^{-6} \\times 50 \\times 10^3} = 0.8\\text{ A}$$\nBỏ qua tổn hao trên bộ biến đổi ($P_o = P_d$):\n$$\\frac{V_o^2}{R} = V_d I_d \\Rightarrow I_d = \\frac{12^2}{5} \\times \\frac{1}{24} = 1.2\\text{ A}$$\nDòng trung bình qua $L_m$ (vì $i_d = i_{Lm}$ khi khóa đóng trong khoảng $D T_s$):\n$$I_{Lm} = \\frac{I_d}{D} = \\frac{1.2}{0.5} = 2.4\\text{ A}$$\nDo đó:\n$$I_{Lm,\\max} = I_{Lm} + \\frac{\\Delta i_{Lm}}{2} = 2.4 + \\frac{0.8}{2} = 2.8\\text{ A}$$\n$$I_{Lm,\\min} = I_{Lm} - \\frac{\\Delta i_{Lm}}{2} = 2.4 - \\frac{0.8}{2} = 2.0\\text{ A}$$',
          },
        ],
        figures: [
          { filename: 'q1-circuit.png', caption: 'Hình 1a – Sơ đồ bộ nguồn cách ly Flyback', isAnswerFigure: false },
          { filename: 'q1-ans.png', caption: 'Đáp án Hình 1b – Giản đồ dòng từ hóa i_{Lm}', isAnswerFigure: true },
        ],
      },
      {
        id: 'hk192-cq-q2',
        numberLabel: 'Câu 2',
        points: 2.0,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ biến đổi DC–DC 2Q đảo dòng (tải R–L–E, dòng i_o âm & i_{T1}, i_{T2})',
        prompt:
          'Cho bộ biến đổi điện áp một chiều dạng đảo dòng như hình 2a. Transistor $T_1$ và $T_2$ được điều khiển kích đối nghịch với tần số đóng cắt không đổi và thay đổi tỷ số đóng (tỉ số điều chế) $D$. Bộ đảo dòng có các thông số như sau: Áp nguồn: $V_d = 200\\text{V}$, Tải: $R = 1\\,\\Omega$, $L = 0.01\\text{H}$, $E = 100\\text{V}$, tần số đóng cắt khóa: $f_{sw} = 1\\text{kHz}$.\nXét mạch ở chế độ xác lập với tỉ số đóng $D = 0.4$.',
        subQuestions: [
          {
            label: '1',
            points: 0.5,
            prompt: 'Vẽ giản đồ xung điều khiển đóng ngắt transistor $T_1, T_2$ ứng với tỷ số đóng đã cho vào hình 2b',
            answer:
              'Với $D = 0.4$: $T_1$ được kích dẫn trong $[0, 0.4 T_s]$ và tắt trong $[0.4 T_s, T_s]$; $T_2$ kích đối nghịch nên tắt trong $[0, 0.4 T_s]$ và dẫn trong $[0.4 T_s, T_s]$ (xem Hình 2b đáp án).',
          },
          {
            label: '2',
            points: 0.5,
            prompt: 'Vẽ giản đồ áp ngõ ra $v_o$ vào hình 2c và tính trị trung bình điện áp này.',
            answer:
              'Khi $T_1$ kích ($D_1$ hoặc $T_1$ dẫn): $v_o = V_d$; khi $T_2$ kích ($T_2$ hoặc $D_2$ dẫn): $v_o = 0$ (xem Hình 2c đáp án).\nTrị trung bình điện áp ngõ ra:\n$$V_o = D V_d = 0.4 \\times 200 = 80\\text{ V}$$',
          },
          {
            label: '3',
            points: 0.5,
            prompt:
              'Tính trị trung bình dòng tải $i_o$ và vẽ giản đồ dòng điện này vào hình 2d, biết độ dợn sóng của dòng tải $i_o$ là $\\Delta i_o \\approx 5\\text{A}$.',
            answer:
              'Từ mạch tương đương thành phần trung bình:\n$$I_o = \\frac{V_o - E}{R} = \\frac{80 - 100}{1} = -20\\text{ A}$$\nVới độ dợn sóng $\\Delta i_o = 5\\text{ A}$, dòng tải dao động quanh $-20\\text{ A}$ (tăng trên $[0, D T_s]$ khi $v_o = V_d$ và giảm trên $[D T_s, T_s]$ khi $v_o = 0$):\n$$I_{o,\\max} = I_o + \\frac{\\Delta i_o}{2} = -20 + 2.5 = -17.5\\text{ A}, \\qquad I_{o,\\min} = I_o - \\frac{\\Delta i_o}{2} = -20 - 2.5 = -22.5\\text{ A}$$',
          },
          {
            label: '4',
            points: 0.5,
            prompt: 'Vẽ giản đồ dòng qua transistor $T_1$ và $T_2$ vào hình 2e.',
            answer:
              'Vì $i_o < 0$ trong suốt chu kỳ:\n- Trong khoảng $T_1$ được kích ($[0, 0.4 T_s]$): transistor $T_1$ chỉ cho dòng dương ($i_{T1} \\ge 0$) nên không có dòng qua $T_1$ ($i_{T1} = 0$), dòng $i_o < 0$ chạy hoàn toàn qua diode $D_1$.\n- Trong khoảng $T_2$ được kích ($[0.4 T_s, T_s]$): dòng $i_o < 0$ chạy ngược chiều dương qua transistor $T_2$ ($i_{T2} = -i_o > 0$, tăng tuyến tính từ $17.5\\text{ A}$ lên $22.5\\text{ A}$), còn $i_{D2} = 0$ (xem Hình 2e đáp án).',
          },
        ],
        figures: [
          { filename: 'q2-circuit.png', caption: 'Hình 2a – Sơ đồ bộ biến đổi DC–DC 2Q đảo dòng', isAnswerFigure: false },
          { filename: 'q2-ans.png', caption: 'Đáp án Hình 2b–2e – Giản đồ xung, v_o, i_o và i_{T1}, i_{T2}', isAnswerFigure: true },
        ],
      },
      {
        id: 'hk192-cq-q3',
        numberLabel: 'Câu 3',
        points: 2.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp cầu 1 pha SinPWM lưỡng cực (biên độ sóng điều khiển & dòng tải)',
        prompt:
          'Cho bộ nghịch lưu áp một pha như hình 3a, điều khiển kiểu điều rộng xung (PWM). Xung kích cho các transistor tạo ra bằng cách so sánh sóng mang $v_{tri}$ với sóng điều khiển $v_{control}$ trong mạch điều khiển, và các sóng này có dạng như hình 3b. Tải có trị số: $R = 5\\,\\Omega$, $L = 100\\text{mH}$. Nguồn DC cung cấp cho bộ nghịch lưu: $V_d = 350\\text{V}$.',
        subQuestions: [
          {
            label: '1',
            points: 1.0,
            prompt:
              'Hãy vẽ trên hình 1c dạng xung kích các cặp transistor $T_1, T_2$ và $T_3, T_4$ (0.5đ), và trên hình 1d dạng điện áp ngõ ra $v_o$ (ghi rõ các mức điện áp tương ứng) (0.5đ)',
            answer:
              'Khi $v_{control} > v_{tri}$: kích đóng $(T_1, T_2)$, ngắt $(T_3, T_4)$ $\\Rightarrow v_o = +V_d$.\nKhi $v_{control} < v_{tri}$: ngắt $(T_1, T_2)$, kích đóng $(T_3, T_4)$ $\\Rightarrow v_o = -V_d$.\n(Xem Hình 3c, 3d đáp án).',
          },
          {
            label: '2',
            points: 1.0,
            prompt:
              'Giả thiết sóng mang $v_{tri}$ có tần số rất lớn hơn sóng điều khiển $v_{control}$. Nếu muốn hài bậc 1 của điện áp ngõ ra $v_o$ có trị hiệu dụng $V_{o1,\\text{rms}} = 220\\text{V}$ và tần số $f_1 = 50\\text{Hz}$, thì tần số và biên độ của sóng $v_{control}$ phải là bao nhiêu, biết biên độ của sóng mang là $V_{tri} = 12\\text{V}$ (0.5đ). Tính trị hiệu dụng của hài bậc 1 của dòng tải $i_o$ lúc này (0.5đ).',
            answer:
              'Từ công thức hài cơ bản SinPWM lưỡng cực:\n$$V_{o1,\\text{rms}} = \\frac{1}{\\sqrt{2}} m_a V_d \\Rightarrow m_a = \\frac{\\sqrt{2}\\, V_{o1,\\text{rms}}}{V_d} = \\frac{\\sqrt{2} \\times 220}{350} \\approx 0.889 \\quad (0.89)$$\nBiên độ sóng điều khiển $v_{control}$:\n$$V_{control} = m_a V_{tri} = 0.889 \\times 12 \\approx 10.67\\text{ V} \\quad (\\text{đáp án làm tròn } m_a=0.89 \\Rightarrow 10.68\\text{ V})$$\nTần số sóng điều khiển bằng tần số hài bậc 1 ngõ ra: $f_{control} = f_1 = 50\\text{ Hz}$.\nTrị hiệu dụng hài bậc 1 dòng tải $i_o$ (với $\\omega_1 = 2\\pi \\cdot 50 = 100\\pi\\text{ rad/s}$):\n$$I_{o(1),\\text{rms}} = \\frac{V_{o1,\\text{rms}}}{\\sqrt{R^2 + (\\omega_1 L)^2}} = \\frac{220}{\\sqrt{5^2 + (100\\pi \\times 0.1)^2}} \\approx 6.92\\text{ A} \\quad (\\text{đáp án viết } 6.91\\text{ A})$$',
          },
        ],
        figures: [
          { filename: 'q3-circuit.png', caption: 'Hình 3a – Sơ đồ nghịch lưu áp cầu 1 pha', isAnswerFigure: false },
          { filename: 'q3-pwm-ref.png', caption: 'Hình 3b – Sóng mang v_{tri} và sóng điều khiển v_{control}', isAnswerFigure: false },
          { filename: 'q3-ans.png', caption: 'Đáp án Hình 3b–3d – Xung kích T1..T4 và điện áp ngõ ra v_o', isAnswerFigure: true },
        ],
        notes: 'Đề gốc ở mục 3.1 in nhầm "hình 1c", "hình 1d"; đồ thị thực tế là Hình 3c, 3d ở trang 3/6.',
      },
      {
        id: 'hk192-cq-q4',
        numberLabel: 'Câu 4',
        points: 2.0,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp 3 pha Six-step 180° (áp pha v_{An}, hài cơ bản tải R–L)',
        prompt:
          'Cho bộ nghịch lưu áp 3 pha như hình 4a. Điện áp DC cung cấp cho cầu $V_d = 250\\text{V}$. Tải 3 pha cân bằng: $R = 5\\,\\Omega$, $L = 100\\text{mH}$, đấu sao (Y). Bộ nghịch lưu được điều khiển theo kiểu sóng vuông (*six-step inverter*) với chu kỳ $T_s = 20\\text{ms}$.',
        subQuestions: [
          {
            label: '1',
            points: 1.0,
            prompt:
              'Vẽ các xung kích cần thiết cho các transistor $T_1 \\rightarrow T_6$ vào đồ thị trên hình 4b (0.5đ). Vẽ dạng điện áp pha tải $v_{An}$ vào hình 4c (0.5đ).',
            answer:
              'Xung kích 6 bước kiểu $180^\\circ$: mỗi khóa dẫn nửa chu kỳ ($T_s/2 = 10\\text{ ms}$), hai khóa cùng nhánh kích đối nghịch ($T_1$–$T_4$, $T_3$–$T_6$, $T_5$–$T_2$), ba pha lệch nhau $120^\\circ$ ($T_s/3$).\nĐiện áp pha tải $v_{An}$ dạng bậc thang 6 bước đối xứng với các mức $\\frac{1}{3}V_d, \\frac{2}{3}V_d, \\frac{1}{3}V_d, -\\frac{1}{3}V_d, -\\frac{2}{3}V_d, -\\frac{1}{3}V_d$ (xem Hình 4b, 4c đáp án).',
          },
          {
            label: '2',
            points: 1.0,
            prompt:
              'Tính trị hiệu dụng hài bậc 1 của điện áp pha tải (0.5đ), từ đó tính ra trị hiệu dụng hài bậc 1 của dòng pha tải (0.5đ).',
            answer:
              'Trị hiệu dụng hài bậc 1 điện áp pha tải (nghịch lưu 6 bước $180^\\circ$):\n$$V_{p(1),\\text{rms}} = \\frac{1}{\\sqrt{2}} \\cdot \\frac{2}{\\pi} V_d = \\frac{\\sqrt{2}}{\\pi} \\times 250 \\approx 112.54\\text{ V} \\quad (\\text{đáp án viết làm tròn } 112\\text{ V})$$\nTrị hiệu dụng hài bậc 1 dòng pha tải (với $f_1 = 1/T_s = 50\\text{ Hz}$, $\\omega_1 = 100\\pi\\text{ rad/s}$):\n$$I_{p(1),\\text{rms}} = \\frac{V_{p(1),\\text{rms}}}{\\sqrt{R^2 + (\\omega_1 L)^2}} = \\frac{112.54}{\\sqrt{5^2 + (100\\pi \\times 0.1)^2}} \\approx 3.54\\text{ A} \\quad (\\text{đáp án dùng } 112\\text{ V} \\Rightarrow 3.52\\text{ A})$$',
          },
        ],
        figures: [
          { filename: 'q4-circuit.png', caption: 'Hình 4a – Sơ đồ nghịch lưu áp 3 pha tải R–L đấu sao', isAnswerFigure: false },
          { filename: 'q4-ans.png', caption: 'Đáp án Hình 4b–4c – Xung kích T1..T6 và điện áp pha v_{An}', isAnswerFigure: true },
        ],
      },
      {
        id: 'hk192-cq-q5',
        numberLabel: 'Câu 5',
        points: 2.0,
        chapterTag: 'AC-AC',
        inCurrentSyllabus: false,
        topicTag: 'Biến đổi điện áp xoay chiều 1 pha (điều khiển pha, PF & tải R–L)',
        prompt:
          'Xét bộ biến đổi điện áp xoay chiều 1 pha như hình 5a. Điện áp xoay chiều $v_s$ cung cấp cho bộ biến đổi có dạng hình sin, tần số $50\\text{Hz}$, trị hiệu dụng $220\\text{V}$.',
        subQuestions: [
          {
            label: '1',
            points: 1.5,
            prompt:
              'Trong trường hợp tải của bộ biến đổi là $R = 10\\,\\Omega$ và biết góc kích cho các SCR của bộ biến đổi là $\\alpha = \\pi/3$. Hãy vẽ dạng sóng dòng tải $i_t$ (0.5đ) vào hình 5b. Tính công suất trên tải (0.5đ) và hệ số công suất của nguồn khi đó (0.5đ).',
            answer:
              'Với $\\alpha = \\pi/3$ ($t = T/6 \\approx 3.33\\text{ ms}$), dòng tải $i_t = v_t/R$ bằng $0$ trên $[0, \\pi/3]$ và $[\\pi, 4\\pi/3]$, và chạy theo hình sin biên độ $I_m = \\frac{220\\sqrt{2}}{10} \\approx 31.11\\text{ A}$ trên $[\\pi/3, \\pi]$ và $[4\\pi/3, 2\\pi]$ (xem Hình 5b đáp án).\nTrị hiệu dụng điện áp tải:\n$$V_{t,\\text{rms}} = V_s \\sqrt{1 - \\frac{\\alpha}{\\pi} + \\frac{\\sin(2\\alpha)}{2\\pi}} = 220\\sqrt{1 - \\frac{1}{3} + \\frac{\\sin(2\\pi/3)}{2\\pi}} \\approx 197.33\\text{ V} \\quad (\\text{đáp án viết } 197.4\\text{ V})$$\nCông suất trên tải:\n$$P_t = \\frac{V_{t,\\text{rms}}^2}{R} = \\frac{197.33^2}{10} \\approx 3894\\text{ W} \\quad (\\text{đáp án dùng } 197.4\\text{ V} \\Rightarrow 3897\\text{ W})$$\nHệ số công suất nguồn (với $I_{s,\\text{rms}} = I_{t,\\text{rms}} = V_{t,\\text{rms}}/R$):\n$$PF = \\frac{P_t}{V_s I_{s,\\text{rms}}} = \\frac{P_t}{V_s I_{t,\\text{rms}}} = \\frac{V_{t,\\text{rms}}}{V_s} \\approx 0.897 \\approx 0.9$$',
          },
          {
            label: '2',
            points: 0.5,
            prompt:
              'Trong trường hợp tải của bộ biến đổi là $R = 10\\,\\Omega$ mắc nối tiếp với $L = 20\\text{mH}$, để có thể điều khiển được điện áp ngõ ra, góc kích $\\alpha$ tối thiểu của các SCR là bao nhiêu?',
            answer:
              'Để điều khiển được điện áp ngõ ra (không rơi vào chế độ dẫn liên tục mất điều khiển), góc kích tối thiểu phải lớn hơn hoặc bằng góc lệch pha tải $\\varphi$ (góc tới hạn):\n$$\\alpha_{\\min} = \\varphi = \\arctan\\left(\\frac{\\omega L}{R}\\right) = \\arctan\\left(\\frac{2\\pi \\cdot 50 \\cdot 0.02}{10}\\right) = \\arctan(0.6283) \\approx 32.14^\\circ \\approx 0.561\\text{ rad}$$',
          },
        ],
        figures: [
          { filename: 'q5-circuit.png', caption: 'Hình 5a – Sơ đồ bộ biến đổi AC–AC 1 pha dùng SCR đối song', isAnswerFigure: false },
          { filename: 'q5-ans.png', caption: 'Đáp án Hình 5b – Dạng sóng dòng tải i_t với α = π/3', isAnswerFigure: true },
        ],
      },
    ],
  },
  {
    id: 'hk192-vhvl',
    semester: 'HK192 (2019–2020) – Hệ VHVL',
    shortCode: 'HK192 VHVL',
    examDate: '03/09/2020',
    durationMinutes: 90,
    hasOfficialKey: false,
    sourceFiles: ['192_EE2021_CSĐTCS_CK_VHVL.pdf'],
    headerNotes: [
      'Không được sử dụng tài liệu.',
      'Làm bài trên giấy thi và đề thi. Nộp lại đề thi cùng với bài làm.',
      'Đề gốc không ghi phân bổ điểm từng câu (trừ ghi chú "(0.5đ)" ở Câu 2a); chia đều 2.5 điểm/câu để tham khảo tự chấm trên thang 10. Đáp án do hệ thống giải và kiểm chứng bằng Python.',
    ],
    questions: [
      {
        id: 'hk192-vhvl-q1',
        numberLabel: 'CÂU 1',
        points: 2.5,
        chapterTag: 'Khác',
        inCurrentSyllabus: false,
        topicTag: 'Chỉnh lưu cầu 3 pha điều khiển toàn phần (AC–DC)',
        prompt:
          'Cho bộ chỉnh lưu cầu 3 pha điều khiển hoàn toàn như hình 1, dòng tải $i_d$ có thể xem là phẳng và có giá trị trung bình $I_d = 100\\text{A}$. $U = 220\\text{V}$. Điều khiển để $U_d = 257\\text{V}$.',
        subQuestions: [
          {
            label: 'a',
            prompt: 'Hãy tính góc điều khiển $\\alpha$, [rad, độ].',
            answer:
              'Từ lưới đồ thị Hình 2 ($V_a, V_b, V_c$ có biên độ $\\approx 311\\text{ V}$, điện áp dây $V_{ab}$ có biên độ $\\approx 539\\text{ V}$), $U = 220\\text{ V}$ là trị hiệu dụng điện áp pha nguồn ($U_{LL} = 220\\sqrt{3} \\approx 381\\text{ V}$).\nĐiện áp chỉnh lưu trung bình cầu 3 pha điều khiển toàn phần:\n$$U_d = \\frac{3\\sqrt{6}}{\\pi} U \\cos\\alpha = \\frac{3\\sqrt{6}}{\\pi} \\cdot 220 \\cos\\alpha \\approx 514.60\\cos\\alpha$$\nSuy ra:\n$$\\cos\\alpha = \\frac{257}{514.60} \\approx 0.4994 \\Rightarrow \\alpha \\approx 1.048\\text{ rad} \\approx 60.0^\\circ \\;\\left(\\approx \\frac{\\pi}{3}\\text{ rad}\\right)$$',
          },
          {
            label: 'b',
            prompt: 'Với $\\alpha$ ở câu a), hãy vẽ vào hình 2 giản đồ điện áp chỉnh lưu $u_d$',
            answer:
              'Với $\\alpha = 60^\\circ$ ($\\pi/3$), mỗi cặp thyristor chuyển mạch chậm hơn điểm chuyển mạch tự nhiên $60^\\circ$ ($t = \\frac{1}{6} T = 3.33\\text{ ms}$ với $f = 50\\text{ Hz}$). Trên Hình 2, đường bao $u_d$ lần lượt bám theo các nhánh dây dương $V_{ab}, V_{ac}, V_{bc}, V_{ba}, V_{ca}, V_{cb}$ trên từng khoảng $60^\\circ$: bắt đầu chuyển sang $V_{ab}$ tại $\\omega t = \\frac{\\pi}{6} + \\frac{\\pi}{3} = \\frac{\\pi}{2}$ ($t = 5\\text{ ms}$), giảm dần tới $0$ khi điện áp dây bằng $0$ rồi chuyển mạch sang $V_{ac}$ tại $\\omega t = \\frac{5\\pi}{6}$, lặp lại 6 nhịp/chu kỳ.',
          },
          {
            label: 'c',
            prompt: 'Với $\\alpha$ ở câu a), hãy vẽ vào hình 3 Giản đồ điện áp $u_{V3}$ và dòng $i_{V3}$ của thyristor $V_3$.',
            answer:
              'Thyristor $V_3$ (pha B nhóm trên) dẫn trong khoảng $120^\\circ$ ứng với $\\omega t \\in \\left[\\frac{7\\pi}{6},\\; \\frac{11\\pi}{6}\\right]$ (khi $V_b$ là pha cao nhất sau trễ $\\alpha = 60^\\circ$). Khi $V_3$ dẫn: $i_{V3} = I_d = 100\\text{ A}$ và $u_{V3} = 0$. Khi $V_3$ khóa: $i_{V3} = 0$, và $u_{V3}$ bằng hiệu điện thế giữa pha dẫn ở nhóm trên và pha B (lần lượt $V_{ba} = V_b - V_a$ khi $V_1$ dẫn và $V_{bc} = V_b - V_c$ khi $V_5$ dẫn).',
          },
          {
            label: 'd',
            prompt: 'Tính hiệu suất bộ chuyển đổi công suất.',
            answer:
              'Đề bài không cho tổn hao đóng cắt/sụt áp trên thyristor (xem các van là lý tưởng), nên hiệu suất lý tưởng của bộ biến đổi là:\n$$\\eta = \\frac{P_{out}}{P_{in}} = 100\\%$$\n*(Lưu ý: Nếu đề hỏi hệ số công suất phía nguồn AC khi $i_d$ phẳng: $I_{1,\\text{rms}} = I_d\\sqrt{2/3} \\approx 81.65\\text{ A}$, $PF = \\frac{P_d}{3 U I_{1,\\text{rms}}} = \\frac{3}{\\pi}\\cos\\alpha \\approx 0.477$).*',
          },
        ],
        figures: [
          { filename: 'q1-circuit.png', caption: 'Hình 1 – Sơ đồ bộ chỉnh lưu cầu 3 pha điều khiển hoàn toàn', isAnswerFigure: false },
          { filename: 'q1-grid-ud.png', caption: 'Hình 2 – Lưới điện áp pha & dây 3 pha để vẽ u_d', isAnswerFigure: false },
          { filename: 'q1-grid-v3.png', caption: 'Hình 3 – Lưới điện áp pha & dây 3 pha để vẽ u_{V3}, i_{V3}', isAnswerFigure: false },
        ],
      },
      {
        id: 'hk192-vhvl-q2',
        numberLabel: 'CÂU 2',
        points: 2.5,
        chapterTag: 'AC-AC',
        inCurrentSyllabus: false,
        topicTag: 'Biến đổi điện áp xoay chiều 1 pha (điều khiển pha)',
        prompt:
          'Cho bộ biến đổi điện áp xoay chiều một pha (Hình 4a), nguồn áp xoay chiều có phương trình $u = 220\\sqrt{2}\\sin(\\omega t)\\text{ [V]}$. Tải thuần trở $R = 10\\,\\Omega$. Mạch sử dụng phương pháp điều khiển pha với góc điều khiển bộ biến đổi là $\\alpha\\text{ [rad]}$.',
        subQuestions: [
          {
            label: 'a',
            points: 0.5,
            prompt: 'Vẽ giản đồ áp trên tải $u_z$ và dòng điện tải $i_z$ trên hình 4b khi $\\alpha = \\frac{2\\pi}{5}\\text{ [rad]}$',
            answer:
              'Với $\\alpha = \\frac{2\\pi}{5}\\text{ rad}$ (tương ứng $t = 4\\text{ ms}$ với $f = 50\\text{ Hz}$):\n- Trên $[0, \\frac{2\\pi}{5}]$ và $[\\pi, \\frac{7\\pi}{5}]$: $u_z = 0$ và $i_z = 0$.\n- Trên $[\\frac{2\\pi}{5}, \\pi]$ và $[\\frac{7\\pi}{5}, 2\\pi]$: $u_z = 220\\sqrt{2}\\sin(\\omega t)\\text{ [V]}$ (đỉnh $\\pm 311.1\\text{ V}$) và $i_z = \\frac{u_z}{R} = 22\\sqrt{2}\\sin(\\omega t)\\text{ [A]}$ (đỉnh $\\pm 31.11\\text{ A}$).',
          },
          {
            label: 'b',
            prompt: 'Tính giá trị hiệu dụng dòng điện tải $I_z$.',
            answer:
              'Trị hiệu dụng điện áp tải $U_z$:\n$$U_z = U \\sqrt{1 - \\frac{\\alpha}{\\pi} + \\frac{\\sin(2\\alpha)}{2\\pi}} = 220\\sqrt{1 - \\frac{2}{5} + \\frac{\\sin(4\\pi/5)}{2\\pi}} \\approx 183.22\\text{ V}$$\nTrị hiệu dụng dòng điện tải $I_z$ (tải thuần trở $R = 10\\,\\Omega$):\n$$I_z = \\frac{U_z}{R} = \\frac{183.22}{10} \\approx 18.32\\text{ A}$$',
          },
        ],
        figures: [
          { filename: 'q2-circuit.png', caption: 'Hình 4a – Sơ đồ bộ biến đổi AC–AC 1 pha', isAnswerFigure: false },
          { filename: 'q2-grid.png', caption: 'Hình 4b – Khung đồ thị hình sin nguồn u(t)', isAnswerFigure: false },
        ],
      },
      {
        id: 'hk192-vhvl-q3',
        numberLabel: 'CÂU 3',
        points: 2.5,
        chapterTag: 'DC-DC',
        inCurrentSyllabus: true,
        topicTag: 'Bộ biến đổi DC–DC 4Q cầu H (tải R–L–E, điều chế lưỡng cực)',
        prompt:
          'Cho bộ biến đổi điện áp một chiều như hình 5a. Cho chu kỳ đóng cắt các khoá bán dẫn là $T = 1\\text{ ms}$. Các cặp khoá ($S_1$ và $S_2$), ($S_3$ và $S_4$) được điều khiển trạng thái đóng cắt giống nhau; ($S_1$ và $S_4$), ($S_2$ và $S_3$) có trạng thái ngược nhau. Thời gian đóng của $S_1$: $T_{ON} = 0.75\\text{ms}$.',
        subQuestions: [
          {
            label: 'a',
            prompt: 'Vẽ trên hình 5b: Giản đồ đóng cắt các khoá $S$',
            answer:
              'Với $T = 1\\text{ ms}$ và $T_{ON} = 0.75\\text{ ms}$:\n- $S_1$ và $S_2$ ở mức ON (mức cao) trong khoảng $[0, 0.75\\text{ ms}]$ và OFF trong $[0.75\\text{ ms}, 1\\text{ ms}]$.\n- $S_3$ và $S_4$ ngược lại: OFF trong $[0, 0.75\\text{ ms}]$ và ON trong $[0.75\\text{ ms}, 1\\text{ ms}]$.',
          },
          {
            label: 'b',
            prompt: 'Vẽ trên hình 5b: Điện áp tải $u_t$, dòng điện tải $i_t$',
            answer:
              'Điện áp tải $u_t$: bằng $+U_d$ trong $[0, 0.75\\text{ ms}]$ (khi $S_1, S_2$ đóng) và bằng $-U_d$ trong $[0.75\\text{ ms}, 1\\text{ ms}]$ (khi $S_3, S_4$ đóng).\nDòng điện tải $i_t$: dao động dạng răng cưa quanh giá trị trung bình $I_t = \\frac{U_z - E}{R} = \\frac{0.5 U_d - E}{R}$ — tăng trên $[0, 0.75\\text{ ms}]$ khi $u_t = +U_d$ và giảm trên $[0.75\\text{ ms}, 1\\text{ ms}]$ khi $u_t = -U_d$ (đề gốc không cho giá trị số của $U_d, R, L, E$).',
          },
          {
            label: 'c',
            prompt:
              'Gọi $z$ là tỷ số giữa $T_{ON}$ và $T$. Dẫn giải công thức tính giá trị trung bình $U_z$ theo $z$. Áp dụng với số liệu trong bài, tính $U_z$.',
            answer:
              'Trị trung bình điện áp trên tải $U_z$ (tức $U_t$):\n$$U_z = \\frac{1}{T}\\int_0^T u_t(t)\\,dt = \\frac{U_d T_{ON} - U_d (T - T_{ON})}{T} = \\left(2\\frac{T_{ON}}{T} - 1\\right)U_d = (2z - 1)U_d$$\nÁp dụng với $T_{ON} = 0.75\\text{ ms}$, $T = 1\\text{ ms}$:\n$$z = \\frac{T_{ON}}{T} = \\frac{0.75}{1} = 0.75 \\Rightarrow U_z = (2 \\times 0.75 - 1)U_d = 0.5\\,U_d$$\n*(Vì đề gốc không cho giá trị số của $U_d$, kết quả được giữ theo tham số $U_d$).*',
          },
        ],
        figures: [
          { filename: 'q3-circuit.png', caption: 'Hình 5a – Sơ đồ bộ biến đổi DC–DC cầu H 4Q', isAnswerFigure: false },
          { filename: 'q3-grid.png', caption: 'Hình 5b – Khung vẽ xung S1..S4, u_t và i_t', isAnswerFigure: false },
        ],
        notes: 'Đề gốc không ghi giá trị số cho U_d, R, L, E ở Câu 3; do đó U_z = 0.5 U_d được biểu diễn theo U_d.',
      },
      {
        id: 'hk192-vhvl-q4',
        numberLabel: 'CÂU 4',
        points: 2.5,
        chapterTag: 'DC-AC',
        inCurrentSyllabus: true,
        topicTag: 'Nghịch lưu áp 3 pha Six-step 180° (áp/dòng pha tải & trị hiệu dụng u_{ta})',
        prompt:
          'Cho bộ nghịch lưu áp 3 pha như hình 6a. Nguồn áp một chiều ngõ vào bộ nghịch lưu có giá trị $U_d$. Tải 3 pha thuần trở $R$.',
        subQuestions: [
          {
            label: 'a',
            prompt: 'Vẽ trên hình 6b dạng xung kích cho các khoá bán dẫn $S_1 \\rightarrow S_6$ theo phương pháp 6 bước.',
            answer:
              'Theo phương pháp 6 bước $180^\\circ$, mỗi khóa dẫn $T_s/2$ ($180^\\circ$), hai khóa cùng nhánh kích đối nghịch ($S_1$–$S_4$, $S_3$–$S_6$, $S_5$–$S_2$), các pha lệch nhau $T_s/3$ ($120^\\circ$):\n- $S_1$: $[0, T_s/2]$; $S_4$: $[T_s/2, T_s]$.\n- $S_3$: $[T_s/3, 5T_s/6]$; $S_6$: $[0, T_s/3] \\cup [5T_s/6, T_s]$.\n- $S_5$: $[0, T_s/6] \\cup [2T_s/3, T_s]$; $S_2$: $[T_s/6, 2T_s/3]$.',
          },
          {
            label: 'b',
            prompt: 'Vẽ trên hình 6b dạng sóng điện áp pha tải $u_{ta}$ và dòng điện tải $i_{ta}$ theo phương pháp 6 bước.',
            answer:
              'Điện áp pha tải $u_{ta}$ có dạng bậc thang 6 bước với 6 khoảng $T_s/6$ lần lượt là: $+\\frac{1}{3}U_d,\\; +\\frac{2}{3}U_d,\\; +\\frac{1}{3}U_d,\\; -\\frac{1}{3}U_d,\\; -\\frac{2}{3}U_d,\\; -\\frac{1}{3}U_d$.\nVì tải 3 pha thuần trở $R$, dòng điện pha tải $i_{ta} = u_{ta}/R$ có dạng cùng pha và đồng dạng bậc thang 6 bước với các mức $\\pm \\frac{U_d}{3R}$ và $\\pm \\frac{2 U_d}{3R}$.',
          },
          {
            label: 'c',
            prompt: 'Dẫn giải công thức xác định trị hiệu dụng của điện áp pha tải $u_{ta}$?',
            answer:
              'Vì $u_{ta}(\\omega t)$ đối xứng nửa chu kỳ nên chỉ cần tích phân trên $[0, \\pi]$:\n$$U_{ta,\\text{rms}} = \\sqrt{\\frac{1}{\\pi}\\left[\\int_0^{\\pi/3}\\left(\\frac{U_d}{3}\\right)^2 d(\\omega t) + \\int_{\\pi/3}^{2\\pi/3}\\left(\\frac{2U_d}{3}\\right)^2 d(\\omega t) + \\int_{2\\pi/3}^{\\pi}\\left(\\frac{U_d}{3}\\right)^2 d(\\omega t)\\right]}$$\n$$U_{ta,\\text{rms}} = \\sqrt{\\frac{1}{\\pi}\\cdot\\frac{\\pi}{3}\\left(\\frac{1}{9} + \\frac{4}{9} + \\frac{1}{9}\\right)U_d^2} = \\sqrt{\\frac{6}{27}} U_d = \\frac{\\sqrt{2}}{3} U_d \\approx 0.471\\,U_d$$',
          },
        ],
        figures: [
          { filename: 'q4-circuit.png', caption: 'Hình 6a – Sơ đồ nghịch lưu áp 3 pha tải thuần trở đấu sao', isAnswerFigure: false },
          { filename: 'q4-grid.png', caption: 'Hình 6b – Khung vẽ xung S1..S6, áp pha U_{ta} và dòng I_{ta}', isAnswerFigure: false },
        ],
      },
    ],
  },
];
