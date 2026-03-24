# 🏢 Hệ Thống Quản Lý Nhân Sự & Trích Xuất Dữ Liệu CCCD

[![Trạng thái: Đang phát triển](https://img.shields.io/badge/Trạng_thái-Hoàn_thiện_Giai_đoạn_1-success)](#)
[![Công nghệ: ReactJS](https://img.shields.io/badge/Công_nghệ-ReactJS_|_Vite-blue)](#)

## 💡 Giới thiệu dự án
Đây là giải pháp phần mềm giúp tự động hóa quy trình Hành chính - Nhân sự cho doanh nghiệp. Hệ thống cho phép quét và đọc dữ liệu từ thẻ Căn cước công dân (CCCD), sau đó tự động điền thông tin vào các biểu mẫu hợp đồng phức tạp. 

Điểm nhấn kỹ thuật của dự án là khả năng **tối ưu hóa giao diện in ấn (Print CSS)**, giải quyết triệt để các lỗi tràn viền, rớt chữ, dư trang trắng, giúp xuất file PDF chuẩn xác 100% theo khổ giấy A4 hành chính.

🌐 **Xem trực tiếp (Live Demo):** [https://cccd-system.netlify.app](https://cccd-system.netlify.app) *(Thay link này bằng link web thực tế của bạn nếu có đổi tên)*

---

## 🚀 Tính năng nổi bật

- **🪪 Xử lý dữ liệu CCCD:** Quét và trích xuất thông tin tự động, giảm thiểu sai sót do nhập liệu thủ công.
- **📄 Tích hợp 5 loại biểu mẫu nhân sự phức tạp:**
  1. Hợp đồng lao động.
  2. Giấy ủy quyền.
  3. Thỏa thuận bảo mật thông tin (NDA).
  4. Hợp đồng khoán việc.
  5. Thỏa thuận chấm dứt Hợp đồng lao động.
- **🖨️ In ấn & Xuất PDF hoàn hảo:** Code CSS được tinh chỉnh chuyên sâu cho `@media print`, ép định dạng trang A4, chống vỡ layout, tự động ẩn các thành phần UI không cần thiết khi in.
- **🗂️ Quản lý lịch sử quét:** Lưu trữ tạm thời lịch sử thao tác thông qua `LocalStorage` (Tiền đề để mở rộng tích hợp Database sau này).
- **💻 Giao diện Responsive:** Hiển thị tốt và tràn viền trên các kích thước màn hình khác nhau, tích hợp hệ thống thông báo Toast chuyên nghiệp.

---

## 🛠️ Công nghệ sử dụng

- **Front-end:** ReactJS, Vite.
- **Styling:** CSS3 (Đặc biệt ứng dụng kỹ thuật Flexbox và `@media print`).
- **Lưu trữ:** LocalStorage API.
- **Thư viện phụ trợ:** `lucide-react` (Icons), `react-hot-toast` (Notifications).
- **Deployment:** Netlify.

---

## ⚙️ Hướng dẫn cài đặt (Chạy trên máy tính cá nhân)

Nếu bạn muốn tải mã nguồn này về và chạy thử, hãy làm theo các bước sau:

1. Clone dự án về máy:
   ```bash
   git clone [https://github.com/PeKa1205/cccd-system.git](https://github.com/PeKa1205/cccd-system.git)