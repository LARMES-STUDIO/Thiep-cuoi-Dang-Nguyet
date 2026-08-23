# 📖 HƯỚNG DẪN TÙY BIẾN TOÀN DIỆN TEMPLATE THIỆP CƯỚI (CUSTOMIZATION GUIDE)

Tài liệu này hướng dẫn chi tiết vị trí và cách thay đổi **Hình ảnh, Font chữ, Màu sắc giao diện, Các họa tiết trang trí (Line ruy băng, Sóng lượn SVG), Nội dung tiệc cưới, Nhạc nền và Form RSVP** để phục vụ kinh doanh hoặc nhân bản thiệp cho khách hàng mới.

---

## 📑 MỤC LỤC
1. [Cấu trúc thư mục dự án](#1-cấu-trúc-thư-mục-dự-án)
2. [Thay Đổi Hình Ảnh (Images)](#2-thay-đổi-hình-ảnh-images)
3. [Thay Đổi Font Chữ (Typography)](#3-thay-đổi-font-chữ-typography)
4. [Thay Đổi Bảng Màu Giao Diện (Theme Colors)](#4-thay-đổi-bảng-màu-giao-diện-theme-colors)
5. [Thay & Chỉnh Sửa Họa Tiết Trang Trí (Line Ruy Băng, Sóng Lượn SVG)](#5-thay--chỉnh-sửa-họa-tiết-trang-trí-line-ruy-băng-sóng-lượn-svg)
6. [Thay Nội Dung Tiệc Cưới (Dâu - Rể, Ngày Giờ, Địa Điểm, STK)](#6-thay-nội-dung-tiệc-cưới)
7. [Thay Nhạc Nền (Audio BGM)](#7-thay-nhạc-nền-audio-bgm)
8. [Cấu Hình Nhận Lời Chúc & Xác Nhận Tham Dự (Form RSVP)](#8-cấu-hình-nhận-lời-chúc--xác-nhận-tham-dự-form-rsvp)

---

## 1. CẤU TRÚC THƯ MỤC DỰ ÁN

```text
c:\Invitation\Invitation\
│
├── wwwroot/                       <-- Thư mục chứa toàn bộ mã nguồn Frontend
│   ├── index.html                 <-- Cấu trúc khung HTML (Không hardcode text)
│   ├── css/
│   │   └── style.css              <-- Hệ thống :root (Màu sắc, Font, Spacing, Animation)
│   ├── js/
│   │   ├── config.js              <-- ⭐ NƠI CHỨA TOÀN BỘ DỮ LIỆU ĐỘNG & ẢNH
│   │   └── script.js              <-- Bộ máy tự động map dữ liệu vào HTML
│   └── assets/                    <-- Thư mục lưu ảnh, nhạc và tài nguyên
│       ├── anh-1.jpg              <-- Ảnh bìa Hero Header
│       ├── anh-2.jpg              <-- Ảnh đôi bên trái
│       ├── anh-3.jpg              <-- Ảnh đôi bên phải
│       ├── anh-4.jpg              <-- Ảnh album kỷ niệm
│       ├── qr-chu-re.jpg          <-- Ảnh QR ngân hàng chú rể
│       └── qr-co-dau.jpg          <-- Ảnh QR ngân hàng cô dâu
│
└── Program.cs                     <-- File khởi chạy máy chủ ASP.NET Core
```

---

## 2. THAY ĐỔI HÌNH ẢNH (IMAGES)

### Cách 1: Thay file ảnh trực tiếp vào thư mục `assets/` (Khuyên dùng)
Chỉ cần copy ảnh của khách hàng vào thư mục `wwwroot/assets/` (hoặc `assets/`) và đặt tên theo chuẩn:

| Tên File | Vị trí hiển thị trên thiệp | Kích thước / Tỉ lệ đề xuất |
| :--- | :--- | :--- |
| **`anh-1.jpg`** | ẢNH BÌA CHÍNH (Hero Header trên cùng) | Khổ dọc `3:4` hoặc `9:16` (Tối thiểu `800x1200px`) |
| **`anh-2.jpg`** | ẢNH ĐÔI TRÁI (Khung bo góc cao bên trái) | Khổ dọc `3:4` (Tối thiểu `600x800px`) |
| **`anh-3.jpg`** | ẢNH ĐÔI PHẢI (Khung bo góc bên phải) | Khổ dọc `3:4` (Tối thiểu `600x800px`) |
| **`anh-4.jpg`** | ALBUM KỶ NIỆM (Ảnh trong lưới Gallery) | Khổ ngang hoặc dọc (Tối thiểu `600x600px`) |
| **`qr-chu-re.jpg`** | MÃ QR CHUYỂN KHOẢN CHÚ RỂ | Khổ vuông `1:1` |
| **`qr-co-dau.jpg`** | MÃ QR CHUYỂN KHOẢN CÔ DÂU | Khổ vuông `1:1` |

### Cách 2: Dùng link ảnh online (Cloudinary / Imgur / S3 / CDN)
Mở file [`wwwroot/js/config.js`](file:///c:/Invitation/Invitation/wwwroot/js/config.js), tìm khối `images` và dán URL ảnh:
```javascript
images: {
  hero: "https://your-domain.com/cdn/anh-bia-chinh.jpg",
  duoLeft: "https://your-domain.com/cdn/anh-doi-1.jpg",
  duoRight: "https://your-domain.com/cdn/anh-doi-2.jpg",
  gallery: [
    "https://your-domain.com/cdn/album-1.jpg",
    "https://your-domain.com/cdn/album-2.jpg",
    "https://your-domain.com/cdn/album-3.jpg",
    "https://your-domain.com/cdn/album-4.jpg"
  ],
  qrGroom: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=STK_CHU_RE",
  qrBride: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=STK_CO_DAU"
}
```

> **💡 Tính năng bảo vệ ảnh:** Template đã tích hợp `object-fit: cover` và `handleImgFallback` nên dù khách gửi ảnh tỉ lệ nào cũng không bị méo hình, và nếu link ảnh bị hỏng sẽ tự động nạp ảnh mẫu Unsplash HD dự phòng.

---

## 3. THAY ĐỔI FONT CHỮ (TYPOGRAPHY)

### Bước 1: Nhúng Font từ Google Fonts vào `wwwroot/index.html`
Mở file [`wwwroot/index.html`](file:///c:/Invitation/Invitation/wwwroot/index.html), tìm dòng nhúng font trong thẻ `<head>`:
```html
<!-- Đổi tên font bạn muốn dùng tại đây (Ví dụ: Cormorant Garamond, Montserrat, Playfair Display...) -->
<link href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;0,700;1,400&family=Italianno&display=swap" rel="stylesheet">
```

### Bước 2: Cập nhật CSS Variables trong `wwwroot/css/style.css`
Mở file [`wwwroot/css/style.css`](file:///c:/Invitation/Invitation/wwwroot/css/style.css), tìm đến khối `:root` ở ngay đầu file:
```css
:root {
  /* --- FONT CHO TIÊU ĐỀ NGHỆ THUẬT (Save The Date, Tên Dâu Rể, Lời cảm ơn) --- */
  --font-heading: 'Italianno', cursive; 
  /* Gợi ý font nghệ thuật khác: 'Great Vibes', 'Alex Brush', 'Playfair Display' */

  /* --- FONT CHO NỘI DUNG VĂN BẢN (Ngày giờ, Lịch trình, Lời ngỏ, Địa chỉ) --- */
  --font-body: 'Crimson Text', serif;
  /* Gợi ý font nội dung khác: 'Montserrat', 'Cormorant Garamond', 'Lora' */
}
```

---

## 4. THAY ĐỔI BẢNG MÀU GIAO DIỆN (THEME COLORS)

Toàn bộ màu sắc của website (màu nền, màu chữ, nút bấm, viền thẻ, shadow) được quản lý tập trung bằng biến CSS trong [`wwwroot/css/style.css`](file:///c:/Invitation/Invitation/wwwroot/css/style.css).

Bạn chỉ cần đổi mã màu HEX tại `:root` là **toàn bộ trang web sẽ tự động đổi màu theo phong cách mới**:

```css
:root {
  /* 1. NỀN CHÍNH CỦA THIỆP (Background) */
  --color-primary-bg: #F7F4D5;         /* Màu kem ấm (Mặc định) */

  /* 2. NỀN THẺ NỘI DUNG (Card Background) */
  --color-secondary-bg: #FDFBF0;       /* Màu kem nhạt hoặc trắng ngà */

  /* 3. NỀN NGOÀI LỀ KHI XEM TRÊN MÁY TÍNH (Outer Desktop Background) */
  --color-page-bg: #E8E5CB;

  /* 4. MÀU CHỮ CHÍNH & MÀU CHỦ ĐẠO TRẦM (Primary Text & Headings) */
  --color-text-main: #0A3323;          /* Màu xanh rừng Emerald (#0A3323) */

  /* 5. MÀU NHẤN NỔI BẬT (Accent Primary: Ruy băng, Dấu &, Viền Card, Nút Gửi) */
  --color-accent-primary: #FCA2A0;     /* Màu hồng san hô Coral (#FCA2A0) */

  /* 6. MÀU NHẤN PHỤ (Accent Secondary: Tag vai trò, Icon timeline, Viền sảnh tiệc) */
  --color-accent-secondary: #839958;   /* Màu xanh ô liu Sage Green (#839958) */
}
```

### 🎨 Gợi ý một số Theme màu sang trọng có sẵn:

| Tên Theme | Nền chính (`--color-primary-bg`) | Chữ chính (`--color-text-main`) | Nhấn 1 (`--color-accent-primary`) | Nhấn 2 (`--color-accent-secondary`) |
| :--- | :--- | :--- | :--- | :--- |
| **Forest & Coral (Mặc định)** | `#F7F4D5` (Kem) | `#0A3323` (Xanh ngọc bích) | `#FCA2A0` (Hồng San hô) | `#839958` (Xanh lá xô thơm) |
| **Classic Burgundy & Gold** | `#FCF8F5` (Trắng ấm) | `#5A1827` (Đỏ rượu vang) | `#D4AF37` (Vàng Kim Gold) | `#8C2D40` (Đỏ mận) |
| **Minimalist Luxury Navy** | `#F4F6F9` (Xám băng) | `#0D1B2A` (Xanh Navy đậm) | `#C5A059` (Vàng Champagne) | `#415A77` (Xanh thép) |
| **Dusty Rose & Sage** | `#FFF9F9` (Hồng phấn nhạt) | `#2D3A2F` (Rêu sẫm) | `#D88A8A` (Hồng Pastel) | `#7A9A7B` (Xanh xô thơm) |

---

## 5. THAY & CHỈNH SỬA HỌA TIẾT TRANG TRÍ (LINE RUY BĂNG, SÓNG LƯỢN SVG)

### 5.1. Dải ruy băng uốn lượn (Vector Ribbons)
Dải ruy băng chạy mượt mà xuyên suốt thiệp nằm trong thẻ `<div class="bg-ribbon-layer">` trong [`wwwroot/index.html`](file:///c:/Invitation/Invitation/wwwroot/index.html).

- **Đổi màu đường line:** Thay đổi giá trị `--color-accent-primary` trong `style.css` (mặc định ăn theo mã màu `#FCA2A0`).
- **Chỉnh độ đậm / mờ của line:** Trong [`wwwroot/css/style.css`](file:///c:/Invitation/Invitation/wwwroot/css/style.css) tại `.ribbon-path`:
  ```css
  .ribbon-path {
    stroke: var(--color-accent-primary);
    stroke-width: 3;   /* Độ dày của đường line (đổi thành 2 hoặc 4) */
    opacity: 0.55;     /* Độ trong suốt (0.1 đến 1.0) */
  }
  ```
- **Ẩn hoàn toàn dải ruy băng:** Nếu khách thích phong cách phẳng trơn, chỉ cần thêm `display: none;` vào class `.bg-ribbon-layer`.

---

### 5.2. Đường lượn sóng phân cách ở ảnh bìa (Hero Bottom Wave)
Phần chân bức ảnh đầu tiên có đường cắt sóng uốn lượn nghệ thuật. Vị trí trong [`wwwroot/index.html`](file:///c:/Invitation/Invitation/wwwroot/index.html):
```html
<svg class="hero-wave-bottom" viewBox="0 0 480 52" preserveAspectRatio="none">
  <!-- Lớp sóng viền màu xanh lá nhạt -->
  <path d="..." fill="#839958" fill-opacity="0.85"/>
  <!-- Lớp sóng ăn khớp với màu nền kem -->
  <path d="..." fill="#F7F4D5"/>
</svg>
```
👉 *Nếu đổi màu nền chính của thiệp, hãy đổi mã màu `fill="#F7F4D5"` thành mã màu nền mới của bạn để đường lượn nối liền lạc.*

---

### 5.3. Đường sóng chân trang (Footer Top Wave)
Phần chuyển tiếp từ nội dung sang Footer màu xanh đậm:
```html
<svg class="footer-wave-top" viewBox="0 0 480 40" preserveAspectRatio="none">
  <path d="..." fill="#0A3323"/> <!-- Trùng với màu nền footer -->
</svg>
```

---

## 6. THAY NỘI DUNG TIỆC CƯỚI

Mở file [`wwwroot/js/config.js`](file:///c:/Invitation/Invitation/wwwroot/js/config.js). Tất cả câu chữ đều được chỉnh sửa tại đây:

```javascript
// 1. Tên Dâu - Rể & Phụ huynh
couple: {
  groom: {
    name: "Hải Đăng",
    role: "CHÚ RỂ",
    dad: "Nguyễn Văn Hùng",
    mom: "Trần Thị Mai",
    origin: "Quận 1, TP. Hồ Chí Minh",
    bank: {
      bankName: "MB Bank",
      accountNumber: "0987654321",
      accountHolder: "NGUYEN HAI DANG"
    }
  },
  bride: {
    name: "Minh Nguyệt",
    role: "CÔ DÂU",
    dad: "Lê Hoàng Nam",
    mom: "Phạm Thu Trang",
    origin: "Quận 3, TP. Hồ Chí Minh",
    bank: {
      bankName: "Vietcombank",
      accountNumber: "1234567890",
      accountHolder: "LE MINH NGUYET"
    }
  }
},

// 2. Thời gian & Địa điểm tiệc cưới
event: {
  dayOfWeek: "Thứ 4",
  day: "20",
  month: "Tháng 01",
  year: "2027",
  time: "09:00",
  isoDateTime: "2027-01-20T09:00:00+07:00", // Thời gian đếm ngược Countdown
  venueName: "TRUNG TÂM HỘI NGHỊ TIỆC CƯỚI GRAND PALACE",
  venueHall: "Sảnh Kim Cương (Lầu 2)",
  venueAddress: "142/18 Cộng Hòa, Phường 4, Quận Tân Bình, TP. Hồ Chí Minh",
  mapUrl: "https://maps.google.com/?q=Grand+Palace+142+Cong+Hoa+Tan+Binh"
},

// 3. Lời ngỏ
invitation: {
  quote: "“Tình yêu không phải là nhìn về nhau, mà là cùng nhau nhìn về một hướng...”",
  subMessage: "Sự hiện diện và lời chúc phúc của quý vị là niềm vinh hạnh to lớn cho gia đình chúng tôi!"
},

// 4. Lịch trình sự kiện (Timeline)
timeline: [
  { time: "08:30", title: "Đón Tiếp Khách Quý", icon: "fa-solid fa-camera" },
  { time: "09:00", title: "Lễ Thành Hôn", icon: "fa-solid fa-ring" },
  { time: "09:30", title: "Khai Tiệc Mừng", icon: "fa-solid fa-champagne-glasses" },
  { time: "11:30", title: "Chụp Ảnh Kỷ Niệm", icon: "fa-solid fa-heart" }
]
```

---

## 7. THAY NHẠC NỀN (AUDIO BGM)

Trong file [`wwwroot/js/config.js`](file:///c:/Invitation/Invitation/wwwroot/js/config.js), tìm mục `music`:
```javascript
music: {
  // Thay bằng đường dẫn file local "assets/nhac-cuoi.mp3" hoặc link mp3 online
  url: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-wedding-113337.mp3"
}
```

---

## 8. CẤU HÌNH NHẬN LỜI CHÚC & XÁC NHẬN THAM DỰ (FORM RSVP)

Khi khách mời điền họ tên, số người tham dự và lời chúc trên website, dữ liệu sẽ tự động được gửi về Google Sheets (hoặc API của bạn).

Trong file [`wwwroot/js/config.js`](file:///c:/Invitation/Invitation/wwwroot/js/config.js):
```javascript
webhook: {
  // Thay bằng URL Webhook Google Apps Script của bạn
  rsvpUrl: "https://script.google.com/macros/s/AKfycbx_YOUR_SCRIPT_ID/exec"
}
```

Payload gửi đi có định dạng JSON:
```json
{
  "timestamp": "2027-01-10T09:30:00.000Z",
  "name": "Nguyễn Văn A",
  "side": "Nhà Trai",
  "guestsCount": "2",
  "wish": "Chúc hai bạn trăm năm hạnh phúc!"
}
```

---

## 🚀 TÓM TẮT CÁC BƯỚC NHÂN BẢN NHANH THIỆP CHO KHÁCH MỚI
1. **Chép ảnh:** Bỏ ảnh Dâu - Rể vào thư mục `wwwroot/assets/` đặt tên `anh-1.jpg`, `anh-2.jpg`, `anh-3.jpg`, `anh-4.jpg`.
2. **Điền thông tin:** Mở `wwwroot/js/config.js` điền Tên, Ngày giờ, Địa điểm, STK.
3. **Đổi tông màu (nếu khách yêu cầu):** Mở `wwwroot/css/style.css` sửa mã màu tại `:root`.
4. **Xong!** Chạy ASP.NET Core (`dotnet run`) hoặc đẩy toàn bộ thư mục `wwwroot` lên GitHub Pages / Vercel / Netlify.
