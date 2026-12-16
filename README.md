# EE2021 — Ôn Tập & Luyện Thi Điện Tử Công Suất

Ứng dụng web tương tác hỗ trợ ôn tập và luyện thi cuối kỳ môn **Cơ sở Điện tử Công suất (EE2021)** với trọng tâm là hai chương **DC-DC** và **DC-AC** theo đề cương ôn tập.

🌐 **Demo / GitHub Pages:** https://kohanart163.github.io/-i-n-t-c-ng-su-t/

## Tính năng chính

- **Ngân hàng 200 câu hỏi bám sát đề cương:** Lọc chặt theo nội dung đề cương ôn thi cuối kỳ (DC-DC & DC-AC), kèm giải thích chi tiết và mẹo ghi nhớ.
- **Tái tạo 12 đề thi chính thức (HK152 – HK231):** Giữ nguyên đề bài gốc kèm hình ảnh/sơ đồ trích xuất trực tiếp từ đề thi thật (`public/exam-figs/`), phân loại câu trong đề cương và ngoài đề cương.
- **Thống kê tần suất ra đề:** Phân tích các dạng bài tập và chủ đề lý thuyết có tần suất xuất hiện cao qua các năm.
- **Phòng thi thử (90 phút):** Mô phỏng 2 chế độ **Thi thật** (bấm giờ, nộp bài mới chấm) và **Luyện tập** (chấm và xem lời giải từng câu), cùng cơ chế **Kho câu làm sai thông minh** & **Bookmark**.
- **Tự luận mẫu & Rubric chấm điểm:** Trình bày bài giải chuẩn từng bước, rubric chấm điểm và các lỗi thường bị trừ điểm.
- **Công cụ hỗ trợ nhanh:** Máy tính công thức đa chế độ cho các mạch biến đổi DC-DC và DC-AC.
- **Lưu tiến độ cục bộ (`localStorage`) & Dark/Light mode:** Hỗ trợ tốt trên cả máy tính và điện thoại.

## Cài đặt & chạy local

Yêu cầu: **Node.js >= 20** (khuyến nghị Node 22) và **npm**.

```bash
git clone https://github.com/Kohanart163/-i-n-t-c-ng-su-t.git
cd -i-n-t-c-ng-su-t
npm install
npm run dev
```

Build bản production:

```bash
npm run build
npm run preview
```

## Công nghệ sử dụng

- React + TypeScript + Vite
- Tailwind CSS v4
- KaTeX & Lucide React
- GitHub Actions + GitHub Pages (`base: './'`)

## Giấy phép & Lưu ý bản quyền

- Mã nguồn ứng dụng được phát hành theo giấy phép **MIT** (xem tệp [LICENSE](LICENSE)).
- Các câu hỏi và hình ảnh đề thi tham khảo (`HK152 – HK231`) được tổng hợp phục vụ mục đích **học tập và ôn thi phi thương mại**.
